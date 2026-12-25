'use strict';
(()=>{
 const host=window.CourseSyncHost;
 const prefKey='course-account-sync-v1', checkedKey='course-account-checked-v1', manifestKey='course-sync-manifest-v2', failureKey='course-sync-failure-v1', pullKey='course-sync-pending-pull-v1', maxBytes=16*1024*1024;
 const empty=()=>({id:'',email:'',enabled:false,paused:false,last:0});
 let practiceDue=true, prefs=empty(), state='正在连接', detail='', running=false, retry=false, optIn=false, timer=0,forceNext=false;
 try{prefs={...empty(),...JSON.parse(localStorage.getItem(prefKey)||'{}')}}catch{}
 const uuid=()=>crypto.randomUUID?.()||crypto.getRandomValues(new Uint32Array(4)).join('-');
 const bytes=value=>new Blob([value]).size;
 const dbPromise=new Promise((resolve,reject)=>{
  const open=indexedDB.open('course-local-banks',2);
  open.onupgradeneeded=()=>{
   if(!open.result.objectStoreNames.contains('books'))open.result.createObjectStore('books',{keyPath:'id'});
   if(!open.result.objectStoreNames.contains('sync'))open.result.createObjectStore('sync',{keyPath:'id'});
  };
  open.onerror=()=>reject(open.error);
  open.onsuccess=()=>{open.result.onversionchange=()=>open.result.close();resolve(open.result)};
 });
 const req=request=>new Promise((resolve,reject)=>{request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error)});
 async function transaction(mode,work){
  const db=await dbPromise,tx=db.transaction(['books','sync'],mode);
  const done=new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error||Error('题库存储失败'));tx.onerror=()=>reject(tx.error||Error('题库存储失败'))});
  try{const result=await work(tx.objectStore('books'),tx.objectStore('sync'));await done;return result}
  catch(error){try{tx.abort()}catch{}await done.catch(()=>{});throw error}
 }
 const readRecord=id=>transaction('readonly',(_,sync)=>req(sync.get(id)));
 const listRecords=()=>transaction('readonly',(_,sync)=>req(sync.getAll()));
 const bookKeys=()=>transaction('readonly',books=>req(books.getAllKeys()));
 const readBook=id=>transaction('readonly',(books)=>req(books.get(id)));
 const newRecord=(id,owner='')=>({id,owner,revision:uuid(),baseRevision:null,dirty:true,deleted:false});
 const activeOwner=()=>prefs.enabled?prefs.id:'';
 function remember(account,enable){
  const same=account&&prefs.id===String(account.id);
  const paused=!!(same&&prefs.paused&&!enable);
  prefs=account?{id:String(account.id),email:String(account.email||''),enabled:!paused,paused,last:same?prefs.last:0}:empty();
  localStorage.setItem(prefKey,JSON.stringify(prefs));
  window.CoursePractice?.activate(prefs.id);
 }
 function status(text,message=''){
  state=text;detail=message;renderAccount();window.dispatchEvent(new Event('course-sync-state'));
 }
 function schedule(delay=1500,force=false){
  if(!host)return;
  forceNext=forceNext||force;
  clearTimeout(timer);timer=setTimeout(()=>run(),delay);
 }
 async function write(book,expectedUpdated){
  const id=await transaction('readwrite',async(books,sync)=>{
   let original=await req(books.get(book.id));
   if(expectedUpdated!==undefined&&(!original||original.updated!==expectedUpdated)){
    book={...book,id:uuid(),title:book.title+'（编辑副本）'};original=null;
   }
   let old=await req(sync.get(book.id));
   if(old?.aliasOf){book={...book,id:uuid(),title:book.title+'（恢复副本）'};old=null}
   const record=old||newRecord(book.id,activeOwner());
   record.owner=record.owner||activeOwner();record.revision=uuid();record.dirty=true;record.deleted=false;
   books.put(book);sync.put(record);return book.id;
  });
  if(prefs.enabled){sessionStorage.setItem(pullKey,'1');status('待同步')}
  schedule();return id;
 }
 async function remove(id){
  await transaction('readwrite',async(books,sync)=>{
   const old=await req(sync.get(id));
   const owner=old?.owner||activeOwner();
   if(owner){const record=old||newRecord(id,owner);record.owner=owner;record.revision=uuid();record.dirty=true;record.deleted=true;sync.put(record)}
   else sync.delete(id);
   books.delete(id);
  });
  if(prefs.enabled){sessionStorage.setItem(pullKey,'1');status('待同步')}
  schedule();
 }
 async function claim(owner){
  await transaction('readwrite',async(books,sync)=>{
   const ids=await req(books.getAllKeys()), records=new Map((await req(sync.getAll())).map(r=>[r.id,r]));
   for(const id of ids){
    const record=records.get(id)||newRecord(id,owner);
    if(!record.owner){record.owner=owner;record.dirty=true;sync.put(record)}
    else if(!records.has(id))sync.put(record);
   }
  });
 }
 // Preserve the full local question format, including stable IDs and image attachments.
 function payload(book){
  return {id:book.id,title:book.title,items:book.items,media:book.media||{},updated:book.updated,importWarnings:book.importWarnings||[]};
 }
 function validBook(value,id){
  if(!value||value.id!==id||typeof value.title!=='string'||!Array.isArray(value.items)||!value.items.length||value.items.length>5000||typeof value.media!=='object'||!value.media||Array.isArray(value.media))throw Error('云端题库格式无效');
  const ids=new Set();
  for(const q of value.items){
   if(!q||typeof q.id!=='string'||ids.has(q.id)||typeof q.stem!=='string'||!Array.isArray(q.options)||q.options.length>14||q.options.some(x=>typeof x!=='string'))throw Error('云端题目格式无效');
   ids.add(q.id);
  }
  for(const image of Object.values(value.media))if(typeof image!=='string'||!/^data:image\/(?:png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=\s]+$/i.test(image))throw Error('云端题库包含不支持的图片');
  return {...value,updated:Number(value.updated)||Date.now(),importWarnings:Array.isArray(value.importWarnings)?value.importWarnings:[]};
 }
 // The Android host uses bounded chunks across the two WebViews.
 const replies=new Map();
 window.courseSyncReceive=(token,part,done)=>{
  const entry=replies.get(token);if(!entry)return;
  entry.text+=part;
  if(entry.text.length>maxBytes+1024*1024){replies.delete(token);entry.reject(Error('同步数据超过限制'));return}
  if(done){replies.delete(token);try{entry.resolve(JSON.parse(entry.text))}catch(error){entry.reject(error)}}
 };
 async function cloud(action,args={}){
  if(!host)throw Error('当前设备不支持云端同步');
  const raw=JSON.stringify(args);
  if(bytes(raw)>maxBytes+1024*1024)throw Error('单个题库超过 16 MiB，请拆分后同步');
  let result;
  if(typeof host.request==='function')result=await host.request(action,raw);
  else result=await new Promise((resolve,reject)=>{
   const token=uuid();const timeout=setTimeout(()=>{replies.delete(token);reject(Error('云题库连接超时'))},75000);
   replies.set(token,{text:'',resolve:value=>{clearTimeout(timeout);resolve(value)},reject:error=>{clearTimeout(timeout);reject(error)}});
   for(let start=0;start<raw.length;){
    let end=Math.min(raw.length,start+65536);
    if(end<raw.length&&/[\uD800-\uDBFF]/.test(raw[end-1]))end--;
    host.send(token,action,raw.slice(start,end),end===raw.length);start=end;
   }
  });
  if(!result||typeof result!=='object')throw Error('云端服务返回无效');
  if(!result.ok&&result.code!=='conflict'){
   const error=Error(result.message||'暂时无法同步');error.code=result.code;throw error;
  }
  return result;
 }
 function verifyAccount(result,owner,manual=false){
  if(String(result.account?.id||'')!==owner||prefs.id!==owner||(!prefs.enabled&&!manual))throw Error('账号已切换，请重新同步');
 }
 async function refreshIdentity(enable=false){
  const info=await cloud('status');
  if(info.offline){
   if(info.account?.id&&(!prefs.id||prefs.id===String(info.account.id)))remember(info.account,enable);
   const error=Error('已保留登录状态，联网后自动同步');error.code='network';throw error;
  }
  if(!Object.prototype.hasOwnProperty.call(info,'account'))throw Error('云端账号状态无效');
  remember(info.account,enable);
  sessionStorage.setItem(checkedKey,String(Date.now()));
 }
 async function loadManifest(owner,manual=false){
  const manifest=await cloud('manifest',{accountId:owner});verifyAccount(manifest,owner,manual);
  if(!Array.isArray(manifest.entries)||manifest.complete===false)throw Error('云端题库清单不完整，请稍后重试');
  const entries=new Map();
  for(const meta of manifest.entries){
   if(!meta||typeof meta.id!=='string'||!meta.id||typeof meta.revision!=='string'||!meta.revision||typeof meta.deleted!=='boolean'||entries.has(meta.id))throw Error('云端题库清单无效');
   entries.set(meta.id,meta);
  }
  sessionStorage.setItem(manifestKey,String(Date.now()));
  return {manifest,entries};
 }
 async function getRemote(meta,owner,manual=false){
  const result=await cloud('get',{accountId:owner,id:meta.id,revision:meta.revision});verifyAccount(result,owner,manual);
  if(!result.entry||result.entry.id!==meta.id||result.entry.revision!==meta.revision)return null;
  return result.entry;
 }
 const remoteRecord=(entry,owner)=>({id:entry.id,owner,revision:entry.revision,baseRevision:entry.revision,dirty:false,deleted:!!entry.deleted});
 function sameRecord(a,b){return a&&b&&a.owner===b.owner&&a.revision===b.revision&&a.deleted===b.deleted&&a.dirty===b.dirty&&a.baseRevision===b.baseRevision}
 // Match an older, manually downloaded copy without discarding its existing practice history.
 function contentSignature(book){
  const known=new Set(['id','no','chapter','type','stem','options','answer','note']);
  const questions=book.items.map(q=>{
   const extra=Object.fromEntries(Object.keys(q).sort().filter(k=>!known.has(k)&&q[k]!=null&&q[k]!=='').map(k=>[k,q[k]]));
   return [q.chapter||'',q.type,q.stem,q.options,String(q.answer||''),String(q.note||''),extra];
  });
  const media=Object.entries(book.media||{}).sort(([a],[b])=>a.localeCompare(b));
  return JSON.stringify([book.title,questions,media]);
 }
 function copyPractice(local,remote){
  const previous=JSON.parse(localStorage.getItem('bank-run:'+local.id)||'{}');
  const next=JSON.parse(localStorage.getItem('bank-run:'+remote.id)||'{}');
  const ids=new Map(local.items.map((q,i)=>[q.id,remote.items[i].id]));
  for(const [from,to] of ids)if(previous[from]&&!next[to])next[to]=previous[from];
  if(!next.last&&ids.has(previous.last))next.last=ids.get(previous.last);
  if(Object.keys(next).length)localStorage.setItem('bank-run:'+remote.id,JSON.stringify(next));
 }
 async function mergeLegacyCopies(entries,owner,manual=false){
  const candidatesByTitle=new Map();
  const remoteActive=[...entries.values()].filter(meta=>!meta.deleted);
  if(!remoteActive.length)return false;
  const records=new Map((await listRecords()).map(r=>[r.id,r]));
  const missing=remoteActive.filter(meta=>!records.has(meta.id));
  if(!missing.length)return false;
  const titles=new Set(missing.map(meta=>meta.title));
  const ids=await transaction('readonly',books=>req(books.getAllKeys()));
  for(const id of ids){
   const record=records.get(id);
   if(entries.has(id)||record?.aliasOf||(record?.owner&&record.owner!==owner)||record?.baseRevision)continue;
   const book=await readBook(id);
   if(book&&titles.has(book.title)){
    if(!candidatesByTitle.has(book.title))candidatesByTitle.set(book.title,[]);
    candidatesByTitle.get(book.title).push({book,record});
   }
  }
  let changed=false;
  for(const meta of missing){
   const candidates=candidatesByTitle.get(meta.title)||[];if(!candidates.length)continue;
   let remote;
   try{const row=await getRemote(meta,owner,manual);if(!row)continue;remote=validBook(row.payload,row.id)}
   catch(error){if(['auth','network','unavailable','busy'].includes(error.code))throw error;continue}
   const signature=contentSignature(remote);
   const match=candidates.find(candidate=>{try{return contentSignature(candidate.book)===signature}catch{return false}});if(!match)continue;
   const local=match.book;
   try{copyPractice(local,remote)}catch{continue}
   const merged=await transaction('readwrite',async(books,sync)=>{
    if(prefs.id!==owner||(!prefs.enabled&&!manual))return false;
    const current=await req(sync.get(local.id)),existing=await req(books.get(local.id));
    if(!existing||existing.updated!==local.updated||(match.record?!sameRecord(match.record,current):current)||await req(books.get(meta.id))||await req(sync.get(meta.id)))return false;
    books.put(remote);sync.put(remoteRecord(meta,owner));books.delete(local.id);
    sync.put({id:local.id,owner,aliasOf:remote.id,dirty:false,deleted:true,revision:'',baseRevision:null});return true;
   });
   if(merged){candidates.splice(candidates.indexOf(match),1);changed=true}
  }
  return changed;
 }
 async function acknowledge(sent,meta){
  await transaction('readwrite',async(_,sync)=>{
   const current=await req(sync.get(sent.id));if(!current||current.owner!==sent.owner)return;
   if(current.revision===sent.revision){sync.put(remoteRecord(meta,sent.owner));return}
   // A local edit made while the upload was running must stay queued.
   if(current.baseRevision===sent.baseRevision){current.baseRevision=meta.revision;sync.put(current)}
  });
 }
 async function accept(meta,record,owner,conflict=false,manual=false){
  const remote=meta.deleted?meta:await getRemote(meta,owner,manual);if(!remote)return false;
  const incoming=remote.deleted?null:validBook(remote.payload,remote.id);
  return await transaction('readwrite',async(books,sync)=>{
   if(prefs.id!==owner||(!prefs.enabled&&!manual))return false;
   const current=await req(sync.get(meta.id));
   if(record?!sameRecord(record,current):current)return false;
   const local=await req(books.get(meta.id));
   if(!record&&local)return false;
   if(conflict&&local){
    const id=uuid();copyPractice(local,{...local,id});books.put({...local,id,title:local.title+'（同步冲突副本）',updated:Date.now()});sync.put(newRecord(id,owner));
   }
   if(incoming)books.put(incoming);else books.delete(meta.id);
   sync.put(remoteRecord(meta,owner));return true;
  });
 }
 async function upload(record,owner,manual=false){
  const book=record.deleted?null:await readBook(record.id);
  if(!record.deleted&&!book)return false;
  if(!sameRecord(record,await readRecord(record.id)))return false;
  const data=book?payload(book):null;
  if(prefs.id!==owner||(!prefs.enabled&&!manual))return false;
  if(data&&bytes(JSON.stringify(data))>maxBytes)throw Error('《'+book.title+'》超过 16 MiB，请拆分后同步');
  const result=await cloud('put',{accountId:owner,id:record.id,baseRevision:record.baseRevision,revision:record.revision,deleted:record.deleted,title:book?.title||'',payload:data});
  verifyAccount(result,owner,manual);
  if(result.code==='conflict'){
   if(!result.entry)throw Error('云端版本已变化，请重试');
   if(result.entry.revision===record.revision){await acknowledge(record,result.entry);return false}
   return accept(result.entry,record,owner,true,manual);
  }
  if(!result.entry||result.entry.id!==record.id||result.entry.revision!==record.revision)throw Error('云端没有确认保存');
  await acknowledge(record,result.entry);return false;
 }
 // Pull every missing or changed bank, even when its metadata was already cached.
 async function reconcile(directory,owner,{manual=false,uploadLocal=true}={}){
  const {manifest,entries}=directory;
  const outstanding=new Map(entries);
  let changed=await mergeLegacyCopies(entries,owner,manual),wrote=false;
  const failures=[];
  if(uploadLocal)await claim(owner);
  const localKeys=new Set(await bookKeys());
  const records=await listRecords();
  const apply=async(meta,record,conflict=false)=>{
   if(!await accept(meta,record,owner,conflict,manual))throw Error('题库版本已变化，稍后自动重试');
   changed=true;
  };
  const fail=error=>{
   if(['auth','network','unavailable','busy'].includes(error.code))throw error;
   failures.push(error.message);
  };
  try{
   for(const record of records){
    if(record.owner!==owner||record.aliasOf)continue;
    verifyAccount(manifest,owner,manual);
    const meta=outstanding.get(record.id);outstanding.delete(record.id);
    const exists=localKeys.has(record.id);
    try{
     if(meta){
      if(meta.revision===record.revision){
       if((!meta.deleted&&!exists)||(meta.deleted&&exists))await apply(meta,record);
       else if(record.dirty)await acknowledge(record,meta);
       continue;
      }
      if((!meta.deleted&&!exists&&!record.deleted)||!record.dirty||meta.revision!==record.baseRevision){
       await apply(meta,record,record.dirty);continue;
      }
     }
     if(!uploadLocal)continue;
     if(!record.deleted&&!exists)throw Error('本机题库文件缺失，等待云端恢复');
     let pending=record;
     if(!record.dirty){
      if(meta||record.deleted)continue;
      pending={...record,dirty:true,baseRevision:null};
      await transaction('readwrite',async(_,sync)=>{if(sameRecord(await req(sync.get(record.id)),record))sync.put(pending)});
     }
     wrote=true;changed=await upload(pending,owner,manual)||changed;
    }catch(error){fail(error)}
   }
   for(const meta of outstanding.values()){
    try{if(!meta.deleted)await apply(meta,null)}
    catch(error){fail(error)}
   }
  }finally{if(changed)window.dispatchEvent(new Event('course-banks-synced'))}
  return {wrote,failures};
 }
 async function syncPractice(owner){
  if(!window.CoursePractice||!prefs.enabled)return;
  practiceDue=false;
  try{
   await window.CoursePractice.sync(owner,await listRecords(),async args=>{
    const result=await cloud('progress',{accountId:owner,...args});
    verifyAccount(result,owner);
    return result.changes;
   });
  }catch(error){
   practiceDue=true;
   throw Error('做题进度待同步 · '+error.message);
  }
 }
 async function directoryProgress(directory,owner,failures=[]){
  await syncPractice(owner);
  const records=await listRecords(),keys=new Set(await bookKeys());
  const byId=new Map(records.filter(r=>r.owner===owner&&!r.aliasOf).map(r=>[r.id,r]));
  let missing=0;
  for(const meta of directory.entries.values()){
   const record=byId.get(meta.id);
   if(meta.deleted){
    if(record&&(!record.deleted||keys.has(meta.id)||record.revision!==meta.revision))missing++;
   }else if(!record||record.revision!==meta.revision||record.deleted||!keys.has(meta.id))missing++;
  }
  const remaining=records.filter(r=>r.owner===owner&&r.dirty).length;
  if(failures.length||remaining||missing){
   sessionStorage.setItem(pullKey,'1');
   status(prefs.enabled?'待同步 · '+Math.max(remaining,missing,failures.length):'同步已暂停',failures[0]||(missing?'还有 '+missing+' 个云端题库等待对账':'本机更改待同步'));
   if(prefs.enabled)schedule(60000);
   return;
  }
  sessionStorage.removeItem(pullKey);sessionStorage.removeItem(failureKey);
  const warning=Array.isArray(directory.manifest.warnings)?directory.manifest.warnings[0]:null;
  prefs.last=Date.now();localStorage.setItem(prefKey,JSON.stringify(prefs));
  status(prefs.enabled?(warning?'已同步 · 有提醒':'已同步'):'同步已暂停',warning?String(warning.message||warning):'');
 }
 // The legacy cloud page's "从本机上传" action uses the same revision-based
 // sync protocol as automatic saves, including all question types and images.
 async function syncSelected(id){
  async function selected(){
   status('正在同步');
   try{
    await refreshIdentity();
    if(!prefs.id)throw Error('请先登录云题库账号');
    const owner=prefs.id;
    const chosen=await transaction('readwrite',async(books,sync)=>{
     const book=await req(books.get(id));if(!book)throw Error('该本机题库已不存在');
     const record=await req(sync.get(id))||newRecord(id,owner);
     if(record.owner&&record.owner!==owner)throw Error('该题库属于另一个账号，请使用原账号同步。');
     record.owner=owner;
     if(record.deleted){record.deleted=false;record.revision=uuid();record.dirty=true}
     sync.put(record);return {record,title:book.title,count:book.items.length};
    });
    let record=chosen.record;
    const directory=await loadManifest(owner,true);
    const remote=directory.entries.get(id);
    let changed=false,conflict=false;
    if(remote?.revision===record.revision){
     if(record.dirty)await acknowledge(record,remote);
    }else if(remote&&(remote.deleted||!record.dirty||remote.revision!==record.baseRevision)){
     conflict=remote.deleted||record.dirty;
     changed=await accept(remote,record,owner,conflict,true);
     if(!changed)throw Error('本机或云端版本刚刚发生变化，请重新同步。');
    }else{
     if(!record.dirty){
      const pending={...record,dirty:true,baseRevision:null};
      await transaction('readwrite',async(_,sync)=>{
       if(!sameRecord(await req(sync.get(id)),record))throw Error('题库刚刚发生修改，请重新同步');
       sync.put(pending);
      });
      record=pending;
     }
     changed=await upload(record,owner,true);conflict=changed;
    }
    if(changed)window.dispatchEvent(new Event('course-banks-synced'));
    if(conflict){if(prefs.enabled)schedule(1500);throw Error('云端已有不同版本，已保留本机冲突副本，请同步该副本。')}
    const saved=await readRecord(id);
    if(!saved||saved.owner!==owner||saved.dirty||saved.deleted||saved.baseRevision!==saved.revision)throw Error('题库仍在等待云端确认，请稍后重试。');
    // A successful manual upload also pulls the full cloud directory.
    try{
     const latest=await loadManifest(owner,true);
     const {failures}=await reconcile(latest,owner,{manual:true,uploadLocal:false});
     await directoryProgress(latest,owner,failures);
    }catch(error){
     sessionStorage.setItem(pullKey,'1');
     status(prefs.enabled?'待同步':'同步已暂停','所选题库已上传，其他云端题库等待同步：'+error.message);
    }
    if(prefs.enabled&&sessionStorage.getItem(pullKey))schedule(1500,true);
    return {title:chosen.title,count:chosen.count};
   }catch(error){status(!prefs.id?'登录同步':prefs.enabled?'待同步':'同步已暂停',error.message||'同步失败');throw error}
  }
  if(!host)throw Error('当前设备不支持账号同步');
  if(navigator.locks)return navigator.locks.request('course-device-bank-sync',selected);
  while(running)await new Promise(resolve=>setTimeout(resolve,100));
  running=true;try{return await selected()}finally{running=false;if(retry){retry=false;schedule(1500)}}
 }
 async function syncAccount(force){
  if(!host)return;
  const checked=Number(sessionStorage.getItem(checkedKey)||0);
  const fresh=Date.now()-checked<10*60*1000;
  const viewingLibrary=location.pathname==='/bank.html';
  const libraryDue=prefs.enabled&&viewingLibrary&&Date.now()-Number(sessionStorage.getItem(manifestKey)||0)>=20000;
  const pending=prefs.enabled&&(await listRecords()).some(record=>record.dirty&&(!record.owner||record.owner===prefs.id));
  if(!force&&fresh&&!libraryDue&&!pending&&!practiceDue&&!sessionStorage.getItem(pullKey)){status(prefs.id?(prefs.enabled?(prefs.last?'已同步':'待同步'):'同步已暂停'):'登录同步');return}
  if(!force&&Date.now()-Number(sessionStorage.getItem(failureKey)||0)<30000){status(prefs.id?'待同步':'登录同步','暂时无法连接，稍后自动重试');return}
  status('正在同步');
  if(force||!fresh||!prefs.id){
   const enable=optIn;
   await refreshIdentity(enable);optIn=false;
  }
  if(!prefs.id){practiceDue=false;sessionStorage.removeItem(pullKey);sessionStorage.removeItem(failureKey);status('登录同步');return}
  if(!prefs.enabled){practiceDue=false;sessionStorage.removeItem(pullKey);sessionStorage.removeItem(failureKey);status('同步已暂停');return}
  const owner=prefs.id;
  if(document.querySelector('#commit')||document.body.dataset.screen==='bank'){
   await syncPractice(owner);
   if(pending||!fresh||force)sessionStorage.setItem(pullKey,'1');
   sessionStorage.removeItem(failureKey);
   status(pending?'题库待同步':'进度已同步',pending?'完成当前练习或编辑后同步题库':'');
   return;
  }
  if(!force&&fresh&&!libraryDue&&!pending&&!sessionStorage.getItem(pullKey)){
   await syncPractice(owner);
   sessionStorage.removeItem(failureKey);status('已同步');return;
  }
  let directory=await loadManifest(owner);
  const result=await reconcile(directory,owner);
  if(result.wrote){
   directory=await loadManifest(owner);
   const pulled=await reconcile(directory,owner,{uploadLocal:false});
   result.failures.push(...pulled.failures);
  }
  await directoryProgress(directory,owner,result.failures);
 }
 async function run(){
  timer=0;
  if(!host||document.visibilityState==='hidden')return;
  if(running){retry=true;return}
  running=true;const force=forceNext;forceNext=false;
  try{
   if(navigator.locks)await navigator.locks.request('course-device-bank-sync',{ifAvailable:true},lock=>{if(lock)return syncAccount(force);schedule(2000,force)});
   else await syncAccount(force);
  }catch(error){
   sessionStorage.setItem(failureKey,String(Date.now()));sessionStorage.setItem(pullKey,'1');
   status(prefs.id?'待同步':'登录同步',error.message||'云服务暂时不可用');
   // A temporary SDK or network error does not revoke locally remembered sync consent.
   if(prefs.enabled||optIn)schedule(30000,true);
  }finally{running=false;if(retry){retry=false;schedule(1500)}}
 }
 function renderAccount(){
  const button=document.querySelector('#course-account');if(!button)return;
  button.querySelector('.account-name').textContent=prefs.email||'登录 / 注册';
  button.querySelector('.account-status').textContent=state;
  button.querySelector('.account-initial').textContent=prefs.email?prefs.email[0].toUpperCase():'';
  button.dataset.signedIn=prefs.id?'true':'false';button.dataset.status=state.startsWith('已同步')?'ready':state==='正在同步'?'syncing':'idle';
  button.title=(prefs.email||'登录 / 注册')+' · '+state;button.setAttribute('aria-label',button.title);
  const panel=document.querySelector('#course-account-panel');
  if(panel){panel.querySelector('.account-email').textContent=prefs.email||'登录课程随身练';panel.querySelector('.account-panel-status').textContent=state;panel.querySelector('.account-detail').textContent=detail||(prefs.last?'上次同步 '+new Date(prefs.last).toLocaleString():'');panel.querySelector('#account-now').hidden=!prefs.id||!prefs.enabled;panel.querySelector('#account-toggle').hidden=!prefs.id;panel.querySelector('#account-toggle').textContent=prefs.enabled?'暂停自动同步':'开启自动同步';panel.querySelector('#account-manage').textContent=prefs.id?'管理账号':'邮箱登录 / 注册'}
 }
 function accountPanel(){
  const panel=document.createElement('dialog');panel.id='course-account-panel';
  panel.innerHTML='<div class="account-panel-head"><span class="account-panel-avatar" aria-hidden="true"><svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="8" r="3.3"/><path d="M5.2 20v-1.4a6.8 6.8 0 0 1 13.6 0V20"/></svg></span><div><strong class="account-email"></strong><small class="account-panel-status"></small></div><button type="button" class="account-close" aria-label="关闭">×</button></div><p>登录并开启同步后，本机自建题库的题目、答案、解析及图片会同步至个人云题库，其他设备可以离线练习。做题进度、错题、收藏和续做位置也会同步。首次自动合并，原有答案冲突时保留先同步的已完成答案。重置和移出错题会同步至其他设备。</p><p class="account-detail" role="status"></p><button type="button" id="account-manage" class="account-primary"></button><button type="button" id="account-now">立即同步</button><button type="button" id="account-toggle"></button>';
  document.body.append(panel);renderAccount();
  panel.querySelector('.account-close').onclick=()=>panel.close();panel.onclose=()=>panel.remove();
  panel.querySelector('#account-manage').onclick=()=>{optIn=!prefs.id;panel.close();host.account()};
  panel.querySelector('#account-now').onclick=()=>{panel.close();schedule(0,true)};
  panel.querySelector('#account-toggle').onclick=()=>{prefs.enabled=!prefs.enabled;prefs.paused=!prefs.enabled;localStorage.setItem(prefKey,JSON.stringify(prefs));status(prefs.enabled?'待同步':'同步已暂停');if(prefs.enabled)schedule(0,true)};
  if(window.CoursePocket&&['/bank.html','/local.html'].includes(location.pathname)){
   const manage=document.createElement('button');manage.type='button';manage.textContent='分享码及历史云端记录';manage.onclick=()=>{panel.close();window.CoursePocket.open('')};panel.append(manage);
  }
  panel.showModal();
 }
 function mount(){
  if(!host)return;
  if(document.body.dataset.screen==='bank'){
   schedule(550);return;
  }
  const desktop=document.querySelector('.desk-brand'),mobile=document.querySelector('.app-bar-inner');
  if(!desktop&&!mobile)return;
  const button=document.createElement('button');button.id='course-account';button.type='button';button.setAttribute('aria-haspopup','dialog');
  button.innerHTML='<span class="account-avatar"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="8" r="3.3"/><path d="M5.2 20v-1.4a6.8 6.8 0 0 1 13.6 0V20"/></svg><span class="account-initial"></span><i></i></span><span class="account-copy"><strong class="account-name"></strong><small class="account-status"></small></span><span class="account-chevron" aria-hidden="true">›</span>';
  if(desktop)desktop.after(button);else mobile.prepend(button);
  button.onclick=()=>accountPanel();renderAccount();
  schedule(550);
 }
 async function statuses(){
  const records=await listRecords();
  return Object.fromEntries(records.filter(r=>!r.aliasOf&&!r.deleted).map(r=>[r.id,!r.owner?(prefs.enabled?'待同步':'本机题库'):r.owner!==prefs.id?'离线副本':r.dirty||practiceDue||state==='待同步'?'待同步':'已同步']));
 }
 window.CourseSync={practiceChanged:()=>{practiceDue=true;if(prefs.enabled){status('待同步');schedule(1200)}},write,remove,statuses,syncSelected,alias:async id=>(await readRecord(id))?.aliasOf||null,kick:()=>schedule(0,true),resume:()=>{if(sessionStorage.getItem(pullKey))schedule(0)},openAccount:accountPanel,account:()=>({id:prefs.id,enabled:prefs.enabled,status:state})};
 window.addEventListener('course-sync-refresh',e=>{if(e.detail&&!prefs.id)optIn=true;schedule(0,true)});
 window.addEventListener('online',()=>schedule(0,true));
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){practiceDue=true;schedule(1000)}});
 window.addEventListener('storage',e=>{if(e.key===prefKey){try{prefs={...empty(),...JSON.parse(e.newValue||'{}')}}catch{}renderAccount()}});
 setInterval(()=>{if(prefs.enabled)schedule(0)},10*60*1000);
 setInterval(()=>{
  if(prefs.enabled&&document.visibilityState==='visible'&&window.CoursePractice){
   practiceDue=true;
   if(!running&&!timer)schedule(0);
  }
 },30000);
 setInterval(()=>{if(prefs.enabled&&location.pathname==='/bank.html'&&document.visibilityState==='visible')schedule(0)},60000);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();

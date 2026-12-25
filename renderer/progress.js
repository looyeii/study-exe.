'use strict';
(() => {
 const physiology='physiology-question-bank-v2', psychology='medpsych-bank-v1';
 const favorites={[physiology]:'physiology-favorites-v1',[psychology]:'medpsych-favorites-v1'};
 const builtins=[physiology,psychology], prefix='course-practice-v1:';
 const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)??'null')??fallback}catch{return fallback}};
 const save=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
 const own=(obj,id)=>Object.prototype.hasOwnProperty.call(obj,id);
 const empty=()=>({cursor:0,banks:{}});
 // Keep the downloaded projection out of the small localStorage quota used by
 // the original pages. The cursor and acknowledged event IDs commit together.
 const database=new Promise((resolve,reject)=>{
  const request=indexedDB.open('course-practice-sync',1);
  request.onupgradeneeded=()=>request.result.createObjectStore('accounts');
  request.onerror=()=>reject(request.error);
  request.onsuccess=()=>resolve(request.result);
 });
 async function journal(owner,state){
  const db=await database;
  return new Promise((resolve,reject)=>{
   const tx=db.transaction('accounts',state?'readwrite':'readonly');
   const store=tx.objectStore('accounts');
   const request=state?store.put(state,owner):store.get(owner);
   tx.oncomplete=()=>resolve(request.result);
   tx.onabort=()=>reject(tx.error||Error('保存同步进度失败'));
  });
 }
 const queue=(owner,bank)=>prefix+'pending:'+JSON.stringify([owner,bank]);
 const position=bank=>prefix+'last:'+bank;
 const currentOwner=()=>read('course-account-sync-v1',{}).id||'';
 const ownerOf=bank=>read(prefix+'owner:'+bank,'');
 const event=(bank,question,kind,fields)=>({
  id:crypto.randomUUID?.()||crypto.getRandomValues(new Uint32Array(4)).join('-'),
  bank,question,kind,fields
 });
 const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const validId=id=>typeof id==='string'&&id.length>0&&id.length<=512&&
  !['__proto__','constructor','prototype'].includes(id);
 function snapshot(bank){
  const values=read(bank,{});
  const last=builtins.includes(bank)?read(position(bank),null):values.last;
  if(!builtins.includes(bank))delete values.last;
  return {values,last,favorites:builtins.includes(bank)?read(favorites[bank],{}):{}};
 }
 function fields(bank,value){
  if(!value)return {answer:null,wrong:false,fav:false};
  if(builtins.includes(bank)){
   const flag=bank===physiology?'wrong':'mistake';
   const answer=typeof value==='object'&&!Array.isArray(value)?{...value}:value;
   if(answer&&typeof answer==='object'&&!Array.isArray(answer))delete answer[flag];
   return {answer,wrong:!!value[flag],fav:false};
  }
  const {fav,wrong,draft,...answer}=value;
  return {answer:answer.done||answer.submitted?answer:null,wrong:!!wrong,fav:!!fav};
 }
 function materialize(bank,row,draft){
  const {answer,wrong,fav}=row;
  if(builtins.includes(bank)){
   if(!answer)return undefined;
   if(Array.isArray(answer))return answer;
   if(answer===true)return true;
   return {...answer,[bank===physiology?'wrong':'mistake']:!!wrong};
  }
  if(!answer&&!wrong&&!fav&&!draft)return undefined;
  const result={...answer};
  if(wrong)result.wrong=true;
  if(fav)result.fav=true;
  if(draft&&!answer)result.draft=draft;
  return result;
 }
 function seed(bank,previous){
  const events=[];
  for(const [id,value] of Object.entries(previous.values)){
   if(!validId(id)||!value)continue;
   const data=fields(bank,value);
   if(data.answer||data.wrong||data.fav)events.push(event(bank,id,'legacy',data));
  }
  for(const [id,fav] of Object.entries(previous.favorites)){
   if(validId(id)&&fav)events.push(event(bank,id,'legacy',{fav:true}));
  }
  if(validId(previous.last))events.push(event(bank,previous.last,'legacy',{position:true}));
  return events;
 }
 function pending(owner,bank,previous){
  const key=queue(owner,bank);
  if(localStorage.getItem(key)!==null)return read(key,[]);
  return seed(bank,previous);
 }
 function bind(bank,owner){
  const bound=ownerOf(bank);
  if(bound===owner||!owner)return;
  if(bound&&builtins.includes(bank)){
   // The unscoped keys are used by the original course pages and progress counters.
   save(prefix+'local:'+JSON.stringify([bound,bank]),snapshot(bank));
   const next=read(prefix+'local:'+JSON.stringify([owner,bank]),{values:{},last:null});
   save(bank,next.values);
   save(position(bank),next.last);
   save(favorites[bank],next.favorites||{});
   notify(bank);
  }else if(!bound){
   const old=queue('',bank);
   if(localStorage.getItem(old)!==null){
    save(queue(owner,bank),read(old,[]));
    localStorage.removeItem(old);
   }
  }else return;
  save(prefix+'owner:'+bank,owner);
 }
 function notify(bank){
  window.dispatchEvent(new CustomEvent('course-practice-updated',{detail:bank}));
  window.dispatchEvent(new StorageEvent('storage',{key:bank,newValue:localStorage.getItem(bank)}));
 }
 function change(bank,id,value,options={}){
  if(!validId(id))return;
  const owner=ownerOf(bank);
  const previous=snapshot(bank);
  const events=pending(owner,bank,previous);
  const before=fields(bank,previous.values[id]);
  const after=fields(bank,value);
  const changed={};
  for(const field of ['answer','wrong','fav']){
   if(!equal(before[field],after[field]))changed[field]=after[field];
  }
  if(options.clear){changed.answer=null;changed.wrong=false}
  if(options.answer)changed.answer=after.answer;
  if(options.wrong)changed.wrong=after.wrong;
  if(options.fav)changed.fav=after.fav;
  if(options.favorite!==undefined){
   delete changed.answer;delete changed.wrong;
   changed.fav=options.favorite;
  }
  if(Object.keys(changed).length){
   events.push(event(bank,id,'change',changed));
   save(queue(owner,bank),events);
   window.CourseSync?.practiceChanged();
  }
 }
 function visit(bank,id){
  if(!validId(id))return;
  const previous=snapshot(bank);
  if(previous.last===id)return;
  const owner=ownerOf(bank);
  const events=pending(owner,bank,previous);
  events.push(event(bank,id,'position',{}));
  save(queue(owner,bank),events);
  if(builtins.includes(bank))save(position(bank),id);
  window.CourseSync?.practiceChanged();
 }
 function reset(bank){
  const owner=ownerOf(bank);
  const events=pending(owner,bank,snapshot(bank));
  events.push(event(bank,'*','reset',{}));
  save(queue(owner,bank),events);
  localStorage.removeItem(position(bank));
  window.CourseSync?.practiceChanged();
 }
 function apply(banks,op){
  if(!op||!validId(op.question)||typeof op.bank!=='string'||!op.fields||
     !(builtins.includes(op.bank)||op.bank.startsWith('bank-run:')))throw Error('云端进度格式无效');
  const bank=banks[op.bank]??={rows:{},last:null,positionSet:false,reset:false};
  const fields=op.fields,legacy=op.kind==='legacy';
  if(op.kind==='reset'){
   bank.reset=true;bank.last=null;bank.positionSet=true;
   for(const row of Object.values(bank.rows)){
    row.answer=null;row.wrong=false;row.answerSet=true;row.wrongSet=true;
   }
   return;
  }
  if(op.kind==='position'||(legacy&&fields.position)){
   if(!legacy||!bank.positionSet){bank.last=op.question;bank.positionSet=true}
   return;
  }
  if(op.kind!=='change'&&!legacy)throw Error('未知的进度操作');
  const row=bank.rows[op.question]??={};
  for(const field of ['answer','wrong','fav']){
   if(!own(fields,field))continue;
   const locked=field+'Set';
   if(legacy){
    if(row[locked]||(bank.reset&&field!=='fav'))continue;
    if(field==='answer'){
     const incoming=fields.answer;
     if(!row.answer||(!row.answer.done&&incoming?.done)||
        (row.answer===true&&incoming&&incoming!==true))row.answer=incoming;
    }else if(fields[field])row[field]=true;
   }else{
    row[field]=fields[field];row[locked]=true;
   }
  }
 }
 function project(bank,state,events){
  const projected={[bank]:state?JSON.parse(JSON.stringify(state)):undefined};
  for(const item of events)apply(projected,item);
  const result=projected[bank];
  if(!result)return;
  const previous=snapshot(bank),values={},stars={};
  for(const [id,row] of Object.entries(result.rows)){
   if(row.fav)stars[id]=1;
   const draft=previous.values[id]?.draft;
   const value=materialize(bank,row,draft);
   if(value!==undefined)values[id]=value;
  }
  if(!builtins.includes(bank)){
   for(const [id,value] of Object.entries(previous.values)){
    if(value?.draft&&!own(values,id)&&!result.rows[id]?.answerSet)values[id]={draft:value.draft};
   }
  }
  if(builtins.includes(bank)){
   save(position(bank),result.last);
   if(!equal(stars,previous.favorites)){
    save(favorites[bank],stars);
    window.dispatchEvent(new StorageEvent('storage',{key:favorites[bank]}));
   }
  }
  else if(result.last)values.last=result.last;
  if(!equal(values,read(bank,{}))||previous.last!==result.last){
   save(bank,values);notify(bank);
  }
 }
 function batch(queues){
  const events=[];
  let bytes=0;
  for(const list of queues){
   for(const item of list){
    const size=new Blob([JSON.stringify(item)]).size;
    if(size>1800000)throw Error('单题作答过长，已保存在本机');
    if(events.length>=100||bytes+size>3200000)return events;
    bytes+=size;events.push(item);
   }
  }
  return events;
 }
 async function sync(owner,records,send){
  const banks=[...builtins,...records.filter(r=>r.owner===owner&&!r.deleted&&!r.aliasOf&&!r.dirty).map(r=>'bank-run:'+r.id)];
  const keys=banks.map(bank=>{
   bind(bank,owner);
   if(ownerOf(bank)!==owner)return null;
   const key=queue(owner,bank);
   if(localStorage.getItem(key)===null)save(key,seed(bank,snapshot(bank)));
   return key;
  });
  const state=await journal(owner)||empty();
  // A process can exit after the cursor is saved but before the outbox is trimmed.
  function acknowledge(ids){
   if(!ids?.length)return;
   const received=new Set(ids);
   for(const key of keys){
    if(!key)continue;
    const list=read(key,[]),remaining=list.filter(item=>!received.has(item.id));
    if(remaining.length!==list.length)save(key,remaining);
   }
  }
  acknowledge(state.received);
  let more=true;
  while(more){
   const events=batch(keys.filter(Boolean).map(key=>read(key,[])));
   const reply=await send({after:state.cursor,events});
   if(currentOwner()!==owner||!read('course-account-sync-v1',{}).enabled)throw Error('账号或同步状态已变更');
   if(reply?.version!==1||!Number.isSafeInteger(reply.cursor)||reply.cursor<state.cursor||
     !Array.isArray(reply.events)||typeof reply.more!=='boolean'||
     (reply.cursor===state.cursor&&(reply.more||reply.events.length)))throw Error('进度同步返回无效');
   if(reply.events.length){
    for(const item of reply.events)apply(state.banks,item);
    state.cursor=reply.cursor;
    state.received=reply.events.map(item=>item.id);
    await journal(owner,state);
    acknowledge(state.received);
   }else if(events.length){
    acknowledge(events.map(item=>item.id));
   }
   more=reply.more||keys.some(key=>key&&read(key,[]).length);
  }
  if(currentOwner()!==owner||!read('course-account-sync-v1',{}).enabled)return;
  for(let i=0;i<banks.length;i++){
   if(!keys[i])continue;
   const bank=banks[i];
   if(ownerOf(bank)===owner&&state.banks[bank])project(bank,state.banks[bank],read(keys[i],[]));
  }
 }
 // Backup restoration is an explicit local change, even when the book has
 // already been synced. Preserve the old snapshot until its operations are queued.
 function restore(key,raw){
  const bank=builtins.find(name=>favorites[name]===key)||key;
  if(!builtins.includes(bank)&&!bank.startsWith('bank-run:'))return;
  const before=snapshot(bank),after=JSON.parse(raw);
  const owner=ownerOf(bank),events=pending(owner,bank,before);
  const stars=key!==bank;
  const original=stars?before.favorites:before.values;
  for(const id of new Set([...Object.keys(original),...Object.keys(after)])){
   if(!validId(id)||id==='last'||equal(original[id],after[id]))continue;
   const value=stars?{fav:!!after[id]}:fields(bank,after[id]);
   if(!stars&&builtins.includes(bank))delete value.fav;
   events.push(event(bank,id,'change',value));
  }
  if(!stars&&validId(after.last)&&before.last!==after.last)events.push(event(bank,after.last,'position',{}));
  save(queue(owner,bank),events);
  window.CourseSync?.practiceChanged();
 }
 function favorite(key,id,flag){
  const bank=builtins.find(name=>favorites[name]===key);
  if(bank)change(bank,id,null,{favorite:flag});
 }
 function activate(owner){
  if(owner)for(const bank of builtins)bind(bank,owner);
 }
 window.CoursePractice={sync,activate,change,visit,reset,favorite,restore,last:bank=>snapshot(bank).last};
 activate(currentOwner());
})();

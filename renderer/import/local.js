'use strict';
(()=>{
const $=s=>document.querySelector(s),root=$('#local')||$('#library'),query=new URLSearchParams(location.search);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>crypto.getRandomValues(new Uint32Array(4)).join('-');
const bankReplies=new Map();
window.bankReply=(id,error,body)=>{
 const fn=bankReplies.get(id);
 if(fn){bankReplies.delete(id);fn(error,body);return}
 if(id==='export'||id==='output')notify(error);
};
if(window.BankFiles?.onReply)BankFiles.onReply((id,error,body)=>window.bankReply?.(id,error,body));
function callBankAsync(method,url){
 const fn=window.BankFiles?.[method];
 if(typeof fn!=='function')return Promise.reject(Error('当前版本暂不支持该操作'));
 if(fn.length===1)return Promise.resolve(fn(url));
 return new Promise((resolve,reject)=>{
   const reqId=uid();
   bankReplies.set(reqId,(error,body)=>error?reject(Error(error)):resolve(body));
   fn.call(window.BankFiles,reqId,url);
 });
}
function readWebHtml(url){return callBankAsync('readPage',url)}
function readWebImage(url){return callBankAsync('readImage',url)}
function captureWebHtml(url){return callBankAsync('capturePage',url)}
async function downloadWebImages(imageUrls,media,onProgress){
 const entries=Object.entries(imageUrls||{});
 if(!entries.length||typeof window.BankFiles?.readImage!=='function')return {ok:0,failed:entries.length};
 let done=0,ok=0,failed=0,cursor=0;
 const workers=Array.from({length:Math.min(4,entries.length)},async()=>{
   while(cursor<entries.length){
     const [tag,src]=entries[cursor++];
     try{
       const dataUrl=await readWebImage(src);
       if(isImageUrl(dataUrl)){media[tag]=dataUrl;ok++}else failed++;
     }catch{failed++}
     done++;onProgress?.(done,entries.length);
   }
 });
 await Promise.all(workers);
 return {ok,failed};
}
let db,book,progress,idx=0,view=[],session=[],attempts={},clearedInSession=new Set(),pointer=0,choices=[],redo=false,recite=false,shuffled=false,token='',source='',method='file';
const path=id=>'/local.html?id='+encodeURIComponent(id);
const key=id=>'bank-run:'+id;
const saved=id=>JSON.parse(localStorage.getItem(key(id))||'{}');
function notify(msg){
 const el=$('#notice');
 clearTimeout(el.dismissTimer);
 el.hidden=!msg;
 el.replaceChildren();
 if(!msg)return;
 el.textContent=msg;
 dismissible(el);
 el.scrollIntoView({block:'nearest'});
}
function dismissible(el){
 const close=document.createElement('button');
 close.type='button';
 close.setAttribute('aria-label','关闭提示');
 close.textContent='×';
 close.onclick=()=>{
   clearTimeout(el.dismissTimer);
   el.hidden=true;
   el.replaceChildren();
 };
 el.prepend(close);
 el.dismissTimer=setTimeout(close.onclick,10000);
}
function page(html,opts){
 root.innerHTML=html+'<p role="status" id="notice" hidden></p>';
 if(!opts||!opts.preserveScroll)scrollTo(0,0);
}
function data(action,...args){
 return new Promise((ok,fail)=>{
   const tx=db.transaction('books',action==='get'||action==='getAll'?'readonly':'readwrite');
   const req=tx.objectStore('books')[action](...args);
   tx.oncomplete=()=>ok(req.result);
   tx.onabort=()=>fail(Error('保存失败，请检查设备存储空间。'));
 })
}
function draftAccess(action,value){
 return new Promise((resolve,reject)=>{
   const open=indexedDB.open('course-import-drafts',1);
   open.onupgradeneeded=()=>open.result.createObjectStore('drafts',{keyPath:'key'});
   open.onerror=()=>reject(Error('识别预览暂存失败'));
   open.onsuccess=()=>{
     const storeDb=open.result,tx=storeDb.transaction('drafts',action==='get'?'readonly':'readwrite');
     const store=tx.objectStore('drafts');
     const request=action==='put'?store.put(value):action==='delete'?store.delete('pending'):store.get('pending');
     tx.oncomplete=()=>{storeDb.close();resolve(request.result);};
     tx.onabort=()=>{storeDb.close();reject(Error('识别预览暂存失败'));};
   };
 });
}
function saveRun(id,options){
 const bank=key(book.id);
 if(id)window.CoursePractice?.change(bank,id,progress[id],options);
 localStorage.setItem(bank,JSON.stringify(progress));
}
const count=(b,p,flag)=>b.items.filter(q=>p[q.id]?.[flag]).length;
// CoursePocket: only the local application can select a bank to transfer.
const pocket=window.CoursePocket;
const desktopImport=!!window.FojiaoCache||!!window.BankFiles?.screenshot;
function transferDialog(title,message,button,action) {
 const dialog=document.createElement('dialog');
 dialog.style.cssText='box-sizing:border-box;width:min(92vw,430px);max-height:82vh;overflow:auto;border-radius:20px;border:1px solid var(--line);padding:22px;background:var(--paper);color:var(--ink);font:inherit;box-shadow:0 18px 72px #0003';
 dialog.innerHTML='<strong style="font-size:1.12em"></strong><p style="font-size:.91em;line-height:1.65;overflow-wrap:anywhere"></p><div></div><div style="display:flex;gap:10px;margin-top:14px"><button type="button">取消</button><button type="button"></button></div>';
 dialog.querySelector('strong').textContent=title;
 dialog.querySelector('p').textContent=message;
 const [cancel,ok]=dialog.querySelectorAll('button');
 for(const b of [cancel,ok]) b.style.cssText='flex:1;min-height:42px;cursor:pointer;background:transparent;border:1px solid var(--line);border-radius:12px;color:inherit;font:inherit';
 ok.style.background='var(--brand)';ok.style.color='var(--on-brand,white)';ok.textContent=button;
 dialog.addEventListener('close',()=>dialog.remove());
 cancel.onclick=()=>dialog.close();
 ok.onclick=async()=>{ok.disabled=true;try{await action(dialog);dialog.close()}catch(e){dialog.querySelector('p').textContent=e.message;ok.disabled=false}};
 document.body.append(dialog);dialog.showModal();return dialog;
}
function transferCopy(source) {
 if(!source||!Array.isArray(source.items)||!source.items.length)throw Error('题库为空，无法传输。');
 if(source.items.length>5000)throw Error('单库最多 5000 题，请拆分后传输。');
 const media=source.media||{},supported=['单选题','多选题','判断题','填空题','问答题','简答题','名词解释','论述题'];
 if(typeof media!=='object'||Array.isArray(media)||Object.values(media).some(v=>typeof v!=='string'||!/^data:image\/(?:png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=\s]+$/i.test(v)))throw Error('题库包含不支持的图片格式。');
 const ids=new Set();
 const items=source.items.map((q,i)=>{
   const type=q.type,stem=String(q.stem||'').trim(),objective=supported.slice(0,3).includes(type);
   if(!supported.includes(type)||!stem)throw Error('第 '+(i+1)+' 题缺少题干或题型无效。');
   const opts=type==='判断题'?['对','错']:objective?q.options:[];
   if(!Array.isArray(opts)||opts.length>14||opts.some(x=>typeof x!=='string'))throw Error('第 '+(i+1)+' 题选项格式无效。');
   let answer=String(q.answer||'');
   if(objective){
     const invalid='第 '+(i+1)+' 题的客观题答案或选项需核对，请使用账号同步保留原题。';
     if(opts.length<2||opts.some(x=>!x.trim()))throw Error(invalid);
     answer=answer.trim().toUpperCase().replace(/[\s、，,；;]/g,'');
     if(type==='判断题'){
       if(/^(对|正确|是|T|TRUE|√|✓|✔|A)$/.test(answer))answer='对';
       else if(/^(错|错误|否|F|FALSE|×|✗|✘|X|B)$/.test(answer))answer='错';
       else throw Error(invalid);
     }else if(!answer||(type==='单选题'&&answer.length!==1)||new Set(answer).size!==answer.length||[...answer].some(c=>!'ABCDEFGHIJKLMN'.slice(0,opts.length).includes(c)))throw Error(invalid);
   }
   let id=typeof q.id==='string'&&q.id?q.id:uid();if(ids.has(id))id=uid();ids.add(id);
   const item={id,no:q.no??i+1,type,chapter:String(q.chapter||''),stem,options:opts,answer,note:String(q.note||'')};
   if(Array.isArray(q.blanks))item.blanks=q.blanks.map(String);
   for(const field of ['subtype','answerMode','answerParts','analysisPoints','answerRaw'])if(q[field]!=null)item[field]=q[field];
   if(q.importImage)item.importImage=String(q.importImage);
   if(q.check)item.check=typeof q.check==='string'?q.check:'待核对';
   return item;
 });
 const payload={format:'course-bank-1',title:String(source.title||'我的题库'),items,media};
 if(new Blob([JSON.stringify(payload)]).size>2*1024*1024)throw Error('手动传输最多 2 MB，请使用账号自动同步或拆分题库。');
 return payload;
}
function openPocket(source){
 try{pocket.open(source?JSON.stringify(transferCopy(source)):'')}catch(e){alert(e.message)}
}
async function selectUpload(){
 const books=await data('getAll');
 if(!books.length){alert('暂无本地题库，请先在题库页导入。');return}
 const unified=!!window.CourseSyncHost&&typeof window.CourseSync?.syncSelected==='function';
 const dialog=transferDialog('选择本地题库',unified?'通过当前登录账号同步完整题库，包含填空题、问答题、答案、解析和题图。':'仅传题目和解析，不含个人记录。登录后在云端确认上传。',unified?'同步到云端':'前往云题库',async()=>{
   const selected=books[select.selectedIndex];
   if(unified){
     dialog.querySelector('p').textContent='正在同步《'+selected.title+'》…';
     const result=await CourseSync.syncSelected(selected.id);
     alert('已同步《'+result.title+'》共 '+result.count+' 题至云端。');
   }else pocket.open(JSON.stringify(transferCopy(selected)));
 });
 const select=document.createElement('select');
 select.style.cssText='width:100%;background:var(--paper);color:inherit;border-radius:10px;border:1px solid var(--line);height:46px;font:inherit';
 books.forEach(b=>select.add(new Option(b.title+' · '+b.items.length+' 题')));
 dialog.querySelector('div').append(select);
}
if(pocket){
 window.addEventListener('course-pocket-result',e=>window.coursePocketResult(e.detail));
 window.coursePocketResult=function(raw){
   if(raw==='choose'){selectUpload().catch(e=>alert(e.message));return}
   try{
    const parsed=JSON.parse(raw);
    if(parsed.format!=='course-bank-1')throw Error('云端题库格式不兼容。');
    const copy=transferCopy(parsed);
    transferDialog('保存到本机','《'+copy.title+'》共 '+copy.items.length+' 题。将新建离线副本，保留已有题库。云端学习记录不会复制。','保存副本',async()=>{
      const id=uid(),items=copy.items.map(q=>({...q,id:uid()}));
      const downloaded={id,title:copy.title,items,media:copy.media||{},updated:Date.now(),importWarnings:[]};
      if(window.CourseSync)await CourseSync.write(downloaded);else await data('add',downloaded);
      location.assign(path(id));
    });
   }catch(e){alert(e.message)}
 };
}
function buildCloudEntry(){
 if(window.CourseSyncHost||!pocket||location.pathname!=='/bank.html')return;
 const side=document.querySelector('.d-page-head-side');
 const card=document.createElement('button');card.id='pocket-cloud';card.type='button';
 if(side){
   if(document.getElementById('pocket-cloud'))return;
   card.className='d-btn';card.textContent='云题库';side.prepend(card);
 }else{
   card.style.cssText='display:flex;align-items:center;text-align:left;gap:12px;cursor:pointer;width:100%;color:var(--brand);background:var(--paper);padding:14px 16px;border:1px solid var(--line);border-radius:16px;margin:12px 0 0;font:inherit';
   card.innerHTML='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="M6 18a4.5 4.5 0 0 1-.4-9 6.6 6.6 0 0 1 12.8 1A4 4 0 0 1 18 18M12 21V11m-4 4 4-4 4 4"/></svg><span style="flex:1"><strong>云题库</strong><small style="display:block">同一邮箱，跨设备练习</small></span><span>›</span>';
   root.prepend(card);
 }
 card.onclick=()=>openPocket(null);
}

function syncBadge(id){
 return window.CourseSyncHost?'<span class="bank-sync-state" data-sync-book="'+esc(id)+'"></span>':'';
}
const BANK_META_KEY='course-bank-progress-meta-v1';
const BUILTIN_BANKS={
 physiology:{key:'physiology-question-bank-v2',total:3515},
 medpsych:{key:'medpsych-bank-v1',total:346},
 genetics:{key:'genetics-site-bank-v1',total:407}
};
const discoveringBanks=new Set();
function readBankMeta(){
 try{
   const parsed=JSON.parse(localStorage.getItem(BANK_META_KEY)||'{}');
   return parsed&&typeof parsed==='object'?parsed:{};
 }catch{return {}}
}
function saveBankMeta(slug,entry){
 if(!slug||!entry||!(entry.total>0))return;
 try{
   const all=readBankMeta();
   all[slug]={key:entry.key||all[slug]?.key||'',total:Number(entry.total)||0,done:Number(entry.done)||0,updatedAt:Date.now()};
   localStorage.setItem(BANK_META_KEY,JSON.stringify(all));
 }catch{}
}
function countBuiltinDone(storageKey,total){
 if(!storageKey)return 0;
 try{
   const raw=JSON.parse(localStorage.getItem(storageKey)||'{}');
   if(!raw||typeof raw!=='object')return 0;
   return Math.min(total,Object.values(raw).filter(Boolean).length);
 }catch{return 0}
}
function resolveBuiltinProgress(slug,el){
 const meta=readBankMeta()[slug];
 const fallback=BUILTIN_BANKS[slug];
 const key=el?.dataset?.bankKey||meta?.key||fallback?.key||'';
 if(meta&&meta.scoped&&typeof meta.total==='number'&&meta.total>=0){
   const total=Math.max(0,Number(meta.total)||0);
   const done=Math.min(total,Math.max(0,Number(meta.done)||0));
   return {key,done,total};
 }
 const attrTotal=Number(el?.dataset?.bankTotal)||0;
 const total=meta?.total>0?meta.total:(attrTotal>0?attrTotal:(fallback?.total||0));
 if(!(total>0))return null;
 const done=key?countBuiltinDone(key,total):Math.min(total,Math.max(0,Number(meta?.done)||0));
 return {key,done,total};
}
async function discoverBuiltinBank(slug,href){
 if(!slug||!href||discoveringBanks.has(slug))return;
 discoveringBanks.add(slug);
 try{
   const res=await fetch(href,{cache:'no-cache'});
   if(!res.ok)return;
   const html=await res.text();
   const keyMatch=html.match(/data-bank-key="([^"]+)"/)||html.match(/progressKey\s*=\s*['"]([^'"]+)['"]/)||html.match(/const\s+key\s*=\s*['"]([^'"]+)['"]/);
   const key=keyMatch?keyMatch[1]:'';
   let total=0;
   const totalAttr=html.match(/data-bank-total="(\d+)"/);
   if(totalAttr)total=Number(totalAttr[1])||0;
   if(!total){
     const jsonMatch=html.match(/id="(?:question-data|data)"[^>]*>([\s\S]*?)<\/script>/);
     if(jsonMatch){
       try{const parsed=JSON.parse(jsonMatch[1]);if(Array.isArray(parsed))total=parsed.length;}catch{}
     }
   }
   if(total>0){
     saveBankMeta(slug,{key,total,done:countBuiltinDone(key,total)});
     renderBuiltinProgress();
   }
 }catch{}
}
function progressInfo(done,total){
 const safeTotal=Math.max(0,Number(total)||0);
 const safeDone=Math.min(safeTotal,Math.max(0,Number(done)||0));
 const ratio=safeTotal>0?safeDone/safeTotal:0;
 let label;
 if(safeDone===0||safeTotal===0)label='0%';
 else if(safeDone>=safeTotal)label='100%';
 else if(ratio<0.01)label='<1%';
 else label=Math.min(99,Math.round(ratio*100))+'%';
 const visual=safeDone>0?Math.max(0.03,ratio):0;
 return {done:safeDone,total:safeTotal,ratio,visual,label,complete:safeTotal>0&&safeDone>=safeTotal};
}
function pieMarkup(done,total){
 const info=progressInfo(done,total);
 const dash=(info.visual*32.987).toFixed(2);
 const title='已完成 '+info.done+' / '+info.total+' 题（'+info.label+'）';
 return '<span class="bank-pie'+(info.complete?' is-complete':info.done>0?' has-progress':'')+'" title="'+esc(title)+'" aria-label="'+esc(title)+'">'+
   '<svg class="bank-pie-chart" viewBox="0 0 24 24" aria-hidden="true">'+
   '<circle class="bank-pie-bg" cx="12" cy="12" r="10.5"/>'+
   (info.visual>0?'<circle class="bank-pie-slice" cx="12" cy="12" r="5.25" stroke-width="10.5" transform="rotate(-90 12 12)" stroke-dasharray="'+dash+' 32.99"/>':'')+
   '<circle class="bank-pie-ring" cx="12" cy="12" r="10.5"/>'+
   '</svg><span class="bank-pie-pct">'+info.label+'</span></span>';
}
function mountPie(container,done,total){
 const existing=container.querySelector(':scope > .bank-pie');
 const wrap=document.createElement('span');
 wrap.innerHTML=pieMarkup(done,total);
 const next=wrap.firstElementChild;
 if(existing)existing.replaceWith(next);
 else container.append(next);
}
function renderBuiltinProgress(){
 if(location.pathname!=='/bank.html')return;
 for(const link of document.querySelectorAll('.course-choices a.tile')){
   const slug=link.dataset.bankProgress||link.pathname.split('/')[1];
   if(!slug)continue;
   const stat=resolveBuiltinProgress(slug,link);
   if(stat){
     link.classList.add('has-pie');
     mountPie(link,stat.done,stat.total);
   }else{
     discoverBuiltinBank(slug,link.href);
   }
 }
 const cards=new Set([
   ...document.querySelectorAll('.d-hub-card[data-bank-progress]'),
   ...document.querySelectorAll('section[aria-labelledby="builtin-banks-title"] .d-hub-card')
 ]);
 for(const card of cards){
   const primaryLink=card.querySelector('.d-hub-foot a[href], a[href]');
   const slug=card.dataset.bankProgress||(primaryLink?new URL(primaryLink.href,location.href).pathname.split('/')[1]:'');
   const top=card.querySelector('.d-hub-card-top');
   if(!slug||!top)continue;
   const stat=resolveBuiltinProgress(slug,card);
   if(stat){
     mountPie(top,stat.done,stat.total);
   }else if(primaryLink){
     discoverBuiltinBank(slug,primaryLink.href);
   }
 }
}
async function refreshSyncBadges(){
 if(!window.CourseSyncHost||!window.CourseSync)return;
 const states=await CourseSync.statuses(),account=CourseSync.account();
 for(const badge of document.querySelectorAll('[data-sync-book]')){
   const label=Object.hasOwn(states,badge.dataset.syncBook)?states[badge.dataset.syncBook]:(account.enabled?'待同步':'本机题库');
   badge.textContent=' · '+label;badge.dataset.state=label==='已同步'?'ready':label==='待同步'?'pending':'local';
 }
 const empty=document.querySelector('#unified-bank-empty');
 if(empty)empty.textContent=account.enabled&&account.status==='正在同步'?'正在获取云端题库…':account.enabled?'暂无题库，导入后自动同步。':'登录后，云端题库会自动出现在这里。';
}
async function home(){
 renderBuiltinProgress();
 const wrong=location.pathname==='/mistakes.html';
 let html=wrong?'':'<a class="import-btn" href="/local.html">＋　导入题库</a>';
 const loaded=await new Promise((resolve,reject)=>{
   const list=[];
   const tx=db.transaction('books','readonly');
   const cursor=tx.objectStore('books').openCursor();
   cursor.onsuccess=()=>{
     const row=cursor.result;
     if(!row)return;
     const {id,title,updated,items}=row.value;
     list.push({id,title,updated,items:items.map(q=>({id:q.id}))});
     row.continue();
   };
   tx.oncomplete=()=>resolve(list);
   tx.onabort=()=>reject(Error('无法读取本地题库。'));
 });
 let cards='';
 for(const b of loaded.sort((a,b)=>b.updated-a.updated)){
   const p=saved(b.id),miss=count(b,p,'wrong'),doneN=count(b,p,'done');
   if(wrong&&!miss)continue;
   if(wrong){
     cards+='<a class="book" href="'+path(b.id)+'&wrong=1"><strong>'+esc(b.title)+'</strong><small>'+miss+' 道错题</small></a>';
   }else{
     cards+='<a class="book has-pie" href="'+path(b.id)+'"><span class="book-main"><strong>'+esc(b.title)+'</strong><small>完成 '+doneN+' / '+b.items.length+'　错题 '+miss+syncBadge(b.id)+'</small></span>'+pieMarkup(doneN,b.items.length)+'</a>';
   }
 }
 if(cards)html+=(root.closest('.d-local-section')?'':'<h2>'+(wrong?'自建题库错题':'我的题库')+'</h2>')+cards;
 else if(!wrong&&!root.closest('.d-local-section'))html+='<h2>我的题库</h2><p id="unified-bank-empty">暂无自建题库。</p>';
 root.innerHTML=html;buildCloudEntry();refreshSyncBadges().catch(()=>{});
}
const btn=(id,name,main=false)=>'<button type="button" id="'+id+'" class="'+(main?'primary':'')+'">'+name+'</button>';
const options=(list,value)=>list.map(t=>'<option'+(value===t?' selected':'')+'>'+esc(t)+'</option>').join('');
const back='<a class="back" href="/bank.html">‹ 题库首页</a>';
const input=(label,id,v='',rows=0)=>'<label>'+label+(rows?'<textarea id="'+id+'" rows="'+rows+'">'+esc(v)+'</textarea>':'<input id="'+id+'" value="'+esc(v)+'">')+'</label>';
let previousEdit='',aiMessage='';
const drafts=new Map();
function keepDraft(){
 if(!$('#preview'))return;
 const nodes=Array.from(root.childNodes);
 drafts.set(method,{nodes,y:scrollY});
}
function restoreDraft(m){
 const saved=drafts.get(m);
 if(!saved)return false;
 root.replaceChildren(...saved.nodes);
 $('#name').value=book.title||'';
 $('#models').resumeModel?.();
 $('#url')?.fojiaoResume?.();
 scrollTo(0,saved.y);
 return true;
}
window.resumeImport=()=>{
 if(typeof readAppearance==='function'){appearance=readAppearance();applyAppearance()}
};
function mountFojiaoUrl(){
 const native=window.FojiaoCache,field=$('#url'),name=$('#name'),action=$('#preview');
 const panel=document.createElement('div');
 panel.id='fjPanel';panel.hidden=true;
 panel.innerHTML='<p id="fjStatus" role="status">佛脚链接可以读取电脑微信已缓存的题库。</p>'+
  '<label>电脑微信已缓存的题库<select id="fjList"><option value="">请选择题库 ID</option></select></label>'+
  '<div class="row">'+btn('fjRefresh','刷新检测')+btn('fjRead','读取所选题库')+'</div>'+
  '<small>第一次使用分享短链接时，请在电脑微信内打开并加载题库，再确认对应 ID。关联仅保存在本机。</small>';
 field.closest('label').after(panel);
 const select=panel.querySelector('#fjList'),status=panel.querySelector('#fjStatus');
 const models=$('#models'),rules=models.parentElement.querySelector(':scope > details'),key='fojiao-link-cache-v1';
 let entries=[],base=new Map(),initialized=false,pending=null,busy=false,reading=false,lastList='',timer=null;
 function matches(){
   const value=field.value.trim().replace(/^\\#/,'#');
   return /^(?:#小程序:\/\/佛脚刷题\/|题库\s*ID\s*[:：]|\/?pages\/paper\?id=|weixin:\/\/dl\/business\/)/i.test(value)||/^[A-Za-z0-9_-]{1,128}$/.test(value);
 }
 function mappings(){
   try{const value=JSON.parse(localStorage.getItem(key)||'{}');return value&&typeof value==='object'?value:{}}catch{return {}}
 }
 function remembered(code){const links=mappings();return Object.hasOwn(links,code)&&typeof links[code]==='string'?links[code]:null}
 function update(text){if(status.isConnected)status.textContent=text}
 function stop(){if(timer!==null){clearInterval(timer);timer=null}}
 function start(){
   if(timer!==null)return;
   timer=setInterval(()=>{if(!field.isConnected){stop();return}if(matches())refresh()},2200);
 }
 async function refresh(){
   if(busy||!field.isConnected||reading||!matches())return;
   busy=true;
   try{
     const files=await native.list();
     if(!field.isConnected||!matches())return;
     const distinct=new Map();
     for(const file of files)if(!distinct.has(file.id))distinct.set(file.id,file);
     entries=[...distinct.values()];
     if(!initialized){base=new Map(entries.map(e=>[e.id,e.modified+'|'+e.size]));initialized=true}
     const changed=entries.filter(e=>base.get(e.id)!==e.modified+'|'+e.size);
     const prev=select.value;
     const signature=JSON.stringify(entries.map(e=>[e.id,e.modified,e.size]));
     if(lastList!==signature){
       lastList=signature;
       select.replaceChildren(new Option('请选择题库 ID',''));
       for(const e of entries){
         const fresh=changed.some(x=>x.id===e.id);
         select.add(new Option(e.id+' · '+new Date(e.modified).toLocaleString()+(fresh?' · 新写入/更新':''),e.id));
       }
     }
     if(pending?.kind==='id'&&distinct.has(pending.id)){if(select.value!==pending.id)select.value=pending.id}
     else if(prev&&distinct.has(prev)){if(select.value!==prev)select.value=prev}
     else if(pending?.kind==='share'&&changed.length===1){
       select.value=changed[0].id;
       update('检测到微信新写入题库 '+changed[0].id+'。核对后点“读取所选题库”。');
     }
   }catch(e){update(e.message||'无法读取佛脚缓存。')}
   finally{busy=false}
 }
 async function finish(id,entry,saveMapping){
   if(reading)return;
   reading=true;action.disabled=true;panel.querySelector('#fjRead').disabled=true;
   update('正在读取 '+id+' …');
   try{
     const result=await native.read(id,name.value.trim(),entry?{modified:entry.modified,size:entry.size}:null);
     if(!field.isConnected)return;
     if(saveMapping&&pending?.kind==='share'){
       const links=mappings();
       if(!Object.hasOwn(links,pending.share)||links[pending.share]===id||confirm('是否将此分享链接更新关联为 '+id+'？')){
         Object.defineProperty(links,pending.share,{value:id,writable:true,enumerable:true,configurable:true});
         localStorage.setItem(key,JSON.stringify(links));
       }
     }
     const summary=result.summary;
     book={title:result.title,media:{},importWarnings:[],items:result.items.map(q=>({...q,id:uid()})),source:result.source};
     aiMessage='已读取佛脚缓存 '+id+'，共 '+summary.count+' 题，缺答案 '+summary.missingAnswers+' 题，缺解析 '+summary.missingNotes+' 题。';
     try{await draftAccess('put',{key:'pending',book,aiMessage})}catch{}
     stop();previousEdit='';idx=0;editor();
   }catch(e){update(e.message||'题库读取失败。')}
   finally{reading=false;if(field.isConnected){action.disabled=false;panel.querySelector('#fjRead').disabled=false;refresh()}}
 }
 async function detect(){
   if(reading)return;
   try{
     const link=field.value,parsed=await native.parse(link);
     if(!field.isConnected||field.value!==link)return;
     pending=parsed;
     const id=parsed.kind==='id'?parsed.id:remembered(parsed.share);
     if(id){await finish(id,null,false);return}
     update('首次使用短链接：在电脑微信打开这份题库，加载题目后选择新出现或已缓存的题库 ID。');
     await refresh();
   }catch(e){update(e.message||'链接无法识别。')}
 }
 panel.querySelector('#fjRead').onclick=async()=>{
   if(!select.value){update('请先选择对应题库 ID。');return}
   if(!pending){try{pending=await native.parse(field.value)}catch(e){update(e.message);return}}
   if(pending.kind==='id'&&pending.id!==select.value){update('选择的题库与输入 ID 不一致。');return}
   if(pending.kind==='share'&&!confirm('确认这个分享链接对应题库 ID '+select.value+'？'))return;
   await finish(select.value,entries.find(e=>e.id===select.value),true);
 };
 panel.querySelector('#fjRefresh').onclick=()=>refresh();
 function toggle(){
   const active=matches();
   panel.hidden=!active;models.hidden=active;if(rules)rules.hidden=active;
   action.textContent=active?'读取题库':'解析并预览';
   if(active){start();refresh()}else{stop();pending=null;initialized=false;lastList='';base.clear()}
 }
 field.addEventListener('input',()=>{pending=null;select.value='';update('点击“读取题库”检测此链接。');toggle()});
 field.fojiaoResume=toggle;toggle();
 return {matches,detect};
}

function nextImageTag(media){let n=1;while(Object.hasOwn(media,'[图'+n+']'))n++;return '[图'+n+']'}
function isImageUrl(url){return typeof url==='string'&&/^data:image\/(?:jpeg|png|gif|webp);base64,[a-zA-Z0-9+/=\s]+$/i.test(url)}
// One shared course-bank-1 reader for single/multi-file JSON import. All
// question fields (answer, note, blanks, images and review flags) are retained.
function adoptJsonBook(obj,media){
 if(!obj||obj.format!=='course-bank-1'||!Array.isArray(obj.items))throw Error('请选择从课程随身练导出的题库。');
 if(obj.items.length>5000)throw Error('单个题库最多 5000 题。');
 const mapping={};
 for(const [key,url] of Object.entries(obj.media||{})){
   if(!/^\[图\d+\]$/.test(key)||!isImageUrl(url))continue;
   let target=key;
   if(Object.hasOwn(media,target)&&media[target]!==url)target=nextImageTag(media);
   if(!Object.hasOwn(media,target))media[target]=url;
   mapping[key]=target;
 }
 const items=obj.items.map((row,i)=>{
   const r=row&&typeof row==='object'?row:{};
   const rawType=clean(r.type);
   const type=types.includes(rawType)?rawType:inferQuestionType({...r,stem:clean(r.stem),options:Array.isArray(r.options)?r.options:[]});
   const item={no:r.no!=null?String(r.no):String(i+1),chapter:clean(r.chapter),type,stem:clean(r.stem),options:Array.isArray(r.options)?r.options.map(clean).slice(0,14):[],answer:clean(r.answer??''),note:clean(r.note??r.analysis??'')};
   if(Array.isArray(r.blanks))item.blanks=r.blanks.map(clean);
   if(typeof r.importImage==='string'){
     const refs=clean(r.importImage).split(/\s+/).filter(id=>/^\[图\d+\]$/.test(id));
     const mapped=refs.map(id=>mapping[id]||id).filter(id=>media[id]);
     if(mapped.length){item.importImage=mapped.join(' ');item.raw=[item.stem,...item.options,'原始图块：'+item.importImage].join('\n')}
   }
   if(typeof r.check==='string'&&r.check.trim())item.check=clean(r.check).slice(0,800);
   if(typeof r.raw==='string'&&r.raw.trim()&&!item.raw)item.raw=r.raw.slice(0,20000);
   for(const key of ['subtype','answerMode','answerParts','analysisPoints','answerRaw'])if(r[key]!=null)item[key]=r[key];
   return item;
 });
 return normalizeQuestions(items);
}
function attachVisionFigures(rawFigures,media){
 if(!Array.isArray(rawFigures)||!rawFigures.length)return [];
 return rawFigures.filter(isImageUrl).map(data=>{
   const id=nextImageTag(media);
   media[id]=data;
   return {id,data};
 });
}
function normalizeVisionTranscript(rawText){
 let s=String(rawText||'')
   .replace(/[Ａ-Ｈ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0xFEE0))
   .replace(/(^|\s)([A-H])．/gm,'$1$2. ')
   .replace(/([ \t]{2,}|\t)([B-H][.、)）]\s*)/g,'\n$2')
   .replace(/([^\n])\s+([B-H]\.\s+)/g,'$1\n$2');
 const CIRC='①②③④⑤⑥⑦⑧',LET='ABCDEFGH';
 const blocks=s.split(/\n{2,}/).map(block=>{
   if(/(?:^|\n)\s*[A-E][.、)）:：]/m.test(block))return block;
   const hits=block.match(/[①-⑧]/g)||[];
   if(hits.length<2||!block.includes('①')||!block.includes('②'))return block;
   let out=block;
   for(let i=0;i<CIRC.length;i++){
     out=out.replace(new RegExp('(?:^|\\s+)'+CIRC[i]+'\\s*','gm'),(_,off)=>off===0?LET[i]+'. ':'\n'+LET[i]+'. ');
   }
   return out;
 });
 return blocks.join('\n\n').replace(/\n{3,}/g,'\n\n').trim();
}
function refineVisionItems(items,rawVisionText){
 if(!Array.isArray(items)||!items.length)return;
 const tailLine=String(rawVisionText||'').split(/\r?\n/).map(v=>v.trim()).filter(Boolean).pop()||'';
 if(items.length>=2&&items.filter(q=>q.answer).length===1&&items[items.length-1].answer&&/^(?:参考|正确)?答案[：:\s]*[A-Ha-h对错√×]+[。.]?$/.test(tailLine)){
   items[items.length-1].answer='';
   items[items.length-1].check=['读图疑似补写答案已清除',items[items.length-1].check].filter(Boolean).join(' · ');
 }
 for(const q of items){
   if(q.options?.length>=2&&!q.answer&&q.stem){
     const maxCode=64+Math.min(8,q.options.length);
     const validAns=raw=>{
       const up=raw.toUpperCase().replace(/\s+/g,'');
       if(!up||up.length>q.options.length)return '';
       const uniq=[...new Set(up.split(''))].sort();
       return uniq.every(ch=>ch.charCodeAt(0)>=65&&ch.charCodeAt(0)<=maxCode)?uniq.join(''):'';
     };
     let extracted='';
     const nextStem=q.stem
       .replace(/([（(])\s*([A-Ha-h]{1,6})\s*([)）])/g,(m,l,ans,r)=>{
         const ok=!extracted&&validAns(ans);
         if(!ok)return m;
         extracted=ok;return l+' '+r;
       })
       .replace(/_{2,}\s*([A-Ha-h]{1,6})\s*_{2,}/g,(m,ans)=>{
         const ok=!extracted&&validAns(ans);
         if(!ok)return m;
         extracted=ok;return '______';
       });
     if(extracted){
       q.stem=clean(nextStem);
       q.answer=extracted;
       if(extracted.length>1&&q.type===types[0])q.type=types[1];
     }
   }
   if(q.answer&&!q.check)q.check='读图答案请核对';
 }
}
function isAutoPlaceholderTitle(title){
 const t=clean(title);
 return !t||/^(?:截图-\d+|wechat-\d+|image|img[_-]?\d+|批量导入题库|scan[_-]?\d+)$/i.test(t);
}
function importForm(){
 const template=JSON.parse(localStorage.getItem('import-format')||'{}');
 const hasCustomRule=!!(template.delim||template.marker);
 page(back+'<h1>导入题库</h1><div class="row tabs">'+['文件','网址','粘贴'].map((s,i)=>btn('via'+i,s,method===['file','url','paste'][i])).join('')+
 '</div><section class="pane">'+(method==='file'?'<div class="file-pick-wrap"><label class="pick" id="fileDrop">'+(desktopImport?'选择或拖入题库文件':'选择题库文件')+'<input type="file" id="file" '+(desktopImport?'multiple ':'')+'accept=".doc,.docx,.json,.txt,.pdf,application/pdf,image/*"></label><div class="file-pick-bar"><small>Word · PDF · 图片 · TXT · JSON'+(desktopImport?'（可多选）':'')+'</small>'+(desktopImport?'<button type="button" id="clipImage">粘贴剪贴板截图</button>':'')+'</div><small id="fileCount"></small><div id="pdfOptions" class="pdf-inline-bar" hidden><label>PDF 页码<input id="pages" placeholder="全部，如 1-5"></label><label><input type="checkbox" id="force"> 强制按图片扫描</label></div></div>':
 method==='url'?'<label>'+(window.FojiaoCache?'网址、公众号链接或分享链接':'公开网址或公众号文章链接')+'<input id="url" type="text" inputmode="url" placeholder="'+(window.FojiaoCache?'https://、微信公众号链接或分享链接':'https:// 公开网址或微信公众号文章链接')+'"></label><small id="wxUrlStatus" class="url-hint" hidden></small>':
 '<label>题目原文<textarea id="raw" rows="9" placeholder="1. 下列哪项正确？&#10;A. 选项一&#10;B. 选项二&#10;答案：A&#10;">'+esc(source)+'</textarea></label>')+
 '<div id="models"></div><label>题库名称<input id="name" value="'+esc(book.title)+'" placeholder="留空自动按文件名或题目内容命名"></label><details id="ruleDetails" class="compact-details"'+(hasCustomRule?' open':'')+'><summary>自定义分隔符与过滤规则（可选）</summary>'+(method==='url'?'<label class="inline-check"><input type="checkbox" id="webFilter" checked> 自动过滤网页导航和推广</label>':'')+'<div class="rule-grid">'+input('题目分隔符','delimiter',template.delim)+input('答案标记','marker',template.marker)+'</div><label class="inline-check"><input type="checkbox" id="remember" '+(hasCustomRule?'checked':'')+'> 记住这组规则</label></details>'+
 btn('preview','解析并预览',true)+'<small id="ocrBackendStatus" role="status"></small></section><footer id="privacy"><div id="privacyHead" class="privacy-head"><p class="privacy-summary">本地识别全程离线运行，题目与图片不上传第三方；启用云端服务或云题库同步时按所选平台传输。</p></div><details class="privacy-more"><summary>隐私、云端计费与使用声明</summary><section><h2>本地识别</h2><p>标准识别（PaddleOCR）在本机运行，自动选择可用计算设备。本地 Qwen 支持按需下载文字及视觉模型，也可选择自定义 GGUF 或本机 AI 服务。安装所需组件后可以离线识别本地 Word、TXT、PDF 与图片。未启用云端服务时，题目、图片和识别结果不会上传至模型服务商，未登录或暂停同步时，题库保存在本机。开启账号自动同步后，已保存的题库内容（含图片）将通过个人云题库在设备之间同步。导入网址、下载模型、检查更新和云端识别需联网。</p></section><section><h2>云端识别</h2><p>云端识别、复核和 AI 解析直连官方接口或所选自定义服务。经你确认后，应用会将相关文字、图片或所选 PDF 页面发送至所选服务平台。使用魔搭、OpenRouter 等平台时，平台可能将内容转交实际模型提供方。每轮复核都会重新发送材料，数据处理和计费以服务商公布的规则为准。</p></section><section><h2>特别声明</h2><p>请妥善保管设备、密钥和导出文件，上传前移除个人信息及其他敏感内容。仅使用有权处理的资料，遵守所在地法律法规及本校有关考试、学术诚信和资料保密的规定。不得在未获许可的考试中使用本应用，也不得擅自上传或传播保密试题。识别结果仅供学习参考，请对照原文核实。</p></section></details></footer>');
 aiMessage='';modelPanel.mount();recognitionAbout.mount(root);
 const fojiaoUrl=method==='url'&&window.FojiaoCache?mountFojiaoUrl():null;
 if(method==='url'&&$('#url')){
   const urlInput=$('#url'),wxStatus=$('#wxUrlStatus');
   const syncWx=()=>{
     const cleaned=normalizeImportUrl(urlInput.value);
     const isWx=isWeChatUrl(cleaned),isHttp=/^https:\/\/\S+$/i.test(cleaned);
     if(wxStatus){
       wxStatus.hidden=!isHttp||!!fojiaoUrl?.matches();
       wxStatus.classList.toggle('is-wx',isWx);
       wxStatus.textContent=isWx?'✓ 已识别微信公众号文章链接，点「解析并预览」将自动提取正文、隐藏答案与题图（遇验证自动弹出内置页面）。':'已识别网页链接；点「解析并预览」自动抓取，遇动态加载或验证页面将自动打开内置页面提取。';
     }
   };
   urlInput.addEventListener('input',syncWx);syncWx();
 }
 ['file','url','paste'].forEach((m,i)=>$('#via'+i).onclick=()=>{if(method===m)return;
   book.title=$('#name').value;keepDraft();method=m;
   if(!restoreDraft(m))importForm()});
 if($('#file')){
   const input=$('#file'),drop=$('#fileDrop');
   input.onchange=()=>{const files=[...input.files],f=files[0];$('#pdfOptions').hidden=!files.some(v=>/\.pdf$/i.test(v.name)||v.type==='application/pdf');$('#fileCount').textContent=files.length>1?'已选 '+files.length+' 个文件，将合并为一个题库':(f?'已选：'+f.name:'');if(f&&!$('#name').value&&!/^截图-\d+\.png$/i.test(f.name))$('#name').value=files.length>1?'批量导入题库':f.name.replace(/\.[^.]+$/,'');};
   function setFiles(files){const transfer=new DataTransfer();for(const file of files)transfer.items.add(file);input.files=transfer.files;input.dispatchEvent(new Event('change',{bubbles:true}));}
   drop.ondragover=e=>{e.preventDefault();drop.classList.add('is-dragging');};drop.ondragleave=()=>drop.classList.remove('is-dragging');drop.ondrop=e=>{e.preventDefault();drop.classList.remove('is-dragging');if(!input.disabled)setFiles(e.dataTransfer.files);};
    if($('#clipImage'))$('#clipImage').onclick=async()=>{if(input.disabled)return;try{const url=await BankFiles.screenshot();if(!url){notify('剪贴板没有图片。请先使用 Windows 截图工具或复制图片。');return;}const blob=await (await fetch(url)).blob();setFiles([new File([blob],'截图-'+Date.now()+'.png',{type:'image/png'})]);}catch(e){notify(e.message);}};
 }
 $('#preview').onclick=async()=>{
   if(fojiaoUrl?.matches()){await fojiaoUrl.detect();return;}
   keepDraft();const action=$('#preview');action.disabled=true;
   const controls=[...root.querySelectorAll('input,textarea,select,.tabs button,#models button')];
   const locked=controls.map(c=>c.disabled);controls.forEach(c=>c.disabled=true);action.textContent='正在识别…';
   let completed=false,usedLocalModel=false;
   try{
     let engine=modelPanel.selected(),vision=modelPanel.direct(),legacy=false,removed=0;
     usedLocalModel=engine>=0;
     const cloud=engine===-2;
     let explain=window.CloudImport?cloudPanel.explainPlan():null;
     let plan=window.CloudImport?cloudPanel.reviewPlan():null;
     const files=[...($('#file')?.files||[])],originalFile=files.length===1?files[0]:null,word=/\.docx?$/i.test(originalFile?.name||'');
     const deepUrlVision=method==='url'&&cloud&&cloudPanel.isDeepSeek()&&!!window.BankFiles?.capturePageImages;
     const isVis=f=>!!f&&(/\.(pdf|png|jpe?g|webp|bmp)$/i.test(f.name)||/^(image\/|application\/pdf)/.test(f.type));
     const visualFile=deepUrlVision||(files.length?files.some(isVis):false);
     // Obtain all cloud approvals while the user is still at the import screen.
     // No new confirmation blocks an already running background task.
     if(window.CloudImport)plan=cloudPanel.preflight(cloud&&!/\.json$/i.test(originalFile?.name||''),plan,visualFile);
     if(explain){
       if(confirm('AI 解析将向 '+explain.name+' 发送识别完成的题目、选项、答案及关联图片，可能收费。原答案保留。继续吗？'))explain.approved=true;
       else explain=null;
     }
     const pipeMode=cloud?(cloudPanel.isDeepSeek()?'deepseek':'cloud'):engine>=0?(visualFile?'local-vision':'local-text'):'ocr';
     importProgress.start(action,{mode:pipeMode,method,refine:engine>=0||cloud&&!visualFile&&!cloudPanel.isDeepSeek(),review:plan?.times||0,explain:!!explain});
     let reviewText='',chunks=[],importWarnings=[],localVisionUsed=false;
     const batchItems=[];
     let text='',title=clean($('#name').value),media={},items,ocr=false;
     const delim=$('#delimiter').value,marker=$('#marker').value;
     if($('#remember').checked)localStorage.setItem('import-format',JSON.stringify({delim,marker}));
     else localStorage.removeItem('import-format');
      if(method==='file'){
        const file=files[0];
        const maxFileMB=desktopImport?512:64;
        if(!file||files.some(f=>f.size>maxFileMB*1024*1024))throw Error('请选择每个不超过 '+maxFileMB+' MB 的文件。');
       if(files.length>1){
         const pieces=[];let count=0,stopped=false;
         const cancel=document.createElement('button');cancel.type='button';cancel.textContent='停止批量导入';cancel.onclick=()=>{stopped=true;cancel.disabled=true;if(cloud)cloudPanel.cancelPending?.();else if(engine>=0)LocalQwen.stopModel();};action.after(cancel);
         const directBatch=vision||cloud&&files.every(isVis);
         const remote=cloud&&directBatch?cloudPanel.begin(true,plan):null;
         const deep=remote&&cloudPanel.isDeepSeek()?cloudPanel.newDeepState():null;
         importProgress.complete('prepare');
         try{for(const f of files){if(stopped)break;let value='',images={};
           const guard=msg=>{if(stopped||!action.isConnected)throw Error('已停止导入');if(msg)importProgress.setStage('recognition',f.name+' · '+msg);};
           importProgress.setStage('recognition','正在处理 '+(count+1)+'/'+files.length+'：'+f.name);
           try{
             if(/\.doc$/i.test(f.name))({text:value,media:images}=await legacyWord(f));
             else if(/\.docx$/i.test(f.name))({text:value,media:images}=await docx(f));
             else if(/\.txt$/i.test(f.name))value=await f.text();
              else if(/\.json$/i.test(f.name)){const obj=JSON.parse(await f.text());batchItems.push(...adoptJsonBook(obj,media));}
             else if(isVis(f)){
               const pages=await readDocument(f,guard,$('#pages').value,$('#force').checked,directBatch?async(tile,meta)=>{
                 if(remote){const result=await cloudPanel.readTile(remote,tile,()=>!stopped,media,deep,meta);chunks.push(...result);return result.join('\n');}
                 localVisionUsed=true;
                 const figs=attachVisionFigures(meta?.figures,media);
                 return modelPanel.readTile(tile,engine,{...meta,figures:figs});
               }:null,!!remote,(done,total)=>importProgress.report('recognition',(count+done/Math.max(1,total))/files.length,1));
               value=medical.stitch(pages);ocr=ocr||pages.some(p=>p.ocr);
             }else throw Error('不支持此文件格式');
              const names={};for(const [key,url] of Object.entries(images)){const next=nextImageTag(media);names[key]=next;media[next]=url;}
             pieces.push(value.replace(/\[图\d+\]/g,key=>names[key]||key));
           }catch(error){importWarnings.push(f.name+'：'+error.message);if(stopped)break;}
           count++;importProgress.report('recognition',count,files.length);
         }}finally{cancel.remove();}
         if(deep?.pending){const result=cloudPanel.flushImagePending(deep,media);if(result)chunks.push(result);}
         vision=!!remote||localVisionUsed;text=pieces.join('\n\n');if(stopped)importWarnings.push('批量导入已停止，保留已处理内容。');
       }else{
       importProgress.setStage('prepare','正在解析文件：'+file.name);
       if(/\.doc$/i.test(file.name)){importProgress.complete('prepare');importProgress.setStage('recognition','提取 Word 文档文字…');({text,media}=await legacyWord(file));legacy=true}
       else if(/\.docx$/i.test(file.name)){importProgress.complete('prepare');importProgress.setStage('recognition','提取 Word 文档文字与配图…');({text,media}=await docx(file));}
        else if(/\.json$/i.test(file.name)){
          importProgress.complete('prepare');importProgress.setStage('recognition','读取题库 JSON…');
          const obj=JSON.parse(await file.text());
          if(!title||title===file.name.replace(/\.[^.]+$/,''))title=clean(obj.title);
          items=adoptJsonBook(obj,media);
       }else if(/\.txt$/i.test(file.name)){importProgress.complete('prepare');importProgress.setStage('recognition','读取纯文本…');text=await file.text();}
       else if(isVis(file)){
         let pages,stopped=false,cancel;
         if(cloud)vision=true;
         const remote=cloud&&vision?cloudPanel.begin(true,plan):null;
         const deepState=remote&&cloudPanel.isDeepSeek()?cloudPanel.newDeepState():null;
         importProgress.complete('prepare');
         if(vision&&!remote)importProgress.setStage('recognition','准备本地多模态模型 '+modelPanel.nameOf(engine)+'…');
         cancel=document.createElement('button');cancel.type='button';cancel.textContent='停止识别';
         cancel.onclick=()=>{stopped=true;cancel.disabled=true;cancel.textContent='正在停止';if(remote)cloudPanel.cancelPending?.();else if(vision)LocalQwen.stopModel();};action.after(cancel);
         try{
           pages=await readDocument(file,msg=>{if(stopped||!action.isConnected)throw Error('已停止读图');if(msg)importProgress.setStage('recognition',msg);},$('#pages').value,!cloud&&$('#force').checked,vision?async (tile,meta)=>{
             if(remote){
               try{
                 const result=await cloudPanel.readTile(remote,tile,()=>!stopped&&action.isConnected,media,deepState,meta);
                 if(stopped)throw Error('已停止读图');
                 chunks.push(...result);if(deepState?.fatal){stopped=true;throw Error(deepState.fatal);}return result.join('\n');
               }catch(error){
                 if(stopped||!action.isConnected)throw error;
                 if(cloudPanel.cloudError(error)){if(!chunks.length)throw error;stopped=true;importWarnings.push('后续图片未处理：'+error.message);throw error;}
                 importWarnings.push('图片分块识别失败：'+error.message);return '';
               }
             }
             localVisionUsed=true;
             const figs=attachVisionFigures(meta?.figures,media);
             return await modelPanel.readTile(tile,engine,{...meta,figures:figs});
           }:null,!!remote,(done,total)=>importProgress.report('recognition',done,total));
         }catch(error){
           if(!remote||!chunks.length)throw error;
           importWarnings.push('图片识别提前停止：'+error.message);pages=[];
         }finally{cancel.remove();}
         if(deepState?.pending){const draft=cloudPanel.flushImagePending(deepState,media);if(draft)chunks.push(draft);}
         ocr=pages.some(p=>p.ocr);
         if(!ocr&&vision&&!remote){vision=false;localVisionUsed=false;}
         text=remote?'':medical.stitch(pages);
       }else throw Error('不支持此文件，请选择 Word (.doc / .docx)、PDF、图片、TXT 或题库 JSON。')
       }
     }else if(method==='url'){
       const url=normalizeImportUrl($('#url').value);
       if(!/^https:\/\/\S+$/i.test(url))throw Error('请输入公开的 https:// 网址或微信公众号文章链接。');
       const statusEl=$('#ocrBackendStatus');
       let handledByDeepVision=false;
       if(cloud&&cloudPanel.isDeepSeek()&&window.BankFiles?.capturePageImages){
         importProgress.setStage('prepare','正在后台静默渲染网页…');
         if(statusEl)statusEl.textContent='正在后台静默渲染网页并切分高清图块…';
         let cap=null;
         try{cap=await window.BankFiles.capturePageImages(url);}catch{cap=null;}
         if(cap?.needsVerify&&!window.BankFiles?.capturePage){
           throw Error('该网页触发了安全或人机验证，无法静默识别。请复制网页正文后切换到「粘贴」导入。');
         }
         if(!cap?.needsVerify&&cap?.tiles?.length){
           handledByDeepVision=true;
           if(!title&&cap.title)title=cap.title;
           vision=true;
           cloudPanel.begin(true,plan);
           let stopped=false;
           importProgress.complete('prepare');
           importProgress.setStage('recognition','DeepSeek 多模态并发识别 0 / '+cap.tiles.length+' 块');
           const cancel=document.createElement('button');cancel.type='button';cancel.textContent='停止识别';
           cancel.onclick=()=>{stopped=true;cancel.disabled=true;cancel.textContent='正在停止';cloudPanel.cancelPending?.();};
           action.after(cancel);
           try{
             if(statusEl)statusEl.textContent='DeepSeek 多模态正在 3 路并发识别（共 '+cap.tiles.length+' 块）…';
             const batch=await cloudPanel.readImageBatch(cap.tiles,()=>!stopped&&action.isConnected,media,(done,total)=>{
               importProgress.setStage('recognition','DeepSeek 多模态并发识别 '+done+' / '+total+' 块');
               importProgress.report('recognition',done,total);
             },3);
             chunks.push(...batch.chunks);
             importWarnings.push(...batch.warnings);
           }catch(error){
             if(!chunks.length)throw error;
             importWarnings.push('网页多模态识别提前停止：'+error.message);
           }finally{
             cancel.remove();
             if(statusEl)statusEl.textContent='';
           }
           text='';
         }
       }
       if(!handledByDeepVision){
         importProgress.setStage('prepare','正在获取网页正文…');
         let rawHtml='',web=null;
         try{
           rawHtml=await readWebHtml(url);
           web=extractWebPage(rawHtml,url);
         }catch(fetchErr){
           if(!window.BankFiles?.capturePage)throw fetchErr;
           web={needsCapture:true};
         }
         if(web.needsCapture&&window.BankFiles?.capturePage){
           importProgress.setStage('prepare','请在弹出的内置页面等待加载/完成验证后点「提取本页题目」…');
           if(statusEl)statusEl.textContent='已自动打开内置网页采集窗口，待正文显示后点顶部「提取本页题目」即可…';
           rawHtml=await captureWebHtml(url);
           if(statusEl)statusEl.textContent='';
           web=extractWebPage(rawHtml,url);
         }
         if(web.needsCapture)throw Error('未能从该页面提取到有效正文，请确认页面已加载完成，或复制正文切换到「粘贴」导入。');
         if(!title&&web.title)title=web.title;
         const imgTotal=Object.keys(web.imageUrls).length;
         if(imgTotal){
           importProgress.setStage('prepare','正在下载网页题图 0 / '+imgTotal+' …');
           const dl=await downloadWebImages(web.imageUrls,media,(d,t)=>{
             importProgress.setStage('prepare','正在下载网页题图 '+d+' / '+t+' …');
             if(statusEl)statusEl.textContent='正在下载网页题图 '+d+' / '+t+' …';
           });
           if(dl.failed)importWarnings.push('网页有 '+dl.failed+' 张图片未能下载，请在预览页核对。');
           if(statusEl)statusEl.textContent='';
         }
         importProgress.complete('prepare');
         const plainBody=clean(web.text.replace(/\[图\d+\]/g,''));
         const downloadedTags=Object.keys(media);
         const hasQuestionCue=/(?:^|\n)\s*(?:\d+[.、．)）]|第\s*\d+\s*题|[A-E][.、．)）:：]|答案[：:])/m.test(plainBody);
         const imageOnlyWeb=downloadedTags.length&&(plainBody.length<30||(downloadedTags.length>=2&&plainBody.length<400&&!hasQuestionCue));
         if(imageOnlyWeb){
           // Pure-image / 小绿书 WeChat quiz post -> pipe downloaded images through existing OCR/Vision
           if(engine>=0&&!modelPanel.visionReady(engine))throw Error('此网页为纯图片题目，请先下载对应的视觉组件，或切回标准识别。');
           const imgFiles=[];
           for(let i=0;i<downloadedTags.length;i++){
             const blob=await (await fetch(media[downloadedTags[i]])).blob();
             imgFiles.push(new File([blob],'wechat-'+(i+1)+'.png',{type:blob.type||'image/png'}));
           }
           const pieces=[];let doneImgs=0;
           const directBatch=vision||cloud||engine>=0;
           const remote=cloud?cloudPanel.begin(true,plan):null;
           const deep=remote&&cloudPanel.isDeepSeek()?cloudPanel.newDeepState():null;
           for(const imgFile of imgFiles){
             const pages=await readDocument(imgFile,msg=>{if(!action.isConnected)throw Error('已停止识别');if(msg)importProgress.setStage('recognition','网页图片 '+(doneImgs+1)+'/'+imgFiles.length+' · '+msg);},'',true,directBatch?async(tile,meta)=>{
               if(remote){const r=await cloudPanel.readTile(remote,tile,()=>action.isConnected,media,deep,meta);chunks.push(...r);return r.join('\n')}
               localVisionUsed=true;
               const figs=attachVisionFigures(meta?.figures,media);
               return modelPanel.readTile(tile,engine,{...meta,figures:figs});
             }:null,!!remote,(d,t)=>importProgress.report('recognition',doneImgs+d/Math.max(1,t),imgFiles.length));
             pieces.push(medical.stitch(pages));ocr=ocr||pages.some(p=>p.ocr);
             doneImgs++;importProgress.report('recognition',doneImgs,imgFiles.length);
           }
           if(deep?.pending){const r=cloudPanel.flushImagePending(deep,media);if(r)chunks.push(r)}
           vision=!!remote||localVisionUsed;
           text=remote?'':pieces.join('\n\n');
         }else{
           importProgress.setStage('recognition','提取网页正文完成');
           importProgress.complete('recognition');
           text=web.text;
         }
         if(web.isWeChat&&$('#webFilter'))$('#webFilter').dataset.skipWechat='1';
       }
     }else{
       importProgress.complete('prepare');
       importProgress.setStage('recognition','读取粘贴文本…');
       text=$('#raw').value;
     }
     if(!action.isConnected)return;
     importProgress.complete('prepare');
     importProgress.complete('recognition');
     importProgress.setStage('structure','本地分题与版式质检…');
     if(!items&&batchItems.length&&!text.trim())items=batchItems;
     if(!items){
       if(localVisionUsed)text=normalizeVisionTranscript(text);
       source=text;
       if(method==='url'&&$('#webFilter')?.checked&&$('#webFilter').dataset.skipWechat!=='1'){
         const filtered=filterWeb(text);text=filtered.text;removed=filtered.removed;
       }
       if($('#webFilter'))delete $('#webFilter').dataset.skipWechat;
       if(!cloud&&delim)text=text.split(delim).map(clean).filter(Boolean).map((v,i)=>(i+1)+'. '+v).join('\n');
       if(!cloud&&marker)text=text.split(marker).join('\n答案：');
       if(!cloud){
         try{text=await boundaries.split(text)}
         catch{notify('分题模型不可用，已切换到规则识别。')}
       }
       reviewText=text;
       const markedAnswers=new Map();
       if(cloud&&!vision&&text.includes('⟪标⟫')){
         try{
           for(const r of medical.local(text)){
             if(r.answer&&r.stem&&r.raw?.includes('⟪标⟫'))markedAnswers.set(sameText(r.stem),r.answer);
           }
         }catch{}
       }
       if(cloud&&!vision){
         reviewText=text.replace(/⟪标⟫/g,'');
         chunks=await cloudPanel.split(reviewText,action,plan,word,method==='url');
         importWarnings.push(...(chunks.failures||[]));
         if(!action.isConnected)return;
       }
       if(cloud){
         items=aiNotes.separate(readQuestions(vision||cloudPanel.isDeepSeek()&&!word?cloudPanel.mergeVision(chunks):chunks));
         if(markedAnswers.size)for(const q of items){
           if(!q.answer&&q.stem){const ans=markedAnswers.get(sameText(q.stem));if(ans)q.answer=ans;}
         }
         if(!vision&&!cloudPanel.isDeepSeek())await cloudPanel.repair(items,text,action);
       }else{
         if(legacy&&!marker&&!delim)items=wordSections(text);
         if(!items)items=medical.local(text);
       }
       if(cloud&&cloudPanel.isDeepSeek())for(const q of items){
         if(q.check)q.check=q.check.split(' · ').filter(v=>v!=='选项数量偏少'&&(!word||v!=='选项重复')).join(' · ');
       }
       if(!cloud&&!items.length&&removed){items=parse(source);removed=0}
       if(!cloud&&!items.length&&engine>=0&&text.trim()){
         const arranged=await modelPanel.arrangeRawText(text,engine,action);
         if(arranged){
           let retried=arranged;
           try{retried=await boundaries.split(retried)}catch{}
           items=medical.local(retried);
           if(!items.length)items=parse(retried);
           if(items.length)aiMessage+='无题号文本已由本地模型分块标准化整理。';
         }
       }
       if(cloud&&!items.length)throw Error('未识别出完整题目，请检查所选范围。');
       if(!items.length&&text.trim()&&method!=='paste'){
         method='paste';book.title=title;importForm();notify('已提取文字，未找到题号。请修改后重新解析。');return;
       }
     }
     if(batchItems.length&&text.trim())items=[...(items||[]),...batchItems];
     items=normalizeQuestions(items||[]);
     medical.inspect(items);
     aiNotes.clear(items);
     if(localVisionUsed)refineVisionItems(items,text);
     if(ocr&&!cloud&&!vision)for(const r of items)r.check=['OCR',r.check].filter(Boolean).join(' · ');
     importProgress.complete('structure');
     if(!items.length||items.length>5000)throw Error('未识别到题目或超过 5000 题，请检查题号、分隔符或分卷导入。');
     aiMessage=(removed?'轻量 AI 已过滤 '+removed+' 行，可重新导入查看原文。':'')+aiMessage;
     if(cloud)aiMessage+=/\.json$/i.test($('#file')?.files[0]?.name||'')?'题库 JSON 已在本机直接读取。':'';
     else if(localVisionUsed){
       aiMessage+='本地大模型直接读图完成。'+await modelPanel.review(items,engine,action);
     }
     else if(engine>=0)aiMessage+=await modelPanel.review(items,engine,action);
     importProgress.complete('refine');
     if(!action.isConnected)return;
     if(engine>=0&&isAutoPlaceholderTitle(title)){
       importProgress.setStage('finalize','正在生成题库标题…');
       const suggested=await modelPanel.suggestTitle(items,text,engine);
       if(suggested){title=suggested;aiMessage+=' 题库名已自动生成。';}
     }
     if(plan){
       importProgress.setStage('review','正在进行云端复核…');
       const selected=!cloud&&plan.suspectsOnly?items.filter(q=>medical.broken(q)||q.check||q.beforeAI):items;
       const selective=selected!==items;
       if(!reviewText||selective)reviewText=selected.map((q,i)=>[(q.no||i+1)+'. '+q.stem,...q.options.map((s,k)=>letters[k]+'. '+s),q.answer?'答案：'+q.answer:''].join('\n')).join('\n');
       aiMessage+=selected.length?await cloudPanel.review(plan,selected,selective?null:originalFile,reviewText,action):'未发现需要云端复核的异常题。';
       if(!action.isConnected)return;
     }
     importProgress.complete('review');
     if(!/\.json$/i.test(originalFile?.name||""))aiNotes.separate(items);
     aiNotes.cleanWarnings(items);
     if(importWarnings.length)aiMessage+='导入存在 '+importWarnings.length+' 项异常。'+importWarnings.join('；')+'。';
     if(explain&&action.isConnected){
       importProgress.setStage('explain','正在生成 AI 解析…');
       aiMessage+=await aiNotes.generate(items,explain,action,media);
     }
     importProgress.complete('explain');
     if(!action.isConnected)return;
     book={title:title||'我的题库',importWarnings,items:items.map(r=>({...r,id:uid()})),media};
     try{await draftAccess('put',{key:'pending',book,aiMessage});}
     catch{aiMessage+='识别预览未能暂存，请保存题库。';}
     importProgress.complete('finalize');completed=true;
     previousEdit='';idx=0;editor();
   }catch(e){if(action.isConnected)notify(e.message||'解析失败，请检查文件格式。')}
   finally{if(usedLocalModel)modelPanel.finish();importProgress.finish(completed);controls.forEach((c,i)=>c.disabled=locked[i]);action.disabled=false;action.textContent='解析并预览'}
 }
}
function render(value){
 return esc(value).replace(/\[图\d+\]/g,id=>book.media[id]?'<img alt="'+id+'" src="'+book.media[id]+'">':id)
}
function readFields(){
 const q=book.items[idx];book.title=clean($('#name').value);
 const before=q.type,after=$('#type').value;
 if(before!==after&&!book.id){
   const pair=before+'→'+after;
   if(previousEdit===pair&&types.indexOf(before)<2&&types.indexOf(after)<2){
     const similar=book.items.slice(idx+1).filter(r=>r.chapter===q.chapter&&r.type===before&&r.options.length===q.options.length&&(after!==types[0]||keyOf(r).length<=1));
     if(similar.length&&confirm('已连续两次修改题型。将本章后面 '+similar.length+' 道选项数相同的'+before+'也改为'+after+'吗？'))for(const r of similar)r.type=after;
   }
   previousEdit=pair;
 }
 const checked=!!$('#checked')?.checked;
 if(checked)delete q.check;
 Object.assign(q,{stem:clean($('#stem').value),chapter:clean($('#chapter').value),type:after,answer:clean($('#answer').value),note:clean($('#note').value),
 options:types.slice(0,2).includes(after)?$('#opts').value.split('\n').map((v,i)=>v.trim().replace(new RegExp('^'+letters[i]+'[.、．)）]\\s*'),'')):[]});
 if(after===types[3]){
   const parts=splitFillAnswer(q.answer,blankCount(q.stem));
   if(parts.length)q.blanks=parts;else delete q.blanks;
   if(!checked)refreshFillCheck(q);
 }else delete q.blanks;
 if(!q.check)delete q.check;
}
function missingChoice(q){
 const i=q.options.indexOf('');
 if(q.answer||i<0||q.options.lastIndexOf('')!==i||!q.note.startsWith('原文答案：'))return null;
 const text=q.note.slice(5).trim();
 if(!text||text.length>200||/[,;；]\s+/.test(text))return null;
 return {i,text};
}
function fillEditorParts(stem,answer){
 const count=blankCount(stem||'');
 const parts=clean(answer)?(count>0?splitFillAnswer(answer,count):[clean(answer)]):[];
 const n=Math.max(count,parts.length,1);
 return {count,n,parts:Array.from({length:n},(_,i)=>clean(parts[i]||''))};
}
function renderBlanksEditor(){
 const box=$('#blanksEditor');if(!box)return;
 if($('#type').value!==types[3]){box.hidden=true;return}
 box.hidden=false;
 const {count,n,parts}=fillEditorParts($('#stem').value,$('#answer').value);
 const filled=parts.filter(Boolean).length;
 box.innerHTML='<div class="blanks-head"><strong>空格与对应答案</strong><small id="blanksHint"></small></div>'+
   '<div class="blank-list">'+parts.map((v,i)=>'<label class="blank-row"><span>第 '+(i+1)+' 空</span><input class="blank-answer" data-blank="'+i+'" value="'+esc(v)+'" autocomplete="off"></label>').join('')+'</div>'+
   '<div class="row"><button type="button" id="addBlank">＋ 添加空格</button><button type="button" id="syncBlanks">按题干同步空格</button></div>';
 const hint=box.querySelector('#blanksHint');
 const describe=(values)=>{
   const total=values.filter(Boolean).length,bad=count===0||total!==count||values.length!==count;
   hint.textContent=count===0?'题干中未发现空格，可在题干中用 ____ 标记。':bad?'题干 '+count+' 个空格，当前 '+total+' 个答案，请核对后保存。':'题干 '+count+' 个空格，已逐空匹配。';
   hint.classList.toggle('warn',bad);
 };
 describe(parts);
 box.querySelectorAll('.blank-answer').forEach(inp=>inp.oninput=()=>{
   const vals=[...box.querySelectorAll('.blank-answer')].map(x=>x.value.trim());
   $('#answer').value=vals.join('\n');describe(vals);
 });
 $('#addBlank').onclick=()=>{
   if($('#type').value!==types[3])return;
   const cur=[...box.querySelectorAll('.blank-answer')].map(x=>x.value);
   const el=$('#stem');let s=el.value.replace(/\s+$/,'');s+=(s?' ':'')+'____';el.value=s;cur.push('');
   $('#answer').value=cur.join('\n');renderBlanksEditor();
   [...box.querySelectorAll('.blank-answer')].at(-1)?.focus();
 };
 $('#syncBlanks').onclick=()=>{readFields();renderBlanksEditor()};
}
function syncEditorType(){
 const type=$('#type').value,choice=types.slice(0,2).includes(type),fill=type===types[3],subjective=types.slice(4).includes(type);
 $('#opts').parentNode.hidden=!choice;
 $('#blanksEditor').hidden=!fill;
 $('#answer').rows=fill?2:subjective?5:2;
 $('#note').rows=subjective?7:5;
 const hint=$('#answerHint');hint.hidden=!fill&&!subjective;
 hint.textContent=fill?'可保留原文答案，也可在下方逐空修改；每个空之间用换行、分号、顿号或编号分隔。':subjective?'可多段输入答案；解析可按 1. 2. 或 - 分点，提交后按分点显示。':'';
 $('#answerLabel').textContent=fill?'参考答案（原文，可修改）':subjective?'参考答案（可多段）':type===types[1]?'答案（多选填 AC）':type===types[2]?'答案（填对或错）':'答案（选择题填字母）';
 if(fill)renderBlanksEditor();else $('#blanksEditor').hidden=true;
}
function editor(){
 aiNotes.cleanWarnings(book.items);
 const q=book.items[idx],seen=new Set(),issues=book.items.map(item=>{
   const k=JSON.stringify([item.chapter,item.stem,item.type,item.options,item.answer,item.note,item.blanks||[]]),dup=seen.has(k);seen.add(k);
   return [problem(item),dup?'疑似重复':'',item.check].filter(Boolean).join(' · ')
 });
 page((book.id?'<a class="back" href="'+path(book.id)+'">‹ 返回题库</a>':btn('again','‹ 重新导入'))+
 '<h1>'+(book.id?'编辑题库':'导入预览')+'</h1>'+input('题库名称','name',book.title)+
 (aiMessage?'<small>'+esc(aiMessage)+'</small>':'')+
 '<p>共 '+book.items.length+' 题'+(issues.some(Boolean)?' · '+issues.filter(Boolean).length+' 题存在异常':' · 无结构异常')+'</p>'+
 (issues.some(Boolean)?btn('review','定位下一道待核对题'):'')+
 '<div class="row">'+btn('prev','上一题')+'<select id="jump" aria-label="预览题号">'+options(issues.map((v,i)=>(i+1)+' '+v))+'</select>'+btn('next','下一题')+'</div>'+
 '<section class="pane">'+(issues[idx]?'<strong class="warn">'+(problem(q)?'需修正':'建议核对')+' · '+esc(issues[idx])+'</strong>':'')+
 (q.beforeAI?'<details><summary>查看 AI 修改</summary>'+q.beforeAI.changes.map(pair=>'<p>'+esc(pair[0])+' → '+esc(pair[1])+'</p>').join('')+btn('restoreAI','恢复本题原识别内容')+'</details>':'')+
 (q.raw?'<details><summary>对照识别文本</summary><div style="white-space:pre-wrap;overflow-wrap:anywhere">'+render(q.raw)+'</div></details>':'')+
 (q.check?'<label><input type="checkbox" id="checked"> 已核对本题</label>':'')+
 '<div class="row"><label>题型<select id="type">'+options(types,q.type)+'</select></label>'+input('章节','chapter',q.chapter)+'</div>'+
 input('题干','stem',q.stem,3)+'<section id="blanksEditor" class="blanks-editor" aria-label="空格与对应答案" hidden></section>'+
 input('选项（每行一项，按 A、B、C 排列）','opts',q.options.join('\n'),5)+
 (missingChoice(q)?btn('suggest','用原文答案补入空缺的 '+letters[missingChoice(q).i]+' 项'):'')+
 '<label><span id="answerLabel">答案（多选填 AC，判断填对或错）</span><textarea id="answer" rows="2">'+esc(q.answer)+'</textarea></label><small id="answerHint" hidden></small>'+
 input('解析','note',q.note,5)+
 '<details id="look"><summary>查看排版</summary><div></div></details></section>'+
 '<div class="row">'+btn('add','插入题目')+btn('remove','删除此题')+'</div><p><small>无答案时自评。修改题干、选项或答案会重置本题记录。</small></p>'+btn('commit',window.CourseSync?.account().enabled?'保存并同步':'保存题库',true));
 if($('.warn'))dismissible($('.warn'));
 if($('#restoreAI'))$('#restoreAI').onclick=()=>{
   if(!confirm('恢复本题增强前的题干和选项？将覆盖对这两项的手动修改。'))return;
   readFields();const prior=q.beforeAI;q.stem=prior.stem;q.options=prior.options;q.check=prior.check;delete q.beforeAI;editor();
 };
 if($('#suggest'))$('#suggest').onclick=()=>{
   readFields();const hint=missingChoice(q);
   if(!hint)return editor();
   if(confirm('请对照原图确认，空缺的 '+letters[hint.i]+' 项及答案是“'+hint.text+'”吗？')){
     q.options[hint.i]=hint.text;q.answer=letters[hint.i];editor();
   }
 };
 $('#type').onchange=()=>{readFields();syncEditorType()};
 $('#stem').addEventListener('change',()=>{if($('#type').value===types[3]){readFields();renderBlanksEditor()}});
 $('#answer').addEventListener('change',()=>{if($('#type').value===types[3]){readFields();renderBlanksEditor()}});
 syncEditorType();
 $('#look').ontoggle=()=>{if($('#look')?.open){readFields();$('#look div').innerHTML=[q.stem,...q.options.map((s,i)=>letters[i]+'. '+s),q.answer,q.note].filter(Boolean).map(t=>'<p>'+render(t)+'</p>').join('')+(q.type===types[3]&&q.blanks?'<p>分空答案：'+q.blanks.map((v,i)=>'第'+(i+1)+'空 '+render(v)).join('；')+'</p>':'')}};
 if($('#again'))$('#again').onclick=async()=>{try{await draftAccess('delete')}catch{}if(!restoreDraft(method))importForm()};
 if($('#review'))$('#review').onclick=()=>{
   readFields();
   for(let step=1;step<=issues.length;step++){
     const j=(idx+step)%issues.length;
     if(issues[j]){idx=j;break}
   }
   editor();
 };
 $('#jump').selectedIndex=idx;$('#jump').onchange=e=>{readFields();idx=e.target.selectedIndex;editor()};
 $('#prev').disabled=!idx;$('#next').disabled=idx===book.items.length-1;
 for(const step of [-1,1])$(step<0?'#prev':'#next').onclick=()=>{readFields();idx+=step;editor()};
 $('#add').onclick=()=>{readFields();book.items.splice(++idx,0,{id:uid(),type:q.type,chapter:q.chapter,options:[],stem:'',answer:'',note:''});editor()};
 $('#remove').disabled=book.items.length===1;
 $('#remove').onclick=()=>{if(confirm('删除第 '+(idx+1)+' 题？')){readFields();book.items.splice(idx,1);idx=Math.min(idx,book.items.length-1);editor()}};
 $('#commit').onclick=async()=>{
   readFields();
   const invalid=book.items.findIndex(r=>!r.stem||r.options.length>14);
   if(invalid>=0){idx=invalid;editor();notify('请填写题干，选项不超过 14 个。');return}
   let items=book.items;
   const unique=new Map(book.items.map(r=>[JSON.stringify([r.chapter,r.stem,r.type,r.options,r.answer,r.note,r.blanks||[]]),r]));
   if(unique.size<book.items.length&&confirm('发现 '+(book.items.length-unique.size)+' 道完全相同的重复题，是否合并？取消可保留全部。'))items=[...unique.values()];
   if(!book.title)return notify('请输入题库名称。');
   if(book.items.some(problem)&&!confirm('部分题目缺少有效答案、选项或分空答案，将标记待核对。确认保存？'))return;
   if(book.items.some(r=>r.check)&&!confirm('仍有具体异常标记的题目，是否保存？'))return;
   if(book.importWarnings?.length&&!confirm('识别过程中有 '+book.importWarnings.length+' 项异常，可能存在缺页或漏题。是否保存现有题库？'))return;
   $('#commit').disabled=true;
   try{
     const expectedUpdated=book.updated;
     const old=book.id?await data('get',book.id):null;
     if(old){
       const map=new Map(old.items.map(i=>[i.id,i]));
       for(const r of items){const prior=map.get(r.id);if(prior&&JSON.stringify([r.type,r.answer,r.stem,r.options,r.blanks||[]])!==JSON.stringify([prior.type,prior.answer,prior.stem,prior.options,prior.blanks||[]]))r.id=uid()}
     }
     const isNew=!book.id;
     book.id=book.id||uid();book.updated=Date.now();
     const used=new Set(JSON.stringify(items).match(/\[图\d+\]/g)||[]);
     for(const k in book.media)if(!used.has(k))delete book.media[k];
     const savedBook={...book,importWarnings:[],items};
     const storedId=window.CourseSync?await CourseSync.write(savedBook,expectedUpdated):(await data('put',savedBook),book.id);
     if(isNew)try{await draftAccess('delete')}catch{}location.replace(path(storedId));
   }catch(e){notify(e.message);$('#commit').disabled=false}
 }
}

function map(){
 document.body.removeAttribute('data-screen');
 window.CourseSync?.resume();
 const items=book.items,chapters=[...new Set(items.map(i=>i.chapter).filter(Boolean))];
 const miss=count(book,progress,'wrong'),doneTotal=count(book,progress,'done');
 const chapterNodes=chapters.map((c,i)=>{
   const chItems=items.filter(q=>q.chapter===c);
   const chDone=chItems.filter(q=>progress[q.id]?.done).length;
   return '<li><button class="map-node has-pie" data-ch="'+(i+1)+'"><span class="node-body"><strong>'+esc(c)+'</strong><small>'+chItems.length+' 道题</small></span>'+pieMarkup(chDone,chItems.length)+'</button></li>';
 }).join('');
 const shuffleIcon='<svg class="map-btn-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>';
 page(back+'<section class="pane heading has-pie"><div class="heading-main"><h1>'+esc(book.title)+'</h1><small>已完成 '+doneTotal+' / '+items.length+'　错题 '+miss+'　收藏 '+count(book,progress,'fav')+syncBadge(book.id)+'</small></div>'+pieMarkup(doneTotal,items.length)+'</section>'+
 '<div class="row local-filters"><select id="chapter" aria-label="章节">'+options(['全部章节',...chapters])+'</select><select id="type" aria-label="题型">'+options(['全部题型',...new Set(items.map(i=>i.type))])+'</select><select id="scope" aria-label="练习范围">'+options(['全部题目','未完成','只看错题','我的收藏'])+'</select></div>'+
 '<input type="search" id="find" placeholder="搜索题干、选项" aria-label="搜索题目">'+
 (pocket&&!window.CourseSyncHost?btn('pocketUpload','上传到云题库'):'')+
 '<div class="local-actions-bar"><div class="local-start-group">'+btn('start','直接刷题',true)+'<button type="button" id="shuffle" class="shuffle-btn" title="打乱题目顺序刷题">'+shuffleIcon+'<span>乱序刷题</span></button></div><div class="row local-secondary-actions">'+btn('recite','背题模式')+btn('wrong','重做全部错题')+btn('reset','一键重做')+'</div></div>'+
 '<ol class="branches">'+chapterNodes+'</ol>'+
 '<details class="pane"><summary>题库管理</summary><div class="row">'+btn('edit','编辑')+btn('export','导出')+btn('share','分享')+'</div><small>导出 JSON 题库，可在另一台'+(desktopImport?'电脑':'设备')+'的“导入题库”中打开，不含个人进度。</small>'+btn('delete','删除题库')+'</details>');
 const update=()=>{
   view=items.filter(q=>(!$('#chapter').selectedIndex||q.chapter===$('#chapter').value)&&(!$('#type').selectedIndex||q.type===$('#type').value)&&
     [true,!progress[q.id]?.done,progress[q.id]?.wrong,progress[q.id]?.fav][$('#scope').selectedIndex]&&
     [q.stem,...q.options].join(' ').toLowerCase().includes($('#find').value.trim().toLowerCase()));
   $('#start').disabled=!view.length;$('#start').textContent='直接刷题 · '+view.length+' 题';
   $('#shuffle').disabled=!view.length;
   $('#recite').disabled=!view.length;$('#recite').textContent='背题模式';
 };
 root.querySelectorAll('select,input').forEach(n=>n.oninput=update);update();
 $('#start').onclick=()=>start(view,false,false,false);
 $('#shuffle').onclick=()=>start(view,false,true,false);
 $('#recite').onclick=()=>start(view,false,false,true);
 root.querySelectorAll('[data-ch]').forEach(n=>n.onclick=()=>{$('#chapter').selectedIndex=+n.dataset.ch;update();if(view.length)$('#start').click();else notify('此章节没有符合筛选条件的题目。')});
 $('#wrong').disabled=!miss;$('#wrong').onclick=()=>start(items.filter(q=>progress[q.id]?.wrong),true,false);
 $('#reset').onclick=()=>{if(confirm('清空本题库的作答和错题记录？收藏会保留。')){
   for(const q of items)progress[q.id]={fav:progress[q.id]?.fav};
   window.CoursePractice?.reset(key(book.id));delete progress.last;saveRun();map()
 }};
 if($('#pocketUpload'))$('#pocketUpload').onclick=()=>openPocket(book);
 refreshSyncBadges().catch(()=>{});
 $('#edit').onclick=()=>{idx=0;editor()};
 $('#delete').onclick=async()=>{if(confirm('删除此题库和本机学习记录？已同步的题库也将在其他设备移除。建议先导出。')){if(window.CourseSync)await CourseSync.remove(book.id);else await data('delete',book.id);localStorage.removeItem(key(book.id));location.replace('/bank.html')}};
 for(const mode of ['share','export'])$('#'+mode).onclick=()=>{
   const json=JSON.stringify({format:'course-bank-1',version:2,title:book.title,media:book.media,items:items.map(r=>{
     const out={no:r.no,chapter:r.chapter,type:r.type,stem:r.stem,options:r.options,answer:r.answer,note:r.note};
     if(Array.isArray(r.blanks)&&r.blanks.length)out.blanks=r.blanks;
     for(const key of ['subtype','answerMode','answerParts','analysisPoints','answerRaw'])if(r[key]!=null)out[key]=r[key];
     if(r.importImage)out.importImage=r.importImage;
     if(r.check)out.check=r.check;
     return out;
   })});
   const title=book.title.replace(/[\\/:*?"<>|]/g,'_').slice(0,55);
   window.bankReply=(_,msg)=>notify(msg);
   if(window.BankFiles)BankFiles.output(title,json,mode==='share');
   else{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([json],{type:'application/json'}));a.download=title+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
 };
}
function start(list,retry,random,reciteMode=false){
 if(!list.length)return map();
 session=list.slice();redo=retry;recite=!!reciteMode;shuffled=!!random;attempts={};clearedInSession=new Set();pointer=0;
 if(random)for(let i=session.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[session[i],session[j]]=[session[j],session[i]]}
 else if(!redo&&!recite){
   const latest=saved(book.id);
   const todo=[],finished=[];
   for(const q of session){if(latest[q.id]?.done)finished.push(q);else todo.push(q)}
   session=[...todo,...finished];
   pointer=0;
 }
 if(location.hash!=='#play')history.pushState(null,'','#play');
 document.body.dataset.screen='bank';play()
}
function fillView(q){
 const state=fillState(q);
 if(!state.count&&!state.values.some(Boolean))return {count:0,n:1,values:[''],ok:false};
 return state;
}
function pureAnswer(s){
 return String(s??'').normalize('NFKC').toLowerCase().replace(/\s+/g,'').replace(/[，。；;、,.!！?？:：“”"'‘’（）()【】\[\]]/g,'');
}
function blankMatch(input,expected){
 const value=pureAnswer(input);if(!value)return false;
 return String(expected??'').split(/[|｜]/).some(part=>pureAnswer(part)===value);
}
function richText(text){
 const lines=String(text??'').replace(/\r/g,'').split('\n').map(s=>s.trim()).filter(Boolean);
 if(!lines.length)return '';
 let html='',kind='';
 const close=()=>{if(kind){html+='</'+kind+'>';kind=''}};
 for(const line of lines){
   const ordered=line.match(/^(?:\d+\s*[.、．)）]|[（(]\s*\d+\s*[)）]|[①-⑳])\s*(.*)$/);
   const bullet=ordered?null:line.match(/^[-*•·]\s*(.*)$/);
   if(ordered||bullet){
     const next=ordered?'ol':'ul';
     if(kind!==next){close();html+='<'+next+'>';kind=next}
     html+='<li>'+render((ordered||bullet)[1]||'')+'</li>';
   }else{close();html+='<p>'+render(line)+'</p>'}
 }
 close();return html;
}
function fillReference(q){
 const state=fillView(q);
 if(state.count>0){
   let html='<ol class="fill-reference">'+state.values.slice(0,state.count).map((v,i)=>'<li><b>第 '+(i+1)+' 空</b> '+render(v||'（未提供）')+'</li>').join('')+'</ol>';
   if(q.answer)html+='<small>原文答案：'+esc(q.answer)+'</small>';
   return html;
 }
 return '<p>'+render(q.answer||'原题未提供答案')+'</p>';
}
function qaExplain(q,showSelf=false){
 return '<b>参考答案</b>'+(q.answer?richText(q.answer):'<p>原题未提供参考答案。</p>')+
   '<b>解析</b>'+(q.note?richText(q.note):'<p>原题未提供解析。</p>')+
   '<div class="row qa-self" id="qaSelfMark"'+(showSelf?'':' hidden')+'><button type="button" id="yes" class="primary">自评答对</button><button type="button" id="no">自评答错</button></div>';
}
function play(opts){
 const q=session[pointer],id=q.id,p=progress[id]??={};
 if(!redo&&!recite&&!shuffled&&progress.last!==id){window.CoursePractice?.visit(key(book.id),id);progress.last=id;saveRun()}
 const a=recite?null:(redo?attempts[id]:(p.done||p.submitted?p:null));
 const fill=q.type===types[3],qa=isSubjective(q.type)&&!fill;
 const optsList=q.type===types[2]?['正确','错误']:q.options;
 const auto=!fill&&!qa&&!problem(q)&&!!keyOf(q),multi=q.type===types[1];
 choices=[];
 const nav='<div class="row local-turn">'+btn('prev','上一题')+btn('exit','目录')+btn('next','下一题')+'</div>';
 const jump='<select aria-label="跳转题目" id="jump">'+options(session.map((_,i)=>(i+1)+' / '+session.length))+'</select>';
 const showKeep=Boolean(!recite&&a&&a.done&&a.correct&&(redo||clearedInSession.has(id)));
 let body='',explain='',selfMark=false;
 if(recite){
   if(fill){
     explain='<section class="explain"><b>参考答案</b>'+fillReference(q)+(q.note?'<b>解析</b>'+richText(q.note):'')+'</section>';
   }else if(qa){
     explain='<section class="explain"><b>参考答案</b>'+(q.answer?richText(q.answer):'<p>原题未提供参考答案。</p>')+'<b>解析</b>'+(q.note?richText(q.note):'<p>原题未提供解析。</p>')+'</section>';
   }else{
     const ansKey=keyOf(q);
     body=optsList.map((v,i)=>'<button class="option '+(ansKey&&ansKey.includes(letters[i])?'good':'')+'" data-letter="'+letters[i]+'" disabled>'+letters[i]+'. '+render(v)+'</button>').join('')+
       '<section class="explain"><b>参考答案</b><p>'+render(q.answer||'原题未提供答案')+'</p>'+(q.note?'<b>解析</b><p>'+render(q.note)+'</p>':'')+'</section>';
   }
 }else if(fill){
   const state=fillView(q),result=a&&a.done?a:null;
   const entered=result?(result.fillAnswers||[]):[];
   const checks=result?(result.fillChecks||[]):[];
   const rows=state.values.slice(0,state.n).map((_,i)=>{
     const good=result&&checks[i]===true,bad=result&&checks[i]===false;
     return '<label class="fill-row'+(good?' good':bad?' bad':'')+'"><span class="fill-no">第 '+(i+1)+' 空'+(result?' <b>'+(good?'✓':'✗')+'</b>':'')+'</span><input class="fill-input" data-blank="'+i+'" value="'+esc(entered[i]??'')+'" '+(result?'disabled':'')+' autocomplete="off" inputmode="text"></label>';
   }).join('');
   body='<form id="fillForm" class="fill-form" aria-label="填写答案">'+(state.count?'<p class="fill-lead">共 '+state.count+' 个空格，请按顺序填写。</p>':'<p class="fill-lead warn">题干未识别到空格，请返回预览补充空格。</p>')+rows+
     (result?'':'<button class="primary" type="submit" id="checkFill">核对答案</button>')+'</form>'+
     (result?'<strong class="verdict '+(result.correct?'good':'bad')+'">'+(result.correct?'回答正确':'回答有误')+(result.selected?' · 你的答案 '+esc(result.selected):'')+'</strong>':'');
   explain='<section class="explain"'+(!result?' hidden':'')+'><b>参考答案</b>'+fillReference(q)+(q.note?'<b>解析</b>'+richText(q.note):'')+'</section>';
 }else if(qa){
   const done=!!(a&&a.done),submitted=!!(a&&a.submitted&&!done);
   const response=done?(a.response??a.selected??''):submitted?(a.response||''):'';
   if(done){
     body='<div class="qa-review"><p><small>你的作答</small></p>'+richText(response)+'<strong class="verdict '+(a.correct?'good':'bad')+'">'+(a.correct?'自评：答对':'自评：答错')+'</strong></div>';
     explain='<section class="explain"><b>参考答案</b>'+(q.answer?richText(q.answer):'<p>原题未提供参考答案。</p>')+'<b>解析</b>'+(q.note?richText(q.note):'<p>原题未提供解析。</p>')+'</section>';
   }else if(submitted){
     body='<div class="qa-review"><p><small>你的作答</small></p>'+richText(response)+'</div>';
     explain='<section class="explain">'+qaExplain(q,true)+'</section>';
   }else{
     body='<label class="qa-label">你的作答<textarea id="response" rows="6" placeholder="请在此写下你的回答，提交后对照参考答案自评。">'+esc(p.draft||'')+'</textarea></label>'+
       '<div class="row qa-actions"><button type="button" id="submitQA" class="primary">提交作答</button><button type="button" id="reveal">不会，查看答案并自评</button></div>';
     explain='<section class="explain" hidden>'+qaExplain(q,false)+'</section>';
   }
 }else{
   body=optsList.map((v,i)=>'<button class="option '+(a&&auto?(keyOf(q).includes(letters[i])?'good':a.selected?.includes(letters[i])?'bad':''):'')+'" data-letter="'+letters[i]+'" '+(a||!auto?'disabled':'')+'>'+letters[i]+'. '+render(v)+'</button>').join('')+
     (a?'<strong class="verdict '+(a.correct?'good':'bad')+'">'+(a.correct?'正确':'错误')+(a.selected?' · 你的答案 '+esc(a.selected):'')+'</strong>':auto?(multi?btn('grade','提交答案',true):''):btn('reveal','查看答案并自评',true))+
     '<section class="explain" '+(a?'':'hidden')+'><b>参考答案</b><p>'+render(q.answer||'原题未提供答案')+'</p>'+(q.note?'<b>解析</b><p>'+render(q.note)+'</p>':'')+
     (!a&&!auto?'<div class="row">'+btn('no','答错了')+btn('yes','答对了',true)+'</div>':'')+'</section>';
 }
 const keepBtn='<button type="button" id="keepWrong" class="keep-wrong-btn'+(p.wrong?' is-kept':'')+'" aria-pressed="'+(p.wrong?'true':'false')+'" title="'+(p.wrong?'已保留在错题集中，点击取消保留':'答对已默认移出错题集，点击可保留')+'"'+(showKeep?'':' hidden')+'>'+(p.wrong?'✓ 已保留错题':'保留错题')+'</button>';
 page('<div class="row">'+jump+'<small>'+esc(q.chapter||book.title)+'</small>'+btn('fav',p.fav?'★ 已收藏':'☆ 收藏')+'</div>'+
 '<article class="pane question"><div class="question-head"><small>'+(recite?'背题模式 · ':redo?'错题重做 · ':shuffled?'乱序刷题 · ':'')+q.type+'</small>'+keepBtn+'</div><h2>'+render(q.stem)+'</h2>'+body+explain+'</article>'+
 nav+'<div class="row local-footer-actions" id="footerActions">'+btn('flag',p.wrong?'移出错题集':'加入错题集')+(!recite&&a?btn('clear','重新作答'):'')+'</div>',opts);
 function syncWrongControls(canKeep){
   const keepEl=$('#keepWrong'),flagEl=$('#flag');
   if(keepEl){
     keepEl.hidden=!canKeep;
     keepEl.classList.toggle('is-kept',!!p.wrong);
     keepEl.setAttribute('aria-pressed',p.wrong?'true':'false');
     keepEl.textContent=p.wrong?'✓ 已保留错题':'保留错题';
     keepEl.title=p.wrong?'已保留在错题集中，点击取消保留':'答对已默认移出错题集，点击可保留';
   }
   if(flagEl){
     flagEl.hidden=!!canKeep;
     flagEl.textContent=p.wrong?'移出错题集':'加入错题集';
   }
 }
 syncWrongControls(showKeep);
 $('#exit').onclick=()=>history.back();
 $('#fav').onclick=e=>{p.fav=!p.fav;saveRun(id,{fav:true});e.target.textContent=p.fav?'★ 已收藏':'☆ 收藏'};
 $('#flag').onclick=()=>{p.wrong=!p.wrong;saveRun(id,{wrong:true});syncWrongControls(Boolean($('#keepWrong')&&!$('#keepWrong').hidden))};
 $('#keepWrong').onclick=()=>{p.wrong=!p.wrong;saveRun(id,{wrong:true});syncWrongControls(true)};
 function bindClear(){
   if($('#clear'))$('#clear').onclick=()=>{if(redo)delete attempts[id];else{progress[id]={fav:p.fav};saveRun(id,{clear:true})}play({preserveScroll:true})};
 }
 bindClear();
 function saveResult(result){
   const wasWrong=!!p.wrong;
   if(redo)attempts[id]=result;
   else Object.assign(p,result);
   let wrongChanged=false;
   if(!result.correct){
     if(!p.wrong)wrongChanged=true;
     p.wrong=true;
     clearedInSession.delete(id);
   }else if(wasWrong||redo){
     if(p.wrong)wrongChanged=true;
     p.wrong=false;
     clearedInSession.add(id);
   }
   saveRun(id,{answer:!redo,wrong:wrongChanged||!result.correct});
   const canKeep=Boolean(!recite&&result.done&&result.correct&&(redo||clearedInSession.has(id)));
   if(!fill&&!qa&&auto){
     const ansKey=keyOf(q);
     root.querySelectorAll('.option[data-letter]').forEach(btnEl=>{
       const letter=btnEl.dataset.letter;
       btnEl.disabled=true;
       btnEl.classList.remove('selected','good','bad');
       if(ansKey&&ansKey.includes(letter))btnEl.classList.add('good');
       else if(result.selected?.includes(letter))btnEl.classList.add('bad');
     });
     const gradeBtn=$('#grade');if(gradeBtn)gradeBtn.remove();
     const explainEl=$('.explain');
     let verdictEl=root.querySelector('article.question > strong.verdict');
     if(!verdictEl){
       verdictEl=document.createElement('strong');
       if(explainEl)explainEl.before(verdictEl);
       else root.querySelector('article.question')?.append(verdictEl);
     }
     verdictEl.className='verdict '+(result.correct?'good':'bad');
     verdictEl.textContent=(result.correct?'正确':'错误')+(result.selected?' · 你的答案 '+result.selected:'');
     if(explainEl)explainEl.hidden=false;
     syncWrongControls(canKeep);
     if(!recite&&!$('#clear')){
       const clearBtn=document.createElement('button');
       clearBtn.type='button';clearBtn.id='clear';clearBtn.textContent='重新作答';
       $('#footerActions')?.append(clearBtn);
       bindClear();
     }
     return;
   }
   play({preserveScroll:true});
   const box=$('.explain');if(box&&!box.hidden)box.scrollIntoView({block:'nearest'});
 }
 function grade(correct,selected=''){
   const result={correct,selected,done:true};
   if(qa){result.response=selected;if(!redo){p.draft='';p.response=selected}}
   saveResult(result);
 }
 if(recite){
   /* recite mode displays answer & explanation directly without requiring input */
 }else if(fill&&a&&a.done){
   /* completed fill result is rendered above */
 }else if(fill){
   const form=$('#fillForm');
   if(form)form.onsubmit=event=>{
     event.preventDefault();
     const inputs=[...root.querySelectorAll('.fill-input')],values=inputs.map(i=>i.value.trim());
     if(values.some(v=>!v)){notify('请填写所有空格后再核对。');inputs[values.findIndex(v=>!v)]?.focus();return}
     const state=fillView(q),expected=state.count>0?state.values.slice(0,state.count):[clean(q.answer)];
     const total=Math.max(values.length,expected.length),checks=Array.from({length:total},(_,i)=>Boolean(expected[i])&&blankMatch(values[i]||'',expected[i]));
     saveResult({correct:checks.length>0&&checks.every(Boolean),selected:values.join(' / '),done:true,fillAnswers:values,fillChecks:checks});
   };
 }else if(qa&&!a){
   $('#submitQA').onclick=()=>{
     const text=clean($('#response').value);
     if(!text){notify('请先写下你的作答，再提交自评。');$('#response').focus();return}
     if(redo)attempts[id]={submitted:true,response:text};
     else{p.submitted=true;p.response=text;p.draft='';saveRun(id,{answer:true})}
     play();$('.explain')?.scrollIntoView({block:'nearest'});
   };
   $('#reveal').onclick=()=>{$('.explain').hidden=false;$('#reveal').hidden=true;$('#qaSelfMark').hidden=false};
   $('#response').oninput=e=>{if(!redo){p.draft=e.target.value;saveRun()}};
   $('#yes').onclick=()=>grade(true,clean($('#response')?.value||''));$('#no').onclick=()=>grade(false,clean($('#response')?.value||''));
 }else if(qa&&a&&a.submitted&&!a.done){
   $('#yes').onclick=()=>grade(true,a.response||'');$('#no').onclick=()=>grade(false,a.response||'');
 }else if(!a&&auto){
   root.querySelectorAll('[data-letter]').forEach(b=>b.onclick=()=>{
     const c=b.dataset.letter;
     if(!multi)return grade(c===keyOf(q),c);
     b.classList.toggle('selected');choices=choices.includes(c)?choices.filter(v=>v!==c):choices.concat(c);$('#grade').disabled=!choices.length
   });
   if(multi){$('#grade').disabled=true;$('#grade').onclick=()=>{const s=choices.sort().join('');grade(s===keyOf(q),s)}}
 }else if(!a){
   $('#reveal').onclick=()=>{$('.explain').hidden=false;$('#reveal').hidden=true};
   $('#yes').onclick=()=>grade(true);$('#no').onclick=()=>grade(false)
 }
 $('#jump').selectedIndex=pointer;$('#jump').onchange=e=>{pointer=e.target.selectedIndex;play()};
 $('#prev').disabled=pointer===0;$('#next').disabled=pointer===session.length-1;
 $('#prev').onclick=()=>{pointer--;play()};$('#next').onclick=()=>{pointer++;play()};
}
async function launch(){
 if(root.id==='library')return home();
 const mark=document.querySelector('.app-mark');if(mark)mark.href='/bank.html';
 book=query.has('id')?await data('get',query.get('id')):{title:'',media:{}};
 if(!book){
   const alias=await window.CourseSync?.alias(query.get('id'));
   if(alias){location.replace(path(alias)+(query.has('wrong')?'&wrong=1':''));return}
   return page(back+'<p>该题库已删除。</p>');
 }
 if(!book.id){
   try{
     const draft=await draftAccess('get','pending');
     if(draft?.book?.items?.length){book=draft.book;aiMessage=draft.aiMessage||'';idx=0;return editor();}
   }catch{}
   return importForm();
 }
 progress=saved(book.id);
 window.onpopstate=()=>{if(location.hash==='#play'&&session.length){document.body.dataset.screen='bank';play()}else map()};
 if(query.has('wrong'))start(book.items.filter(q=>progress[q.id]?.wrong),true,false);
 else map();
}
if(root&&root.id==='library')renderBuiltinProgress();
const open=indexedDB.open('course-local-banks',2);
open.onupgradeneeded=()=>{if(!open.result.objectStoreNames.contains('books'))open.result.createObjectStore('books',{keyPath:'id'});if(!open.result.objectStoreNames.contains('sync'))open.result.createObjectStore('sync',{keyPath:'id'})};
open.onerror=()=>root.textContent='无法读取本地存储。';
open.onsuccess=()=>{db=open.result;launch().catch(err=>{page(back);notify(err.message)})};
window.addEventListener('pageshow',()=>{if(root&&root.id==='library'){renderBuiltinProgress();if(db)home().catch(()=>{})}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&root&&root.id==='library'){renderBuiltinProgress();if(db)home().catch(()=>{})}});
window.addEventListener('storage',()=>{if(root&&root.id==='library'){renderBuiltinProgress();if(db)home().catch(()=>{})}});
window.addEventListener('course-banks-synced',async()=>{
 if(!db)return;
 if(root.id==='library'){home().catch(error=>console.error(error));return}
 if(book?.id&&!$('#commit')&&document.body.dataset.screen!=='bank'){
   const alias=await window.CourseSync?.alias(book.id);
   if(alias){location.replace(path(alias)+(query.has('wrong')?'&wrong=1':''));return}
   const latest=await data('get',book.id);
   if(!latest){location.replace('/bank.html');return}
   if(latest.updated!==book.updated||JSON.stringify(latest)!==JSON.stringify(book)){book=latest;progress=saved(book.id);map()}
 }
});
window.addEventListener('course-practice-updated',e=>{
 if(!book?.id||e.detail!==key(book.id)||$('#commit'))return;
 const previous=progress;
 progress=saved(book.id);
 if(document.body.dataset.screen!=='bank'){map();return}
 // Keep an unfinished interaction on screen. The next question uses the merged records.
 const current=session[pointer];
 if(!current)return;
 const id=current.id,entry=progress[id]||{};
 if($('#fav'))$('#fav').textContent=entry.fav?'★ 已收藏':'☆ 收藏';
 if($('#flag'))$('#flag').textContent=entry.wrong?'移出错题集':'加入错题集';
 if($('#keepWrong')&&!$('#keepWrong').hidden){
   $('#keepWrong').classList.toggle('is-kept',!!entry.wrong);
   $('#keepWrong').setAttribute('aria-pressed',entry.wrong?'true':'false');
   $('#keepWrong').textContent=entry.wrong?'✓ 已保留错题':'保留错题';
 }
 const before=previous[id]||{};
 if(!redo&&!recite&&!$('#response')&&!$('#fillForm')&&!choices.length&&
    (entry.done!==before.done||entry.submitted!==before.submitted||entry.selected!==before.selected))play();
});
window.addEventListener('course-sync-state',()=>refreshSyncBadges().catch(()=>{}));
})();

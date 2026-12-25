'use strict';
(()=>{
 const $=id=>document.getElementById(id);
 function transaction(name,store,mode,fn,keyPath){
  return new Promise((resolve,reject)=>{const localBanks=name==='course-local-banks',open=indexedDB.open(name,localBanks?2:1);open.onupgradeneeded=()=>{if(!open.result.objectStoreNames.contains(store))open.result.createObjectStore(store,keyPath?{keyPath}:undefined);if(localBanks&&!open.result.objectStoreNames.contains('sync'))open.result.createObjectStore('sync',{keyPath:'id'});};open.onerror=()=>reject(open.error);open.onsuccess=()=>{const db=open.result,tx=db.transaction(store,mode),request=fn(tx.objectStore(store));tx.oncomplete=()=>{db.close();resolve(request?.result);};tx.onabort=()=>{db.close();reject(tx.error);};};});
 }
 const books=(mode,fn)=>transaction('course-local-banks','books',mode,fn,'id');
 const drafts=(mode,fn)=>transaction('course-import-drafts','drafts',mode,fn,'key');
 const font=(mode,fn)=>transaction('physiology-fonts','fonts',mode,fn);
 const safeKey=key=>!/^course-practice-v1:|^cloud-approved-|^import-model-|^import-audit-model-|^import-cloud-|^desktop-ocr-backend$|^course-account-sync-v1$/.test(key);
 async function collect(){
  const storage={};for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(safeKey(key))storage[key]=localStorage.getItem(key);}
  const picture=await font('readonly',s=>s.get('custom'));
  let customFont=null;
  if(picture){const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(picture);});customFont={name:picture.name||'custom.woff2',data};}
  return {format:'course-desktop-backup-1',created:new Date().toISOString(),storage,books:await books('readonly',s=>s.getAll()),drafts:await drafts('readonly',s=>s.getAll()),customFont};
 }
 async function restore(data){
  if(data?.format!=='course-desktop-backup-1'||!Array.isArray(data.books)||!Array.isArray(data.drafts)||typeof data.storage!=='object'||!data.storage)throw Error('备份格式不正确');
  if(data.books.some(b=>typeof b.id!=='string'||typeof b.title!=='string'||!Array.isArray(b.items))||data.drafts.some(d=>d.key!=='pending'||!d.book||!Array.isArray(d.book.items)))throw Error('备份中包含无效的题库或草稿');
  if(!confirm('恢复 '+data.books.length+' 个题库及关联学习记录？同一题库 ID 和设置将以备份内容为准，其他题库保留。'))return false;
  for(const [key,value] of Object.entries(data.storage))if(safeKey(key)&&typeof value==='string'){
   window.CoursePractice?.restore(key,value);
   localStorage.setItem(key,value);
  }
  if(window.CourseSync){
   for(const b of data.books){const id=await CourseSync.write(b);if(id!==b.id){const run=localStorage.getItem('bank-run:'+b.id);if(run)localStorage.setItem('bank-run:'+id,run);}}
  }else await books('readwrite',s=>{for(const b of data.books)s.put(b);});
  await drafts('readwrite',s=>{for(const d of data.drafts)s.put(d);});
  if(data.customFont?.data?.startsWith('data:')&&data.customFont.data.length<40*1024*1024){const blob=await (await fetch(data.customFont.data)).blob();const file=new File([blob],data.customFont.name||'custom.woff2',{type:blob.type});await font('readwrite',s=>s.put(file,'custom'));}
  return true;
 }
 async function init(){
  if(!window.LocalQwen||!$('perf-save'))return;
  try{
   const v=await LocalQwen.settings(),h=v.hardware;
   $('hardware-info').textContent=`${h.arch.toUpperCase()} · ${h.threads} 逻辑核心 · ${(h.memory/1073741824).toFixed(1)} GB 内存 · ${h.gpu.map(g=>g.name||'GPU').join(' / ')||'CPU'} · ${navigator.ml?'WebNN 可尝试':'WebNN 未开放'}`;
   $('perf-profile').value=v.profile;$('perf-backend').value=v.backend;$('perf-ocr').value=localStorage.getItem('desktop-ocr-backend')||'auto';$('local-external').value=v.external;$('local-external-model').value=v.externalModel;
  }catch(error){$('hardware-info').textContent=error.message;}
  $('perf-save').onclick=async()=>{try{await LocalQwen.configure({profile:$('perf-profile').value,backend:$('perf-backend').value,external:$('local-external').value,externalModel:$('local-external-model').value});localStorage.setItem('desktop-ocr-backend',$('perf-ocr').value);$('perf-status').textContent='已保存，下次识别时生效。';}catch(error){$('perf-status').textContent=error.message;}};
  $('backup-save').onclick=async()=>{const status=$('backup-status');try{status.textContent='正在生成备份…';status.textContent=await BankFiles.saveBackup(JSON.stringify(await collect()))?'备份已保存。':'已取消。';}catch(error){status.textContent=error.message;}};
  $('backup-restore').onclick=async()=>{const status=$('backup-status');try{const raw=await BankFiles.readBackup();if(!raw)return;status.textContent='正在恢复…';if(await restore(JSON.parse(raw))){status.textContent='恢复完成，正在刷新。';location.reload();}else status.textContent='已取消。';}catch(error){status.textContent=error.message;}};
  $('clear-recognition-cache').onclick=async()=>{if(!confirm('清除识别任务临时缓存？已保存的题库和学习记录不受影响。'))return;await transaction('course-recognition-cache','parts','readwrite',s=>s.clear());$('backup-status').textContent='识别缓存已清除。';};
 }
 document.addEventListener('DOMContentLoaded',init,{once:true});
})();

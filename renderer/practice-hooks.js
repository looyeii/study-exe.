'use strict';
(() => {
 const practice=window.CoursePractice;
 if(!practice||typeof progressKey==='undefined')return;
 const phys=progressKey==='physiology-question-bank-v2';
 if(!phys&&progressKey!=='medpsych-bank-v1')return;
 const storage=()=>JSON.parse(localStorage.getItem(progressKey)||'{}');
 const favorites=phys?'physiology-favorites-v1':'medpsych-favorites-v1';
 const metaKey='course-bank-progress-meta-v1';
 const slug=phys?'physiology':'medpsych';
 const params=new URLSearchParams(location.search);
 function syncScopedMeta(){
  try{
   const scoped=phys
    ?(typeof DATA!=='undefined'&&typeof passesScope==='function'?DATA.filter(passesScope):null)
    :(typeof qs!=='undefined'&&typeof questionScope!=='undefined'?qs.filter(questionScope.matches):null);
   if(!scoped)return;
   const doneScoped=scoped.filter(q=>Boolean(done[q.id])).length;
   const all=JSON.parse(localStorage.getItem(metaKey)||'{}')||{};
   all[slug]={key:progressKey,done:doneScoped,total:scoped.length,scoped:true,updatedAt:Date.now()};
   localStorage.setItem(metaKey,JSON.stringify(all));
  }catch{}
 }
 const save=saveProgress;
 if(phys){
  saveProgress=function(){
   const previous=storage();
   for(const id of new Set([...Object.keys(previous),...Object.keys(done)])){
    if(JSON.stringify(previous[id])===JSON.stringify(done[id]))continue;
    practice.change(progressKey,id,done[id],{clear:!done[id],wrong:previous[id]?.wrong!==done[id]?.wrong});
   }
   save();
   syncScopedMeta();
  };
 }else{
  saveProgress=function(q,record){
   practice.change(progressKey,q.id,record,{clear:!record,wrong:true});
   save(q,record);
   syncScopedMeta();
  };
 }
 document.addEventListener('click',e=>{
  if(e.target.closest('#confirm-reset,[data-confirm-reset]')){
   practice.reset(progressKey);
   setTimeout(syncScopedMeta,0);
  }
 },true);
 // The course maps and review sessions keep their original filters and navigation.
 const isMap=phys?bankMapMode:mobileMap;
 if(isMap)return;
 const ordinary=!params.has('mode')&&!params.has('fav')&&params.get('recite')!=='1'&&params.get('shuffle')!=='1';
 const origRank=new Map((phys?DATA:qs).map((q,i)=>[q.id,i]));
 let activeScope=null;
 let entryDone=new Set();
 const scopeSignature=()=>phys?`${chapter||''}`:`${chapter||''}|${params.get('chapter')||''}`;
 function refreshOrderSnapshot(force=false){
  if(!ordinary)return false;
  const sig=scopeSignature();
  if(!force&&sig===activeScope)return false;
  activeScope=sig;
  const latest=storage();
  entryDone=new Set(Object.keys(latest).filter(id=>Boolean(latest[id])));
  if(phys&&typeof DATA!=='undefined'){
   DATA.sort((a,b)=>{
    const da=entryDone.has(a.id)?1:0;
    const db=entryDone.has(b.id)?1:0;
    if(da!==db)return da-db;
    return (origRank.get(a.id)??0)-(origRank.get(b.id)??0);
   });
  }
  return true;
 }
 if(!phys&&ordinary){
  const origVisible=visible;
  visible=function(){
   const res=origVisible();
   if(!ordinary||mistakesOnly||state.value)return res;
   refreshOrderSnapshot(false);
   return res.slice().sort((a,b)=>{
    const da=entryDone.has(a.id)?1:0;
    const db=entryDone.has(b.id)?1:0;
    if(da!==db)return da-db;
    return (origRank.get(a.id)??0)-(origRank.get(b.id)??0);
   });
  };
 }
 const questions=()=>phys?list:visible();
 const renderPage=phys?render:draw;
 if(ordinary){
  refreshOrderSnapshot(true);
  if(!history.state?.returnQuestion&&!location.hash.includes('q=')){
   page=0;
   renderPage();
  }
 }
 let current=questions()[page*size]?.id;
 let restoring=false,restoringEntry=true;
 const renderWithPosition=function(){
  if(ordinary&&refreshOrderSnapshot(false)&&!restoring&&!location.hash.includes('q=')){
   page=0;
  }
  renderPage();
  const id=questions()[page*size]?.id;
  if(ordinary&&id&&current!==id&&!restoring&&(!phys||!showingWrong())){
   practice.visit(progressKey,id);
   restoringEntry=false;
  }
  current=id;
 };
 if(phys)render=renderWithPosition;
 else draw=renderWithPosition;
 function resume(){
  if(!ordinary||history.state?.returnQuestion||params.has('topic')||location.hash.includes('q='))return;
  const last=practice.last(progressKey);
  if(!last||entryDone.has(last))return;
  const index=questions().findIndex(q=>q.id===last);
  if(index<0||Math.floor(index/size)===page)return;
  restoring=true;
  page=Math.floor(index/size);renderWithPosition();restoring=false;
 }
 resume();
 addEventListener('pageshow',e=>{
  if(!e.persisted||!ordinary)return;
  done=storage();
  refreshOrderSnapshot(true);
  page=0;
  restoring=true;renderWithPosition();restoring=false;
 });
 window.addEventListener('course-practice-updated',e=>{
  if(e.detail!==progressKey)return;
  const updated=storage();
  const changed=JSON.stringify(updated[current])!==JSON.stringify(done[current]);
  done=updated;
  const activeDraft=phys
   ?document.querySelector('.practice-form input:checked,[aria-pressed="true"].choice')
   :document.querySelector('.choice-hit[aria-pressed="true"],.choice-letters button[aria-pressed="true"]');
  if(changed&&!activeDraft){
   restoring=true;renderWithPosition();restoring=false;
  }
  if(restoringEntry)resume();
  restoringEntry=false;
 });
 // Desktop course pages have a different header from the Android course map.
 if(!window.CourseSyncHost||!document.querySelector('link[href="/desktop/course.css"]'))return;
 const button=document.createElement('button');
 button.type='button';button.className='course-favorite';
 const refresh=()=>{
  const id=questions()[page*size]?.id;
  button.hidden=!id;
  button.dataset.id=id||'';
  const active=!!JSON.parse(localStorage.getItem(favorites)||'{}')[id];
  button.setAttribute('aria-pressed',String(active));
  button.textContent=active?'★ 已收藏':'☆ 收藏';
 };
 button.onclick=()=>{
  const id=button.dataset.id,stars=JSON.parse(localStorage.getItem(favorites)||'{}');
  const active=!stars[id];
  practice.favorite(favorites,id,active);
  if(active)stars[id]=1;else delete stars[id];
  localStorage.setItem(favorites,JSON.stringify(stars));refresh();
 };
 const dock=document.querySelector('.practice-scope');
 if(dock)dock.append(button);
 window.addEventListener('storage',e=>{if(e.key===favorites)refresh()});
 const update=phys?render:draw;
 const withFavorite=()=>{update();refresh()};
 if(phys)render=withFavorite;else draw=withFavorite;
 refresh();
})();

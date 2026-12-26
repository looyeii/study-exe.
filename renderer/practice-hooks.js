'use strict';
(() => {
 const practice=window.CoursePractice;
 if(!practice||typeof progressKey==='undefined')return;
 const phys=progressKey==='physiology-question-bank-v2';
 if(!phys&&progressKey!=='medpsych-bank-v1')return;
 const storage=()=>JSON.parse(localStorage.getItem(progressKey)||'{}');
 const favorites=phys?'physiology-favorites-v1':'medpsych-favorites-v1';
 const params=new URLSearchParams(location.search);
 const save=saveProgress;
 if(phys){
  saveProgress=function(){
   const previous=storage();
   for(const id of new Set([...Object.keys(previous),...Object.keys(done)])){
    if(JSON.stringify(previous[id])===JSON.stringify(done[id]))continue;
    practice.change(progressKey,id,done[id],{clear:!done[id],wrong:previous[id]?.wrong!==done[id]?.wrong});
   }
   save();
  };
 }else{
  saveProgress=function(q,record){
   practice.change(progressKey,q.id,record,{clear:!record,wrong:true});
   save(q,record);
  };
 }
 document.addEventListener('click',e=>{
  if(e.target.closest('#confirm-reset,[data-confirm-reset]'))practice.reset(progressKey);
 },true);
 // The course maps and review sessions keep their original filters and navigation.
 const isMap=phys?bankMapMode:mobileMap;
 if(isMap)return;
 const ordinary=!params.has('mode')&&!params.has('fav')&&params.get('recite')!=='1'&&params.get('shuffle')!=='1';
 const questions=()=>phys?list:visible();
 const renderPage=phys?render:draw;
 let current=questions()[page*size]?.id;
 let restoring=false,restoringEntry=true;
 const renderWithPosition=function(){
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
  if(!last)return;
  const index=questions().findIndex(q=>q.id===last);
  if(index<0||Math.floor(index/size)===page)return;
  restoring=true;
  page=Math.floor(index/size);renderWithPosition();restoring=false;
 }
 resume();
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

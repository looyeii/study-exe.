'use strict';

let mobileQuestions=null;
let mobileQuestionsPromise=null;
let bankMap, practiceScope, positionSelect;
let resetNotice='';

function loadMobileQuestions(){
 if(mobileQuestions)return Promise.resolve(mobileQuestions);
 const embedded=document.querySelector('#mobile-questions');
 if(embedded){
  mobileQuestions=JSON.parse(embedded.textContent);
  return Promise.resolve(mobileQuestions);
 }
 if(!mobileQuestionsPromise){
  mobileQuestionsPromise=fetch('mobile-questions.json')
   .then(r=>r.ok?r.json():{})
   .then(d=>{mobileQuestions=d||{};return mobileQuestions})
   .catch(()=>{mobileQuestions={};return mobileQuestions});
 }
 return mobileQuestionsPromise;
}

function bankLink(params={}){
 const values=new URLSearchParams(params).toString();
 return 'bank.html'+(values?'?'+values:'');
}

function setupMobileBank(){
 document.body.dataset.view=mobileMap?'map':'practice';
 document.body.toggleAttribute('data-settings-entry',mobileMap&&!mistakesOnly);
 if(mobileMap){
  bankMap=document.createElement('section');
  bankMap.className='study-map bank-map';
  document.querySelector('.bank main').prepend(bankMap);
  if(!mistakesOnly)initializePracticeReset();
  return;
 }

 const embedded=document.querySelector('#mobile-questions');
 if(embedded)mobileQuestions=JSON.parse(embedded.textContent);
 initializeMobileZoom();
 const pageHead=document.querySelector('.bank header.page');
 practiceScope=document.createElement('div');
 practiceScope.className='practice-scope';
 pageHead.before(practiceScope);

 const filters=document.createElement('details');
 filters.className='practice-filters';
 filters.innerHTML='<summary>搜索与筛选</summary>';
 const controls=document.querySelector('.controls');
 controls.before(filters);
 filters.append(controls);

 const nav=document.querySelector('.pages');
 nav.classList.add('practice-pages');
 document.querySelector('#prev').textContent='‹ 上一题';
 document.querySelector('#next').textContent='下一题 ›';
 const indicator=nav.querySelector('#page-status');
 indicator.hidden=true;
 positionSelect=document.createElement('select');
 positionSelect.setAttribute('aria-label','跳到指定题目');
 indicator.after(positionSelect);
 positionSelect.addEventListener('change',()=>{
  const next=Number(positionSelect.value);
  if(next===page)return;
  page=next;
  draw();
  scrollTo({top:0,behavior:'instant'});
 });
}

function initializePracticeReset(){
 const confirmation=document.createElement('dialog');
 confirmation.className='reset-practice';
 confirmation.setAttribute('aria-labelledby','reset-question');
 confirmation.setAttribute('aria-describedby','reset-effect');
 confirmation.innerHTML='<form method="dialog"><p id="reset-question">确认要一键重做吗？所有题目都将重置为未完成状态。</p>'+
  '<p id="reset-effect">错题集也会同时清空。</p><div class="reset-actions">'+
  '<button value="cancel" autofocus>取消</button><button type="button" data-confirm-reset>确认</button></div></form>';
 document.body.append(confirmation);
 bankMap.addEventListener('click',event=>{
  if(event.target.closest('[data-reset-practice]'))confirmation.showModal();
 });
 confirmation.querySelector('[data-confirm-reset]').addEventListener('click',()=>{
  try{
   localStorage.removeItem(progressKey);
   done={};
   drafts.clear();
   reviews.clear();
   resetNotice='已重置全部题目，可以重新作答。';
  }catch{
   resetNotice='重置失败，请重试。';
  }
  confirmation.close();
  draw();
  bankMap.querySelector('[data-reset-practice]').focus({preventScroll:true});
 });
}

function initializeMobileZoom(){
 const viewport=dialog.querySelector('.dialog-image');
 const controls=dialog.querySelector('.dialog-actions');
 const increase=controls.querySelector('#larger'), decrease=controls.querySelector('#smaller');
 const reset=document.createElement('button');
 reset.type='button';
 reset.id='zoom-fit';
 reset.setAttribute('aria-label','恢复适应屏幕');
 controls.insertBefore(decrease,increase);
 controls.insertBefore(reset,increase);
 dialog.classList.add('mobile-zoom');
 viewport.tabIndex=0;
 viewport.setAttribute('aria-label','拖动查看原图');

 const stops=[50,65,80,100,125,150,175,200,250,300,350,400];
 const min=stops[0], max=stops[stops.length-1];
 let percent=100, sourceWidth=1, pinch=null;
 function center(){
  const area=viewport.getBoundingClientRect();
  return {x:area.left+viewport.clientWidth/2,y:area.top+viewport.clientHeight/2};
 }
 function applyScale(next,focus=null,target=focus){
  const before=zoom.getBoundingClientRect();
  const fitWidth=Math.min(sourceWidth,viewport.clientWidth);
  percent=Math.min(max,Math.max(min,next));
  zoom.style.width=Math.round(fitWidth*percent/100)+'px';
  reset.textContent=Math.round(percent)+'%';
  decrease.disabled=percent<=min;
  increase.disabled=percent>=max;
  if(focus&&before.width&&before.height){
   const after=zoom.getBoundingClientRect();
   viewport.scrollLeft+=after.left+(focus.x-before.left)*after.width/before.width-target.x;
   viewport.scrollTop+=after.top+(focus.y-before.top)*after.height/before.height-target.y;
  }
 }
 function fit(){
  applyScale(100);
  viewport.scrollTo(0,0);
 }
 decrease.onclick=()=>applyScale(stops.filter(stop=>stop<percent-0.01).pop()??min,center());
 increase.onclick=()=>applyScale(stops.find(stop=>stop>percent+0.01)??max,center());
 reset.onclick=fit;
 root.addEventListener('click',event=>{
  const trigger=event.target.closest('[data-zoom]');
  if(!trigger)return;
  sourceWidth=Number(trigger.dataset.zoom);
  if(dialog.open)fit();
  else zoom.addEventListener('load',()=>{if(dialog.open)fit()},{once:true});
 });
 addEventListener('resize',()=>{if(dialog.open)applyScale(percent)});

 function pair(touches){
  const [a,b]=touches;
  return {distance:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),
   point:{x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2}};
 }
 viewport.addEventListener('touchstart',event=>{
  if(event.touches.length!==2)return;
  if(event.cancelable)event.preventDefault();
  const start=pair(event.touches);
  pinch={...start,percent};
 },{passive:false});
 viewport.addEventListener('touchmove',event=>{
  if(!pinch||event.touches.length!==2)return;
  if(event.cancelable)event.preventDefault();
  const next=pair(event.touches);
  applyScale(pinch.percent*next.distance/Math.max(1,pinch.distance),pinch.point,next.point);
  pinch.point=next.point;
 },{passive:false});
 for(const name of ['touchend','touchcancel'])viewport.addEventListener(name,()=>{pinch=null});
 dialog.addEventListener('close',()=>{pinch=null});
}

function renderBankMap(){
 const scoped=typeof questionScope!=='undefined'?qs.filter(questionScope.matches):qs;
 const pool=mistakesOnly?scoped.filter(isMistake):scoped;
 const mode=mistakesOnly?{mode:'mistakes'}:{};
 const count=scoped.filter(isMistake).length;
 const scoreMap=Object.fromEntries((examMeta?.blueprint||[]).map(row=>[row.id,row]));
 const orderedIds=Object.keys(chapterNames).filter(id=>id!=='exam').sort((a,b)=>a.localeCompare(b));
 const nodes=orderedIds.map(id=>{
  const title=chapterNames[id];
  const total=pool.filter(q=>linkedTopics(q).some(t=>t.startsWith(id))).length;
  const info=scoreMap[id];
  const meta=info?(info.score+' 分 · '+total+' 道题'):(total+' 道题');
  return {href:bankLink({...mode,chapter:id}),label:title,meta,id,chapterId:id};
 });
 if(chapterNames.exam){
  const examTotal=pool.filter(q=>q.topic==='exam').length;
  if(!mistakesOnly||examTotal>0){
   nodes.push({
    href:bankLink({...mode,chapter:'exam'}),
    label:chapterNames.exam,
    meta:examTotal+' 道真题 · 无解析 · 含标准答案',
    id:'真题',
    chapterId:'exam',
    kind:'exam'
   });
  }
 }
 const shuffleIcon='<svg class="map-btn-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>';
 const actions='<nav class="map-actions" aria-label="刷题入口"><div class="map-primary-group"><a class="map-primary" href="'+bankLink({...mode,play:'1'})+'">'+
  (mistakesOnly?'重做全部错题':'直接刷题')+'</a>'+
  '<a class="map-shuffle" href="'+bankLink({...mode,play:'1',shuffle:'1'})+'" title="打乱题目顺序刷题">'+shuffleIcon+'<span>乱序刷题</span></a></div>'+
  '<a href="'+bankLink({...mode,play:'1',recite:'1'})+'">背题模式</a>'+
  (mistakesOnly?'<a href="bank.html">返回题库</a>':'<a href="?mode=mistakes">错题集 <span class="mistake-count">'+count+'</span></a>'+
   '<button type="button" data-reset-practice>一键重做</button>')+'</nav>'+
  (!mistakesOnly?'<p class="reset-notice" role="status">'+text(resetNotice)+'</p>':'');
 const topicLinks=[];
 if(mistakesOnly&&pool.length){
  const counts=new Map();
  for(const q of pool)for(const id of linkedTopics(q))counts.set(id,(counts.get(id)??0)+1);
  for(const node of nodes){
   if(node.chapterId==='exam')continue;
   const linked=topics.filter(t=>t.id.startsWith(node.chapterId)&&counts.has(t.id));
   if(!linked.length)continue;
   topicLinks.push('<h2>'+text(node.label)+'</h2>'+linked.map(t=>
    '<a href="'+bankLink({...mode,topic:t.id})+'">'+text(t.title)+'<span>'+counts.get(t.id)+' 道</span></a>').join(''));
  }
 }
 const topicsPanel=topicLinks.length?'<details class="map-topic-links"><summary>按知识点重做</summary>'+topicLinks.join('')+'</details>':'';
 bankMap.innerHTML=mindMap(mistakesOnly?'错题集':'医学心理学题库',pool.length+' 道题',nodes,actions)+topicsPanel;
}

function updateMobilePosition(filtered){
 const scope=(typeof shuffleMode!=='undefined'&&shuffleMode?'乱序 · ':'')+(mistakesOnly?'错题集':chapter?chapterNames[chapter]:source.value||'全部章节');
 const links=mistakesOnly?{mode:'mistakes'}:{};
 practiceScope.innerHTML='<a href="'+bankLink(links)+'">‹ '+(mistakesOnly?'错题集':'题库导图')+'</a><span>'+text(scope)+'</span>';
 positionSelect.innerHTML=filtered.map((q,i)=>'<option value="'+i+'">'+(i+1)+' / '+filtered.length+'</option>').join('')||
  '<option>暂无题目</option>';
 positionSelect.disabled=!filtered.length;
 if(filtered.length)positionSelect.value=String(page);
}

function renderRaster([width,height,pixels]){
 return '<img class="mobile-raster" alt="" width="'+width+'" height="'+height+'" style="--raster-w:'+Math.round(width*.79)+'px" src="data:image/webp;base64,'+pixels+'">';
}

function androidPrompt(q){
 const art=mobileQuestions&&mobileQuestions[q.id];
 if(!art){
  loadMobileQuestions().then(()=>draw());
  const choices=q.rows.map((_,index)=>choiceButton(index,''));
  return choicePanel(q,'<p class="stem">'+text(q.stem)+'</p>',choices,true);
 }
 const body='<div class="stem mobile-stem" data-zoom="'+q.width+'"><span class="visually-hidden">'+text(q.stem)+'</span>'+renderRaster(art.stem)+'</div>';
 const choices=art.options.map((image,index)=>choiceButton(index,'',renderRaster(image)));
 return choicePanel(q,body,choices);
}

function mobileExplanation(q,answer){
 const hasAnalysis=Boolean(q.analysis&&q.analysis.trim())&&!q.noAnalysis;
 const answerHtml=text(answer).replace(/\n/g,'<br>');
 return '<details class="answer mobile-explanation" hidden>'+
  '<summary><span class="attempt-badge"></span> · '+(hasAnalysis?'答案与解析':'标准答案')+'</summary>'+
  '<h3>参考答案</h3><p>'+answerHtml+'</p>'+
  (hasAnalysis?'<h3>解析</h3><p>'+text(q.analysis)+'</p>':'')+
  '<p class="detail">核对依据　'+reference(q)+'</p></details>';
}

function updateMobileAnswer(article,q,attempt,correct,recite=false){
 const panel=article.querySelector('.mobile-explanation');
 if(!panel)return;
 if(recite){
  panel.hidden=false;
  panel.open=true;
  const badge=panel.querySelector('.attempt-badge');
  badge.textContent='背题模式';
  badge.dataset.result='correct';
  return;
 }
 panel.open=Boolean(attempt);
 const badge=panel.querySelector('.attempt-badge');
 badge.textContent=attempt?(correct?'正确':'错误'):'';
 badge.dataset.result=attempt?(correct?'correct':'wrong'):'';
}

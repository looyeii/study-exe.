'use strict';

function mobileEscape(value){
 return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

function mindMap(title,subtitle,nodes,actions='',topExtra=''){
 const html=nodes.map(node=>'<li><a class="map-node'+(node.kind==='exam'?' is-exam-paper':'')+'" href="'+mobileEscape(node.href)+'"'+(node.chapterId?' data-chapter-id="'+mobileEscape(node.chapterId)+'"':'')+'>'+
  (node.id?'<span class="node-index'+(node.kind==='exam'?' is-exam-badge':'')+'">'+mobileEscape(node.id)+'</span>':'')+
  '<span class="node-body"><strong>'+mobileEscape(node.label)+'</strong>'+
  (node.meta?'<small>'+mobileEscape(node.meta)+'</small>':'')+'</span></a></li>').join('');
 return '<header class="map-root"><h1>'+mobileEscape(title)+'</h1><p>'+mobileEscape(subtitle)+'</p></header>'+actions+topExtra+
  '<ul class="branches" aria-label="导图分支">'+html+'</ul>';
}

function blueprintMarkup(meta,forBank=false){
 if(!meta||!Array.isArray(meta.blueprint)||!meta.blueprint.length)return '';
 const chips=meta.blueprint.map(row=>{
  const href=forBank?('bank.html?chapter='+encodeURIComponent(row.id)):('#c'+row.id);
  return '<a class="bp-chip" href="'+href+'">'+
   '<span class="bp-top"><span class="bp-name">'+mobileEscape(row.title)+'</span><span class="bp-score">'+row.score+' 分</span></span>'+
   '<span class="bp-detail">'+mobileEscape(row.detail)+'</span></a>';
 }).join('');
 return '<section class="exam-blueprint" aria-label="考点分类分值分布">'+
  '<div class="bp-head"><strong>考点分类分值</strong><span>'+mobileEscape(meta.assessment||'')+'</span></div>'+
  '<div class="bp-grid">'+chips+'</div></section>';
}

function keepCurrentNavigation(){
 document.addEventListener('click',event=>{
  if(event.button!==0||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
  const chapter=event.target.closest('.rail-dock button[data-chapter][aria-pressed="true"]');
  const link=event.target.closest('a[href]');
  if(!chapter&&!link)return;
  const target=link?new URL(link.href):null;
  const sameLocation=target&&target.origin===location.origin&&target.pathname===location.pathname
    &&target.search===location.search&&target.hash===location.hash;
  if(!chapter&&!sameLocation&&!link?.matches('.mobile-tabs [aria-current="page"]'))return;
  event.preventDefault();
  event.stopPropagation();
  const menu=(chapter||link).closest('.rail-dock details');
  if(menu)menu.open=false;
 },true);
}

function initializeDock(){
 const dock=document.querySelector('.rail-dock, .course-rail-dock');
 if(!dock)return;
 const menus=[...document.querySelectorAll('.layout .rail')];
 for(const menu of menus){
  menu.open=document.documentElement.classList.contains('desk-mode');
  dock.append(menu);
  menu.addEventListener('toggle',()=>{
   if(menu.open)for(const sibling of menus)if(sibling!==menu)sibling.open=false;
  });
 }
 dock.querySelector('.chapters-rail')?.addEventListener('click',e=>{
  if(e.target.closest('a,button[data-chapter]')){
   dock.querySelector('.chapters-rail').open=false;
   scrollTo(0,0);
  }
 });
 document.addEventListener('pointerdown',e=>{
  if(!dock.contains(e.target))for(const menu of menus)menu.open=false;
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!document.querySelector('dialog[open]')){
   const open=menus.find(menu=>menu.open);
   if(open){open.open=false;open.querySelector('summary')?.focus()}
  }
 });
}

function initializeChecklist(){
 const main=document.querySelector('.layout main');
 const metaEl=document.querySelector('#exam-meta');
 const meta=metaEl?JSON.parse(metaEl.textContent):null;
 const scoreMap=Object.fromEntries((meta?.blueprint||[]).map(row=>[row.id,row]));
 const chapterList=[...main.querySelectorAll('.chapter')].map(section=>({
  element:section,
  id:section.id,
  code:section.id.slice(1),
  label:section.querySelector('h2').textContent.replace(/^\d+\s*/,''),
  items:[...section.querySelectorAll('.item')].map(item=>({
   element:item,id:item.id,code:item.querySelector('.code')?.textContent?.trim()||'',label:item.querySelector('h3').textContent
  }))
 }));
 const allItems=chapterList.flatMap(group=>group.items);
 const map=document.createElement('section');
 map.className='study-map checklist-map';
 main.prepend(map);
 const navigation=document.createElement('nav');
 navigation.className='topic-pages';
 navigation.setAttribute('aria-label','前后导航');
 navigation.innerHTML='<a class="topic-prev">‹ 上一知识点</a><a class="topic-parent">本章导图</a><a class="topic-next">下一知识点 ›</a>';
 main.append(navigation);

 const jump=document.createElement('select');
 jump.className='topic-jump';
 jump.setAttribute('aria-label','跳转到全部章节的知识点');
 jump.innerHTML='<option value="">全部知识点</option>'+chapterList.map(group=>
  '<optgroup label="'+mobileEscape(group.label)+'">'+group.items.map(item=>
   '<option value="'+item.id+'">'+mobileEscape(item.label)+'</option>').join('')+'</optgroup>').join('');
 document.querySelector('.rail-dock, .course-rail-dock')?.append(jump);
 jump.addEventListener('change',()=>{
  const val=jump.value;
  if(!val)return;
  if(document.body.dataset.view==='chapter'){
   const targetGroup=chapterList.find(g=>g.items.some(it=>it.id===val));
   if(targetGroup){
    const currentGroup=chapterList.find(g=>g.element.classList.contains('current-chapter'));
    if(targetGroup===currentGroup){
     scrollToTopicInChapter(targetGroup,val);
     return;
    }
    location.hash=targetGroup.id+'-all/'+val;
    return;
   }
  }
  if('#'+val!==location.hash)location.hash=val;
 });

 // Keep continuous full-chapter mode when switching chapters via sidebar rail
 document.addEventListener('click',event=>{
  if(document.body.dataset.view!=='chapter')return;
  const link=event.target.closest('.chapters-rail a[href^="#c"]');
  if(!link)return;
  const href=link.getAttribute('href');
  if(/^#c\d{2}$/.test(href)){
   event.preventDefault();
   location.hash=href.slice(1)+'-all';
  }
 },true);

 /* ---- Collapsible Apple-style right-edge tool orb (chapter full-read mode) ---- */
 const edgeTool=document.createElement('aside');
 edgeTool.className='edge-tool';
 edgeTool.dataset.open='false';
 edgeTool.hidden=true;
 edgeTool.setAttribute('aria-label','整章阅读工具');
 edgeTool.innerHTML=
  '<button type="button" class="edge-orb" aria-expanded="false" aria-label="展开阅读工具" title="展开阅读工具（可上下拖动）">'+
   '<span class="edge-orb-ring"><span class="edge-orb-core"></span></span>'+
  '</button>'+
  '<div class="edge-panel" hidden>'+
   '<div class="ep-head">'+
    '<span class="ep-title"></span>'+
    '<button type="button" class="ep-close" aria-label="收起工具" title="收起到右侧边缘">'+
     '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'+
    '</button>'+
   '</div>'+
   '<div class="ep-actions">'+
    '<button type="button" class="ep-act ep-pending" aria-pressed="false">'+
     '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" stroke-width="1.45"/><path d="M5.6 8.2 7.2 9.8 10.6 6.3" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/></svg>'+
     '<span>仅未掌握</span>'+
    '</button>'+
    '<button type="button" class="ep-act ep-top">'+
     '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M8 3.2 3.8 7.5M8 3.2l4.2 4.3M8 3.6v9.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'+
     '<span>回顶部</span>'+
    '</button>'+
    '<a class="ep-act ep-map" href="#">'+
     '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3 4.2h4v3.2H3V4.2Zm6 0h4v3.2H9V4.2ZM3 9.2h4v3.2H3V9.2Zm6 0h4v3.2H9V9.2Z" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/></svg>'+
     '<span>本章导图</span>'+
    '</a>'+
   '</div>'+
   '<div class="ep-toc-head">本章目录</div>'+
   '<nav class="ep-toc" aria-label="本章知识点目录"></nav>'+
  '</div>';
 document.body.append(edgeTool);

 const orbBtn=edgeTool.querySelector('.edge-orb');
 const panelEl=edgeTool.querySelector('.edge-panel');
 const epTitle=edgeTool.querySelector('.ep-title');
 const epClose=edgeTool.querySelector('.ep-close');
 const epPending=edgeTool.querySelector('.ep-pending');
 const epTop=edgeTool.querySelector('.ep-top');
 const epMap=edgeTool.querySelector('.ep-map');
 const epToc=edgeTool.querySelector('.ep-toc');
 let activeChapterGroup=null;
 let edgeRatio=0.62;
 try{
  const saved=parseFloat(sessionStorage.getItem('medpsych-edge-y')||'');
  if(Number.isFinite(saved)&&saved>=0.15&&saved<=0.86)edgeRatio=saved;
 }catch{}

 function applyEdgeY(){
  const minY=86, maxY=Math.max(minY+20,window.innerHeight-118);
  const y=Math.round(Math.min(maxY,Math.max(minY,window.innerHeight*edgeRatio)));
  edgeTool.style.setProperty('--edge-y',y+'px');
  if(edgeTool.dataset.open==='true')positionPanel();
 }
 function positionPanel(){
  const vh=window.innerHeight;
  const maxH=Math.max(220,Math.min(460,vh-152));
  panelEl.style.maxHeight=maxH+'px';
  const orbY=parseFloat(getComputedStyle(edgeTool).getPropertyValue('--edge-y'))||vh*0.62;
  const panelH=Math.min(maxH,panelEl.scrollHeight||320);
  const top=Math.round(Math.min(vh-panelH-74,Math.max(72,orbY-panelH*0.5)));
  panelEl.style.top=top+'px';
 }
 function setEdgeOpen(open){
  edgeTool.dataset.open=open?'true':'false';
  orbBtn.setAttribute('aria-expanded',String(open));
  panelEl.hidden=!open;
  if(open){
   updateCurrentTocHighlight();
   positionPanel();
   requestAnimationFrame(positionPanel);
  }
 }
 function updateCurrentTocHighlight(){
  if(!activeChapterGroup)return;
  let best=null,bestDist=Infinity;
  for(const it of activeChapterGroup.items){
   if(it.element.hidden||(activeChapterGroup.element.classList.contains('only-pending')&&it.element.classList.contains('done')))continue;
   const d=Math.abs(it.element.getBoundingClientRect().top-110);
   if(d<bestDist){bestDist=d;best=it.id;}
  }
  for(const btn of epToc.querySelectorAll('.ep-toc-item')){
   btn.classList.toggle('is-current',btn.dataset.target===best);
  }
 }

 // Vertical edge drag on orb + standard click/keyboard toggle
 let dragState=null,suppressClick=false;
 orbBtn.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  const startTop=parseFloat(getComputedStyle(edgeTool).getPropertyValue('--edge-y'))||window.innerHeight*edgeRatio;
  dragState={id:e.pointerId,startY:e.clientY,startTop,moved:false};
  orbBtn.setPointerCapture?.(e.pointerId);
 });
 orbBtn.addEventListener('pointermove',e=>{
  if(!dragState||e.pointerId!==dragState.id)return;
  const dy=e.clientY-dragState.startY;
  if(!dragState.moved&&Math.abs(dy)>6){
   dragState.moved=true;
   edgeTool.classList.add('is-dragging');
  }
  if(dragState.moved){
   const minY=86,maxY=Math.max(minY+20,window.innerHeight-118);
   const nextY=Math.min(maxY,Math.max(minY,dragState.startTop+dy));
   edgeRatio=nextY/Math.max(1,window.innerHeight);
   edgeTool.style.setProperty('--edge-y',Math.round(nextY)+'px');
  }
 });
 const finishDrag=e=>{
  if(!dragState||e.pointerId!==dragState.id)return;
  const wasMoved=dragState.moved;
  dragState=null;
  edgeTool.classList.remove('is-dragging');
  if(wasMoved){
   suppressClick=true;
   setTimeout(()=>{suppressClick=false},80);
   try{sessionStorage.setItem('medpsych-edge-y',edgeRatio.toFixed(3))}catch{}
  }
 };
 orbBtn.addEventListener('pointerup',finishDrag);
 orbBtn.addEventListener('pointercancel',()=>{dragState=null;edgeTool.classList.remove('is-dragging')});
 orbBtn.addEventListener('click',()=>{
  if(suppressClick)return;
  setEdgeOpen(edgeTool.dataset.open!=='true');
 });

 epClose.addEventListener('click',()=>setEdgeOpen(false));
 epTop.addEventListener('click',()=>{scrollTo({top:0,behavior:'smooth'});setEdgeOpen(false)});
 epMap.addEventListener('click',()=>setEdgeOpen(false));
 epPending.addEventListener('click',()=>{
  if(!activeChapterGroup)return;
  const next=!activeChapterGroup.element.classList.contains('only-pending');
  activeChapterGroup.element.classList.toggle('only-pending',next);
  refreshChapterState(activeChapterGroup);
 });
 epToc.addEventListener('click',e=>{
  const btn=e.target.closest('.ep-toc-item');
  if(!btn||!activeChapterGroup)return;
  scrollToTopicInChapter(activeChapterGroup,btn.dataset.target);
  setEdgeOpen(false);
 });
 document.addEventListener('pointerdown',e=>{
  if(edgeTool.dataset.open==='true'&&!edgeTool.contains(e.target))setEdgeOpen(false);
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&edgeTool.dataset.open==='true'){
   setEdgeOpen(false);
   orbBtn.focus();
  }
 });
 addEventListener('resize',applyEdgeY,{passive:true});
 applyEdgeY();

 const chapterMetaMap=new Map();
 const topicSwitchMap=new Map();

 function ensureChapterChrome(group){
  if(!topicSwitchMap.has(group.id)){
   const h2=group.element.querySelector(':scope > h2');
   const sw=document.createElement('a');
   sw.className='chapter-mode-switch';
   sw.innerHTML='<svg viewBox="0 0 16 16" width="13.5" height="13.5" aria-hidden="true"><path d="M2.5 3.5h4.2c1 0 1.3.5 1.3 1.2v8.2c-.4-.5-1-.7-1.7-.7H2.5V3.5Zm11 0H9.3c-1 0-1.3.5-1.3 1.2v8.2c.4-.5 1-.7 1.7-.7h3.8V3.5Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg><span>整章通读</span>';
   h2.append(sw);
   topicSwitchMap.set(group.id,sw);
  }
  if(chapterMetaMap.has(group.id))return chapterMetaMap.get(group.id);
  const info=scoreMap[group.code];
  const bar=document.createElement('div');
  bar.className='chapter-read-meta';
  bar.innerHTML=
   '<div class="crm-line">'+
    (info?'<span class="crm-score">'+info.score+' 分</span><span class="crm-detail">'+mobileEscape(info.detail)+'</span>':'')+
    '<span class="crm-progress"></span>'+
    '<span class="crm-filter-chip" hidden><span>仅看未掌握</span><button type="button" class="crm-show-all">显示全部</button></span>'+
   '</div>'+
   '<p class="cr-empty" hidden>本章知识点已全部标记掌握，可在右侧工具球中切换查看全部。</p>';
  group.element.querySelector(':scope > h2').after(bar);
  bar.querySelector('.crm-show-all').addEventListener('click',()=>{
   group.element.classList.remove('only-pending');
   refreshChapterState(group);
  });
  chapterMetaMap.set(group.id,bar);
  return bar;
 }

 function populateEdgeTool(group){
  activeChapterGroup=group;
  epMap.href='#'+group.id;
  epToc.innerHTML=group.items.map(it=>
   '<button type="button" class="ep-toc-item" data-target="'+mobileEscape(it.id)+'">'+
    (it.code?'<span class="ep-toc-code">'+mobileEscape(it.code)+'</span>':'')+
    '<span class="ep-toc-label">'+mobileEscape(it.label)+'</span>'+
    '<span class="ep-toc-dot" aria-hidden="true"></span>'+
   '</button>'
  ).join('');
  refreshChapterState(group);
 }

 function refreshChapterState(group){
  const bar=ensureChapterChrome(group);
  const doneCount=group.items.filter(it=>it.element.classList.contains('done')).length;
  const onlyPending=group.element.classList.contains('only-pending');
  bar.querySelector('.crm-progress').textContent='已掌握 '+doneCount+' / '+group.items.length;
  bar.querySelector('.crm-filter-chip').hidden=!onlyPending;
  bar.querySelector('.cr-empty').hidden=!(onlyPending&&doneCount===group.items.length);
  if(activeChapterGroup===group){
   epTitle.textContent=group.code+' · 已掌握 '+doneCount+' / '+group.items.length;
   epPending.setAttribute('aria-pressed',String(onlyPending));
   for(const btn of epToc.querySelectorAll('.ep-toc-item')){
    const it=group.items.find(x=>x.id===btn.dataset.target);
    btn.classList.toggle('is-done',Boolean(it?.element.classList.contains('done')));
   }
  }
 }

 function focusSubBlock(blockId){
  if(!blockId)return;
  const blockEl=document.getElementById(blockId);
  if(!blockEl)return;
  blockEl.classList.remove('is-block-focus');
  void blockEl.offsetWidth;
  blockEl.classList.add('is-block-focus');
  requestAnimationFrame(()=>{
   blockEl.scrollIntoView({behavior:'smooth',block:'center'});
  });
 }

 function scrollToTopicInChapter(group,topicId,blockId=''){
  const target=group.items.find(it=>it.id===topicId);
  if(!target)return;
  if(group.element.classList.contains('only-pending')&&target.element.classList.contains('done')){
   group.element.classList.remove('only-pending');
   refreshChapterState(group);
  }
  jump.value=topicId;
  if(blockId&&document.getElementById(blockId)){
   focusSubBlock(blockId);
   return;
  }
  requestAnimationFrame(()=>{
   target.element.scrollIntoView({behavior:'smooth',block:'start'});
   target.element.classList.remove('is-focus-flash');
   void target.element.offsetWidth;
   target.element.classList.add('is-focus-flash');
  });
 }

 main.addEventListener('change',e=>{
  if(!e.target.matches('input[data-topic]'))return;
  const sec=e.target.closest('.chapter');
  const g=sec?chapterList.find(x=>x.id===sec.id):null;
  if(g)setTimeout(()=>refreshChapterState(g),0);
 });

 const readAllIcon='<svg viewBox="0 0 16 16" width="14.5" height="14.5" aria-hidden="true"><path d="M2.5 3.5h4.2c1 0 1.3.5 1.3 1.2v8.2c-.4-.5-1-.7-1.7-.7H2.5V3.5Zm11 0H9.3c-1 0-1.3.5-1.3 1.2v8.2c.4-.5 1-.7 1.7-.7h3.8V3.5Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';

 function show(){
  const rawHash=location.hash.slice(1);
  const fullMatch=rawHash.match(/^(c\d{2})-all(?:\/([a-z0-9]+)(?:-(s\d+))?)?$/i);
  const fullGroup=fullMatch?chapterList.find(entry=>entry.id===fullMatch[1].toLowerCase()):null;
  const focusTopicId=fullMatch&&fullMatch[2]?fullMatch[2].toLowerCase():'';
  const focusChapterBlockId=fullMatch&&fullMatch[2]&&fullMatch[3]?(focusTopicId+'-'+fullMatch[3].toLowerCase()):'';
  const blockMatch=!fullGroup?rawHash.match(/^(k[a-z0-9]+)-(s\d+)$/i):null;
  const targetTopicId=blockMatch?blockMatch[1].toLowerCase():rawHash;
  const focusBlockId=blockMatch?(blockMatch[1].toLowerCase()+'-'+blockMatch[2].toLowerCase()):'';
  const item=fullGroup?null:allItems.find(entry=>entry.id===targetTopicId);
  const group=fullGroup||chapterList.find(entry=>entry.id===rawHash||entry.items.includes(item));

  document.body.dataset.view=fullGroup?'chapter':item?'topic':group?'topic-map':'map';
  document.body.toggleAttribute('data-settings-entry',!group);
  for(const chapter of chapterList)chapter.element.classList.toggle('current-chapter',chapter===group);
  for(const node of allItems)node.element.classList.toggle('current-topic',node===item);

  jump.value=item?.id||focusTopicId||'';
  navigation.hidden=!(item||fullGroup);

  const prevLink=navigation.querySelector('.topic-prev');
  const parentLink=navigation.querySelector('.topic-parent');
  const nextLink=navigation.querySelector('.topic-next');

  if(fullGroup){
   ensureChapterChrome(fullGroup);
   populateEdgeTool(fullGroup);
   setEdgeOpen(false);
   edgeTool.hidden=false;
   applyEdgeY();
   const idx=chapterList.indexOf(fullGroup);
   const prevCh=chapterList[idx-1];
   const nextCh=chapterList[idx+1];
   prevLink.textContent='‹ 上一大章';
   nextLink.textContent='下一大章 ›';
   for(const [link,neighbor] of [[prevLink,prevCh],[nextLink,nextCh]]){
    if(neighbor){
     link.href='#'+neighbor.id+'-all';
     link.title=neighbor.label;
     link.removeAttribute('aria-disabled');
    }else{
     link.removeAttribute('href');
     link.title='';
     link.setAttribute('aria-disabled','true');
    }
   }
   parentLink.href='#'+fullGroup.id;
   parentLink.textContent='本章导图';
   document.title=fullGroup.label+' · 整章通读 · 医学心理学';
   if(focusTopicId){
    scrollToTopicInChapter(fullGroup,focusTopicId,focusChapterBlockId);
   }else{
    scrollTo(0,0);
   }
  }else if(item){
   setEdgeOpen(false);
   edgeTool.hidden=true;
   ensureChapterChrome(group);
   const sw=topicSwitchMap.get(group.id);
   if(sw)sw.href='#'+group.id+'-all/'+item.id;
   prevLink.textContent='‹ 上一知识点';
   nextLink.textContent='下一知识点 ›';
   const index=allItems.indexOf(item);
   for(const [link,neighbor] of [[prevLink,allItems[index-1]],[nextLink,allItems[index+1]]]){
    if(neighbor){
     link.href='#'+neighbor.id;
     link.title=neighbor.label;
     link.removeAttribute('aria-disabled');
    }else{
     link.removeAttribute('href');
     link.title='';
     link.setAttribute('aria-disabled','true');
    }
   }
   parentLink.href='#'+group.id;
   parentLink.textContent='本章导图';
   document.title=item.label+' · 医学心理学';
   if(focusBlockId){
    focusSubBlock(focusBlockId);
   }else{
    scrollTo(0,0);
   }
  }else{
   setEdgeOpen(false);
   edgeTool.hidden=true;
   let nodes;
   if(group){
    nodes=group.items.map(node=>({
     href:'#'+node.id,label:node.label,id:node.code,meta:node.element.classList.contains('done')?'已掌握':''
    }));
   }else{
    nodes=chapterList.map(node=>{
     const info=scoreMap[node.code];
     const metaText=info?(info.score+' 分 · '+node.items.length+' 个知识点'):(node.items.length+' 个知识点');
     return {href:'#'+node.id,label:node.label,id:node.code,chapterId:node.code,meta:metaText};
    });
    if(meta?.pastExam){
     nodes.push({
      href:'bank.html?chapter=exam',
      label:meta.pastExam.title,
      id:'真题',
      chapterId:'exam',
      kind:'exam',
      meta:meta.pastExam.meta+' · 去刷题'
     });
    }
   }
   const actions=group
    ?'<div class="map-actions"><a href="#">‹ 全部考点分类</a><a class="map-primary map-read-all" href="#'+mobileEscape(group.id)+'-all">'+readAllIcon+'<span>整章通读 · '+group.items.length+' 节</span></a></div>'
    :'';
   const topExtra=group?'':blueprintMarkup(meta,false);
   const groupInfo=group?scoreMap[group.code]:null;
   const sub=group?(groupInfo?(groupInfo.score+' 分 · '+groupInfo.detail+' · '+nodes.length+' 个知识点'):(nodes.length+' 个知识点')):
    (chapterList.length+' 大考点分类 · '+allItems.length+' 个知识点');
   map.innerHTML=mindMap(group?.label??'医学心理学复习清单',sub,nodes,actions,topExtra);
   document.title=(group?.label??'复习清单')+' · 医学心理学';
   scrollTo(0,0);
  }
 }
 addEventListener('hashchange',show);
 show();
}

function updateHomeProgress(){
 for(const [key,id,unit] of [
  ['medpsych-checklist-v1','check-progress','个已掌握'],
  ['medpsych-bank-v1','bank-progress','道已完成']
 ]){
  try{
   const count=Object.values(JSON.parse(localStorage.getItem(key)||'{}')).filter(Boolean).length;
   if(count)document.getElementById(id).textContent=count+' '+unit;
  }catch{}
 }
}

document.addEventListener('DOMContentLoaded',()=>{
 const screen=document.body.dataset.screen;
 keepCurrentNavigation();
 initializeDock();
 if(screen==='checklist')initializeChecklist();
 if(screen==='bank'&&document.body.dataset.view)document.body.dataset.bankReady='true';
 if(screen==='home'){
  updateHomeProgress();
  addEventListener('pageshow',updateHomeProgress);
 }
});

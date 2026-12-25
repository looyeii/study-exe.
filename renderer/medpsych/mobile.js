'use strict';

function mobileEscape(value){
 return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

function mindMap(title,subtitle,nodes,actions=''){
 const html=nodes.map(node=>'<li><a class="map-node" href="'+mobileEscape(node.href)+'">'+
  (node.id?'<span class="node-index">'+mobileEscape(node.id)+'</span>':'')+
  '<span class="node-body"><strong>'+mobileEscape(node.label)+'</strong>'+
  (node.meta?'<small>'+mobileEscape(node.meta)+'</small>':'')+'</span></a></li>').join('');
 return '<header class="map-root"><h1>'+mobileEscape(title)+'</h1><p>'+mobileEscape(subtitle)+'</p></header>'+actions+
  '<ul class="branches" aria-label="导图分支">'+html+'</ul>';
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
 const dock=document.querySelector('.rail-dock');
 const menus=[...document.querySelectorAll('.layout .rail')];
 for(const menu of menus){
  menu.open=false;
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
 const chapterList=[...main.querySelectorAll('.chapter')].map(section=>({
  element:section,
  id:section.id,
  label:section.querySelector('h2').textContent.replace(/^\d+\s*/,''),
  items:[...section.querySelectorAll('.item')].map(item=>({
   element:item,id:item.id,label:item.querySelector('h3').textContent
  }))
 }));
 const allItems=chapterList.flatMap(group=>group.items);
 const map=document.createElement('section');
 map.className='study-map checklist-map';
 main.prepend(map);
 const navigation=document.createElement('nav');
 navigation.className='topic-pages';
 navigation.setAttribute('aria-label','前后知识点');
 navigation.innerHTML='<a class="topic-prev">‹ 上一知识点</a><a class="topic-parent">本章导图</a><a class="topic-next">下一知识点 ›</a>';
 main.append(navigation);

 const jump=document.createElement('select');
 jump.className='topic-jump';
 jump.setAttribute('aria-label','跳转到全部章节的知识点');
 jump.innerHTML='<option value="">全部知识点</option>'+chapterList.map(group=>
  '<optgroup label="'+mobileEscape(group.label)+'">'+group.items.map(item=>
   '<option value="'+item.id+'">'+mobileEscape(item.label)+'</option>').join('')+'</optgroup>').join('');
 document.querySelector('.rail-dock').append(jump);
 jump.addEventListener('change',()=>{
  if(jump.value&&'#'+jump.value!==location.hash)location.hash=jump.value;
 });

 function show(){
  const id=location.hash.slice(1);
  const item=allItems.find(entry=>entry.id===id);
  const group=chapterList.find(entry=>entry.id===id||entry.items.includes(item));
  document.body.dataset.view=item?'topic':group?'topic-map':'map';
  document.body.toggleAttribute('data-settings-entry',!group);
  for(const chapter of chapterList)chapter.element.classList.toggle('current-chapter',chapter===group);
  for(const node of allItems)node.element.classList.toggle('current-topic',node===item);
  jump.value=item?.id??'';
  navigation.hidden=!item;
  if(item){
   const index=allItems.indexOf(item);
   for(const [link,neighbor] of [[navigation.querySelector('.topic-prev'),allItems[index-1]],[navigation.querySelector('.topic-next'),allItems[index+1]]]){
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
   navigation.querySelector('.topic-parent').href='#'+group.id;
   document.title=item.label+' · 医学心理学';
  }else{
   const nodes=group?group.items.map(node=>({
    href:'#'+node.id,label:node.label,meta:node.element.classList.contains('done')?'已掌握':''
   })):chapterList.map(node=>({
    href:'#'+node.id,label:node.label,id:node.id.slice(1),meta:node.items.length+' 个知识点'
   }));
   const actions=group?'<div class="map-actions"><a href="#">‹ 全部章节</a></div>':'';
   map.innerHTML=mindMap(group?.label??'医学心理学复习清单',group?nodes.length+' 个知识点':'11 章 · '+allItems.length+' 个知识点',nodes,actions);
   document.title=(group?.label??'复习清单')+' · 医学心理学';
  }
  scrollTo(0,0);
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

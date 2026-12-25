'use strict';
const checklistFile='生理学复习清单.html';
const bankFile='生理学题库.html';
const escapeText=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

function studyMap(title,subtitle,nodes,actions=''){
 return `<header class="map-root"><h1>${escapeText(title)}</h1><p>${escapeText(subtitle)}</p></header>${actions}<ul class="branches">${nodes.map(node=>
  `<li><a class="map-node" href="${escapeText(node.href)}">${node.id?`<span class="node-index">${escapeText(node.id)}</span>`:''}<span class="node-body"><strong>${escapeText(node.label)}</strong>${node.meta?`<small>${escapeText(node.meta)}</small>`:''}</span></a></li>`
 ).join('')}</ul>`;
}

function dockMenu(label){
 const menu=document.createElement('details');
 menu.className='dock-menu';
 menu.innerHTML=`<summary>${escapeText(label)}</summary><div class="dock-panel"></div>`;
 document.querySelector('.rail-dock').append(menu);
 return menu;
}

function setupChecklist(){
 const main=document.querySelector('main');
 const chapters=[...main.querySelectorAll('section[id^=c]')].map(element=>({
  element,id:element.id,label:element.querySelector('h2').textContent,
  items:[...element.querySelectorAll('.item')].map(item=>({element:item,id:item.id,label:item.querySelector('.title').textContent})),
 }));
 const items=chapters.flatMap(ch=>ch.items);
 const map=document.createElement('section');
 map.className='study-map';
 main.prepend(map);
 const chapterMenu=dockMenu('章节');
 chapterMenu.querySelector('.dock-panel').innerHTML=chapters.map(ch=>`<a href="#${ch.id}">${escapeText(ch.label)}</a>`).join('');
 const jump=document.createElement('select');
 jump.className='topic-jump';
 jump.setAttribute('aria-label','跨章跳转到知识点');
 jump.innerHTML='<option value="">知识点</option>'+chapters.map(ch=>`<optgroup label="${escapeText(ch.label)}">${ch.items.map(item=>`<option value="${item.id}">${escapeText(item.label)}</option>`).join('')}</optgroup>`).join('');
 document.querySelector('.rail-dock').append(jump);
 jump.onchange=()=>{if(jump.value)location.hash=jump.value};
 const paging=document.createElement('nav');
 paging.className='topic-pages';
 paging.setAttribute('aria-label','前后知识点');
 paging.innerHTML='<a>‹ 上一知识点</a><a>本章导图</a><a>下一知识点 ›</a>';
 main.append(paging);
 function show(){
  const hash=location.hash.slice(1);
  const item=items.find(i=>i.id===hash);
  const chapter=chapters.find(c=>c.id===hash||(item&&c.items.includes(item)));
  document.body.dataset.view=item?'topic':chapter?'topic-map':'map';
  for(const group of chapters)group.element.classList.toggle('current-chapter',group===chapter);
  for(const entry of items)entry.element.classList.toggle('current-topic',entry===item);
  jump.hidden=!item;
  paging.hidden=!item;
  jump.value=item?.id||'';
  if(item){
   const index=items.indexOf(item);
   const links=paging.querySelectorAll('a');
   for(const [link,target] of [[links[0],items[index-1]],[links[2],items[index+1]]]){
    if(target){link.href='#'+target.id;link.title=target.label;link.removeAttribute('aria-disabled')}
    else{link.removeAttribute('href');link.setAttribute('aria-disabled','true')}
   }
   links[1].href='#'+chapter.id;
   document.title=item.label+' · 生理学';
  }else{
   const nodes=chapter?chapter.items.map(entry=>({href:'#'+entry.id,label:entry.label,meta:entry.element.classList.contains('done')?'已掌握':''})):
    chapters.map(ch=>({href:'#'+ch.id,id:ch.id.slice(1),label:ch.label,meta:ch.items.length+' 个知识点'}));
   map.innerHTML=studyMap(chapter?.label||'生理学复习清单',chapter?nodes.length+' 个知识点':`${chapters.length} 章 · ${items.length} 个知识点`,nodes,
    chapter?'<div class="map-actions"><a href="#">‹ 全部章节</a></div>':'');
   document.title='生理学复习清单';
  }
  chapterMenu.open=false;
  scrollTo(0,0);
 }
 addEventListener('hashchange',show);
 addEventListener('pageshow',event=>{if(event.persisted)show()});
 show();
}

function updateHomeProgress(){
 for(const [key,id,unit] of [['physiology-checklist-v1','check-progress','个已掌握'],['physiology-question-bank-v2','bank-progress','道已完成']]){
  try{
   const n=Object.values(JSON.parse(localStorage.getItem(key)||'{}')).filter(Boolean).length;
   if(n)document.getElementById(id).textContent=n.toLocaleString('zh-CN')+' '+unit;
  }catch{}
 }
}

document.addEventListener('pointerdown',event=>{
 for(const menu of document.querySelectorAll('.rail-dock details[open]')){
  if(!menu.contains(event.target))menu.open=false;
 }
});
document.addEventListener('keydown',event=>{
 if(event.key!=='Escape'||document.querySelector('dialog[open]'))return;
 for(const menu of document.querySelectorAll('.rail-dock details[open]')){
  menu.open=false;
  menu.querySelector('summary').focus();
 }
});
document.addEventListener('DOMContentLoaded',()=>{
 const screen=document.body.dataset.screen;
 if(screen==='checklist')setupChecklist();
 if(screen==='home'){updateHomeProgress();addEventListener('pageshow',updateHomeProgress)}
});

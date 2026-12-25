(() => {
  'use strict';
  const reader = document.querySelector('.reader');
  const guide = reader.dataset.page === 'checklist';
  const questions = reader.dataset.page === 'recall';
  const nodes = [...reader.querySelectorAll(guide ? 'main > section' : questions ? 'article[id]' : 'section[id]')];
  const menu = reader.querySelectorAll(':scope > header,:scope > nav');
  const turn = reader.querySelector('.turn');
  const brand = document.querySelector('.course-switch');
  let current;
  let recite = questions && new URLSearchParams(location.search).get('recite') === '1';
  if (questions) {
    const bar = document.querySelector('.app-bar-inner');
    if (bar) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'genetics-recite-toggle';
      btn.style.cssText = 'border:1px solid var(--line,#cbd5e1);background:transparent;color:inherit;padding:4px 10px;border-radius:999px;font-size:13px;cursor:pointer;margin-left:auto;margin-right:8px';
      const syncBtn = () => {
        btn.textContent = recite ? '背题模式：开' : '背题模式';
        btn.setAttribute('aria-pressed', String(recite));
      };
      syncBtn();
      btn.onclick = () => {
        recite = !recite;
        syncBtn();
        if (current) current.querySelectorAll('details').forEach(el => { el.open = recite; });
      };
      const backLink = bar.querySelector('a:not(.app-mark)');
      if (backLink) bar.insertBefore(btn, backLink);
      else bar.append(btn);
    }
  }
  const key=()=> 'genetics-reading:'+ (current?.id||'directory');
  let saveTimer=0;
  const savePosition=()=>{
    if(!guide)return;
    clearTimeout(saveTimer);
    saveTimer=0;
    const open=current?[...current.querySelectorAll('details')].flatMap((d,i)=>d.open?[i]:[]):[];
    sessionStorage.setItem(key(),JSON.stringify({y:scrollY,open}));
  };
  const scheduleSave=()=>{
    if(!guide||saveTimer)return;
    saveTimer=setTimeout(savePosition,150);
  };
  if(guide){
    history.scrollRestoration='manual';
    window.addEventListener('scroll',scheduleSave,{passive:true});
    window.addEventListener('pagehide',savePosition);
    document.addEventListener('toggle',savePosition,true);
    for(const [i,node] of nodes.entries()){
      const footer=node.querySelector(':scope > footer');
      if(!footer)continue;
      const link=(target,label)=>target?'<a href="#'+target+'">'+label+'</a>':'<button disabled>'+label+'</button>';
      footer.innerHTML=link(nodes[i-1]?.id,'上一章')+link('top','章节目录')+link(nodes[i+1]?.id,'下一章');
    }
  }
  function show() {
    const target = document.getElementById(location.hash.slice(1));
    current = nodes.find(n => n.contains(target)) || (guide ? null : nodes[0]);
    for (const el of menu) el.hidden = !!current;
    for (const node of nodes) node.hidden = node !== current;
    if (guide) {
      brand.href = current ? '#top' : '/checklist.html';
      brand.setAttribute('aria-label', current ? '返回医学遗传学章节目录' : '切换学科，当前学科医学遗传学');
    }
    if(guide){
      document.body.classList.toggle('chapter-open',!!current);
      const saved=JSON.parse(sessionStorage.getItem(key())||'null');
      if(current&&saved)current.querySelectorAll('details').forEach((d,i)=>{d.open=saved.open.includes(i)});
      if(target&&target!==current&&current)target.scrollIntoView({block:'start'});
      else scrollTo(0,saved?.y||0);
      return;
    }
    if (!current) { scrollTo(0,0); return; }
    current.querySelectorAll('details').forEach(el => el.open = recite);
    if (turn) {
      const i = nodes.indexOf(current);
      turn.querySelector('span').textContent = (i+1) + ' / ' + nodes.length;
      turn.firstElementChild.disabled = i === 0;
      turn.lastElementChild.disabled = i === nodes.length - 1;
    }
    if (target && target !== current) target.scrollIntoView({block:'start'});
    else scrollTo(0,0);
  }
  function change(step) {
    if (!current) return;
    const target = nodes[nodes.indexOf(current) + step];
    if (!target) {
      if (guide && step > 0) location.hash = 'top';
      return;
    }
    if (guide) location.hash = target.id;
    else {
      // Keep one history entry for a question or figure session.
      history.replaceState(null, '', '#' + target.id);
      show();
    }
  }
  if (turn) {
    turn.firstElementChild.textContent = questions ? '上一题' : '上一组';
    turn.lastElementChild.textContent = questions ? '下一题' : '下一组';
    turn.firstElementChild.onclick = () => change(-1);
    turn.lastElementChild.onclick = () => change(1);
    const back = document.querySelector('.app-bar a:not(.app-mark)');
    if (document.referrer && new URL(document.referrer).pathname === '/genetics/checklist.html') {
      back.href = document.referrer;
      back.onclick = event => {
        event.preventDefault();
        history.back();
      };
    }
  }
  window.turnGeneticsPage = change;
  window.addEventListener('hashchange',show);
  show();
})();

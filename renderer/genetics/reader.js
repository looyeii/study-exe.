(() => {
  'use strict';
  const reader = document.querySelector('.reader');
  if (!reader) return;
  const guide = reader.dataset.page === 'checklist';
  const questions = reader.dataset.page === 'recall';
  const nodes = [...reader.querySelectorAll(guide ? 'main > section' : questions ? 'article[id]' : 'section[id]')];
  const menu = reader.querySelectorAll(':scope > header,:scope > nav');
  const turn = reader.querySelector('.turn');
  const brand = document.querySelector('.course-switch');
  let current;
  let recite = questions && new URLSearchParams(location.search).get('recite') === '1';

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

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

  /* ---- Mobile edge-tool (chapter TOC + top + directory, no reviewed state) ---- */
  let edgeTool = null;
  let epTitle, epToc;

  function refreshChapterToc() {
    if (!current) return;
    const kps = [...current.querySelectorAll('article.g-kp')];
    if (epTitle) {
      epTitle.textContent = current.querySelector('.chapter-title h2')?.textContent?.trim() || '本章目录';
    }
    if (epToc) {
      epToc.innerHTML = kps.map(kp => {
        const num = kp.querySelector('.g-kp-num')?.textContent?.trim() || '';
        const title = kp.querySelector('.g-kp-head h3')?.textContent?.trim() || '';
        return `<button type="button" class="ep-toc-item" data-target="${esc(kp.id)}">` +
          `<span class="ep-toc-code">${esc(num)}</span>` +
          `<span class="ep-toc-label">${esc(title)}</span></button>`;
      }).join('');
    }
    window.dispatchEvent(new CustomEvent('genetics-chapter-updated', { detail: { chapter: current.id } }));
  }

  function initEdgeTool() {
    if (!guide) return;
    edgeTool = document.createElement('aside');
    edgeTool.className = 'edge-tool genetics-edge-tool';
    edgeTool.dataset.open = 'false';
    edgeTool.hidden = true;
    edgeTool.setAttribute('aria-label', '本章导航');
    edgeTool.innerHTML =
      '<button type="button" class="edge-orb" aria-expanded="false" aria-label="展开本章导航">' +
        '<span class="edge-orb-ring"><span class="edge-orb-core"></span></span>' +
      '</button>' +
      '<div class="edge-panel" hidden>' +
        '<div class="ep-head">' +
          '<span class="ep-title"></span>' +
          '<button type="button" class="ep-close" aria-label="收起">' +
            '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="ep-actions">' +
          '<button type="button" class="ep-act ep-top">' +
            '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M8 3.2 3.8 7.5M8 3.2l4.2 4.3M8 3.6v9.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '<span>回顶部</span>' +
          '</button>' +
          '<a class="ep-act ep-map" href="#top">' +
            '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3 4.2h4v3.2H3V4.2Zm6 0h4v3.2H9V4.2ZM3 9.2h4v3.2H3V9.2Zm6 0h4v3.2H9V9.2Z" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/></svg>' +
            '<span>章节目录</span>' +
          '</a>' +
        '</div>' +
        '<div class="ep-toc-head">本章知识点</div>' +
        '<nav class="ep-toc" aria-label="本章知识点目录"></nav>' +
      '</div>';
    document.body.append(edgeTool);

    const orbBtn = edgeTool.querySelector('.edge-orb');
    const panelEl = edgeTool.querySelector('.edge-panel');
    epTitle = edgeTool.querySelector('.ep-title');
    const epClose = edgeTool.querySelector('.ep-close');
    const epTop = edgeTool.querySelector('.ep-top');
    epToc = edgeTool.querySelector('.ep-toc');

    let edgeRatio = 0.62;
    try {
      const saved = parseFloat(sessionStorage.getItem('genetics-edge-y') || '');
      if (Number.isFinite(saved) && saved >= 0.15 && saved <= 0.86) edgeRatio = saved;
    } catch {}

    function positionPanel() {
      const vh = window.innerHeight;
      const maxH = Math.max(220, Math.min(460, vh - 152));
      panelEl.style.maxHeight = maxH + 'px';
      const orbY = parseFloat(getComputedStyle(edgeTool).getPropertyValue('--edge-y')) || vh * 0.62;
      const panelH = Math.min(maxH, panelEl.scrollHeight || 320);
      const top = Math.round(Math.min(vh - panelH - 74, Math.max(72, orbY - panelH * 0.5)));
      panelEl.style.top = top + 'px';
    }
    function applyEdgeY() {
      const minY = 86, maxY = Math.max(minY + 20, window.innerHeight - 118);
      const y = Math.round(Math.min(maxY, Math.max(minY, window.innerHeight * edgeRatio)));
      edgeTool.style.setProperty('--edge-y', y + 'px');
      if (edgeTool.dataset.open === 'true') positionPanel();
    }
    function setOpen(open) {
      edgeTool.dataset.open = open ? 'true' : 'false';
      orbBtn.setAttribute('aria-expanded', String(open));
      panelEl.hidden = !open;
      if (open) {
        updateTocHighlight();
        positionPanel();
        requestAnimationFrame(positionPanel);
      }
    }
    function updateTocHighlight() {
      if (!current) return;
      let best = null, bestDist = Infinity;
      for (const kp of current.querySelectorAll('article.g-kp')) {
        const d = Math.abs(kp.getBoundingClientRect().top - 96);
        if (d < bestDist) { bestDist = d; best = kp.id; }
      }
      for (const btn of epToc.querySelectorAll('.ep-toc-item')) {
        btn.classList.toggle('is-current', btn.dataset.target === best);
      }
    }

    let drag = null, suppressClick = false;
    orbBtn.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      const startTop = parseFloat(getComputedStyle(edgeTool).getPropertyValue('--edge-y')) || window.innerHeight * edgeRatio;
      drag = { id: e.pointerId, startY: e.clientY, startTop, moved: false };
      orbBtn.setPointerCapture?.(e.pointerId);
    });
    orbBtn.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      const dy = e.clientY - drag.startY;
      if (!drag.moved && Math.abs(dy) > 6) {
        drag.moved = true;
        edgeTool.classList.add('is-dragging');
      }
      if (drag.moved) {
        const minY = 86, maxY = Math.max(minY + 20, window.innerHeight - 118);
        const nextY = Math.min(maxY, Math.max(minY, drag.startTop + dy));
        edgeRatio = nextY / Math.max(1, window.innerHeight);
        edgeTool.style.setProperty('--edge-y', Math.round(nextY) + 'px');
      }
    });
    const endDrag = e => {
      if (!drag || e.pointerId !== drag.id) return;
      const moved = drag.moved;
      drag = null;
      edgeTool.classList.remove('is-dragging');
      if (moved) {
        suppressClick = true;
        try { sessionStorage.setItem('genetics-edge-y', String(edgeRatio)); } catch {}
        setTimeout(() => { suppressClick = false; }, 60);
      }
    };
    orbBtn.addEventListener('pointerup', endDrag);
    orbBtn.addEventListener('pointercancel', endDrag);
    orbBtn.addEventListener('click', () => {
      if (suppressClick) return;
      setOpen(true);
    });
    epClose.addEventListener('click', () => setOpen(false));
    document.addEventListener('pointerdown', e => {
      if (edgeTool.dataset.open === 'true' && !edgeTool.contains(e.target)) setOpen(false);
    });
    epTop.addEventListener('click', () => {
      setOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    epToc.addEventListener('click', e => {
      const btn = e.target.closest('.ep-toc-item');
      if (!btn) return;
      const target = document.getElementById(btn.dataset.target);
      if (target) {
        setOpen(false);
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.classList.remove('is-kp-focus');
        void target.offsetWidth;
        target.classList.add('is-kp-focus');
      }
    });
    window.addEventListener('resize', applyEdgeY, { passive: true });
    applyEdgeY();
  }

  function initGuideSearch() {
    if (!guide) return;
    const dataEl = document.getElementById('kp-index-data');
    const searchInput = document.getElementById('guide-search');
    const resultBox = document.getElementById('guide-search-results');
    const navEl = reader.querySelector(':scope > nav');
    if (!dataEl || !searchInput || !resultBox) return;

    const indexData = JSON.parse(dataEl.textContent || '[]');
    function runSearch() {
      const kw = searchInput.value.trim().toLowerCase();
      resultBox.hidden = !kw;
      if (navEl && !current) navEl.hidden = Boolean(kw);
      if (!kw) {
        resultBox.innerHTML = '';
        return;
      }
      const hits = indexData.filter(item => {
        const hay = (item.num + ' ' + item.title + ' ' + item.chTitle + ' ' + item.text).toLowerCase();
        return hay.includes(kw);
      });
      if (!hits.length) {
        resultBox.innerHTML = '<p class="guide-search-empty">没有找到匹配的知识点。</p>';
        return;
      }
      resultBox.innerHTML =
        '<div class="guide-search-list">' +
        hits.slice(0, 60).map(item =>
          `<a class="guide-hit" href="#${esc(item.id)}">` +
          `<span class="guide-hit-top"><span class="g-kp-num">${esc(item.num)}</span>` +
          `<strong>${esc(item.title)}</strong></span>` +
          `<small>${esc(item.chNum)} ${esc(item.chTitle)}</small></a>`
        ).join('') + '</div>';
    }
    searchInput.addEventListener('input', runSearch);
  }

  /* ---- Reading position save/restore ---- */
  const key = () => 'genetics-reading:' + (current?.id || 'directory');
  let saveTimer = 0;
  const savePosition = () => {
    if (!guide) return;
    clearTimeout(saveTimer);
    saveTimer = 0;
    const open = current ? [...current.querySelectorAll('details')].flatMap((d, i) => d.open ? [i] : []) : [];
    try { sessionStorage.setItem(key(), JSON.stringify({ y: scrollY, open })); } catch {}
  };
  const scheduleSave = () => {
    if (!guide || saveTimer) return;
    saveTimer = setTimeout(savePosition, 150);
  };

  if (guide) {
    history.scrollRestoration = 'manual';
    window.addEventListener('scroll', scheduleSave, { passive: true });
    window.addEventListener('pagehide', savePosition);
    document.addEventListener('toggle', savePosition, true);

    for (const [i, node] of nodes.entries()) {
      const footer = node.querySelector(':scope > footer');
      if (!footer) continue;
      const mkLink = (target, label) => target ? '<a href="#' + target + '">' + label + '</a>' : '<button disabled>' + label + '</button>';
      footer.innerHTML = mkLink(nodes[i - 1]?.id, '‹ 上一章') + mkLink('top', '章节目录') + mkLink(nodes[i + 1]?.id, '下一章 ›');
      const from = new URLSearchParams(location.search).get('from');
      if (from && /^[a-z]\d{2,3}$/.test(from)) {
        const back = document.createElement('a');
        back.textContent = '‹ 返回本题';
        back.href = 'bank.html' + (location.search.includes('mode=wrong') ? '?mode=wrong' : location.search.includes('fav=1') ? '?fav=1' : '') + '#' + from;
        footer.firstElementChild.replaceWith(back);
      }
    }
    initEdgeTool();
    initGuideSearch();
  }

  function show() {
    const hash = location.hash.slice(1);
    const target = hash ? document.getElementById(hash) : null;
    current = nodes.find(n => n === target || n.contains(target)) || (guide ? null : nodes[0]);
    for (const el of menu) el.hidden = !!current;
    for (const node of nodes) node.hidden = node !== current;

    if (guide) {
      if (brand) {
        brand.href = current ? '#top' : '/checklist.html';
        brand.setAttribute('aria-label', current ? '返回医学遗传学章节目录' : '切换学科，当前学科医学遗传学');
      }
      document.body.classList.toggle('chapter-open', !!current);
      document.body.dataset.view = current ? 'chapter' : 'map';
      if (edgeTool) {
        edgeTool.hidden = !current || document.body.classList.contains('desk-shell');
        edgeTool.dataset.open = 'false';
        edgeTool.querySelector('.edge-panel').hidden = true;
      }
      if (current) {
        refreshChapterToc();
      } else {
        const resBox = document.getElementById('guide-search-results');
        const navEl = reader.querySelector(':scope > nav');
        if (resBox && navEl && !resBox.hidden) navEl.hidden = true;
      }
      const saved = JSON.parse(sessionStorage.getItem(key()) || 'null');
      if (current && saved) current.querySelectorAll('details').forEach((d, i) => { d.open = saved.open.includes(i); });
      if (target && target !== current && current) {
        requestAnimationFrame(() => {
          target.scrollIntoView({ block: 'start', behavior: 'instant' });
          target.classList.remove('is-kp-focus');
          void target.offsetWidth;
          target.classList.add('is-kp-focus');
        });
      } else {
        scrollTo(0, saved?.y || 0);
      }
      window.dispatchEvent(new CustomEvent('genetics-chapter-updated', { detail: { chapter: current?.id || '' } }));
      return;
    }

    if (!current) { scrollTo(0, 0); return; }
    current.querySelectorAll('details').forEach(el => { el.open = recite; });
    if (turn) {
      const i = nodes.indexOf(current);
      turn.querySelector('span').textContent = (i + 1) + ' / ' + nodes.length;
      turn.firstElementChild.disabled = i === 0;
      turn.lastElementChild.disabled = i === nodes.length - 1;
    }
    if (target && target !== current) target.scrollIntoView({ block: 'start' });
    else scrollTo(0, 0);
  }

  function change(step) {
    if (!current) return;
    const bank = current.querySelector('.chapter-bank');
    if (guide && bank && bank.getBoundingClientRect().top < innerHeight / 2) {
      const action = bank.querySelector('.bank-actions').children[step > 0 ? 1 : 0];
      if (action) action.click();
      return;
    }
    const target = nodes[nodes.indexOf(current) + step];
    if (!target) {
      if (guide && step > 0) location.hash = 'top';
      return;
    }
    if (guide) location.hash = target.id;
    else {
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
  window.addEventListener('hashchange', show);
  show();
})();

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
  const MASTERY_KEY = 'genetics-checklist-v2';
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

  /* ---- Mastery state for checklist.html ---- */
  function readMastery() {
    try {
      const raw = JSON.parse(localStorage.getItem(MASTERY_KEY) || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch { return {}; }
  }
  function saveMastery(map) {
    try { localStorage.setItem(MASTERY_KEY, JSON.stringify(map)); } catch {}
  }

  let mastery = guide ? readMastery() : {};
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---- Guide-specific search, mastery sync & mobile edge-tool ---- */
  let edgeTool = null;
  let epTitle, epToc, epPending;
  let onlyPendingChapter = false;

  function syncMasteryUI() {
    if (!guide) return;
    const allKps = [...reader.querySelectorAll('main > section:not(#sprint) > article.g-kp')];
    let totalDone = 0;
    for (const kp of reader.querySelectorAll('article.g-kp')) {
      const id = kp.id;
      const done = Boolean(mastery[id]);
      kp.classList.toggle('is-done', done);
      const cb = kp.querySelector('input[data-kp]');
      if (cb) cb.checked = done;
      if (done && !kp.closest('#sprint')) totalDone++;
    }
    const rootEl = document.getElementById('guide-map-root');
    if (rootEl) {
      rootEl.dataset.progressDone = String(totalDone);
      rootEl.dataset.progressTotal = String(allKps.length);
      const p = rootEl.querySelector('p');
      if (p) {
        p.textContent = `16 章 · ${allKps.length} 个分标知识点 · 已掌握 ${totalDone} / ${allKps.length} · 融情景剖析、考频星标与易错勘误`;
      }
    }
    // Update chapter card mastery counts in directory
    for (const sec of nodes) {
      const cid = sec.id;
      if (cid === 'sprint') continue;
      const secKps = [...sec.querySelectorAll('article.g-kp')];
      const secDone = secKps.filter(k => Boolean(mastery[k.id])).length;
      const navLink = reader.querySelector(`:scope > nav a[data-chapter-id="${cid}"]`);
      if (navLink) {
        navLink.dataset.progressDone = String(secDone);
        navLink.dataset.progressTotal = String(secKps.length);
        const sm = navLink.querySelector('small');
        if (sm) {
          const base = sm.dataset.baseText || sm.textContent;
          sm.dataset.baseText = base;
          sm.textContent = secDone > 0 ? `${base} · 已掌握 ${secDone}/${secKps.length}` : base;
        }
      }
    }
    if (current) refreshChapterToc();
  }

  function refreshChapterToc() {
    if (!current || !epToc) return;
    const kps = [...current.querySelectorAll('article.g-kp')];
    const doneCnt = kps.filter(k => Boolean(mastery[k.id])).length;
    if (epTitle) epTitle.textContent = `本章已掌握 ${doneCnt} / ${kps.length}`;
    epToc.innerHTML = kps.map(kp => {
      const num = kp.querySelector('.g-kp-num')?.textContent?.trim() || '';
      const title = kp.querySelector('.g-kp-head h3')?.textContent?.trim() || '';
      const isDone = Boolean(mastery[kp.id]);
      return `<button type="button" class="ep-toc-item${isDone ? ' is-done' : ''}" data-target="${esc(kp.id)}">` +
        `<span class="ep-toc-code">${esc(num)}</span>` +
        `<span class="ep-toc-label">${esc(title)}</span>` +
        `<span class="ep-toc-dot" aria-hidden="true"></span></button>`;
    }).join('');
    // Also notify desktop right rail if mounted
    window.dispatchEvent(new CustomEvent('genetics-chapter-updated', { detail: { chapter: current.id, onlyPending: onlyPendingChapter } }));
  }

  function initEdgeTool() {
    if (!guide) return;
    edgeTool = document.createElement('aside');
    edgeTool.className = 'edge-tool genetics-edge-tool';
    edgeTool.dataset.open = 'false';
    edgeTool.hidden = true;
    edgeTool.setAttribute('aria-label', '本章阅读工具');
    edgeTool.innerHTML =
      '<button type="button" class="edge-orb" aria-expanded="false" aria-label="展开阅读工具" title="展开阅读工具（可上下拖动）">' +
        '<span class="edge-orb-ring"><span class="edge-orb-core"></span></span>' +
      '</button>' +
      '<div class="edge-panel" hidden>' +
        '<div class="ep-head">' +
          '<span class="ep-title"></span>' +
          '<button type="button" class="ep-close" aria-label="收起工具">' +
            '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="ep-actions">' +
          '<button type="button" class="ep-act ep-pending" aria-pressed="false">' +
            '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" stroke-width="1.45"/><path d="M5.6 8.2 7.2 9.8 10.6 6.3" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '<span>仅未掌握</span>' +
          '</button>' +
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
    epPending = edgeTool.querySelector('.ep-pending');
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
        if (onlyPendingChapter && kp.classList.contains('is-done')) continue;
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
    epPending.addEventListener('click', () => {
      onlyPendingChapter = !onlyPendingChapter;
      epPending.setAttribute('aria-pressed', String(onlyPendingChapter));
      if (current) current.classList.toggle('only-pending', onlyPendingChapter);
      window.dispatchEvent(new CustomEvent('genetics-chapter-updated', { detail: { chapter: current?.id || '', onlyPending: onlyPendingChapter } }));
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
    const starFilter = document.getElementById('guide-star-filter');
    const pendingToggle = document.getElementById('guide-only-pending');
    const resultBox = document.getElementById('guide-search-results');
    const navEl = reader.querySelector(':scope > nav');
    if (!dataEl || !searchInput || !resultBox) return;

    const indexData = JSON.parse(dataEl.textContent || '[]');
    function runSearch() {
      const kw = searchInput.value.trim().toLowerCase();
      const minStars = Number(starFilter?.value || 0);
      const onlyPend = Boolean(pendingToggle?.checked);
      const active = Boolean(kw || minStars > 0 || onlyPend);
      resultBox.hidden = !active;
      if (navEl && !current) navEl.hidden = active;
      if (!active) {
        resultBox.innerHTML = '';
        return;
      }
      const hits = indexData.filter(item => {
        if (minStars > 0 && (item.stars || 0) < minStars) return false;
        if (onlyPend && mastery[item.id]) return false;
        if (kw) {
          const hay = (item.num + ' ' + item.title + ' ' + item.chTitle + ' ' + item.tag + ' ' + item.text).toLowerCase();
          if (!hay.includes(kw)) return false;
        }
        return true;
      });
      if (!hits.length) {
        resultBox.innerHTML = '<p class="guide-search-empty">没有找到匹配的知识点，试试换个关键词（如 PAH、21三体、HWE、Ph）。</p>';
        return;
      }
      resultBox.innerHTML =
        `<div class="guide-search-count">找到 <b>${hits.length}</b> 个匹配知识点</div>` +
        '<div class="guide-search-list">' +
        hits.slice(0, 60).map(item =>
          `<a class="guide-hit" href="#${esc(item.id)}">` +
          `<span class="guide-hit-top"><span class="g-kp-num">${esc(item.num)}</span>` +
          `<strong>${esc(item.title)}</strong>` +
          (item.stars >= 2 ? `<span class="g-kp-stars">${'★'.repeat(item.stars)}</span>` : '') +
          (mastery[item.id] ? '<span class="guide-hit-done">已掌握</span>' : '') +
          `</span><small>${esc(item.chNum)} ${esc(item.chTitle)}${item.tag ? ' · ' + esc(item.tag) : ''}</small></a>`
        ).join('') + '</div>';
    }
    searchInput.addEventListener('input', runSearch);
    starFilter?.addEventListener('change', runSearch);
    pendingToggle?.addEventListener('change', runSearch);
    reader.addEventListener('change', e => {
      if (e.target.matches('input[data-kp]') && !resultBox.hidden) runSearch();
    });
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
    reader.addEventListener('change', e => {
      const cb = e.target.closest('input[data-kp]');
      if (!cb) return;
      const id = cb.dataset.kp;
      mastery = readMastery();
      if (cb.checked) mastery[id] = 1;
      else delete mastery[id];
      saveMastery(mastery);
      syncMasteryUI();
    });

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
    syncMasteryUI();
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
        current.classList.toggle('only-pending', onlyPendingChapter);
        refreshChapterToc();
      } else {
        // Re-apply search visibility if returning to directory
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
      window.dispatchEvent(new CustomEvent('genetics-chapter-updated', { detail: { chapter: current?.id || '', onlyPending: onlyPendingChapter } }));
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

  window.toggleGeneticsPending = () => {
    onlyPendingChapter = !onlyPendingChapter;
    if (epPending) epPending.setAttribute('aria-pressed', String(onlyPendingChapter));
    if (current) current.classList.toggle('only-pending', onlyPendingChapter);
    window.dispatchEvent(new CustomEvent('genetics-chapter-updated', { detail: { chapter: current?.id || '', onlyPending: onlyPendingChapter } }));
    return onlyPendingChapter;
  };
  window.turnGeneticsPage = change;
  window.addEventListener('hashchange', show);
  window.addEventListener('storage', e => {
    if (e.key === MASTERY_KEY && guide) {
      mastery = readMastery();
      syncMasteryUI();
    }
  });
  show();
})();

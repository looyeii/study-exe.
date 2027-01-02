/* ==========================================================================
   课程随身练 · 内置课程页桌面布局辅助
   - medical psychology: moves the phone `.rail-dock` (inside the hidden
     `.app-bar`) into a desktop `<aside class="course-rail">`, keeps the chapter
     / topic rails expanded and prevents the phone dock logic from closing them.
   - physiology checklist: keeps the sticky chapter rail's current marker in
     sync with the single-chapter mobile drilldown (legacy scroll spy pins the
     last chapter when every other section is display:none).
   - genetics checklist: marks the current chapter in the sticky TOC.
   No study / recognition / storage logic is touched.
   ========================================================================== */
(() => {
  'use strict';
  if (window.__courseDesktopReady) return;
  window.__courseDesktopReady = true;

  function run() {
    try { initMedpsychRail(); } catch (e) { console.warn('[course] rail', e); }
    try { initChecklistRail(); } catch (e) { console.warn('[course] checklist rail', e); }
    try { initGeneticsToc(); } catch (e) { console.warn('[course] toc', e); }
    try { initBankMapProgress(); } catch (e) { console.warn('[course] map progress', e); }
    try { initCollapsibleRightRail(); } catch (e) { console.warn('[course] collapsible rail', e); }
  }

  /* ------------------------------------------------------------------------
     Medical psychology (checklist + bank): desktop chapter/topic rail
     ------------------------------------------------------------------------ */
  function initMedpsychRail() {
    const layout = document.querySelector('.layout');
    const dock = document.querySelector('.app-bar .rail-dock') || document.querySelector('.rail-dock');
    if (!layout || !dock || layout.querySelector('.course-rail')) return;

    for (const orphan of layout.querySelectorAll(':scope > details.rail')) {
      if (!dock.contains(orphan)) dock.append(orphan);
    }
    const rails = [...dock.querySelectorAll('details.rail')];
    const aside = document.createElement('aside');
    aside.className = 'course-rail';
    aside.setAttribute('aria-label', '章节与知识点导航');
    layout.appendChild(aside);
    aside.appendChild(dock);
    dock.classList.remove('rail-dock');
    dock.classList.add('course-rail-dock');
    document.body.classList.add('course-rail-moved');

    // Let the phone toggle handler only toggle (never close a sibling) and keep
    // both rails expanded; the <summary> rows are static headings on desktop.
    window.addEventListener('toggle', (event) => {
      const details = event.target;
      if (!(details instanceof HTMLDetailsElement) || !rails.includes(details)) return;
      event.stopImmediatePropagation();
      if (!details.open) details.open = true;
    }, true);

    aside.addEventListener('click', (event) => {
      const summary = event.target.closest('summary');
      if (summary && summary.parentElement && summary.parentElement.matches('details.rail')) {
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);

    for (const rail of rails) {
      rail.open = true;
      const summary = rail.querySelector(':scope > summary');
      if (summary) summary.tabIndex = -1;
    }

    // With permanently open rails the phone Escape handler would close one and
    // jump focus to a summary. Ignore Escape unless a dialog is open (dialog
    // Escape handling lives on the dialog itself).
    window.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (document.querySelector('dialog[open]')) return;
      event.stopImmediatePropagation();
    }, true);

    // Desktop users expect filters to be available; open the collapsible panel.
    const filters = document.querySelector('.practice-filters');
    if (filters) filters.open = true;
  }

  /* ------------------------------------------------------------------------
     Physiology checklist: fix the chapter rail active marker in drilldown
     ------------------------------------------------------------------------ */
  function initChecklistRail() {
    const rail = document.querySelector('.checklist-app .chapter-rail-links');
    if (!rail) return;
    const links = [...rail.querySelectorAll('a')];
    let fixing = false;

    const fix = () => {
      if (fixing) return;
      const current = document.querySelector('.checklist-app .current-chapter');
      const id = current && current.id;
      if (!id) return;
      fixing = true;
      for (const link of links) {
        const on = link.getAttribute('href') === '#' + id;
        if (on) {
          if (link.getAttribute('aria-current') !== 'location') link.setAttribute('aria-current', 'location');
        } else if (link.hasAttribute('aria-current')) {
          link.removeAttribute('aria-current');
        }
      }
      fixing = false;
    };

    // The legacy scroll spy runs on scroll/hashchange and rewrites aria-current;
    // correct it right after it changes (it then settles because its internal
    // `activeChapter` already points at the last link).
    new MutationObserver(fix).observe(rail, {
      subtree: true,
      attributes: true,
      attributeFilter: ['aria-current']
    });
    addEventListener('hashchange', () => requestAnimationFrame(fix));
    requestAnimationFrame(fix);
    fix();
  }

  /* ------------------------------------------------------------------------
     Genetics (checklist + bank): right-side collapsible chapter & KP rail
     Matches Physiology & Medical Psychology desktop rail architecture.
     ------------------------------------------------------------------------ */
  function initGeneticsToc() {
    const reader = document.querySelector('body.desk-shell.genetics .reader');
    if (!reader) return;
    const pageType = reader.dataset.page;
    if (pageType !== 'checklist' && pageType !== 'bank') return;
    if (reader.querySelector(':scope > aside.genetics-rail')) return;

    const escHtml = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    const aside = document.createElement('aside');
    aside.className = 'course-rail genetics-rail';
    aside.setAttribute('aria-label', '章节与知识点导航');

    const chCard = document.createElement('section');
    chCard.className = 'g-rail-card g-rail-chapters';
    chCard.innerHTML = '<h4 class="g-rail-head">章节目录</h4><div class="g-rail-body"></div>';

    const kpCard = document.createElement('section');
    kpCard.className = 'g-rail-card g-rail-kps';
    kpCard.innerHTML = '<div class="g-rail-head-row"><h4 class="g-rail-head">本章知识点</h4></div><div class="g-rail-body"></div>';

    aside.append(chCard, kpCard);
    reader.append(aside);

    const chBody = chCard.querySelector('.g-rail-body');
    const kpHeadRow = kpCard.querySelector('.g-rail-head-row');
    const kpBody = kpCard.querySelector('.g-rail-body');

    if (pageType === 'checklist') {
      const pendingBtn = document.createElement('button');
      pendingBtn.type = 'button';
      pendingBtn.className = 'g-rail-mini-btn';
      pendingBtn.textContent = '仅未掌握';
      pendingBtn.setAttribute('aria-pressed', 'false');
      pendingBtn.onclick = () => {
        if (typeof window.toggleGeneticsPending === 'function') {
          const on = window.toggleGeneticsPending();
          pendingBtn.setAttribute('aria-pressed', String(on));
        }
      };
      kpHeadRow.append(pendingBtn);

      const navLinks = [...reader.querySelectorAll(':scope > nav a.map-node')];
      chBody.innerHTML = navLinks.map(a => {
        const href = a.getAttribute('href') || '#';
        const cid = a.dataset.chapterId || href.slice(1);
        const idx = a.querySelector('.node-index')?.textContent?.trim() || '';
        const title = a.querySelector('.node-body strong')?.textContent?.trim() || a.textContent.trim();
        return `<a class="g-rail-link" href="${escHtml(href)}" data-chapter-id="${escHtml(cid)}"><span class="g-rail-idx">${escHtml(idx)}</span><span class="g-rail-txt">${escHtml(title)}</span></a>`;
      }).join('');

      const syncChecklist = () => {
        const current = [...reader.querySelectorAll('main > section')].find(s => !s.hidden);
        const cid = current ? current.id : '';
        aside.hidden = !cid;
        for (const a of chBody.querySelectorAll('.g-rail-link')) {
          if (cid && a.dataset.chapterId === cid) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        }
        if (!current) {
          kpBody.innerHTML = '';
          return;
        }
        pendingBtn.setAttribute('aria-pressed', String(current.classList.contains('only-pending')));
        const kps = [...current.querySelectorAll('article.g-kp')];
        kpBody.innerHTML = kps.map(kp => {
          const num = kp.querySelector('.g-kp-num')?.textContent?.trim() || '';
          const t = kp.querySelector('.g-kp-head h3')?.textContent?.trim() || '';
          const done = kp.classList.contains('is-done');
          return `<button type="button" class="g-rail-kp${done ? ' is-done' : ''}" data-kp-target="${escHtml(kp.id)}">` +
            `<span class="g-rail-kp-no">${escHtml(num)}</span>` +
            `<span class="g-rail-txt">${escHtml(t)}</span>` +
            `<span class="g-rail-dot" aria-hidden="true"></span></button>`;
        }).join('') + (cid !== 'sprint'
          ? `<a class="g-rail-cta" href="bank.html#${escHtml(cid)}">去练本章题库 →</a>`
          : `<a class="g-rail-cta" href="bank.html">进入遗传学题库 →</a>`);
      };

      kpBody.addEventListener('click', e => {
        const btn = e.target.closest('.g-rail-kp');
        if (!btn) return;
        const target = document.getElementById(btn.dataset.kpTarget);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          target.classList.remove('is-kp-focus');
          void target.offsetWidth;
          target.classList.add('is-kp-focus');
        }
      });

      addEventListener('hashchange', () => requestAnimationFrame(syncChecklist));
      addEventListener('genetics-chapter-updated', syncChecklist);
      requestAnimationFrame(syncChecklist);
      syncChecklist();
    } else if (pageType === 'bank') {
      const pf = reader.querySelector('.practice-filters');
      if (pf) pf.open = true;

      const mapLinks = [...reader.querySelectorAll('#bank-map .branches a.map-node')];
      chBody.innerHTML = mapLinks.map(a => {
        const cid = a.dataset.chapterId || a.hash.slice(1);
        const idx = a.querySelector('.node-index')?.textContent?.trim() || '';
        const title = a.querySelector('.node-body strong')?.textContent?.trim() || '';
        return `<a class="g-rail-link" href="#${escHtml(cid)}" data-chapter-id="${escHtml(cid)}"><span class="g-rail-idx">${escHtml(idx)}</span><span class="g-rail-txt">${escHtml(title)}</span></a>`;
      }).join('');

      const syncBank = (detail) => {
        const inPractice = document.body.dataset.view === 'practice';
        document.body.classList.toggle('bank-open', inPractice);
        aside.hidden = !inPractice;
        if (!inPractice) return;
        const cid = detail?.chapter || '';
        for (const a of chBody.querySelectorAll('.g-rail-link')) {
          if (cid && a.dataset.chapterId === cid) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        }
        const topics = Array.isArray(detail?.topics) ? detail.topics : [];
        const activeTopic = detail?.topic || '';
        const currentAnchor = detail?.currentAnchor || '';
        kpBody.innerHTML =
          `<button type="button" class="g-rail-kp${!activeTopic ? ' is-active' : ''}" data-bank-topic="">` +
          `<span class="g-rail-kp-no">全</span><span class="g-rail-txt">全部知识点</span></button>` +
          topics.map(([anc, heading]) => {
            const m = String(heading || '').match(/^(\d+\.\d+)\s*(.*)$/);
            const num = m ? m[1] : '';
            const label = m ? m[2] : heading;
            const on = activeTopic === anc;
            const cur = !activeTopic && currentAnchor === anc;
            return `<button type="button" class="g-rail-kp${on ? ' is-active' : ''}${cur ? ' is-current' : ''}" data-bank-topic="${escHtml(anc)}">` +
              `<span class="g-rail-kp-no">${escHtml(num)}</span><span class="g-rail-txt">${escHtml(label)}</span></button>`;
          }).join('');
      };

      kpBody.addEventListener('click', e => {
        const btn = e.target.closest('[data-bank-topic]');
        if (!btn) return;
        if (typeof window.setGeneticsBankTopic === 'function') {
          window.setGeneticsBankTopic(btn.dataset.bankTopic || '');
        }
      });

      addEventListener('genetics-bank-updated', e => syncBank(e.detail));
      syncBank(window.__geneticsBankState || {});
    }
  }

  /* ------------------------------------------------------------------------
     Built-in question bank mind map: overall & per-chapter progress bars
     ------------------------------------------------------------------------ */
  function initBankMapProgress() {
    function metrics(doneCount, totalCount) {
      const total = Math.max(0, Number(totalCount) || 0);
      const completed = Math.min(total, Math.max(0, Number(doneCount) || 0));
      const ratio = total > 0 ? completed / total : 0;
      let label;
      if (completed === 0 || total === 0) label = '0%';
      else if (completed >= total) label = '100%';
      else if (ratio < 0.01) label = '<1%';
      else label = Math.min(99, Math.round(ratio * 100)) + '%';
      const visual = completed > 0 ? Math.max(0.03, ratio) : 0;
      return { done: completed, total, visual, label, complete: total > 0 && completed >= total };
    }

    function createPie(doneCount, totalCount, extraClass = '') {
      const m = metrics(doneCount, totalCount);
      const dash = (m.visual * 32.987).toFixed(2);
      const title = `已完成 ${m.done} / ${m.total} 题（${m.label}）`;
      const wrap = document.createElement('span');
      wrap.innerHTML =
        `<span class="bank-pie${extraClass ? ' ' + extraClass : ''}${m.complete ? ' is-complete' : m.done > 0 ? ' has-progress' : ''}" title="${title}" aria-label="${title}">` +
        `<svg class="bank-pie-chart" viewBox="0 0 24 24" aria-hidden="true">` +
        `<circle class="bank-pie-bg" cx="12" cy="12" r="10.5"/>` +
        (m.visual > 0 ? `<circle class="bank-pie-slice" cx="12" cy="12" r="5.25" stroke-width="10.5" transform="rotate(-90 12 12)" stroke-dasharray="${dash} 32.99"/>` : '') +
        `<circle class="bank-pie-ring" cx="12" cy="12" r="10.5"/>` +
        `</svg><span class="bank-pie-pct">${m.label}</span></span>`;
      return wrap.firstElementChild;
    }

    const META_KEY = 'course-bank-progress-meta-v1';

    function saveBankMeta(slug, storageKey, doneCount, totalCount, scoped = true) {
      if (!slug || (!scoped && !(totalCount > 0))) return;
      const safeTotal = Math.max(0, Number(totalCount) || 0);
      const safeDone = Math.min(safeTotal, Math.max(0, Number(doneCount) || 0));
      try {
        const all = JSON.parse(localStorage.getItem(META_KEY) || '{}') || {};
        all[slug] = {
          key: storageKey || all[slug]?.key || '',
          done: safeDone,
          total: safeTotal,
          scoped: Boolean(scoped),
          updatedAt: Date.now()
        };
        localStorage.setItem(META_KEY, JSON.stringify(all));
      } catch {}
    }

    function applyMapProgress(mapRoot, doneCount, totalCount) {
      if (!mapRoot) return;
      const state = `${doneCount}/${totalCount}`;
      const existing = mapRoot.querySelector(':scope > .bank-pie');
      if (existing && existing.dataset.pieState === state) return;
      mapRoot.classList.add('has-pie');
      existing?.remove();
      const pie = createPie(doneCount, totalCount, 'map-pie');
      pie.dataset.pieState = state;
      mapRoot.append(pie);
    }

    function applyNodeProgress(nodeEl, doneCount, totalCount) {
      if (!nodeEl) return;
      const state = `${doneCount}/${totalCount}`;
      const existing = nodeEl.querySelector(':scope > .bank-pie');
      if (existing && existing.dataset.pieState === state) return;
      nodeEl.classList.add('has-pie');
      existing?.remove();
      const pie = createPie(doneCount, totalCount, 'node-pie');
      pie.dataset.pieState = state;
      nodeEl.append(pie);
    }

    // Physiology bank map
    if (document.body.matches('.bank-app') && typeof bankMapMode !== 'undefined' && bankMapMode && !mapIsWrong &&
        typeof DATA !== 'undefined' && typeof CHAPTERS !== 'undefined' && typeof drawBankMap === 'function') {
      const origDraw = drawBankMap;
      const paint = () => {
        const map = document.getElementById('bank-map');
        if (!map) return;
        const scoped = DATA.filter(passesScope);
        const doneScoped = scoped.filter((q) => Boolean(done[q.id])).length;
        saveBankMeta('physiology', typeof progressKey === 'string' ? progressKey : 'physiology-question-bank-v2', doneScoped, scoped.length, true);
        applyMapProgress(map.querySelector('.map-root'), doneScoped, scoped.length);

        const byChapter = new Map(CHAPTERS.map((ch) => [ch.id, { total: 0, done: 0 }]));
        for (const q of scoped) {
          const finished = Boolean(done[q.id]);
          for (const cid of q.chapters) {
            const stat = byChapter.get(cid);
            if (!stat) continue;
            stat.total++;
            if (finished) stat.done++;
          }
        }
        for (const nodeEl of map.querySelectorAll('.branches .map-node')) {
          const id = nodeEl.querySelector('.node-index')?.textContent?.trim();
          const stat = id ? byChapter.get(id) : null;
          if (stat) applyNodeProgress(nodeEl, stat.done, stat.total);
        }
      };
      drawBankMap = function () {
        origDraw();
        paint();
      };
      paint();
      addEventListener('pageshow', () => {
        try { done = JSON.parse(localStorage.getItem(progressKey) || '{}') || {}; } catch {}
        paint();
      });
      addEventListener('storage', (e) => {
        if (e.key !== progressKey) return;
        try { done = JSON.parse(localStorage.getItem(progressKey) || '{}') || {}; } catch {}
        paint();
      });
      return;
    }

    // Medical Psychology bank map
    if (document.body.dataset.screen === 'bank' && !document.body.classList.contains('bank-app') &&
        typeof mobileMap !== 'undefined' && mobileMap && !mistakesOnly &&
        typeof qs !== 'undefined' && typeof renderBankMap === 'function') {
      const origRender = renderBankMap;
      const paint = () => {
        if (!bankMap) return;
        const scoped = qs.filter(questionScope.matches);
        const doneScoped = scoped.filter((q) => Boolean(done[q.id])).length;
        saveBankMeta('medpsych', typeof progressKey === 'string' ? progressKey : 'medpsych-bank-v1', doneScoped, scoped.length, true);
        const mapRoot = bankMap.querySelector('.map-root');
        if (mapRoot) {
          mapRoot.querySelector('p')?.remove();
          applyMapProgress(mapRoot, doneScoped, scoped.length);
        }
        for (const nodeEl of bankMap.querySelectorAll('.branches .map-node')) {
          const id = nodeEl.dataset.chapterId || nodeEl.querySelector('.node-index')?.textContent?.trim();
          if (!id) continue;
          const chQuestions = id === 'exam'
            ? scoped.filter((q) => q.topic === 'exam')
            : scoped.filter((q) => linkedTopics(q).some((t) => t.startsWith(id)));
          const chDone = chQuestions.filter((q) => Boolean(done[q.id])).length;
          applyNodeProgress(nodeEl, chDone, chQuestions.length);
        }
      };
      renderBankMap = function () {
        origRender();
        paint();
      };
      paint();
      addEventListener('pageshow', () => {
        done = readStore(progressKey);
        paint();
      });
      addEventListener('storage', (e) => {
        if (e.key !== progressKey) return;
        done = readStore(progressKey);
        paint();
      });
      return;
    }

    // Universal automatic bank map progress for any current or future question bank
    const genericMap = document.querySelector('#bank-map, .study-map[data-bank-progress], [data-screen="bank"] .study-map');
    if (!genericMap) return;

    let painting = false;
    const readNumber = (el, attr) => {
      if (!el || !el.hasAttribute(attr)) return null;
      const n = Number(el.getAttribute(attr));
      return Number.isFinite(n) ? n : null;
    };

    const observeOpts = {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['data-progress-done', 'data-progress-total', 'data-overall-done', 'data-overall-total', 'data-progress-disabled']
    };
    const observer = new MutationObserver(() => {
      if (!painting) paintGeneric();
    });

    const paintGeneric = () => {
      if (painting) return;
      painting = true;
      observer.disconnect();
      try {
        const mode = new URLSearchParams(location.search).get('mode');
        if (mode === 'wrong' || mode === 'mistakes' || genericMap.dataset.progressDisabled === 'true') {
          genericMap.querySelectorAll('.bank-pie').forEach((el) => el.remove());
          genericMap.querySelectorAll('.has-pie').forEach((el) => el.classList.remove('has-pie'));
          return;
        }
        const mapRoot = genericMap.querySelector('.map-root');
        const rootDone = readNumber(mapRoot, 'data-progress-done') ?? readNumber(genericMap, 'data-progress-done');
        const rootTotal = readNumber(mapRoot, 'data-progress-total') ?? readNumber(genericMap, 'data-progress-total');
        const overallDone = readNumber(genericMap, 'data-overall-done') ?? rootDone;
        const overallTotal = readNumber(genericMap, 'data-overall-total') ?? rootTotal;
        const slug = document.body.dataset.bankSlug || genericMap.dataset.bankSlug || location.pathname.split('/')[1] || '';
        const bankKey = document.body.dataset.bankKey || genericMap.dataset.bankKey || '';

        if (mapRoot && rootDone !== null && rootTotal !== null) {
          applyMapProgress(mapRoot, rootDone, rootTotal);
        }
        if (slug && rootTotal !== null) {
          saveBankMeta(slug, bankKey, rootDone ?? 0, rootTotal, true);
        } else if (slug && overallTotal !== null && overallTotal > 0) {
          saveBankMeta(slug, bankKey, overallDone ?? 0, overallTotal, false);
        }

        for (const nodeEl of genericMap.querySelectorAll('.branches .map-node')) {
          const nDone = readNumber(nodeEl, 'data-progress-done');
          const nTotal = readNumber(nodeEl, 'data-progress-total');
          if (nDone !== null && nTotal !== null) {
            applyNodeProgress(nodeEl, nDone, nTotal);
          }
        }
      } finally {
        observer.takeRecords();
        observer.observe(genericMap, observeOpts);
        painting = false;
      }
    };

    paintGeneric();
    addEventListener('pageshow', paintGeneric);
    addEventListener('storage', paintGeneric);
    addEventListener('course-practice-updated', paintGeneric);
  }

  /* ------------------------------------------------------------------------
     Collapsible right-side rail (knowledge points & chapters) with
     Apple AssistiveTouch-inspired edge-docked orb when collapsed.
     ------------------------------------------------------------------------ */
  function initCollapsibleRightRail() {
    const rail =
      document.querySelector('body.desk-shell.bank-app > .bank-navigation') ||
      document.querySelector('body.desk-shell.checklist-app > aside.chapter-rail') ||
      document.querySelector('body.desk-course:not(.android-app) .layout > .course-rail') ||
      document.querySelector('body.desk-shell.genetics .reader > aside.genetics-rail');
    if (!rail || rail.querySelector('.rail-collapse-bar')) return;

    const STORAGE_KEY = 'course-right-rail-v1';
    const isChecklistOnly = rail.matches('aside.chapter-rail');
    const expandLabel = isChecklistOnly ? '展开章节目录' : '展开章节与知识点';
    const barTitle = isChecklistOnly ? '章节目录' : '章节与知识点';

    function loadState() {
      try {
        const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
        return {
          collapsed: Boolean(raw.collapsed),
          topRatio: typeof raw.topRatio === 'number' && raw.topRatio >= 0.08 && raw.topRatio <= 0.92 ? raw.topRatio : 0.48
        };
      } catch {
        return { collapsed: false, topRatio: 0.48 };
      }
    }

    function saveState(next) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
    }

    const state = loadState();

    // 1. Add sleek collapse header inside the right rail
    const bar = document.createElement('div');
    bar.className = 'rail-collapse-bar';
    bar.innerHTML =
      `<span class="rail-collapse-title">${barTitle}</span>` +
      `<button type="button" class="rail-collapse-btn" aria-label="收起${barTitle}" title="收起至右侧边缘">` +
      `<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">` +
      `<path d="M7.5 5.5 12 10l-4.5 4.5"/><path d="M14.5 4.5v11"/>` +
      `</svg><span>收起</span></button>`;
    rail.prepend(bar);

    // 2. Create Apple AssistiveTouch-inspired docked orb on the right edge
    const orb = document.createElement('button');
    orb.type = 'button';
    orb.className = 'rail-assistive-orb';
    orb.setAttribute('aria-label', expandLabel);
    orb.setAttribute('aria-expanded', String(!state.collapsed));
    orb.setAttribute('data-tip', expandLabel);
    orb.innerHTML =
      `<span class="rail-orb-ring" aria-hidden="true">` +
      `<span class="rail-orb-core">` +
      `<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true">` +
      `<path d="M4.5 4.75h7M4.5 8h7M4.5 11.25h4.5"/>` +
      `</svg></span></span>`;
    document.body.appendChild(orb);

    function applyOrbPosition() {
      const topbarH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--desk-topbar-h')) || 48;
      const minTop = topbarH + 28;
      const maxTop = Math.max(minTop, window.innerHeight - 28);
      const y = Math.round(minTop + (maxTop - minTop) * state.topRatio);
      orb.style.top = y + 'px';
    }

    function applyCollapsed(collapsed, persist = true) {
      state.collapsed = collapsed;
      document.body.classList.toggle('right-rail-collapsed', collapsed);
      orb.setAttribute('aria-expanded', String(!collapsed));
      orb.tabIndex = collapsed ? 0 : -1;
      if (persist) saveState(state);
    }

    const collapseBtn = bar.querySelector('.rail-collapse-btn');
    collapseBtn.addEventListener('click', () => applyCollapsed(true, true));

    // Support vertical dragging along the right edge like iOS AssistiveTouch
    let dragStartY = 0;
    let dragStartTop = 0;
    let dragging = false;
    let moved = false;

    orb.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      dragging = true;
      moved = false;
      dragStartY = e.clientY;
      dragStartTop = orb.getBoundingClientRect().top + orb.offsetHeight / 2;
      orb.setPointerCapture(e.pointerId);
      orb.classList.add('is-dragging');
    });

    orb.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dy = e.clientY - dragStartY;
      if (!moved && Math.abs(dy) < 5) return;
      moved = true;
      const topbarH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--desk-topbar-h')) || 48;
      const minTop = topbarH + 28;
      const maxTop = Math.max(minTop, window.innerHeight - 28);
      const clamped = Math.max(minTop, Math.min(maxTop, dragStartTop + dy));
      orb.style.top = Math.round(clamped) + 'px';
      state.topRatio = maxTop > minTop ? (clamped - minTop) / (maxTop - minTop) : 0.48;
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      orb.classList.remove('is-dragging');
      try { orb.releasePointerCapture(e.pointerId); } catch {}
      if (moved) {
        saveState(state);
      } else {
        applyCollapsed(false, true);
      }
    };

    orb.addEventListener('pointerup', endDrag);
    orb.addEventListener('pointercancel', endDrag);
    orb.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        applyCollapsed(false, true);
      }
    });

    window.addEventListener('resize', applyOrbPosition, { passive: true });
    applyOrbPosition();
    applyCollapsed(state.collapsed, false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => queueMicrotask(run), { once: true });
  } else {
    queueMicrotask(run);
  }
})();

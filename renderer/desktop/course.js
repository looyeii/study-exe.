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
     Genetics checklist: mark the current chapter in the sticky TOC
     ------------------------------------------------------------------------ */
  function initGeneticsToc() {
    const reader = document.querySelector('body.genetics .reader');
    if (!reader || reader.dataset.page !== 'checklist') return;
    const nav = reader.querySelector(':scope > nav');
    if (!nav) return;
    const links = [...nav.querySelectorAll('a[href^="#"]')];

    const sync = () => {
      const current = [...reader.querySelectorAll('main > section')].find((section) => !section.hidden);
      const id = current ? current.id : '';
      for (const link of links) {
        if (id && link.getAttribute('href') === '#' + id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    };

    addEventListener('hashchange', () => requestAnimationFrame(sync));
    requestAnimationFrame(sync);
    sync();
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

    function applyMapProgress(mapRoot, doneCount, totalCount) {
      if (!mapRoot) return;
      mapRoot.classList.add('has-pie');
      mapRoot.querySelector(':scope > .bank-pie')?.remove();
      mapRoot.append(createPie(doneCount, totalCount, 'map-pie'));
    }

    function applyNodeProgress(nodeEl, doneCount, totalCount) {
      if (!nodeEl) return;
      nodeEl.classList.add('has-pie');
      nodeEl.querySelector(':scope > .bank-pie')?.remove();
      nodeEl.append(createPie(doneCount, totalCount, 'node-pie'));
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
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => queueMicrotask(run), { once: true });
  } else {
    queueMicrotask(run);
  }
})();

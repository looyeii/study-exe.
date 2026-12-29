'use strict';

const mode = new URLSearchParams(location.search).get('mode');
if (mode === 'wrong' || mode === 'mistakes') {
  const switcher = document.querySelector('.app-mark.course-switch');
  if (switcher) switcher.href = '/mistakes.html';
}

(() => {
  const returnKey = 'course-return-q:' + location.pathname + location.search;
  const isBackForward = (() => {
    try {
      const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
      return nav ? nav.type === 'back_forward' : false;
    } catch { return false; }
  })();

  function saveReturnContext(payload) {
    try { history.replaceState({ ...history.state, ...payload }, ''); } catch {}
    try { sessionStorage.setItem(returnKey, JSON.stringify({ ...payload, ts: Date.now() })); } catch {}
  }

  function readReturnContext() {
    if (history.state?.returnQuestion) return history.state;
    if (!isBackForward) return null;
    try {
      const raw = sessionStorage.getItem(returnKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.returnQuestion && Date.now() - (parsed.ts || 0) < 30 * 60 * 1000) {
        return parsed;
      }
    } catch {}
    return null;
  }

  function consumeReturnStorage() {
    try { sessionStorage.removeItem(returnKey); } catch {}
  }

  // Physiology practice (including wrong-question review)
  if (document.body.matches('.bank-app[data-view="practice"]') && typeof list !== 'undefined' && typeof render === 'function') {
    const questions = document.getElementById('questions');
    if (questions) {
      questions.addEventListener('click', event => {
        const tag = event.target.closest('.tags a');
        const card = tag?.closest('.q');
        if (!card) return;
        saveReturnContext({
          returnQuestion: card.id,
          returnPage: typeof page === 'number' ? page : 0,
          returnReviewed: typeof reviewedInSession !== 'undefined' ? [...reviewedInSession] : [],
          returnCleared: typeof clearedInSession !== 'undefined' ? [...clearedInSession] : []
        });
      });
    }
    const ctx = readReturnContext();
    if (ctx?.returnQuestion) {
      consumeReturnStorage();
      let restoredSession = false;
      if (typeof reviewedInSession !== 'undefined' && Array.isArray(ctx.returnReviewed)) {
        for (const id of ctx.returnReviewed) reviewedInSession.add(id);
        if (ctx.returnReviewed.length) restoredSession = true;
      }
      if (typeof clearedInSession !== 'undefined' && Array.isArray(ctx.returnCleared)) {
        for (const id of ctx.returnCleared) clearedInSession.add(id);
      }
      if (restoredSession) render();
      const position = list.findIndex(question => question.id === ctx.returnQuestion);
      const pageSize = typeof size === 'number' && size > 0 ? size : 1;
      if (position >= 0) {
        const targetPage = Math.floor(position / pageSize);
        if (targetPage !== page) {
          page = targetPage;
          render();
        }
        const el = document.getElementById(ctx.returnQuestion);
        if (el && pageSize > 1) el.scrollIntoView({ block: 'center', behavior: 'instant' });
      } else if (typeof ctx.returnPage === 'number' && list.length) {
        const maxPage = Math.max(0, Math.ceil(list.length / pageSize) - 1);
        const targetPage = Math.max(0, Math.min(ctx.returnPage, maxPage));
        if (targetPage !== page) {
          page = targetPage;
          render();
        }
      }
    }
    return;
  }

  // Medical Psychology practice (including wrong-question review)
  if (document.body.dataset.screen === 'bank' && !document.body.classList.contains('bank-app') &&
      typeof visible === 'function' && typeof draw === 'function' && typeof mobileMap !== 'undefined' && !mobileMap) {
    const questions = document.getElementById('questions');
    if (questions) {
      questions.addEventListener('click', event => {
        const link = event.target.closest('.topic-links a, .topic-jump-chip, .qsource a[href*="checklist.html"]');
        const card = link?.closest('.q');
        if (!card) return;
        saveReturnContext({
          returnQuestion: card.id,
          returnPage: typeof page === 'number' ? page : 0,
          returnReviewed: typeof reviewedInSession !== 'undefined' ? [...reviewedInSession] : [],
          returnCleared: typeof clearedInSession !== 'undefined' ? [...clearedInSession] : [],
          returnReviews: typeof reviews !== 'undefined' ? [...reviews.entries()] : []
        });
      });
    }
    const ctx = readReturnContext();
    if (ctx?.returnQuestion) {
      consumeReturnStorage();
      if (typeof reviewedInSession !== 'undefined' && Array.isArray(ctx.returnReviewed)) {
        for (const id of ctx.returnReviewed) reviewedInSession.add(id);
      }
      if (typeof clearedInSession !== 'undefined' && Array.isArray(ctx.returnCleared)) {
        for (const id of ctx.returnCleared) clearedInSession.add(id);
      }
      if (typeof reviews !== 'undefined' && Array.isArray(ctx.returnReviews)) {
        for (const [k, v] of ctx.returnReviews) reviews.set(k, v);
      }
      const filtered = visible();
      const pageSize = typeof size === 'number' && size > 0 ? size : 1;
      const position = filtered.findIndex(q => q.id === ctx.returnQuestion);
      if (position >= 0) {
        page = Math.floor(position / pageSize);
        draw();
        const el = document.getElementById(ctx.returnQuestion);
        if (el && pageSize > 1) el.scrollIntoView({ block: 'center', behavior: 'instant' });
      } else if (typeof ctx.returnPage === 'number' && filtered.length) {
        const maxPage = Math.max(0, Math.ceil(filtered.length / pageSize) - 1);
        page = Math.max(0, Math.min(ctx.returnPage, maxPage));
        draw();
      }
    }
  }
})();

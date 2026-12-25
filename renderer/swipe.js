// One-finger page turns. Preserve vertical reading, selection, zoom and horizontal scroll.
(() => {
  'use strict';
  // Keep a horizontal swipe at a boundary from triggering browser history.
  document.documentElement.style.overscrollBehaviorX = 'none';
  const body = document.body;
  function turn(step) {
    if (body.matches('.genetics')) return window.turnGeneticsPage?.(step);
    if (body.dataset.screen === 'bank') {
      const button = document.getElementById(step > 0 ? 'next' : 'prev');
      if (button?.getClientRects().length && !button.disabled) button.click();
    } else if (body.dataset.view === 'topic') {
      const links = document.querySelectorAll('.topic-pages a');
      const link = step > 0 ? links[links.length - 1] : links[0];
      if (link?.hasAttribute('href')) link.click();
    } else if (body.dataset.view === 'topic-map') {
      const chapters = [...document.querySelectorAll('main .chapter[id],main section[id^="c"]')];
      const i = chapters.findIndex(el => el.classList.contains('current-chapter'));
      if (i >= 0 && chapters[i + step]) location.hash = chapters[i + step].id;
    }
  }
  let start;
  const blocked = () => document.querySelector('dialog[open],.rail-dock details[open],.image-viewport:fullscreen') ||
    window.visualViewport?.scale > 1.02 || window.getSelection()?.isCollapsed === false;
  document.addEventListener('touchstart', e => {
    start = null;
    if (e.touches.length !== 1 || blocked() ||
        e.target.closest('input,select,textarea,[contenteditable],.app-bar,.mobile-tabs,.topic-pages,dialog,.image-viewport,video')) return;
    for (let el = e.target; el && el !== body; el = el.parentElement) {
      if (el.scrollWidth > el.clientWidth + 2 && /auto|scroll/.test(getComputedStyle(el).overflowX)) return;
    }
    const t = e.touches[0];
    start = {x:t.clientX, y:t.clientY, time:e.timeStamp, scroll:scrollY};
  }, {passive:true});
  document.addEventListener('touchmove', e => {
    if (!start) return;
    const t = e.touches[0];
    if (e.touches.length !== 1 || Math.abs(t.clientY - start.y) > Math.max(16, Math.abs(t.clientX - start.x) * .65))
      start = null;
  }, {passive:true});
  document.addEventListener('touchcancel', () => { start = null; }, {passive:true});
  document.addEventListener('touchend', e => {
    const s = start;
    start = null;
    if (!s || e.touches.length || e.timeStamp - s.time > 850 || blocked() || Math.abs(scrollY - s.scroll) > 10) return;
    const t = e.changedTouches[0], dx = t.clientX - s.x, dy = t.clientY - s.y;
    if (Math.abs(dx) < Math.max(52, Math.min(96, innerWidth * .16)) || Math.abs(dx) < 1.75 * Math.abs(dy)) return;
    if (e.cancelable) e.preventDefault();
    turn(dx < 0 ? 1 : -1);
  }, {passive:false});
})();

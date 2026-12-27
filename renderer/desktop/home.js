/* Home dashboard hydration: greeting, continue-learning card and local library count. */
(() => {
  'use strict';
  const api = window.DesktopUI;
  if (!api) return;
  const $ = (s) => document.querySelector(s);

  const hour = new Date().getHours();
  const greeting = hour < 6 ? '夜深了' : hour < 11 ? '早上好' : hour < 14 ? '中午好' : hour < 18 ? '下午好' : '晚上好';
  const greetEl = $('[data-greeting]');
  if (greetEl) greetEl.textContent = '学习工作台 · ' + greeting;

  const carousel = $('.d-home-hero');
  const slideArea = carousel.querySelector('.d-home-slides');
  const slides = [...slideArea.querySelectorAll('.d-home-slide')];
  const tabs = [...carousel.querySelectorAll('[data-home-slide]')];
  const playButton = carousel.querySelector('[data-home-play]');
  const status = carousel.querySelector('[data-home-slide-status]');
  let current = 0;
  let playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let hovering = false;
  let timer;

  function scheduleRotation() {
    window.clearTimeout(timer);
    if (playing && !hovering && !slideArea.contains(document.activeElement) && !document.hidden) {
      timer = window.setTimeout(() => showSlide(current + 1), 6000);
    }
  }

  function showSlide(index, manual = false) {
    const next = (index + slides.length) % slides.length;
    if (next !== current) {
      carousel.classList.add('is-ready');
      if (slides[current].contains(document.activeElement)) tabs[next].focus({ preventScroll: true });
      slides.forEach((slide, i) => {
        const active = i === next;
        slide.classList.toggle('is-active', active);
        slide.inert = !active;
        slide.setAttribute('aria-hidden', String(!active));
        tabs[i].setAttribute('aria-pressed', String(active));
      });
      current = next;
      if (manual) status.textContent = slides[current].getAttribute('aria-label');
    }
    scheduleRotation();
  }

  function updatePlayButton() {
    const label = playing ? '暂停自动轮播' : '开启自动轮播';
    playButton.setAttribute('aria-label', label);
    playButton.title = label;
    playButton.querySelector('[data-home-pause-icon]').toggleAttribute('hidden', !playing);
    playButton.querySelector('[data-home-play-icon]').toggleAttribute('hidden', playing);
  }

  tabs.forEach((tab, index) => tab.addEventListener('click', () => showSlide(index, true)));
  carousel.querySelector('[data-home-prev]').addEventListener('click', () => showSlide(current - 1, true));
  carousel.querySelector('[data-home-next]').addEventListener('click', () => showSlide(current + 1, true));
  playButton.addEventListener('click', () => {
    playing = !playing;
    updatePlayButton();
    scheduleRotation();
  });
  slideArea.addEventListener('mouseenter', () => { hovering = true; scheduleRotation(); });
  slideArea.addEventListener('mouseleave', () => { hovering = false; scheduleRotation(); });
  slideArea.addEventListener('focusin', scheduleRotation);
  slideArea.addEventListener('focusout', () => window.setTimeout(scheduleRotation, 0));
  document.addEventListener('visibilitychange', scheduleRotation);
  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        document.querySelector('dialog[open]') || event.target.closest?.('input, textarea, select, [contenteditable]')) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showSlide(current + (event.key === 'ArrowRight' ? 1 : -1), true);
  });
  updatePlayButton();
  scheduleRotation();

  const versionEl = $('#home-version');
  if (versionEl) versionEl.textContent = api.version;

  try {
    const last = api.getLastVisit();
    if (last && last.href && !last.href.startsWith('/index.html') && !last.href.startsWith('/?')) {
      const wrap = $('#home-continue');
      const title = $('#home-continue-title');
      const link = $('#home-continue-link');
      if (wrap && title && link) {
        title.textContent = last.title || '上次的学习页面';
        link.href = last.href;
        wrap.hidden = false;
      }
    }
  } catch {}

  // Count user-imported banks from the local IndexedDB store (used by import/local.js).
  function refreshImportedCount(){try {
    const req = indexedDB.open('course-local-banks', 2);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains('books')) req.result.createObjectStore('books', { keyPath: 'id' });
      if (!req.result.objectStoreNames.contains('sync')) req.result.createObjectStore('sync', { keyPath: 'id' });
    };
    req.onerror = () => {};
    req.onsuccess = () => {
      const db = req.result;
      try {
        const tx = db.transaction('books', 'readonly');
        const countReq = tx.objectStore('books').count();
        countReq.onsuccess = () => {
          const n = Number(countReq.result) || 0;
          const note = $('#home-library-note');
          if (note) {
            note.textContent = n?'我的题库已有 ' + n + ' 本，可随时继续练习。':'';
            note.hidden = !n;
          }
        };
        tx.oncomplete = () => { try { db.close(); } catch {} };
        tx.onerror = () => { try { db.close(); } catch {} };
      } catch { try { db.close(); } catch {} }
    };
  } catch {}}
  refreshImportedCount();
  window.addEventListener('course-banks-synced',refreshImportedCount);
})();

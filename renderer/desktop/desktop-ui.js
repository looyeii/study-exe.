/* 课程随身练 · Windows 桌面壳层
 * Adds a persistent sidebar, a desktop title bar chrome, command palette (Ctrl+K),
 * contextual course navigation, theme quick-toggle and keyboard shortcuts.
 * It deliberately never touches the study / recognition logic of the pages.
 */
(() => {
  'use strict';
  if (window.__deskShellMounted) return;
  window.__deskShellMounted = true;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const icon = (name) => ICONS[name] || '';
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const APP_VERSION = (typeof window.DesktopApp?.version === 'function' ? window.DesktopApp.version() : '') || '';
  const enc = encodeURIComponent;

  const PATH = {
    home: '/index.html',
    checklist: '/checklist.html',
    bank: '/bank.html',
    mistakes: '/mistakes.html',
    import: '/local.html',
    settings: '/settings.html',
    physCheck: '/physiology/' + enc('生理学复习清单.html'),
    physBank: '/physiology/' + enc('生理学题库.html') + '?map=1',
    physWrong: '/physiology/' + enc('生理学题库.html') + '?mode=wrong&map=1',
    psychCheck: '/medpsych/checklist.html',
    psychBank: '/medpsych/bank.html',
    psychWrong: '/medpsych/bank.html?mode=mistakes',
    geneCheck: '/genetics/checklist.html',
    geneBank: '/genetics/bank.html',
    geneWrong: '/genetics/bank.html?mode=wrong',
    anatomyCheck: '/anatomy/checklist.html',
    englishCheck: '/medenglish/checklist.html',
    englishClass: '/medenglish/b-class.html'
  };

  const COURSES = {
    phys: {
      key: 'phys', name: '生理学', en: 'Physiology',
      accent: 'var(--course-phys)',
      hub: PATH.checklist,
      links: [
        { key: 'checklist', label: '复习清单', href: PATH.physCheck, hint: '12 章' },
        { key: 'bank', label: '题库', href: PATH.physBank, hint: '章节练习' },
        { key: 'mistakes', label: '错题集', href: PATH.physWrong, hint: '重做' }
      ]
    },
    psych: {
      key: 'psych', name: '医学心理学', en: 'Medical Psychology',
      accent: 'var(--course-psych)',
      hub: PATH.checklist,
      links: [
        { key: 'checklist', label: '复习清单', href: PATH.psychCheck, hint: '5 大考点' },
        { key: 'bank', label: '题库', href: PATH.psychBank, hint: '346 题' },
        { key: 'mistakes', label: '错题集', href: PATH.psychWrong, hint: '重做' }
      ]
    },
    gene: {
      key: 'gene', name: '医学遗传学', en: 'Medical Genetics',
      accent: 'var(--course-gene)',
      hub: PATH.checklist,
      links: [
        { key: 'checklist', label: '复习清单', href: PATH.geneCheck, hint: '16 章' },
        { key: 'bank', label: '题库', href: PATH.geneBank, hint: '407 题' },
        { key: 'mistakes', label: '错题集', href: PATH.geneWrong, hint: '重做' }
      ]
    },
    anatomy: {
      key: 'anatomy', name: '局部解剖学', en: 'Regional Anatomy',
      accent: 'var(--brand)', hub: PATH.checklist,
      links: [
        { key: 'checklist', label: '标本指认', href: PATH.anatomyCheck, hint: '39 题' }
      ]
    },
    english: {
      key: 'english', name: '医学英语', en: 'Medical English',
      accent: 'var(--course-english)', hub: PATH.checklist,
      links: [
        { key: 'checklist', label: '班级清单', href: PATH.englishCheck, hint: '1 个班级' },
        { key: 'class', label: '大二上B班', href: PATH.englishClass, hint: '词汇 · 构词法' }
      ]
    }
  };

  /* -------- Icon set (stroke icons follow currentColor) -------- */
  const ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10.6 12 3.8l8.5 6.8"/><path d="M5.5 9.5v9.2a1.3 1.3 0 0 0 1.3 1.3h3.4v-5.2h3.6V20h3.4a1.3 1.3 0 0 0 1.3-1.3V9.5"/></svg>',
    checklist: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="m7.6 9.2 1.7 1.7 3-3.2M14 9.6h3M7.6 15l1.7 1.7 3-3.2M14 15.4h3"/></svg>',
    bank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h4.5M8 17h7"/><path d="M15.5 15.3 17 16.8l2-2.4" stroke-width="1.7"/></svg>',
    mistakes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4.5h14v16l-7-3.6-7 3.6z"/><path d="m9 9 6 6M15 9l-6 6"/></svg>',
    import: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15.5V4.2M8.2 7.8 12 4l3.8 3.8"/><path d="M5 13.5v4.7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4.7"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h7M15 7h5M4 17h3M11 17h9"/><circle cx="13" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.5 15.5 4.2 4.2"/></svg>',
    fullscreen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H5a1 1 0 0 0-1 1v4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m14.5 5.5-6.5 6.5 6.5 6.5"/></svg>',
    forward: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m9.5 5.5 6.5 6.5-6.5 6.5"/></svg>',
    collapse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M9 4.5v15M15.5 9.5 13 12l2.5 2.5"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.1"/><path d="M12 2.7v2.2M12 19.1v2.2M4.8 4.8l1.6 1.6M17.6 17.6l1.6 1.6M2.7 12h2.2M19.1 12h2.2M4.8 19.2l1.6-1.6M17.6 6.4l1.6-1.6"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.4A8.6 8.6 0 0 1 9.6 3.5a8.6 8.6 0 1 0 10.9 10.9z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V5M7.8 9.1 12 5l4.2 4.1"/><path d="M4.5 15v3.5a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V15"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 13.8 9l5.7 1.8-5.7 1.8L12 18.4l-1.8-5.8-5.7-1.8L10.2 9z"/><path d="M19 16.5v3M17.5 18h3"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.4a1 1 0 0 1 1.5-.87l9 6.1a1 1 0 0 1 0 1.66l-9 6.1A1 1 0 0 1 8 17.5z"/></svg>',
    keyboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.8" y="6.5" width="18.4" height="11" rx="2.2"/><path d="M6.5 10h.01M10 10h.01M13.5 10h.01M17 10h.01M8 14h8"/></svg>',
    panel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M9 4.5v15"/></svg>'
  };

  /* -------- Current location model -------- */
  function resolveContext() {
    let decodedPath = location.pathname;
    try { decodedPath = decodeURIComponent(location.pathname); } catch {}
    const path = decodedPath;
    const search = new URLSearchParams(location.search);
    const mode = (search.get('mode') || '').toLowerCase();
    let key = 'home', navKey = 'home', courseKey = null, courseLink = null, localBank = false;
    let label = '首页', group = '页面';

    if (path.includes('/physiology/')) {
      courseKey = 'phys';
      if (path.includes('复习清单')) { key = 'checklist'; navKey = 'checklist'; courseLink = 'checklist'; label = '复习清单'; group = '生理学'; }
      else if (path.includes('题库')) {
        if (mode === 'wrong' || mode === 'mistakes') { key = 'mistakes'; navKey = 'mistakes'; courseLink = 'mistakes'; label = '错题集'; group = '生理学'; }
        else { key = 'bank'; navKey = 'bank'; courseLink = 'bank'; label = '题库'; group = '生理学'; }
      }
    } else if (path.includes('/medpsych/')) {
      courseKey = 'psych';
      if (path.includes('/bank.html')) {
        if (mode === 'wrong' || mode === 'mistakes') { key = 'mistakes'; navKey = 'mistakes'; courseLink = 'mistakes'; label = '错题集'; group = '医学心理学'; }
        else { key = 'bank'; navKey = 'bank'; courseLink = 'bank'; label = '题库'; group = '医学心理学'; }
      } else if (path.includes('checklist')) {
        key = 'checklist'; navKey = 'checklist'; courseLink = 'checklist'; label = '复习清单'; group = '医学心理学';
      }
    } else if (path.includes('/genetics/')) {
      courseKey = 'gene';
      if (path.includes('bank.html')) {
        key = navKey = courseLink = mode === 'wrong' ? 'mistakes' : 'bank';
        label = mode === 'wrong' ? '错题集' : '题库';
        group = '医学遗传学';
      }
      else if (path.includes('recall')) { key = 'recall'; navKey = 'checklist'; courseLink = 'checklist'; label = '往年回忆题'; group = '医学遗传学'; }
      else { key = 'checklist'; navKey = 'checklist'; courseLink = 'checklist'; label = '复习清单'; group = '医学遗传学'; }
    } else if (path.includes('/anatomy/')) {
      courseKey = 'anatomy';
      key = 'checklist'; navKey = 'checklist'; courseLink = 'checklist';
      label = '标本指认'; group = '局部解剖学';
    } else if (path.includes('/medenglish/')) {
      courseKey = 'english';
      key = 'checklist'; navKey = 'checklist'; group = '医学英语';
      courseLink = path.endsWith('/b-class.html') ? 'class' : 'checklist';
      label = courseLink === 'class' ? '大二上B班' : '班级清单';
    } else if (path === PATH.bank || path.endsWith('/bank.html')) {
      key = 'bank'; navKey = 'bank'; label = '题库';
    } else if (path === PATH.mistakes || path.endsWith('/mistakes.html')) {
      key = 'mistakes'; navKey = 'mistakes'; label = '错题集';
    } else if (path === PATH.checklist || path.endsWith('/checklist.html')) {
      key = 'checklist'; navKey = 'checklist'; label = '复习清单';
    } else if (path === PATH.import || path.endsWith('/local.html')) {
      if (search.has('id') || search.has('wrong') || location.hash === '#play') {
        key = 'bank'; navKey = 'bank'; label = '我的题库'; group = '题库'; localBank = true;
      } else {
        key = 'import'; navKey = 'import'; label = '导入题库'; group = '工具';
      }
    } else if (path === PATH.settings || path.endsWith('/settings.html')) {
      key = 'settings'; navKey = 'settings'; label = '设置'; group = '偏好';
    } else if (path === '/' || path.endsWith('/index.html')) {
      key = 'home'; navKey = 'home'; label = '首页';
    }
    return { key, navKey, courseKey, courseLink, label, group, path, mode, localBank };
  }

  const ctx = resolveContext();
  const currentCourse = ctx.courseKey ? COURSES[ctx.courseKey] : null;

  /* -------- Sidebar -------- */
  const NAV = [
    { key: 'home', label: '首页', href: PATH.home, icon: 'home' },
    { key: 'checklist', label: '复习清单', href: PATH.checklist, icon: 'checklist' },
    { key: 'bank', label: '题库', href: PATH.bank, icon: 'bank' },
    { key: 'mistakes', label: '错题集', href: PATH.mistakes, icon: 'mistakes' },
    { key: 'import', label: '导入题库', href: PATH.import, icon: 'import' }
  ];

  function navItem(item, activeKey) {
    const active = item.key === activeKey;
    return `<a class="desk-nav-item${active ? ' is-active' : ''}" href="${item.href}" data-nav="${item.key}"${active ? ' aria-current="page"' : ''} title="${esc(item.label)}">
      <span class="side-ico" aria-hidden="true">${icon(item.icon)}</span><span class="side-text">${esc(item.label)}</span>
    </a>`;
  }

  function courseContextHtml() {
    if (!currentCourse) return '';
    const hubHref = ctx.navKey === 'bank' ? PATH.bank : ctx.navKey === 'mistakes' ? PATH.mistakes : PATH.checklist;
    const links = currentCourse.links.map(link => {
      const active = link.key === ctx.courseLink;
      return `<a href="${link.href}" class="${active ? 'is-active' : ''}"${active ? ' aria-current="page"' : ''}><span>${esc(link.label)}</span><span>${esc(link.hint)}</span></a>`;
    }).join('');
    return `<div class="desk-course-context" style="--course-accent:${currentCourse.accent}">
      <span class="desk-nav-label">当前学科</span>
      <div class="desk-context-title"><span class="desk-context-dot"></span><span>${esc(currentCourse.name)}</span><a href="${hubHref}" class="desk-context-switch">切换</a></div>
      <div class="desk-context-links">${links}</div>
    </div>`;
  }

  const sidebarHtml = `<aside class="desk-sidebar" id="desk-sidebar" aria-label="主导航">
    <div class="desk-brand">
      <a class="desk-brand-link" href="${PATH.home}" aria-label="课程随身练 · 首页">
        <img class="desk-brand-logo" src="/physiology/app-icon-192.png" width="32" height="32" alt="">
        <span class="desk-brand-text"><strong>课程随身练</strong><small>学习工作台</small></span>
      </a>
      <button class="desk-collapse" id="desk-collapse" type="button" title="收起侧栏（Ctrl+B）" aria-label="收起侧栏" aria-expanded="true">${icon('collapse')}</button>
    </div>
    <div class="desk-side-scroll">
      <nav class="desk-nav" aria-label="学习空间">
        <span class="desk-nav-label">学习空间</span>
        ${NAV.slice(0, 4).map(item => navItem(item, ctx.navKey)).join('')}
      </nav>
      ${courseContextHtml()}
      <nav class="desk-nav" aria-label="工具">
        <span class="desk-nav-label">工具</span>
        ${navItem(NAV[4], ctx.navKey)}
        ${navItem({ key: 'settings', label: '设置', href: PATH.settings, icon: 'settings' }, ctx.navKey)}
      </nav>
    </div>
    <div class="desk-side-foot">
      <button class="desk-theme-toggle" id="desk-theme-toggle" type="button" title="切换深浅色外观" aria-label="切换深浅色外观">
        <span class="side-ico" id="desk-theme-icon" aria-hidden="true">${icon('moon')}</span>
        <span class="side-text" id="desk-theme-label">切换至深色</span>
      </button>
      <div class="desk-version"><span class="side-text">版本 ${APP_VERSION} · 本地与云端题库</span></div>
    </div>
  </aside>`;

  /* -------- Topbar -------- */
  function crumbsHtml() {
    const parts = [];
    if (ctx.key === 'home') {
      parts.push('<span class="crumb-current">首页</span>');
    } else if (currentCourse) {
      parts.push(`<a href="${PATH.home}">首页</a>`);
      const hub = ctx.navKey === 'checklist' ? PATH.checklist : ctx.navKey === 'bank' ? PATH.bank : PATH.mistakes;
      parts.push(`<span class="crumb-sep" aria-hidden="true">/</span><a class="crumb-course" href="${hub}" style="color:${currentCourse.accent}">${esc(currentCourse.name)}</a>`);
      parts.push(`<span class="crumb-sep" aria-hidden="true">/</span><span class="crumb-current">${esc(ctx.label)}</span>`);
    } else {
      parts.push(`<a href="${PATH.home}">首页</a>`);
      if (ctx.key === 'import') {
        parts.push(`<span class="crumb-sep" aria-hidden="true">/</span><a href="${PATH.bank}">题库</a>`);
      } else if (ctx.localBank) {
        parts.push(`<span class="crumb-sep" aria-hidden="true">/</span><a href="${PATH.bank}#local-banks">题库</a>`);
      }
      parts.push(`<span class="crumb-sep" aria-hidden="true">/</span><span class="crumb-current">${esc(ctx.label)}</span>`);
    }
    return `<nav class="desk-crumbs" aria-label="当前位置">${parts.join('')}</nav>`;
  }

  const topbarHtml = `<div class="desk-topbar" id="desk-topbar" role="banner">
    <div class="desk-topbar-left">
      <div class="desk-history">
        <button class="desk-icon-btn" id="desk-back" type="button" title="后退（Alt+←）" aria-label="后退">${icon('back')}</button>
        <button class="desk-icon-btn" id="desk-forward" type="button" title="前进（Alt+→）" aria-label="前进">${icon('forward')}</button>
      </div>
      ${crumbsHtml()}
    </div>
    <div class="desk-topbar-right">
      <button class="desk-command-btn" id="desk-command-btn" type="button" title="快速跳转（Ctrl+K）" aria-label="快速跳转" aria-haspopup="dialog">${icon('search')}<span>快速跳转</span><kbd>Ctrl K</kbd></button>
      <button class="desk-icon-btn" id="desk-fullscreen-btn" type="button" title="全屏 / 退出全屏（F11）" aria-label="全屏切换">${icon('fullscreen')}</button>
    </div>
  </div>`;

  /* -------- Mount (runs as soon as document.body exists to prevent layout flash) -------- */
  document.documentElement.classList.add('desk-mode');
  const COLLAPSE_KEY = 'desk-sidebar-collapsed';
  try { if (localStorage.getItem(COLLAPSE_KEY) === '1') document.documentElement.classList.add('sidebar-collapsed'); } catch {}

  let shellMounted = false;
  let collapseBtn = null;
  let collapseAnimTimer = 0;

  const setCollapsed = (collapsed, persist = true, animate = false) => {
    if (animate) {
      document.documentElement.classList.add('desk-animating');
      clearTimeout(collapseAnimTimer);
      collapseAnimTimer = setTimeout(() => document.documentElement.classList.remove('desk-animating'), 220);
    }
    document.documentElement.classList.toggle('sidebar-collapsed', !!collapsed);
    if (persist) { try { localStorage.setItem(COLLAPSE_KEY, collapsed ? '1' : '0'); } catch {} }
    if (collapseBtn) {
      collapseBtn.title = collapsed ? '展开侧栏（Ctrl+B）' : '收起侧栏（Ctrl+B）';
      collapseBtn.setAttribute('aria-label', collapsed ? '展开侧栏' : '收起侧栏');
      collapseBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    }
  };
  const toggleSidebar = () => setCollapsed(!document.documentElement.classList.contains('sidebar-collapsed'), true, true);

  function mountShellNow() {
    if (shellMounted || !document.body) return false;
    shellMounted = true;
    document.body.classList.add('desk-shell');
    if (currentCourse) document.body.classList.add('desk-course');

    const shellMarkup = document.createElement('div');
    shellMarkup.id = 'desk-chrome';
    shellMarkup.innerHTML = sidebarHtml + topbarHtml;
    const frag = document.createDocumentFragment();
    while (shellMarkup.firstChild) frag.appendChild(shellMarkup.firstChild);
    document.body.insertBefore(frag, document.body.firstChild);

    collapseBtn = $('#desk-collapse');
    setCollapsed(document.documentElement.classList.contains('sidebar-collapsed'), false, false);
    collapseBtn?.addEventListener('click', toggleSidebar);
    $('#desk-theme-toggle')?.addEventListener('click', toggleTheme);
    $('#desk-back')?.addEventListener('click', () => history.back());
    $('#desk-forward')?.addEventListener('click', () => history.forward());
    $('#desk-fullscreen-btn')?.addEventListener('click', toggleFullscreen);
    $('#desk-topbar')?.addEventListener('dblclick', (e) => {
      if (e.target.closest('a, button, input, select, textarea, [role="button"]')) return;
      try { window.DesktopWindow?.toggleMaximize?.(); } catch {}
    });
    $('#desk-command-btn')?.addEventListener('click', () => window.__deskOpenCommandPalette?.());
    updateThemeToggle();
    updateHistoryButtons();
    return true;
  }

  if (!mountShellNow()) {
    const bodyObs = new MutationObserver(() => {
      if (mountShellNow()) bodyObs.disconnect();
    });
    bodyObs.observe(document.documentElement, { childList: true });
    document.addEventListener('DOMContentLoaded', () => { bodyObs.disconnect(); mountShellNow(); }, { once: true });
  }

  /* -------- Theme quick toggle -------- */
  function resolvedTheme() {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  }
  function updateThemeToggle() {
    const dark = resolvedTheme() === 'dark';
    const iconEl = $('#desk-theme-icon');
    const labelEl = $('#desk-theme-label');
    if (iconEl) iconEl.innerHTML = icon(dark ? 'sun' : 'moon');
    if (labelEl) labelEl.textContent = dark ? '切换至浅色' : '切换至深色';
    const btn = $('#desk-theme-toggle');
    if (btn) {
      btn.title = dark ? '切换至浅色外观' : '切换至深色外观';
      btn.setAttribute('aria-label', dark ? '切换至浅色外观' : '切换至深色外观');
    }
  }
  function toggleTheme() {
    const next = resolvedTheme() === 'dark' ? 'light' : 'dark';
    let ok = false;
    try {
      if (typeof appearance !== 'undefined' && typeof storeAppearance === 'function') {
        appearance.theme = next;
        storeAppearance();
        ok = true;
      }
    } catch {}
    if (!ok) {
      document.documentElement.dataset.theme = next;
      try {
        const saved = JSON.parse(localStorage.getItem('physiology-appearance-v1') || '{}');
        saved.theme = next;
        localStorage.setItem('physiology-appearance-v1', JSON.stringify(saved));
      } catch {}
      try { window.StudyAppearance?.setTheme?.(next); } catch {}
    }
    // The preference page's select, if present, should immediately reflect the change.
    const select = document.getElementById('app-theme');
    if (select && select.value !== next) select.value = next;
    updateThemeToggle();
    document.dispatchEvent(new CustomEvent('desk-theme-change', { detail: { theme: next } }));
  }
  try {
    new MutationObserver(updateThemeToggle).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  } catch {}
  updateThemeToggle();

  /* -------- History / fullscreen -------- */
  function updateHistoryButtons() {
    const backBtn = $('#desk-back');
    const forwardBtn = $('#desk-forward');
    if (!backBtn || !forwardBtn) return;
    let canBack = false, canForward = false;
    try {
      if (window.navigation && typeof window.navigation.canGoBack === 'boolean') {
        canBack = window.navigation.canGoBack;
        canForward = window.navigation.canGoForward;
      } else {
        canBack = history.length > 1;
        canForward = false;
      }
    } catch { canBack = history.length > 1; }
    backBtn.disabled = !canBack;
    forwardBtn.disabled = !canForward;
  }
  try {
    window.navigation?.addEventListener?.('navigatesuccess', updateHistoryButtons);
    window.navigation?.addEventListener?.('currententrychange', updateHistoryButtons);
  } catch {}
  addEventListener('pageshow', updateHistoryButtons);
  updateHistoryButtons();

  function toggleFullscreen() {
    try {
      if (window.DesktopWindow?.toggleFullscreen) { window.DesktopWindow.toggleFullscreen(); return; }
    } catch {}
    const native = document.querySelector('.desk-fs-btn');
    if (native) native.click();
  }

  /* -------- Last visit (for the home "continue" card) -------- */
  if (ctx.key !== 'home') {
    try {
      const title = currentCourse ? currentCourse.name + ' · ' + ctx.label : ctx.label;
      localStorage.setItem('desk-last-visit', JSON.stringify({
        href: location.pathname + location.search,
        title,
        group: ctx.group || '',
        at: Date.now()
      }));
    } catch {}
  }

  /* -------- Local-library empty state on the bank / mistakes hubs -------- */
  function syncLibraryFallback() {
    const lib = document.getElementById('library');
    if (!lib) return;
    const fallback = lib.parentElement?.querySelector('.d-library-empty');
    if (fallback) fallback.hidden = !!lib.querySelector('.book');
  }
  function initDomFeatures() {
    mountShellNow();
    const libraryEl = document.getElementById('library');
    if (libraryEl) {
      try { new MutationObserver(syncLibraryFallback).observe(libraryEl, { childList: true, subtree: true }); } catch {}
      addEventListener('pageshow', syncLibraryFallback);
      syncLibraryFallback();
    }
    mountCommandPalette();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initDomFeatures, { once: true });
  else initDomFeatures();

  /* -------- Command palette -------- */
  const buildCommands = () => {
    const cmds = [
      { group: '页面', label: '首页', sub: '学习工作台', href: PATH.home, icon: 'home', kw: 'home shouye zhuye 主页 首页' },
      { group: '页面', label: '复习清单', sub: '选择学科', href: PATH.checklist, icon: 'checklist', kw: 'checklist fuxi qingdan 复习 清单' },
      { group: '页面', label: '题库', sub: '内置题库与我的题库', href: PATH.bank, icon: 'bank', kw: 'bank tiku 题库 刷题 练习' },
      { group: '页面', label: '错题集', sub: '重做做错的题', href: PATH.mistakes, icon: 'mistakes', kw: 'mistakes cuoti 错题 重做' },
      { group: '页面', label: '导入题库', sub: '本地文件、网页、云端识图', href: PATH.import, icon: 'import', kw: 'import daoru 导入 识别 图片 pdf word 云端' },
      { group: '页面', label: '设置', sub: '外观、字体、更新与帮助', href: PATH.settings, icon: 'settings', kw: 'settings shezhi 设置 外观 字体 主题 更新' },
      { group: '生理学', label: '复习清单', sub: '12 章 · 135 个知识点', href: PATH.physCheck, icon: 'checklist', kw: 'shengli 生理学 复习 清单' },
      { group: '生理学', label: '题库', sub: '12 章章节练习', href: PATH.physBank, icon: 'bank', kw: 'shengli 生理学 题库 刷题' },
      { group: '生理学', label: '错题集', sub: '重做生理学错题', href: PATH.physWrong, icon: 'mistakes', kw: 'shengli 生理学 错题 重做' },
      { group: '医学心理学', label: '复习清单', sub: '5 大考点 · 80 个知识点', href: PATH.psychCheck, icon: 'checklist', kw: 'xinli xinlixue 心理学 医学心理学 复习' },
      { group: '医学心理学', label: '题库', sub: '346 道题（含真题卷与总论小测）', href: PATH.psychBank, icon: 'bank', kw: 'xinli 心理学 医学心理学 题库 刷题 真题' },
      { group: '医学心理学', label: '错题集', sub: '重做医学心理学错题', href: PATH.psychWrong, icon: 'mistakes', kw: 'xinli 心理学 错题 重做' },
      { group: '医学遗传学', label: '复习清单', sub: '26 级自学讲义', href: PATH.geneCheck, icon: 'checklist', kw: 'yichuan 遗传学 医学遗传学 讲义 复习' },
      { group: '医学遗传学', label: '题库', sub: '按章节练习', href: PATH.geneBank, icon: 'bank', kw: 'yichuan 遗传学 题库 刷题' },
      { group: '医学遗传学', label: '错题集', sub: '错题重做', href: PATH.geneWrong, icon: 'mistakes', kw: 'yichuan 遗传学 错题' },
      { group: '局部解剖学', label: '标本指认', sub: '39 题 · 三维图解', href: PATH.anatomyCheck, icon: 'checklist', kw: 'anatomy jiejie 局解 局部解剖学 标本 指认 三维 3D' },
      { group: '医学英语', label: '大二上B班', sub: '词汇 · 构词法', href: PATH.englishClass, icon: 'checklist', kw: 'medical english yingyu 医学英语 大二上B班 单词 词汇 构词法' },
      { group: '操作', label: resolvedTheme() === 'dark' ? '切换至浅色外观' : '切换至深色外观', sub: '切换明暗主题', action: 'theme', icon: resolvedTheme() === 'dark' ? 'sun' : 'moon', kw: 'theme zhuti 主题 深色 浅色 外观 夜间' },
      { group: '操作', label: '收起 / 展开侧栏', sub: 'Ctrl + B', action: 'sidebar', icon: 'panel', kw: 'sidebar 侧栏 侧边栏 折叠 收起' },
      { group: '操作', label: '全屏 / 退出全屏', sub: 'F11', action: 'fullscreen', icon: 'fullscreen', kw: 'fullscreen quanping 全屏' }
    ];
    return cmds;
  };

  let cmdDialog, cmdInput, cmdList, cmdEmpty, cmdResults = [], cmdActive = 0, lastFocused = null, cmdReturnFocus = null;

  function mountCommandPalette() {
    cmdDialog = document.createElement('dialog');
    cmdDialog.className = 'desk-cmdk';
    cmdDialog.id = 'desk-cmdk';
    cmdDialog.setAttribute('aria-label', '快速跳转');
    cmdDialog.innerHTML = `<div class="desk-cmdk-box">
      <div class="desk-cmdk-search">${icon('search')}<input id="desk-cmdk-input" type="text" placeholder="搜索页面、学科或操作…" autocomplete="off" spellcheck="false" aria-label="搜索页面、学科或操作" aria-controls="desk-cmdk-results"><kbd>ESC</kbd></div>
      <div class="desk-cmdk-results" id="desk-cmdk-results" role="listbox" aria-label="跳转结果"></div>
      <div class="desk-cmdk-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> 选择</span><span><kbd>Enter</kbd> 打开</span><span><kbd>Esc</kbd> 关闭</span><span style="margin-left:auto">课程随身练 · 快速跳转</span></div>
    </div>`;
    document.body.appendChild(cmdDialog);
    cmdInput = $('#desk-cmdk-input', cmdDialog);
    cmdList = $('#desk-cmdk-results', cmdDialog);

    const runCmd = (cmd) => {
      if (!cmd) return;
      cmdDialog.close();
      if (cmd.action === 'theme') toggleTheme();
      else if (cmd.action === 'sidebar') toggleSidebar();
      else if (cmd.action === 'fullscreen') toggleFullscreen();
      else if (cmd.href) location.href = cmd.href;
    };

    const setActive = (i) => {
      if (!cmdResults.length) return;
      cmdActive = Math.max(0, Math.min(cmdResults.length - 1, i));
      $$('.desk-cmdk-item', cmdList).forEach((el, n) => {
        const on = n === cmdActive;
        el.classList.toggle('is-active', on);
        el.setAttribute('aria-selected', on ? 'true' : 'false');
        if (on) el.scrollIntoView({ block: 'nearest' });
      });
    };

    const render = (query = '') => {
      const compact = (s) => String(s).toLowerCase().replace(/\s+/g, '');
      const q = compact(query);
      const all = buildCommands();
      cmdResults = !q ? all : all.filter(cmd => compact(cmd.label + ' ' + cmd.sub + ' ' + cmd.group + ' ' + cmd.kw).includes(q));
      cmdActive = Math.max(0, cmdResults.findIndex(cmd => cmd.href && cmd.href === location.pathname + location.search));
      if (cmdActive < 0) cmdActive = 0;
      if (!cmdResults.length) {
        cmdList.innerHTML = `<div class="desk-cmdk-empty">没有找到“${esc(query.trim())}”相关页面<br><span style="font-size:11.5px;opacity:.75">试试搜索：生理学、题库、导入、主题</span></div>`;
        return;
      }
      let html = '', lastGroup = '';
      cmdResults.forEach((cmd, i) => {
        if (cmd.group !== lastGroup) {
          html += `<div class="desk-cmdk-group-label">${esc(cmd.group)}</div>`;
          lastGroup = cmd.group;
        }
        html += `<button type="button" class="desk-cmdk-item${i === cmdActive ? ' is-active' : ''}" role="option" aria-selected="${i === cmdActive}" data-cmd-index="${i}">
          <span class="cmd-ico" aria-hidden="true">${icon(cmd.icon)}</span>
          <span class="cmd-text"><strong>${esc(cmd.label)}</strong><small>${esc(cmd.sub)}</small></span>
          <span class="cmd-hint">${cmd.href && cmd.href === location.pathname + location.search ? '当前' : '↵'}</span>
        </button>`;
      });
      cmdList.innerHTML = html;
    };

    const open = () => {
      if (cmdDialog.open) return;
      cmdReturnFocus = document.activeElement;
      cmdInput.value = '';
      render('');
      cmdDialog.showModal();
      cmdInput.focus();
      requestAnimationFrame(() => setActive(cmdActive));
    };
    const close = () => { if (cmdDialog.open) cmdDialog.close(); };

    cmdInput.addEventListener('input', () => { render(cmdInput.value); setActive(cmdActive); });
    cmdInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(cmdActive + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(cmdActive - 1); }
      else if (e.key === 'Enter') { e.preventDefault(); runCmd(cmdResults[cmdActive]); }
    });
    cmdList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cmd-index]');
      if (!btn) return;
      runCmd(cmdResults[Number(btn.dataset.cmdIndex)]);
    });
    cmdList.addEventListener('mousemove', (e) => {
      const btn = e.target.closest('[data-cmd-index]');
      if (!btn) return;
      const idx = Number(btn.dataset.cmdIndex);
      if (idx !== cmdActive) setActive(idx);
    });
    cmdDialog.addEventListener('click', (e) => { if (e.target === cmdDialog) close(); });
    cmdDialog.addEventListener('close', () => {
      if (cmdReturnFocus && typeof cmdReturnFocus.focus === 'function') {
        try { cmdReturnFocus.focus({ preventScroll: true }); } catch {}
      }
    });

    window.__deskOpenCommandPalette = open;
  }

  /* -------- Keyboard shortcuts -------- */
  const isTyping = (el) => !!el && (el.closest?.('input, textarea, select, [contenteditable="true"]') || el.isContentEditable);
  const NAV_KEYS = ['1', '2', '3', '4', '5', '6'];
  const NAV_TARGETS = [PATH.home, PATH.checklist, PATH.bank, PATH.mistakes, PATH.import, PATH.settings];
  window.addEventListener('keydown', (e) => {
    if (e.defaultPrevented) return;
    const mod = e.ctrlKey || e.metaKey;
    const key = (e.key || '').toLowerCase();
    const otherDialogOpen = !!document.querySelector('dialog[open]:not(#desk-cmdk)');
    if (mod && !e.altKey && key === 'k') {
      e.preventDefault();
      window.__deskOpenCommandPalette?.();
      return;
    }
    if (otherDialogOpen) return;
    if (e.altKey && !mod && !e.shiftKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      if (isTyping(e.target)) return;
      e.preventDefault();
      if (e.key === 'ArrowLeft') { try { if (window.navigation && !window.navigation.canGoBack) return; } catch {} history.back(); }
      else { try { if (window.navigation && !window.navigation.canGoForward) return; } catch {} history.forward(); }
      return;
    }
    if (!mod || e.altKey || e.shiftKey) return;
    if (key === 'b') { e.preventDefault(); toggleSidebar(); return; }
    if (key === ',') { e.preventDefault(); location.href = PATH.settings; return; }
    if (NAV_KEYS.includes(e.key) && !isTyping(e.target)) {
      e.preventDefault();
      location.href = NAV_TARGETS[Number(e.key) - 1];
    }
  }, true);

  // Expose a tiny API for page scripts (home / settings), without exposing internals.
  window.DesktopUI = {
    version: APP_VERSION,
    paths: PATH,
    courses: COURSES,
    context: ctx,
    toggleTheme,
    toggleSidebar,
    openCommandPalette: () => window.__deskOpenCommandPalette?.(),
    resolvedTheme,
    getLastVisit: () => { try { return JSON.parse(localStorage.getItem('desk-last-visit') || 'null'); } catch { return null; } }
  };
})();

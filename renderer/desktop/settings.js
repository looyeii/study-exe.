/* Settings page: visual theme swatches, current theme note and section scroll-spy. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const THEME_META = {
    system: { label: '跟随系统', desc: '跟随电脑的深浅色设置' },
    warm: { label: '暖色', desc: '羊皮纸与琥珀 · 温润耐读' },
    light: { label: '浅色', desc: '清昼 · 明亮清爽' },
    green: { label: '绿色', desc: '青苔 · 沉静专注' },
    blue: { label: '蓝色', desc: '远山 · 清透克制' },
    dark: { label: '深色', desc: '夜幕与青玉 · 低光护眼' }
  };

  function init() {
    const select = $('#app-theme');
    const options = $$('.d-theme-option');
    const note = $('#current-theme-text');

    function sync() {
      const current = select?.value || 'system';
      const resolved = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
      options.forEach(btn => {
        const on = btn.dataset.themeValue === current;
        btn.classList.toggle('is-selected', on);
        btn.setAttribute('aria-checked', on ? 'true' : 'false');
        btn.tabIndex = on ? 0 : -1;
      });
      if (note) {
        const meta = THEME_META[current] || THEME_META.system;
        note.textContent = current === 'system'
          ? `当前正在使用：跟随系统（此刻显示为${resolved === 'dark' ? '深色' : '浅色'}）`
          : `当前正在使用：${meta.label}（${meta.desc}）`;
      }
    }

    function choose(value) {
      if (!select || !THEME_META[value]) return;
      select.value = value;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      sync();
    }

    options.forEach((btn, index) => {
      btn.addEventListener('click', () => { choose(btn.dataset.themeValue); });
      btn.addEventListener('keydown', (e) => {
        let next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = options[(index + 1) % options.length];
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = options[(index - 1 + options.length) % options.length];
        else if (e.key === 'Home') next = options[0];
        else if (e.key === 'End') next = options[options.length - 1];
        if (!next) return;
        e.preventDefault();
        next.focus();
        choose(next.dataset.themeValue);
      });
    });

    select?.addEventListener('change', sync);
    document.addEventListener('desk-theme-change', sync);
    try {
      new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    } catch {}

    const version = (typeof window.DesktopApp?.version === 'function' ? window.DesktopApp.version() : '') || window.DesktopUI?.version || '';
    if (version) $$('[data-app-version], #app-version').forEach(el => { el.textContent = version; });
    sync();

    /* Section navigation + scroll-spy */
    const links = $$('[data-settings-link]');
    const sections = links.map(a => document.getElementById(a.dataset.settingsLink)).filter(Boolean);
    links.forEach(a => {
      a.addEventListener('click', (e) => {
        const target = document.getElementById(a.dataset.settingsLink);
        if (!target) return;
        e.preventDefault();
        links.forEach(l => l.classList.toggle('is-active', l === a));
        target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        try { history.replaceState(null, '', '#' + target.id); } catch {}
      });
    });

    let ticking = false;
    function spy() {
      ticking = false;
      if (!sections.length) return;
      const marker = 96 + 36;
      let active = sections[0].id;
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= marker) active = sec.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) active = sections[sections.length - 1].id;
      links.forEach(a => a.classList.toggle('is-active', a.dataset.settingsLink === active));
    }
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
    addEventListener('resize', spy, { passive: true });
    spy();
  }

  // Deferred scripts run while readyState is "interactive": wait for
  // preferences.js's DOMContentLoaded handler to copy the saved theme into
  // #app-theme before we mirror it onto the visual swatches.
  if (document.readyState === 'complete') init();
  else document.addEventListener('DOMContentLoaded', init, { once: true });
})();

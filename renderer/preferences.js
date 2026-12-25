'use strict';
const appearanceKey = 'physiology-appearance-v1';
const night = matchMedia('(prefers-color-scheme: dark)');
const tones = ['system', 'warm', 'light', 'green', 'blue', 'dark'];
const fonts = ['system', 'sans', 'serif', 'imported'];
const isDesktopApp = Boolean(window.DesktopWindow || window.DesktopApp);
const fontSizeBounds = isDesktopApp ? { min: 14, max: 24, fallback: 16 } : { min: 13, max: 20, fallback: 16 };
function clampFontSize(value) {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return fontSizeBounds.fallback;
  return Math.min(fontSizeBounds.max, Math.max(fontSizeBounds.min, n));
}
function fontSizeLabel(size) {
  if (size <= 13) return '极小';
  if (size === 14) return '较小';
  if (size === 15) return '适中偏小';
  if (size === 16) return '标准';
  if (size === 17) return '偏大';
  if (size === 18) return '较大';
  if (size <= 20) return '大号';
  if (size <= 22) return '特大';
  return '超大';
}
const builtinFontFamilies = {
  sans: ['Physiology Sans', 'Study Sans'],
  serif: ['Physiology Serif', 'Study Serif']
};

function readAppearance() {
  let saved;
  try { saved = JSON.parse(localStorage.getItem(appearanceKey) || '{}'); } catch {}
  return {
    theme: tones.includes(saved?.theme) ? saved.theme : 'system',
    font: fonts.includes(saved?.font) ? saved.font : 'system',
    fontSize: clampFontSize(saved?.fontSize ?? fontSizeBounds.fallback),
    showProgressPie: saved?.showProgressPie !== false
  };
}

let appearance = readAppearance();
let fontGuardStyle = null;
let fontGuardTimer = 0;
let customFace = null;
let customFileName = '';
let customFontPromise = null;

function ensureFontGuardStyle() {
  if (fontGuardStyle) return;
  const style = document.createElement('style');
  style.textContent = ':root[data-font-loading="1"] body{visibility:hidden!important}';
  (document.head || document.documentElement).appendChild(style);
  fontGuardStyle = style;
}

function lockFontPaint(timeoutMs) {
  ensureFontGuardStyle();
  document.documentElement.dataset.fontLoading = '1';
  clearTimeout(fontGuardTimer);
  fontGuardTimer = setTimeout(unlockFontPaint, timeoutMs);
}

function unlockFontPaint() {
  clearTimeout(fontGuardTimer);
  fontGuardTimer = 0;
  delete document.documentElement.dataset.fontLoading;
}

function fontRequest(mode, action) {
  return new Promise((resolve, reject) => {
    const pending = indexedDB.open('physiology-fonts', 1);
    pending.onupgradeneeded = () => pending.result.createObjectStore('fonts');
    pending.onerror = () => reject(pending.error);
    pending.onsuccess = () => {
      const db = pending.result;
      const tx = db.transaction('fonts', mode);
      const op = action(tx.objectStore('fonts'));
      tx.oncomplete = () => { db.close(); resolve(op.result); };
      tx.onabort = tx.onerror = () => { db.close(); reject(tx.error || op.error); };
    };
  });
}

async function displayFont(file) {
  const face = await new FontFace('Study Imported', await file.arrayBuffer()).load();
  if (customFace) document.fonts.delete(customFace);
  document.fonts.add(face);
  customFace = face;
  customFileName = file.name || '';
}

function loadSavedCustomFont() {
  if (customFace) return Promise.resolve(true);
  if (customFontPromise) return customFontPromise;
  customFontPromise = (async () => {
    try {
      const file = await fontRequest('readonly', store => store.get('custom'));
      if (!file) return false;
      await displayFont(file);
      return true;
    } catch {
      return false;
    } finally {
      customFontPromise = null;
    }
  })();
  return customFontPromise;
}

function loadBuiltinFont(fontKey) {
  const families = builtinFontFamilies[fontKey];
  if (!families || !document.fonts?.load) return Promise.resolve();
  const tryLoad = () => Promise.all(families.map(f => document.fonts.load(`400 16px "${f}"`).catch(() => [])));
  return tryLoad().then(results => {
    if (results.some(list => list && list.length > 0)) return;
    if (document.readyState === 'loading') {
      return new Promise(resolve => {
        document.addEventListener('DOMContentLoaded', () => {
          tryLoad().finally(resolve);
        }, { once: true });
      });
    }
  });
}

function applyAppearance() {
  const dark = window.StudyAppearance?.isSystemDark?.() ?? night.matches;
  const theme = appearance.theme === 'system' ? (dark ? 'dark' : 'light') : appearance.theme;
  const size = clampFontSize(appearance.fontSize);
  appearance.fontSize = size;
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.dataset.font = appearance.font;
  root.dataset.fontSize = String(size);
  root.dataset.progressPie = appearance.showProgressPie ? 'on' : 'off';
  root.style.setProperty('--app-font-size', size + 'px');
  root.style.setProperty('--app-font-scale', (size / 16).toFixed(4));
  if (!isDesktopApp) root.style.fontSize = size + 'px';
  const meta = document.querySelector('meta[name=theme-color]');
  if (meta) {
    const paper = getComputedStyle(document.documentElement).getPropertyValue('--paper').trim();
    if (paper) meta.setAttribute('content', paper);
  }
  const hostTheme = window.DesktopWindow && appearance.theme === 'system' ? 'system' : theme;
  window.StudyAppearance?.setTheme(hostTheme);
}

function prepareActiveFont() {
  if (appearance.font === 'system') {
    unlockFontPaint();
    return Promise.resolve();
  }
  if (appearance.font === 'imported') {
    if (customFace) {
      unlockFontPaint();
      return Promise.resolve();
    }
    lockFontPaint(650);
    return loadSavedCustomFont().then(ok => {
      if (!ok && appearance.font === 'imported') {
        appearance.font = 'system';
        try { localStorage.setItem(appearanceKey, JSON.stringify(appearance)); } catch {}
        applyAppearance();
      }
      unlockFontPaint();
    });
  }
  const families = builtinFontFamilies[appearance.font];
  if (families && document.fonts?.check && families.some(f => { try { return document.fonts.check(`16px "${f}"`); } catch { return false; } })) {
    unlockFontPaint();
    return Promise.resolve();
  }
  lockFontPaint(350);
  return loadBuiltinFont(appearance.font).finally(unlockFontPaint);
}

applyAppearance();
const initialFontReady = prepareActiveFont();

night.addEventListener('change', applyAppearance);
document.addEventListener('click', event => {
  if (event.button || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  const link = event.target.closest('.mobile-tabs a[aria-current=page],.app-mark');
  if (!link) return;
  if (link.matches('[aria-current=page]') || link.href === location.href) event.preventDefault();
});

function storeAppearance() {
  try { localStorage.setItem(appearanceKey, JSON.stringify(appearance)); } catch {}
  applyAppearance();
  if (appearance.font === 'sans' || appearance.font === 'serif') {
    loadBuiltinFont(appearance.font);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const theme = document.getElementById('app-theme');
  const font = document.getElementById('app-font');
  const fontSizeInput = document.getElementById('app-font-size');
  const fontSizeValue = document.getElementById('font-size-value');
  const fontSizeDec = document.getElementById('font-size-dec');
  const fontSizeInc = document.getElementById('font-size-inc');
  const fontSizeReset = document.getElementById('font-size-reset');
  const progressPie = document.getElementById('app-progress-pie');
  const status = document.getElementById('font-status');
  const input = document.getElementById('font-file');

  function updateControls() {
    if (theme) theme.value = appearance.theme;
    if (font) font.value = appearance.font;
    if (progressPie) progressPie.checked = appearance.showProgressPie;
    const size = clampFontSize(appearance.fontSize);
    if (fontSizeInput) {
      fontSizeInput.min = String(fontSizeBounds.min);
      fontSizeInput.max = String(fontSizeBounds.max);
      fontSizeInput.value = String(size);
    }
    if (fontSizeValue) fontSizeValue.textContent = `${size}px · ${fontSizeLabel(size)}`;
    if (fontSizeDec) fontSizeDec.disabled = size <= fontSizeBounds.min;
    if (fontSizeInc) fontSizeInc.disabled = size >= fontSizeBounds.max;
    if (fontSizeReset) fontSizeReset.hidden = size === fontSizeBounds.fallback;
  }

  async function syncCustomFontStatus() {
    if (!font && appearance.font !== 'imported') return;
    await initialFontReady;
    const ok = customFace ? true : await loadSavedCustomFont();
    if (ok) {
      if (status && customFileName) status.textContent = '已保存 ' + customFileName;
    } else if (appearance.font === 'imported') {
      appearance.font = 'system';
      updateControls();
      storeAppearance();
      if (status) status.textContent = '已切回系统默认，请重新导入自定义字体。';
    }
  }

  updateControls();
  let restoring = syncCustomFontStatus();

  addEventListener('pageshow', event => {
    if (!event.persisted) return;
    appearance = readAppearance();
    updateControls();
    applyAppearance();
    prepareActiveFont();
    restoring = syncCustomFontStatus();
  });

  if (!theme) return;
  const choose = document.getElementById('choose-font');
  const support = document.getElementById('support-notice');
  const openSupport = document.getElementById('open-support');
  if (openSupport && support) openSupport.onclick = () => support.showModal();

  theme.onchange = () => {
    appearance.theme = theme.value;
    storeAppearance();
  };

  if (progressPie) {
    progressPie.onchange = () => {
      appearance.showProgressPie = progressPie.checked;
      storeAppearance();
    };
  }

  function setFontSize(next) {
    appearance.fontSize = clampFontSize(next);
    updateControls();
    storeAppearance();
  }
  if (fontSizeInput) {
    fontSizeInput.oninput = () => setFontSize(fontSizeInput.value);
    fontSizeInput.onchange = () => setFontSize(fontSizeInput.value);
  }
  if (fontSizeDec) fontSizeDec.onclick = () => setFontSize(appearance.fontSize - 1);
  if (fontSizeInc) fontSizeInc.onclick = () => setFontSize(appearance.fontSize + 1);
  if (fontSizeReset) fontSizeReset.onclick = () => setFontSize(fontSizeBounds.fallback);

  if (font) {
    font.onchange = async () => {
      if (font.value === 'imported' && !customFace) {
        const ok = await loadSavedCustomFont();
        if (!ok) {
          font.value = appearance.font;
          if (status) status.textContent = '请先导入一个字体文件。';
          return;
        }
      }
      appearance.font = font.value;
      storeAppearance();
    };
  }

  if (choose && input) {
    choose.onclick = () => input.click();
    input.onchange = async () => {
      const file = input.files[0];
      input.value = '';
      if (!file) return;
      if (!/\.(ttf|otf|woff2?)$/i.test(file.name) || !file.size || file.size > 25 * 1024 * 1024) {
        if (status) status.textContent = '请选择不超过 25 MB 的 TTF、OTF、WOFF 或 WOFF2 字体。';
        return;
      }
      choose.disabled = true;
      if (status) status.textContent = '正在导入字体…';
      try {
        await restoring;
        await displayFont(file);
        await fontRequest('readwrite', store => store.put(file, 'custom'));
        if (font) font.value = 'imported';
        appearance.font = 'imported';
        storeAppearance();
        if (status) status.textContent = '已导入 ' + file.name;
      } catch {
        if (status) status.textContent = '导入失败。请检查字体文件是否可用，然后重新选择。';
      } finally {
        choose.disabled = false;
      }
    };
  }
});

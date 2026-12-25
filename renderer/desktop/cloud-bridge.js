'use strict';
/*
 * Renderer half of the desktop cloud bridge.
 *
 * window.CloudImport itself is exposed by app/preload.js (so it exists before
 * model.js / local.js run).  This script adds the desktop-appropriate key
 * dialog, connects IPC replies to the page's window.cloudReply, refreshes the
 * cloud buttons after key changes, and shows an honest note about LocalQwen
 * being an Android-only capability on Windows.
 *
 * Loaded automatically by preload (document-start) and/or by a direct
 * <script src="/desktop/cloud-bridge.js"> tag; both are idempotent.  It does
 * not modify cloud.js / model.js / local.js recognition logic.
 */
(() => {
  if (window.__courseDesktopCloudBridge) return;
  window.__courseDesktopCloudBridge = true;

  const api = window.DesktopCloudBridge;
  if (!api || typeof api.onEdit !== 'function') return;

  /* ---------- styles (self-injected so no HTML edit is required) ---------- */
  function injectStyles() {
    try {
      if (document.querySelector('link[data-desktop-cloud-css]')) return;
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'app://course/desktop/cloud.css';
      link.dataset.desktopCloudCss = '1';
      (document.head || document.documentElement).appendChild(link);
    } catch {}
  }
  injectStyles();

  /* ---------- key dialog ---------- */
  // Names/hosts/prefixes mirror CloudImport.HOST / NAME and edit() validation.
  const PROVIDERS = [
    {
      name: '魔搭',
      host: 'api-inference.modelscope.cn/v1',
      label: 'Access Token',
      hint: '魔搭 Access Token 以 ms- 开头，10–1024 位可打印字符。'
    },
    {
      name: 'OpenRouter 免费',
      host: 'openrouter.ai/api/v1',
      label: 'API Key',
      hint: 'OpenRouter API Key 以 sk-or- 开头，10–1024 位可打印字符。'
    },
    {
      name: 'DeepSeek 付费',
      host: 'api.deepseek.com',
      label: 'API Key',
      hint: 'DeepSeek API Key 以 sk- 开头（不能是 OpenRouter 的 sk-or- 密钥），10–1024 位可打印字符。'
    },
    {
      name: 'OpenRouter 付费',
      host: 'openrouter.ai/api/v1',
      label: 'API Key',
      hint: 'OpenRouter API Key 以 sk-or- 开头，10–1024 位可打印字符。'
    },
    {
      name:'自定义 API',host:'用户设置的 HTTPS 地址',label:'API Key',hint:'填写自定义服务提供的 API Key，10–1024 位可打印字符。'
    }
  ];

  let dialog = null;
  let ui = null;
  let current = -1;
  let busy = false;

  function buildDialog() {
    if (dialog) return;
    if (!document.body) return;
    const holder = document.createElement('div');
    holder.innerHTML = [
      '<dialog id="cloudKeyDialog" class="cloud-key-dialog" aria-labelledby="cloudKeyTitle">',
      '  <form id="cloudKeyForm" class="ck-card" novalidate>',
      '    <header class="ck-head">',
      '      <div class="ck-heading"><span class="ck-kicker">云端服务密钥</span><h2 id="cloudKeyTitle">添加密钥</h2></div>',
      '      <button type="button" id="cloudKeyClose" class="ck-icon" aria-label="关闭密钥窗口">×</button>',
      '    </header>',
      '    <p class="ck-desc" id="cloudKeyDesc"></p>',
      '    <label class="ck-field" for="cloudKeyInput">',
      '      <span class="ck-label" id="cloudKeyLabel">API Key</span>',
      '      <span class="ck-input-wrap">',
      '        <input id="cloudKeyInput" type="password" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="1024" placeholder="粘贴完整密钥">',
      '        <button type="button" id="cloudKeyReveal" class="ck-reveal" aria-pressed="false" aria-label="显示密钥">显示</button>',
      '      </span>',
      '    </label>',
      '    <p class="ck-hint" id="cloudKeyHint"></p>',
      '    <p class="ck-error" id="cloudKeyError" role="alert" hidden></p>',
      '    <p class="ck-note">密钥加密保存在本机，不上传、不同步；删除后需重新添加。</p>',
      '    <footer class="ck-actions">',
      '      <button type="button" id="cloudKeyDelete" class="ck-btn ck-danger" hidden>删除密钥</button>',
      '      <span class="ck-spacer" aria-hidden="true"></span>',
      '      <button type="button" id="cloudKeyCancel" class="ck-btn">取消</button>',
      '      <button type="submit" id="cloudKeySave" class="ck-btn ck-primary">保存</button>',
      '    </footer>',
      '  </form>',
      '</dialog>'
    ].join('\n');
    dialog = holder.firstElementChild;
    document.body.appendChild(dialog);
    ui = {
      form: dialog.querySelector('#cloudKeyForm'),
      title: dialog.querySelector('#cloudKeyTitle'),
      desc: dialog.querySelector('#cloudKeyDesc'),
      label: dialog.querySelector('#cloudKeyLabel'),
      hint: dialog.querySelector('#cloudKeyHint'),
      error: dialog.querySelector('#cloudKeyError'),
      input: dialog.querySelector('#cloudKeyInput'),
      reveal: dialog.querySelector('#cloudKeyReveal'),
      close: dialog.querySelector('#cloudKeyClose'),
      cancel: dialog.querySelector('#cloudKeyCancel'),
      save: dialog.querySelector('#cloudKeySave'),
      del: dialog.querySelector('#cloudKeyDelete')
    };

    ui.form.addEventListener('submit', event => {
      event.preventDefault();
      saveKey();
    });
    ui.close.addEventListener('click', closeDialog);
    ui.cancel.addEventListener('click', closeDialog);
    ui.del.addEventListener('click', deleteKey);
    ui.reveal.addEventListener('click', () => {
      const show = ui.input.type === 'password';
      ui.input.type = show ? 'text' : 'password';
      ui.reveal.textContent = show ? '隐藏' : '显示';
      ui.reveal.setAttribute('aria-pressed', show ? 'true' : 'false');
      ui.reveal.setAttribute('aria-label', show ? '隐藏密钥' : '显示密钥');
      ui.input.focus();
    });
    ui.input.addEventListener('input', () => {
      if (!ui.error.hidden) {
        ui.error.hidden = true;
        ui.error.textContent = '';
        ui.input.removeAttribute('aria-invalid');
      }
    });
    dialog.addEventListener('cancel', event => { if (busy) event.preventDefault(); });
    dialog.addEventListener('close', () => {
      if (ui) {
        ui.input.value = '';
        ui.input.type = 'password';
        ui.reveal.textContent = '显示';
        ui.reveal.setAttribute('aria-pressed', 'false');
        ui.reveal.setAttribute('aria-label', '显示密钥');
        ui.error.hidden = true;
        ui.error.textContent = '';
        ui.input.removeAttribute('aria-invalid');
      }
      busy = false;
      current = -1;
    });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeDialog();
    });
  }

  function setBusy(value) {
    busy = value;
    if (!ui) return;
    for (const button of [ui.close, ui.cancel, ui.save, ui.del, ui.reveal]) button.disabled = value;
    ui.input.disabled = value;
    ui.save.textContent = value ? '保存中…' : '保存';
  }

  function showError(message) {
    if (!ui) return;
    ui.error.textContent = message || '请核对平台和完整密钥';
    ui.error.hidden = false;
    ui.input.setAttribute('aria-invalid', 'true');
    ui.input.focus();
    try { ui.input.select(); } catch {}
  }

  function openKeyDialog(provider) {
    const n = Number(provider);
    if (!Number.isInteger(n) || n < 0 || n >= PROVIDERS.length) return;
    buildDialog();
    if (!dialog || !ui) return;
    const info = PROVIDERS[n];
    const has = !!(window.CloudImport && window.CloudImport.has(n));
    current = n;
    setBusy(false);
    ui.title.textContent = info.name + ' · ' + (has ? '更换' : '添加');
    ui.desc.textContent = '仅用于 ' + info.host + '，加密保存在本机。';
    ui.label.textContent = info.label;
    ui.hint.textContent = info.hint;
    ui.input.value = '';
    ui.input.type = 'password';
    ui.input.placeholder = has ? '已配置 · 粘贴新密钥可更换' : '粘贴完整密钥';
    ui.input.removeAttribute('aria-invalid');
    ui.reveal.textContent = '显示';
    ui.reveal.setAttribute('aria-pressed', 'false');
    ui.reveal.setAttribute('aria-label', '显示密钥');
    ui.error.hidden = true;
    ui.error.textContent = '';
    ui.save.textContent = '保存';
    ui.del.hidden = !has;
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) {
        try { dialog.showModal(); } catch { dialog.setAttribute('open', ''); }
      }
    } else dialog.setAttribute('open', '');
    requestAnimationFrame(() => { try { ui.input.focus(); } catch {} });
  }

  function closeDialog() {
    if (!dialog || busy) return;
    if (typeof dialog.close === 'function') {
      try { if (dialog.open) dialog.close(); else dialog.removeAttribute('open'); } catch { dialog.removeAttribute('open'); }
    } else dialog.removeAttribute('open');
  }

  async function saveKey() {
    if (!ui || busy || current < 0) return;
    const value = ui.input.value;
    // Let the main process be the single source of validation/error text; it
    // implements the exact APK rules (trim, [!-~]{10,1024}, per-provider prefix).
    setBusy(true);
    let result;
    try { result = await api.saveKey(current, value); }
    catch { result = { ok: false, error: '无法安全保存密钥' }; }
    if (!result || !result.ok) {
      setBusy(false);
      showError(result && result.error ? result.error : '请核对平台和完整密钥');
      return;
    }
    setBusy(false);
    ui.input.value = '';
    closeDialog();
    refreshCloudUI();
  }

  async function deleteKey() {
    if (!ui || busy || current < 0) return;
    const provider = current;
    setBusy(true);
    let result;
    try { result = await api.deleteKey(provider); }
    catch { result = { ok: false, error: '无法删除密钥' }; }
    if (!result || !result.ok) {
      setBusy(false);
      showError(result && result.error ? result.error : '无法删除密钥');
      return;
    }
    setBusy(false);
    ui.input.value = '';
    closeDialog();
    refreshCloudUI();
  }

  // Keep cloud.js's own key-button/status text in sync after a key change.
  // cloudPanel is a top-level const of cloud.js (global lexical scope); both
  // scripts are classic scripts on the same page, so a bare reference works
  // once cloud.js has loaded.  The 900ms modelPanel refresh is a safety net.
  function refreshCloudUI() {
    try {
      if (typeof cloudPanel !== 'undefined' && cloudPanel) {
        if (typeof cloudPanel.status === 'function') cloudPanel.status();
        if (typeof cloudPanel.sync === 'function') cloudPanel.sync();
      }
    } catch {}
    try {
      const provider = document.querySelector('#provider');
      const help = document.querySelector('#keyHelp');
      if (provider && help && provider.selectedIndex >= 0 && window.CloudImport && window.CloudImport.has(provider.selectedIndex)) {
        help.open = false;
      }
    } catch {}
  }

  api.onEdit(openKeyDialog);
  api.onReply((id, value, error) => {
    try {
      if (typeof window.cloudReply === 'function') window.cloudReply(id, value, error);
    } catch (error) {
      try { console.error('[cloud] cloudReply handler failed', error); } catch {}
    }
  });
  api.onKeysChanged(() => refreshCloudUI());

  /* ---------- honest LocalQwen capability note ---------- */
  // model.js disables the Qwen3.5 engine options when window.LocalQwen is absent
  // (the Android models run through an ARM/Android JNI runtime).  Keep the UI
  // truthful without faking the bridge; PaddleOCR and cloud modes are unaffected.
  let noteTimer = 0;
  let noteObserver = null;
  function scheduleLocalNote() {
    if (noteTimer) return;
    noteTimer = setTimeout(() => {
      noteTimer = 0;
      ensureLocalQwenNote();
    }, 80);
  }
  function ensureLocalQwenNote() {
    try {
      const models = document.getElementById('models');
      if (!models || !window.CloudImport) return;
      const engine = models.querySelector('#engine');
      if (!engine) return;
      let localOk = false;
      try {
        if (window.LocalQwen && typeof window.LocalQwen.info === 'function') {
          localOk = JSON.parse(window.LocalQwen.info(0) || '{}').ok === true;
        }
      } catch { localOk = false; }
      if (localOk) {
        const stale = document.getElementById('desktopLocalQwenNote');
        if (stale) stale.remove();
        return;
      }
      if (document.getElementById('desktopLocalQwenNote')) return;
      const note = document.createElement('small');
      note.id = 'desktopLocalQwenNote';
      note.className = 'desktop-cloud-note';
      note.setAttribute('role', 'note');
      note.textContent = '本地模型运行时暂不可用。仍可使用内置 PaddleOCR 和云端识别，请检查安装环境。';
      const label = engine.closest('label');
      if (label && label.parentNode) label.insertAdjacentElement('afterend', note);
      else models.appendChild(note);
    } catch {}
  }
  function startNoteObserver() {
    scheduleLocalNote();
    if (noteObserver || !document.body) return;
    try {
      noteObserver = new MutationObserver(scheduleLocalNote);
      noteObserver.observe(document.body, { childList: true, subtree: true });
    } catch {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startNoteObserver, { once: true });
  else startNoteObserver();
  window.addEventListener('pageshow', scheduleLocalNote);
  // modelPanel.mount() may run after this script; the observer covers it.  A
  // short retry loop covers the async indexedDB launch path before body mount.
  let noteRetries = 0;
  const noteRetryTimer = setInterval(() => {
    noteRetries++;
    ensureLocalQwenNote();
    if (noteRetries >= 20 || (document.getElementById('desktopLocalQwenNote') && noteRetries >= 4)) clearInterval(noteRetryTimer);
  }, 250);
})();

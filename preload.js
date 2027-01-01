'use strict';
const { contextBridge, ipcRenderer } = require('electron');

/* ====== 安卓原生桥的桌面实现 ====== */
// 题包已全部内置：状态恒为 ready（无下载环节）
contextBridge.exposeInMainWorld('CoursePacks', { status: () => 'ready', download: () => {} });

// 深浅色与运行版本号：同步取值避免首屏闪烁
let appVersion = '';
try { appVersion = String(ipcRenderer.sendSync('app:version-sync') || '') } catch {}
contextBridge.exposeInMainWorld('DesktopApp', { version: () => appVersion });
let systemDark = false;
try { systemDark = ipcRenderer.sendSync('study:dark-sync') === true } catch {}
contextBridge.exposeInMainWorld('StudyAppearance', {
  isSystemDark: () => systemDark,
  setTheme: theme => ipcRenderer.send('study:theme', theme),
  setColors: (barBg, barFg, pageBg) => ipcRenderer.send('desk:colors', barBg, barFg, pageBg)
});
ipcRenderer.on('study:dark-changed', (_e, dark) => { systemDark = dark === true });

// Windows 自动更新桥：设置页「应用更新」卡片直接可用（electron-updater）
contextBridge.exposeInMainWorld('CourseUpdates', {
  defaultAddress: () => { try { return ipcRenderer.sendSync('update:default-address') || '' } catch { return '' } },
  address: () => { try { return ipcRenderer.sendSync('update:address') || '' } catch { return '' } },
  addresses: () => { try { return ipcRenderer.sendSync('update:addresses') || '[]' } catch { return '[]' } },
  save: url => { try { return ipcRenderer.sendSync('update:save', String(url)) === true } catch { return false } },
  removeCurrent: () => ipcRenderer.send('update:remove'),
  check: () => ipcRenderer.send('update:check')
});
ipcRenderer.on('update:status', (_e, text) => { const el = document.getElementById('update-status'); if (el) el.textContent = String(text) });

/* ====== 桌面标题栏：把当前主题的表面色 / 文字色同步给原生窗口按钮 ====== */
function toHex(color) {
  const c = String(color || '').trim();
  if (/^#[0-9a-f]{3,8}$/i.test(c)) return c;
  const m = c.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
  if (m) return '#' + [1, 2, 3].map(i => Math.round(+m[i]).toString(16).padStart(2, '0')).join('');
  return '';
}
function reportColors() {
  const cs = getComputedStyle(document.documentElement), bs = getComputedStyle(document.body);
  const topbar = document.querySelector('.desk-topbar');
  const barBg = topbar ? getComputedStyle(topbar).backgroundColor : '';
  const b = toHex(barBg && !/transparent/i.test(barBg) ? barBg : cs.getPropertyValue('--paper').trim() || bs.backgroundColor);
  const f = toHex(cs.getPropertyValue('--ink').trim() || bs.color);
  const p = toHex(cs.getPropertyValue('--bg').trim() || bs.backgroundColor);
  if (b || f || p) ipcRenderer.send('desk:colors', b, f, p);
}
function installDesktopChrome() {
  if (document.documentElement.dataset.deskChrome) return;
  document.documentElement.dataset.deskChrome = '1';
  if (appVersion) {
    document.querySelectorAll('[data-app-version], #app-version, #home-version').forEach(el => { el.textContent = appVersion; });
  }
  new MutationObserver(() => requestAnimationFrame(reportColors)).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-font'] });
  addEventListener('pageshow', () => requestAnimationFrame(reportColors));
  reportColors();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installDesktopChrome, { once: true });
else installDesktopChrome();

/* 键盘翻页：逻辑与安卓 swipe.js 完全一致（←/→） */
const blocked = () => document.querySelector('dialog[open],.rail-dock details[open],.image-viewport:fullscreen') ||
  (window.visualViewport && window.visualViewport.scale > 1.02) ||
  (window.getSelection() && window.getSelection().isCollapsed === false);
function turn(step) {
  const body = document.body;
  if (body.matches('.genetics')) return window.turnGeneticsPage && window.turnGeneticsPage(step);
  if (body.dataset.screen === 'bank') {
    const b = document.getElementById(step > 0 ? 'next' : 'prev');
    if (b && b.getClientRects().length && !b.disabled) b.click();
  } else if (body.dataset.view === 'topic') {
    const links = document.querySelectorAll('.topic-pages a');
    const link = step > 0 ? links[links.length - 1] : links[0];
    if (link && link.hasAttribute('href')) link.click();
  } else if (body.dataset.view === 'topic-map') {
    const chapters = [...document.querySelectorAll('main .chapter[id],main section[id^="c"]')];
    const i = chapters.findIndex(el => el.classList.contains('current-chapter'));
    if (i >= 0 && chapters[i + step]) location.hash = chapters[i + step].id;
  }
}
window.addEventListener('keydown', e => {
  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
  if (e.target.closest && e.target.closest('input,select,textarea,[contenteditable]')) return;
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  if (blocked()) return;
  e.preventDefault();
  turn(e.key === 'ArrowRight' ? 1 : -1);
});
/* 鼠标侧键：后退 / 前进 */
window.addEventListener('mouseup', e => { if (e.button === 3) history.back(); else if (e.button === 4) history.forward(); });

/* ====== 云端识别桥（Android CloudImport / DeepSeekImport 的桌面实现） ======
 * Main-process logic lives in app/cloud-bridge.js.  This block only adds the
 * narrow page-facing APIs, so window.CloudImport is guaranteed to exist before
 * model.js / local.js run.  The key dialog itself is in
 * renderer/desktop/cloud-bridge.js (auto-injected below, idempotent). */
(() => {
  let webFrame = null;
  try { webFrame = require('electron').webFrame; } catch {}

  let snapshot = null;
  let editHandler = null;
  let replyHandler = null;
  let keysHandler = null;
  let pendingEdit = null;

  function getSnapshot() {
    if (snapshot) return snapshot;
    try {
      const value = ipcRenderer.sendSync('cloud:snapshot');
      if (Array.isArray(value)) snapshot = value.map(Boolean);
    } catch {}
    return snapshot || [false, false, false, false,false];
  }
  function setSnapshot(value) { if (Array.isArray(value)) snapshot = value.map(Boolean); }

  // Deliver a native reply to the page's main world.  cloud.js installs
  // window.cloudReply per request and dispatches by token.  Prefer the
  // registered main-world callback; fall back to webFrame.executeJavaScript so
  // a reply still arrives even if the renderer bridge failed to load.
  function dispatchReply(payload) {
    if (!payload || typeof payload !== 'object') return;
    const id = payload.id == null ? '' : String(payload.id);
    const value = payload.value == null ? '' : String(payload.value);
    const error = payload.error == null ? '' : String(payload.error);
    if (replyHandler) {
      try { replyHandler(id, value, error); return; } catch {}
    }
    if (!webFrame || typeof webFrame.executeJavaScript !== 'function') return;
    try {
      const call = 'window.cloudReply&&window.cloudReply(' + JSON.stringify(id) + ',' + JSON.stringify(value) + ',' + JSON.stringify(error) + ')';
      Promise.resolve(webFrame.executeJavaScript(call)).catch(() => {});
    } catch {}
  }

  let bridgeScriptRequested = false;
  function injectRendererBridge() {
    if (bridgeScriptRequested) return;
    bridgeScriptRequested = true;
    try {
      const add = () => {
        try {
          if (document.querySelector('script[data-desktop-cloud-bridge]')) return;
          const script = document.createElement('script');
          script.src = 'app://course/desktop/cloud-bridge.js';
          script.async = false;
          script.dataset.desktopCloudBridge = '1';
          (document.head || document.documentElement).appendChild(script);
        } catch {}
      };
      if (document.documentElement) add();
      else document.addEventListener('DOMContentLoaded', add, { once: true });
    } catch {}
  }

  ipcRenderer.on('cloud:keys-changed', (_event, value) => {
    setSnapshot(value);
    if (keysHandler) { try { keysHandler(getSnapshot().slice()); } catch {} }
  });
  ipcRenderer.on('cloud:reply', (_event, payload) => dispatchReply(payload));

  // Same @JavascriptInterface surface as the APK's CloudImport.  deepSeekKey()
  // is not exposed on Android either (it is internal to DeepSeekImport).
  contextBridge.exposeInMainWorld('CloudImport', {
    has: provider => {
      const n = Number(provider);
      return Number.isInteger(n) && n >= 0 && n < 5 ? getSnapshot()[n] === true : false;
    },
    edit: provider => {
      const n = Number(provider);
      if (!Number.isInteger(n) || n < 0 || n >= 5) return;
      injectRendererBridge();
      if (editHandler) { try { editHandler(n); } catch {} }
      else pendingEdit = n;
    },
    request: (provider, id, model, data, image, think, task, stream) => {
      try {
        ipcRenderer.send('cloud:request', {
          provider: Number(provider),
          id: String(id),
          model: model == null ? null : String(model),
          data: data == null ? null : String(data),
          image: !!image,
          think: !!think,
          task: task == null ? '' : String(task),stream:!!stream
        });
      } catch {}
    },
    explain: (provider, id, model, data) => {
      try {
        ipcRenderer.send('cloud:request', {
          provider: Number(provider), id: String(id), model: model == null ? null : String(model),
          data: data == null ? null : String(data), image: false, think: false, task: 'explain'
        });
      } catch {}
    },
    run: (provider, id, model, data, image) => {
      try {
        ipcRenderer.send('cloud:request', {
          provider: Number(provider), id: String(id), model: model == null ? null : String(model),
          data: data == null ? null : String(data), image: !!image, think: false, task: 'read'
        });
      } catch {}
    }
  });

  // Narrow desktop-only surface used by renderer/desktop/cloud-bridge.js.
  contextBridge.exposeInMainWorld('DesktopCloudBridge', {
    onProgress:callback=>ipcRenderer.on('cloud:progress',(_event,value)=>callback(value)),
    cancel:id=>ipcRenderer.send('cloud:cancel',String(id)),
    usage:()=>ipcRenderer.invoke('cloud:usage'),
    models:provider=>ipcRenderer.invoke('cloud:models',Number(provider)),
    endpoint:value=>ipcRenderer.invoke('cloud:endpoint',value),
    has: provider => getSnapshot()[Number(provider)] === true,
    snapshot: () => getSnapshot().slice(),
    saveKey: async (provider, key) => {
      try {
        const result = await ipcRenderer.invoke('cloud:save-key', Number(provider), String(key == null ? '' : key));
        if (result && Array.isArray(result.snapshot)) setSnapshot(result.snapshot);
        return { ok: !!(result && result.ok), error: (result && result.error) || '' };
      } catch { return { ok: false, error: '无法安全保存密钥' }; }
    },
    deleteKey: async provider => {
      try {
        const result = await ipcRenderer.invoke('cloud:delete-key', Number(provider));
        if (result && Array.isArray(result.snapshot)) setSnapshot(result.snapshot);
        return { ok: !!(result && result.ok), error: (result && result.error) || '' };
      } catch { return { ok: false, error: '无法保存密钥设置' }; }
    },
    onEdit: handler => {
      editHandler = typeof handler === 'function' ? handler : null;
      if (editHandler && pendingEdit !== null) {
        const n = pendingEdit; pendingEdit = null;
        try { editHandler(n); } catch {}
      }
    },
    onReply: handler => { replyHandler = typeof handler === 'function' ? handler : null; },
    onKeysChanged: handler => { keysHandler = typeof handler === 'function' ? handler : null; },
    isReady: () => !!replyHandler
  });

  // ImportRuntime: Android's background import notification -> Windows taskbar
  // progress plus a completion notification when the window is not foreground.
  contextBridge.exposeInMainWorld('ImportRuntime', {
    begin: id => { try { return ipcRenderer.sendSync('import:begin', String(id)) === true; } catch { return false; } },
    update: (id, percent, eta) => { try { ipcRenderer.send('import:update', String(id), Number(percent), String(eta == null ? '' : eta)); } catch {} },
    finish: (id, success) => { try { ipcRenderer.send('import:finish', String(id), !!success); } catch {} }
  });

  injectRendererBridge();
})();

/* Native desktop recognition and file bridges. */
(() => {
  let localReply,bankReply;
  ipcRenderer.on('local-ai:reply',(_event,id,text,error)=>localReply?.(id,text,error));
  ipcRenderer.on('desktop-files:reply',(_event,id,error,body)=>bankReply?.(id,error,body));
  const action=(name,index,value)=>ipcRenderer.send('local-ai:action',name,index,value);
  contextBridge.exposeInMainWorld('LocalQwen', {
    info:index=>ipcRenderer.sendSync('local-ai:info',Number(index)),
    download:index=>action('download',Number(index)), pause:()=>action('pause'),
    remove:index=>action('remove',Number(index)), enableGpu:value=>action('gpu',0,!!value),
    startModel:(index,vision)=>action('start',Number(index),!!vision), stopModel:()=>action('stop'),
    finish:()=>action('finish'), choose:index=>ipcRenderer.invoke('local-ai:choose',Number(index)),
    run:(index,id,prompt)=>ipcRenderer.send('local-ai:run',Number(index),String(id),String(prompt),null),
    readImage:(index,id,image,prompt='')=>ipcRenderer.send('local-ai:run',Number(index),String(id),String(prompt||''),String(image)),
    onReply:callback=>{localReply=callback;},
    settings:()=>ipcRenderer.invoke('local-ai:settings'),
    configure:value=>ipcRenderer.invoke('local-ai:configure',value)
  });
  contextBridge.exposeInMainWorld('FojiaoCache', {
    list:()=>ipcRenderer.invoke('fojiao:list'),
    parse:input=>ipcRenderer.invoke('fojiao:parse',String(input)),
    read:(id,title,expected)=>ipcRenderer.invoke('fojiao:read',String(id),String(title),expected)
  });
  contextBridge.exposeInMainWorld('BankFiles', {
    readPage:(id,url)=>ipcRenderer.send('desktop-files:read',String(id),String(url)),
    readImage:url=>ipcRenderer.invoke('desktop-files:read-image',String(url)),
    capturePage:url=>ipcRenderer.invoke('desktop-files:capture',String(url)),
    capturePageImages:url=>ipcRenderer.invoke('desktop-files:capture-images',String(url)),
    output:(title,json,share)=>ipcRenderer.send('desktop-files:output',String(title),String(json),!!share),
    onReply:callback=>{bankReply=callback;},
    saveBackup:json=>ipcRenderer.invoke('desktop-files:backup-save',json),
    readBackup:()=>ipcRenderer.invoke('desktop-files:backup-read'),
    convertDoc:bytes=>ipcRenderer.invoke('desktop-files:convert-doc',bytes),
    screenshot:()=>ipcRenderer.invoke('desktop-files:screenshot')
  });
  contextBridge.exposeInMainWorld('NativeOCR', {
    open:options=>ipcRenderer.invoke('native-ocr:open',options),
    run:(id,model,input,dims)=>ipcRenderer.invoke('native-ocr:run',id,model,input,dims),
    runTensors:(id,model,feeds,options)=>ipcRenderer.invoke('native-ocr:run-tensors',id,model,feeds,options),
    close:id=>ipcRenderer.invoke('native-ocr:close',id)
  });
})();

/* ====== 桌面标题栏钩子（桌面外壳使用；不影响旧页面） ====== */
(() => {
  try {
    contextBridge.exposeInMainWorld('DesktopWindow', {
      toggleFullscreen: () => { try { ipcRenderer.send('win:fullscreen-toggle'); } catch {} },
      toggleMaximize: () => { try { ipcRenderer.send('win:max-toggle'); } catch {} },
      isMaximized: () => { try { return ipcRenderer.sendSync('win:is-maximized') === true; } catch { return false; } },
      isFullScreen: () => { try { return ipcRenderer.sendSync('win:is-fullscreen') === true; } catch { return false; } }
    });
  } catch {}
})();

if(window.top===window&&location.protocol==='app:'&&location.hostname==='course'&&['/local.html','/bank.html'].includes(location.pathname)){
 contextBridge.exposeInMainWorld('CoursePocket',{open:raw=>ipcRenderer.send('course-pocket:open',raw)});
 ipcRenderer.on('course-pocket:result',(_event,raw)=>window.dispatchEvent(new CustomEvent('course-pocket-result',{detail:raw})));
}
if(window.top===window&&location.protocol==='app:'&&location.hostname==='course'){
 contextBridge.exposeInMainWorld('CourseSyncHost',{
   request:(action,args)=>ipcRenderer.invoke('course-sync:request',action,args),
   account:()=>ipcRenderer.send('course-sync:account')
 });
 ipcRenderer.on('course-sync:refresh',(_event,account)=>window.dispatchEvent(new CustomEvent('course-sync-refresh',{detail:account})));
}

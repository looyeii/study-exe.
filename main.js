'use strict';
for (const stream of [process.stdout, process.stderr]) {
  stream?.on?.('error', err => { if (err?.code !== 'EPIPE') throw err; });
}
const { app, BrowserWindow, Menu, ipcMain, nativeTheme, protocol, net, shell, dialog, clipboard } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');
const cloudBridge = require('./cloud-bridge');
const { attachLocalAI } = require('./local-ai');
const { attachDesktopFiles } = require('./desktop-files');
const { attachNativeOCR } = require('./native-ocr');

const WEB_ROOT = path.join(__dirname, 'renderer');
const START_URL = 'app://course/index.html';
const smokeMode = !!process.env.SMOKE || app.commandLine.hasSwitch('smoke');
// Honor an explicitly selected profile even in a packaged executable.
// This is useful for portable/testing profiles and avoids touching other data.
const explicitProfile=app.commandLine.getSwitchValue('user-data-dir');
if(explicitProfile&&path.isAbsolute(explicitProfile)){
  fs.mkdirSync(explicitProfile,{recursive:true});app.setPath('userData',explicitProfile);
}

let autoUpdater = null;
try { autoUpdater = require('electron-updater').autoUpdater; } catch (e) { console.error('[updater] unavailable:', e.message); }

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs':'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.wasm': 'application/wasm',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.map': 'application/json'
};

protocol.registerSchemesAsPrivileged([
  {
    scheme: 'app',
    privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true, codeCache: true, allowServiceWorkers: true }
  },
  {
    scheme: 'wb-sdk',
    privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true }
  }
]);

/* ---------- 持久化：窗口状态 / 更新地址 ---------- */
const stateFile = () => path.join(app.getPath('userData'), 'desktop-state.json');
const feedFile = () => path.join(app.getPath('userData'), 'update-feeds.json');
function readJson(file, fallback) { try { return { ...fallback, ...JSON.parse(fs.readFileSync(file, 'utf8')) } } catch { return { ...fallback } } }
function writeJson(file, data) { try { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, JSON.stringify(data, null, 2)) } catch (e) { console.error('[state]', e.message) } }
let deskState = { bounds: null, maximized: true, zoom: 1, bgColor: '', overlay: null };
let feeds = { addresses: [], current: '' };
function loadAll() { deskState = readJson(stateFile(), deskState); feeds = readJson(feedFile(), feeds) }
function saveState(patch) { deskState = { ...deskState, ...patch }; writeJson(stateFile(), deskState) }
function saveFeeds() { writeJson(feedFile(), feeds) }

/* ---------- 静态资源：app://course（绝对路径 /physiology/... 原样可用） ---------- */
function resolvePath(rawUrl) {
  let pathname;
  try { const url=new URL(rawUrl);if(url.protocol!=='app:'||url.hostname!=='course')return null;pathname = decodeURIComponent(url.pathname) } catch { return null }
  if (pathname.endsWith('/')) pathname += 'index.html';
  const abs = path.resolve(WEB_ROOT, '.' + pathname);
  if (abs !== WEB_ROOT && !abs.startsWith(WEB_ROOT + path.sep)) return null; // 防目录穿越
  return abs;
}
const IMMUTABLE_EXTS = new Set(['.woff2', '.woff', '.ttf', '.otf', '.png', '.jpg', '.jpeg', '.webp', '.svg', '.ico', '.wasm']);
const STATIC_EXTS = new Set(['.css', '.js', '.mjs', '.json']);

async function handleApp(req) {
  const notFound = () => new Response('Not Found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  const abs = resolvePath(req.url);
  if (!abs) return notFound();
  let stat; try { stat = await fs.promises.stat(abs); } catch { return notFound(); }
  const file = stat.isDirectory() ? path.join(abs, 'index.html') : abs;
  let res; try { res = await net.fetch(pathToFileURL(file).toString(), { bypassCustomProtocolHandlers: true }); } catch { return notFound(); }
  if (!res.ok) return res;
  const headers = new Headers(res.headers);
  const ext = path.extname(file).toLowerCase();
  const mime = MIME[ext];
  if (mime) headers.set('Content-Type', mime); // wasm / 字体 / 中文页面都靠它
  if (IMMUTABLE_EXTS.has(ext)) headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  else if (STATIC_EXTS.has(ext)) headers.set('Cache-Control', 'public, max-age=3600');
  // SharedArrayBuffer is required by the threaded OCR WebAssembly runtime.
  headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
  headers.set('Cross-Origin-Resource-Policy', 'same-origin');
  if (ext === '.html') headers.set('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob:; style-src 'self' 'unsafe-inline'; font-src 'self' data: blob:; img-src 'self' data: blob:; connect-src 'self' data: blob:; worker-src 'self' blob:; object-src 'none'; base-uri 'self'");
  if (req.method === 'HEAD') return new Response(null, { status: 200, headers });
  return new Response(res.body, { status: 200, statusText: 'OK', headers });
}

/* ---------- Windows 自动更新（electron-updater，仅 NSIS 安装版） ---------- */
let cachedDefaultAddress = null;
function defaultAddress() {
  if (cachedDefaultAddress !== null) return cachedDefaultAddress;
  try {
    const yml = fs.readFileSync(path.join(process.resourcesPath, 'app-update.yml'), 'utf8');
    const m = yml.match(/^url:\s*(.+)$/m);
    if (m) return (cachedDefaultAddress = m[1].trim().replace(/^['"]|['"]$/g, ''));
  } catch {}
  return (cachedDefaultAddress = '');
}
function validFeed(url) {
  try { const u = new URL(url); if (u.protocol === 'https:') return true; return u.protocol === 'http:' && /^(localhost|127\.0\.0\.1)$/.test(u.hostname) } catch { return false }
}
function notify(text) {
  console.log('[update]', text);
  for (const w of BrowserWindow.getAllWindows()) if (!w.isDestroyed()) w.webContents.send('update:status', text);
}
function applyFeed() { if (autoUpdater && feeds.current) try { autoUpdater.setFeedURL({ provider: 'generic', url: feeds.current }) } catch (e) { notify('更新地址无效：' + e.message) } }
function saveAddress(url) {
  if (!validFeed(url)) return false;
  feeds.current = url;
  if (!feeds.addresses.includes(url)) feeds.addresses.push(url);
  saveFeeds(); applyFeed(); return true;
}
let lastProgressAt = 0;
function runCheck() {
  if (!autoUpdater) return notify('更新组件未就绪。');
  if (!app.isPackaged) return notify('开发模式下无法检查更新，打包后即可自动更新。');
  if (process.env.PORTABLE_EXECUTABLE_DIR) return notify('便携版不支持自动更新，请使用安装版。');
  if (!(feeds.current || defaultAddress())) return notify('尚未设置更新地址：请在下方填写 latest.yml 所在目录的 HTTPS 链接。');
  autoUpdater.checkForUpdates().catch(err => notify('检查失败：' + ((err && err.message) || err)));
}
function wireUpdater() {
  if (!autoUpdater) return;
  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.allowPrerelease = false;
  autoUpdater.logger = console;
  autoUpdater.on('checking-for-update', () => notify('正在检查更新…'));
  autoUpdater.on('update-available', info => notify('发现新版本 ' + info.version + '，正在后台下载…'));
  autoUpdater.on('update-not-available', () => notify('已是最新版本（' + app.getVersion() + '）。'));
  autoUpdater.on('download-progress', p => {
    const now = Date.now(); if (now - lastProgressAt < 800) return;
    lastProgressAt = now; notify('正在下载更新 ' + Math.round(p.percent) + '%…');
  });
  autoUpdater.on('update-downloaded', async info => {
    notify('新版本 ' + info.version + ' 已下载完成。');
    if (smokeMode) return;
    const win = BrowserWindow.getAllWindows()[0]; if (!win) return;
    try {
      const { response } = await dialog.showMessageBox(win, { type: 'info', title: '课程随身练更新', message: '新版本 ' + info.version + ' 已下载完成', detail: '现在重启应用完成更新，或稍后重启时自动安装。', buttons: ['重启更新', '稍后'], defaultId: 0, cancelId: 1 });
      if (response === 0) autoUpdater.quitAndInstall();
    } catch (e) { notify('提示失败：' + e.message) }
  });
  autoUpdater.on('error', err => notify('更新出错：' + ((err && err.message) || String(err))));
  applyFeed();
  if (!smokeMode) setTimeout(() => {
    const feed = feeds.current || defaultAddress();
    if (feed && !/^https:\/\/example\.(com|invalid)\//i.test(feed)) runCheck(); // 占位地址不检查
  }, 4000);
}

/* ---------- 窗口：默认最大化、无系统标题栏、原生窗口按钮、可缩放、记忆状态 ---------- */
let mainWindow = null;
let systemDarkCache = false;
let overlay = { color: '#ffffff', symbolColor: '#1f2c27' };
function applyOverlay() { if (mainWindow && !mainWindow.isDestroyed()) try { mainWindow.setTitleBarOverlay({ ...overlay, height: 56 }) } catch {} }
function zoomBy(delta) {
  if (!mainWindow) return;
  const next = Math.min(3, Math.max(0.5, Math.round(((deskState.zoom || 1) + delta) * 10) / 10));
  deskState.zoom = next; mainWindow.webContents.setZoomFactor(next); saveState({ zoom: next });
}
function createWindow() {
  const win = new BrowserWindow({
    ...(deskState.bounds || { width: 1360, height: 860 }),
    minWidth: 960, minHeight: 640,
    title: '课程随身练',
    icon: path.join(__dirname, 'build', 'icon.png'),
    show: false, titleBarStyle: 'hidden',
    titleBarOverlay: { ...overlay, height: 56 }, // 原生 最小化/最大化/关闭（Win11 有贴靠布局）
    backgroundColor: (/^#[0-9a-f]{6}$/i.test(deskState.bgColor || '') ? deskState.bgColor : (nativeTheme.shouldUseDarkColors ? '#10151a' : '#f3f5f2')),
    autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false }
  });
  mainWindow = win;
  require('./pocket-window').attach(win);
  if (deskState.maximized) win.maximize(); // 默认铺满屏幕（保留任务栏）
  let zoomed = false;
  win.webContents.on('dom-ready', () => { if (!zoomed) { zoomed = true; win.webContents.setZoomFactor(deskState.zoom || 1) } });
  win.once('ready-to-show', () => win.show());
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^(https?:|mailto:)/i.test(url)) shell.openExternal(url); return { action: 'deny' } });
  win.webContents.on('will-navigate',(event,url)=>{if(!url.startsWith('app://course/')){event.preventDefault();if(/^(https?:|mailto:)/i.test(url))shell.openExternal(url);}});
  /* 桌面右键菜单：文本框支持复制粘贴，链接可复制或在浏览器中打开 */
  win.webContents.on('context-menu', (_event, params) => {
    const template = [];
    const flags = params.editFlags || {};
    if (params.isEditable) {
      template.push(
        { label: '撤销', role: 'undo', enabled: !!flags.canUndo },
        { label: '重做', role: 'redo', enabled: !!flags.canRedo },
        { type: 'separator' },
        { label: '剪切', role: 'cut', enabled: !!flags.canCut },
        { label: '复制', role: 'copy', enabled: !!flags.canCopy },
        { label: '粘贴', role: 'paste', enabled: !!flags.canPaste },
        { type: 'separator' },
        { label: '全选', role: 'selectAll', enabled: !!flags.canSelectAll }
      );
    } else if (params.selectionText && params.selectionText.trim()) {
      template.push({ label: '复制', role: 'copy' });
    }
    if (params.linkURL) {
      if (template.length) template.push({ type: 'separator' });
      if (/^(https?:|mailto:)/i.test(params.linkURL)) template.push({ label: '在浏览器中打开链接', click: () => shell.openExternal(params.linkURL) });
      template.push({ label: '复制链接地址', click: () => clipboard.writeText(params.linkURL) });
    }
    if (template.length) Menu.buildFromTemplate(template).popup({ window: win });
  });
  win.loadURL(START_URL);
  let t;
  const persist = () => { clearTimeout(t); t = setTimeout(() => { if (!win.isDestroyed()) saveState({ bounds: win.getNormalBounds(), maximized: win.isMaximized() && !win.isFullScreen() }) }, 600) };
  for (const ev of ['resize', 'move', 'maximize', 'unmaximize', 'enter-full-screen', 'leave-full-screen']) win.on(ev, persist);
  win.on('closed', () => { mainWindow = null });

  /* 键盘：F11 / Alt+Enter 全屏，Esc 退出全屏，Ctrl +加/减/0 缩放 */
  win.webContents.on('before-input-event', (event, input) => {
    if (input.type !== 'keyDown') return;
    if (input.code === 'F11' || (input.alt && input.code === 'Enter')) { event.preventDefault(); win.setFullScreen(!win.isFullScreen()); return }
    if (input.code === 'Escape' && win.isFullScreen()) { event.preventDefault(); win.setFullScreen(false); return }
    const mod = input.control || input.meta;
    if (mod && (input.code === 'Equal' || input.code === 'NumpadAdd')) { event.preventDefault(); zoomBy(0.1) }
    else if (mod && (input.code === 'Minus' || input.code === 'NumpadSubtract')) { event.preventDefault(); zoomBy(-0.1) }
    else if (mod && input.code === 'Digit0') { event.preventDefault(); zoomBy(1 - (deskState.zoom || 1)) }
  });
  return win;
}

/* ---------- 单实例 + 启动 ---------- */
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { const w = mainWindow || BrowserWindow.getAllWindows()[0]; if (w) { if (w.isMinimized()) w.restore(); w.show(); w.focus() } });
  app.whenReady().then(() => {
    app.setAppUserModelId('com.looye.courses');
    loadAll();
    Menu.setApplicationMenu(null);
    if (deskState.overlay && /^#[0-9a-f]{6}$/i.test(deskState.overlay.color || '') && /^#[0-9a-f]{6}$/i.test(deskState.overlay.symbolColor || '')) {
      overlay = { color: deskState.overlay.color, symbolColor: deskState.overlay.symbolColor };
    } else if (nativeTheme.shouldUseDarkColors) {
      overlay = { color: '#181f26', symbolColor: '#e8eef2' };
    }
    protocol.handle('app', handleApp);
    // Android WebView bridges -> desktop IPC (CloudImport, cloud keys, ImportRuntime).
    cloudBridge.attach({ app, ipcMain, BrowserWindow, net, safeStorage: require('electron').safeStorage });
    attachLocalAI(require('electron'));
    attachDesktopFiles(require('electron'));
    require('./fojiao-cache').attachFojiaoCache(ipcMain);
    attachNativeOCR(require('electron'));
    systemDarkCache = nativeTheme.shouldUseDarkColors;
    nativeTheme.on('updated', () => {
      if (nativeTheme.themeSource === 'system') systemDarkCache = nativeTheme.shouldUseDarkColors;
      for (const w of BrowserWindow.getAllWindows()) if (!w.isDestroyed()) w.webContents.send('study:dark-changed', systemDarkCache);
    });
    ipcMain.on('app:version-sync', e => { e.returnValue = app.getVersion() });
    ipcMain.on('study:dark-sync', e => { e.returnValue = nativeTheme.themeSource === 'system' ? nativeTheme.shouldUseDarkColors : systemDarkCache });
    ipcMain.on('study:theme', (_e, theme) => {
      nativeTheme.themeSource = theme === 'dark' ? 'dark' : theme === 'light' ? 'light' : 'system';
      if (nativeTheme.themeSource === 'system') systemDarkCache = nativeTheme.shouldUseDarkColors;
    });
    ipcMain.on('desk:colors', (_e, bg, fg, pageBg) => {
      let changed = false;
      if (/^#[0-9a-f]{3,8}$/i.test(bg || '') && overlay.color !== bg) { overlay.color = bg; changed = true; }
      if (/^#[0-9a-f]{3,8}$/i.test(fg || '') && overlay.symbolColor !== fg) { overlay.symbolColor = fg; changed = true; }
      if (changed) applyOverlay();
      if (/^#[0-9a-f]{6}$/i.test(pageBg || '')) {
        if (mainWindow && !mainWindow.isDestroyed()) try { mainWindow.setBackgroundColor(pageBg); } catch {}
        if (deskState.bgColor !== pageBg || changed) {
          saveState({ bgColor: pageBg, overlay: { ...overlay } });
        }
      } else if (changed) {
        saveState({ overlay: { ...overlay } });
      }
    });
    ipcMain.on('win:fullscreen-toggle', () => mainWindow && mainWindow.setFullScreen(!mainWindow.isFullScreen()));
    ipcMain.on('win:max-toggle', () => mainWindow && (mainWindow.isMaximized() ? mainWindow.unmaximize() : mainWindow.maximize()));
    ipcMain.on('win:is-maximized', e => { e.returnValue = !!(mainWindow && mainWindow.isMaximized()) });
    ipcMain.on('win:is-fullscreen', e => { e.returnValue = !!(mainWindow && mainWindow.isFullScreen()) });
    ipcMain.on('update:default-address', e => { e.returnValue = defaultAddress() });
    ipcMain.on('update:address', e => { e.returnValue = feeds.current || defaultAddress() });
    ipcMain.on('update:addresses', e => { e.returnValue = JSON.stringify(feeds.addresses || []) });
    ipcMain.on('update:save', (e, url) => { e.returnValue = saveAddress(String(url || '').trim()) });
    ipcMain.on('update:remove', () => { feeds.current = ''; saveFeeds() });
    ipcMain.on('update:check', () => runCheck());

    const win = createWindow();
    wireUpdater();
    if (smokeMode) runSmoke(win).catch(e => { console.error('SMOKE ERROR', e); app.exit(1) });
  });
}
app.on('window-all-closed', () => app.quit());
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow() });

/* ---------- 无头自检：逐页加载并打印结果 ---------- */
const P = n => '/physiology/' + encodeURIComponent(n);
const PAGES = [
  ['home', '/index.html'], ['checklist-chooser', '/checklist.html'], ['bank-chooser', '/bank.html'], ['mistakes-chooser', '/mistakes.html'],
  ['physio-checklist', P('生理学复习清单.html')],
  ['physio-bank', P('生理学题库.html') + '?map=1'],
  ['physio-wrong', P('生理学题库.html') + '?mode=wrong&map=1'],
  ['medpsy-checklist', '/medpsych/checklist.html'], ['medpsy-bank', '/medpsych/bank.html'], ['medpsy-mistakes', '/medpsych/bank.html?mode=mistakes'],
  ['genetics-checklist', '/genetics/checklist.html'], ['genetics-recall', '/genetics/recall.html'],
  ['genetics-bank', '/genetics/bank.html'], ['genetics-wrong', '/genetics/bank.html?mode=wrong'],
  ['english-checklist', '/medenglish/checklist.html'], ['english-b-class', '/medenglish/b-class.html'],
  ['settings', '/settings.html'], ['local-import', '/local.html']
];
const RESOURCES = ['/physiology/themes.css', '/physiology/android.css', '/physiology/study-sans.woff2',
  '/desktop/desktop.css', '/desktop/desktop-ui.js', '/desktop/home.js', '/desktop/settings.js',
  '/desktop/course.css', '/desktop/course.js', '/desktop/cloud-bridge.js', '/desktop/cloud.css',
  '/import/local.js', '/medpsych/mobile-bank.js', '/genetics/reader.js', '/genetics/reader.css',
  '/genetics/genetics_bank.js', '/genetics/genetics_study.js'];
const GENERIC = `(() => { const top = document.querySelector('.desk-topbar'); const cs = top && getComputedStyle(top);
  const side = document.querySelector('.desk-sidebar');
  return { url: location.pathname + location.search, title: document.title,
    theme: document.documentElement.dataset.theme || '', font: document.documentElement.dataset.font || '',
    desktop: !!side && !!top, sidebarWidth: side ? Math.round(side.getBoundingClientRect().width) : 0,
    topbarDrag: cs ? (cs.getPropertyValue('-webkit-app-region') || cs.webkitAppRegion || '') : '',
    fullscreenBtn: !!document.querySelector('#desk-fullscreen-btn'),
    overflowX: document.documentElement.scrollWidth - innerWidth,
    packs: window.CoursePacks ? window.CoursePacks.status('physiology') : 'MISSING',
    bodyClass: document.body.className, screen: document.body.dataset.screen || '', view: document.body.dataset.view || '',
    h1: (document.querySelector('h1')?.textContent || '').trim().slice(0, 40),
    imgs: document.images.length, broken: [...document.images].filter(i => i.getAttribute('src') && i.complete && !i.naturalWidth).length,
    next: !!document.getElementById('next'), turn: typeof window.turnGeneticsPage,
    cloud: typeof window.CloudImport === 'object' ? Object.keys(window.CloudImport).join(',') : 'MISSING',
    desktopWindow: typeof window.DesktopWindow === 'object',
    upd: window.CourseUpdates ? window.CourseUpdates.address() : 'MISSING' }; })()`;
async function runSmoke(win) {
  const wc = win.webContents, logs = [], failures = [];
  wc.on('console-message', details => {
    if (details.level === 'warning' || details.level === 'error') logs.push(`console[${details.level}] ${details.message}`);
  });
  wc.on('did-fail-load', (_e, code, desc, url) => logs.push(`did-fail-load ${code} ${desc} ${url}`));
  const load = url => new Promise(resolve => {
    let done = false, settleTimer = null;
    const onFinish = () => { settleTimer = setTimeout(() => finish('ok'), 800) };
    const onFail = (_e, code, desc) => finish(`fail ${code} ${desc}`);
    const finish = v => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      if (settleTimer) clearTimeout(settleTimer);
      wc.removeListener('did-finish-load', onFinish);
      wc.removeListener('did-fail-load', onFail);
      resolve(v);
    };
    const timer = setTimeout(() => finish('timeout'), 25000);
    wc.once('did-finish-load', onFinish);
    wc.once('did-fail-load', onFail);
    wc.loadURL('app://course' + url);
  });
  for (const [name, url] of PAGES) {
    const status = await load(url);
    let data = null, err = null;
    try { data = await wc.executeJavaScript(GENERIC) } catch (e) { err = String(e) }
    console.log('SMOKE', name, JSON.stringify({ status, ...(err ? { err } : data) }));
    if (status !== 'ok') failures.push(`${name}: load ${status}`);
    if (data) {
      if (!data.desktop) failures.push(`${name}: desktop shell missing`);
      if (data.overflowX > 1) failures.push(`${name}: horizontal overflow ${data.overflowX}px`);
      if (data.broken > 0) failures.push(`${name}: ${data.broken} broken images`);
      if (name !== 'home' && data.cloud === 'MISSING') failures.push(`${name}: CloudImport missing`);
    } else if (err) failures.push(`${name}: ${err}`);
    if (name === 'home') {
      console.log('SMOKE window', JSON.stringify({ width: win.getBounds().width, height: win.getBounds().height, maximized: win.isMaximized(), zoom: deskState.zoom, minWidth: win.getMinimumSize()[0] }));
      const palette = await wc.executeJavaScript(`(() => {
        document.getElementById('desk-command-btn').click();
        const d = document.getElementById('desk-cmdk'), i = document.getElementById('desk-cmdk-input');
        const opened = d.open;
        i.value = '生理学题库'; i.dispatchEvent(new Event('input', { bubbles: true }));
        const hits = [...document.querySelectorAll('.desk-cmdk-item .cmd-text strong')].map(e => e.textContent);
        d.close();
        return { opened, hits };
      })()`);
      console.log('SMOKE command-palette', JSON.stringify(palette));
      if (!palette.opened || !palette.hits.includes('题库')) failures.push('home: command palette search failed');
      const theme = await wc.executeJavaScript(`(() => {
        const root = document.documentElement, before = root.dataset.theme;
        document.getElementById('desk-theme-toggle').click();
        const after = root.dataset.theme;
        document.getElementById('desk-theme-toggle').click();
        return { before, after, restored: root.dataset.theme };
      })()`);
      console.log('SMOKE theme-toggle', JSON.stringify(theme));
      if (theme.before === theme.after) failures.push('home: theme quick-toggle did not change theme');
      if (theme.restored !== theme.before) failures.push('home: theme quick-toggle did not restore theme');
      const out = await wc.executeJavaScript(`Promise.all(${JSON.stringify(RESOURCES)}.map(async u => { try { const r = await fetch(encodeURI(u)); const b = await r.arrayBuffer(); return u + ' -> ' + r.status + ' ' + (r.headers.get('content-type') || '') + ' ' + b.byteLength } catch (e) { return u + ' -> ERR ' + e.message } }))`);
      console.log('SMOKE resources', JSON.stringify(out));
      for (const line of out) if (!line.includes('-> 200')) failures.push('resource: ' + line);
      console.log('SMOKE update-save-invalid', await wc.executeJavaScript("window.CourseUpdates.save('http://example.com/x/')"));
    }
    if (name === 'local-import') {
      const engine = await wc.executeJavaScript(`(() => { const s = document.getElementById('engine'); return s ? { options: [...s.options].map(o => ({ text: o.textContent, disabled: o.disabled })), value: s.value } : null; })()`);
      console.log('SMOKE local-engine', JSON.stringify(engine));
      if (!engine || !engine.options.some(o => o.text.includes('DeepSeek') && !o.disabled)) failures.push('local-import: cloud engine unavailable');
      if (!engine || !engine.options.some(o => o.text.includes('标准识别') && !o.disabled)) failures.push('local-import: local standard engine unavailable');
      if (!engine || !engine.options.some(o => o.text.includes('Qwen3.5-9B') && !o.disabled)) failures.push('local-import: new local model unavailable');
      if(process.env.UPGRADE_OCR_SAMPLE){
        const sample=fs.readFileSync(process.env.UPGRADE_OCR_SAMPLE).toString('base64');
        for(const backend of ['cpu','auto']){
          try{
            const result=await wc.executeJavaScript(`(async()=>{localStorage.setItem('desktop-ocr-backend',${JSON.stringify(backend)});const file=new File([Uint8Array.from(atob(${JSON.stringify(sample)}),c=>c.charCodeAt(0))],'sample.png',{type:'image/png'});const pages=await readDocument(file,()=>{});return {isolated:crossOriginIsolated,backend:document.querySelector('#ocrBackendStatus').textContent,text:pages[0]?.text}})()`);
            console.log('SMOKE OCR',JSON.stringify({requested:backend,...result}));if(!result.text||result.text.length<10)failures.push('OCR '+backend+' empty');
          }catch(error){failures.push('OCR '+backend+': '+error.message);}
        }
      }
    }
  }
  console.log('SMOKE logs', JSON.stringify(logs));
  console.log('SMOKE result', JSON.stringify({ ok: failures.length === 0, failures }));
  app.exit(failures.length ? 1 : 0);
}

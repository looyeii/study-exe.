'use strict';
const fs=require('node:fs/promises');
const path=require('node:path');
const dns=require('node:dns/promises');
const { TextDecoder }=require('node:util');
const { execFile }=require('node:child_process');
const { promisify }=require('node:util');
const { pathToFileURL }=require('node:url');
const os=require('node:os');
const execute=promisify(execFile);

function publicAddress(ip) {
  if(ip.includes(':')) return !/^(?:\[?::|fe[89ab]|f[cd]|ff)/i.test(ip);
  const [a,b]=ip.split('.').map(Number);
  return !(a===0||a===10||a===127||a>=224||a===169&&b===254||a===172&&b>=16&&b<=31||a===192&&b===168||a===100&&b>=64&&b<=127);
}
const CHROME_UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
function normalizePublicInput(raw) {
  let s=String(raw||'').trim();
  if(/^http:\/\/(?:mp\.weixin\.qq\.com|mmbiz\.qpic\.cn)\//i.test(s))s='https://'+s.slice(7);
  return s;
}
function isWeChatHost(hostname) {
  return /(?:^|\.)(?:mp\.weixin\.qq\.com|mmbiz\.qpic\.cn)$/i.test(hostname||'');
}
async function checkPublic(raw) {
  const url=new URL(normalizePublicInput(raw));
  if(url.protocol!=='https:'||url.username||url.password||url.port&&url.port!=='443')throw Error('请输入公开的 HTTPS 网页地址');
  const addresses=await dns.lookup(url.hostname,{all:true});
  if(!addresses.length||addresses.some(a=>!publicAddress(a.address)))throw Error('仅支持公开网页');
  return url.href;
}
async function readPage(net,raw) {
  let url=await checkPublic(raw);
  for(let i=0;i<6;i++) {
    const parsed=new URL(url);
    const headers={
      Accept:'text/html,application/xhtml+xml,application/xml;q=0.9,text/plain;q=0.8,*/*;q=0.5',
      'Accept-Language':'zh-CN,zh;q=0.9',
      'User-Agent':CHROME_UA
    };
    if(isWeChatHost(parsed.hostname))headers.Referer='https://mp.weixin.qq.com/';
    const response=await net.fetch(url,{redirect:'manual',signal:AbortSignal.timeout(35000),headers});
    if(response.status>=300&&response.status<400&&response.headers.get('location')){url=await checkPublic(new URL(response.headers.get('location'),url).href);continue;}
    if(!response.ok)throw Error(`网页访问失败 HTTP ${response.status}`);
    const type=response.headers.get('content-type')||'';
    if(!/text\/|application\/xhtml/i.test(type))throw Error('此网址未返回可识别的网页文字');
    const reader=response.body.getReader(),chunks=[];let size=0;
    try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>24*1024*1024)throw Error('网页内容过大，请复制所需文字');chunks.push(Buffer.from(value));}}finally{await reader.cancel().catch(()=>{});}
    const body=Buffer.concat(chunks),charset=type.match(/charset=([\w-]+)/i)?.[1]||body.subarray(0,4096).toString('ascii').match(/charset=["']?([\w-]+)/i)?.[1]||'utf-8';
    try{return new TextDecoder(charset==='gb2312'?'gb18030':charset).decode(body);}catch{return body.toString('utf8');}
  }
  throw Error('网页重定向次数过多');
}
async function readImage(net,raw) {
  let url=await checkPublic(raw);
  for(let i=0;i<5;i++) {
    const parsed=new URL(url);
    const headers={
      Accept:'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
      'Accept-Language':'zh-CN,zh;q=0.9',
      'User-Agent':CHROME_UA
    };
    if(isWeChatHost(parsed.hostname))headers.Referer='https://mp.weixin.qq.com/';
    const response=await net.fetch(url,{redirect:'manual',signal:AbortSignal.timeout(20000),headers});
    if(response.status>=300&&response.status<400&&response.headers.get('location')){url=await checkPublic(new URL(response.headers.get('location'),url).href);continue;}
    if(!response.ok)throw Error(`图片加载失败 HTTP ${response.status}`);
    const rawType=(response.headers.get('content-type')||'').split(';')[0].trim().toLowerCase();
    const mime=/^image\/(?:png|jpeg|jpg|gif|webp)$/.test(rawType)?(rawType==='image/jpg'?'image/jpeg':rawType):
      /wx_fmt=png|\.png(?:$|\?)/i.test(url)?'image/png':/wx_fmt=webp|\.webp(?:$|\?)/i.test(url)?'image/webp':/wx_fmt=gif|\.gif(?:$|\?)/i.test(url)?'image/gif':'image/jpeg';
    const reader=response.body.getReader(),chunks=[];let size=0;
    try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>8*1024*1024)throw Error('图片过大');chunks.push(Buffer.from(value));}}finally{await reader.cancel().catch(()=>{});}
    const body=Buffer.concat(chunks);
    if(body.length<128)throw Error('图片内容无效');
    return `data:${mime};base64,${body.toString('base64')}`;
  }
  throw Error('图片重定向次数过多');
}
function captureWebPage(BrowserWindow,parent,rawUrl) {
  return new Promise(async (resolve,reject)=>{
    let url;
    try{url=await checkPublic(rawUrl);}catch(err){reject(err);return;}
    let settled=false;
    const finish=(err,val)=>{if(settled)return;settled=true;err?reject(err):resolve(val);};
    const win=new BrowserWindow({
      width:980,height:780,minWidth:520,minHeight:480,
      parent:parent&&!parent.isDestroyed()?parent:undefined,
      title:'公众号 / 网页采集 · 课程随身练',
      autoHideMenuBar:true,
      webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true}
    });
    win.webContents.setUserAgent(CHROME_UA);
    win.webContents.setWindowOpenHandler(({url:next})=>{if(/^https:\/\//i.test(next))win.loadURL(next);return {action:'deny'};});
    const injectBar=`(() => {
      if (document.getElementById('__course_capture_host__')) return;
      const host = document.createElement('div');
      host.id = '__course_capture_host__';
      host.style.cssText = 'position:fixed;top:12px;right:16px;z-index:2147483647;font-family:"Microsoft YaHei UI",system-ui,sans-serif;';
      const shadow = host.attachShadow({ mode: 'open' });
      shadow.innerHTML = '<style>.bar{display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:12px;background:#ffffff;color:#1f2c27;border:1px solid #b5c7bf;box-shadow:0 8px 28px rgba(0,0,0,.18);font-size:13px}.tip{color:#5b6b64;max-width:260px;line-height:1.4}button{cursor:pointer;border:1px solid #dce5df;border-radius:8px;padding:6px 13px;font:600 13px/1.4 inherit;background:#f8faf8;color:#1f2c27}button.ok{background:#2d6151;border-color:#2d6151;color:#fff}button.ok:hover{background:#3c7462}button:hover{border-color:#b5c7bf}</style><div class="bar"><span class="tip">页面加载完成（或通过验证）后点击提取</span><button type="button" class="ok" id="go">提取本页题目</button><button type="button" id="no">取消</button></div>';
      shadow.getElementById('go').onclick = () => { document.title = '__COURSE_CAPTURE_NOW__'; };
      shadow.getElementById('no').onclick = () => { document.title = '__COURSE_CAPTURE_CANCEL__'; };
      (document.body || document.documentElement).appendChild(host);
    })();`;
    win.webContents.on('did-finish-load',()=>{win.webContents.executeJavaScript(injectBar).catch(()=>{});});
    win.webContents.on('page-title-updated',async(_ev,title)=>{
      if(title==='__COURSE_CAPTURE_NOW__'){
        try{
          const html=await win.webContents.executeJavaScript(`(() => {
            document.getElementById('__course_capture_host__')?.remove();
            return document.documentElement.outerHTML;
          })()`);
          finish(null,html);
        }catch(err){finish(Error('提取页面内容失败：'+err.message));}
        if(!win.isDestroyed())win.close();
      }else if(title==='__COURSE_CAPTURE_CANCEL__'){
        finish(Error('已取消网页采集'));
        if(!win.isDestroyed())win.close();
      }
    });
    win.on('closed',()=>finish(Error('已关闭采集窗口')));
    win.loadURL(url,{httpReferrer:isWeChatHost(new URL(url).hostname)?'https://mp.weixin.qq.com/':undefined}).catch(err=>{
      finish(Error('无法打开网页：'+err.message));
      if(!win.isDestroyed())win.close();
    });
  });
}
function attachDesktopFiles({app,BrowserWindow,ipcMain,net,dialog,shell,clipboard}) {
  const allowed=e=>e.senderFrame?.url?.startsWith('app://course/');
  const reply=(e,id,error,body)=>{if(!e.sender.isDestroyed())e.sender.send('desktop-files:reply',id,error,body);};
  ipcMain.on('desktop-files:read',async(e,id,url)=>{
    if(!allowed(e)||typeof url!=='string'||url.length>4096)return;
    try{reply(e,id,'',await readPage(net,url));}catch(error){reply(e,id,error.message,'');}
  });
  ipcMain.handle('desktop-files:read-image',async(e,url)=>{
    if(!allowed(e)||typeof url!=='string'||url.length>4096)throw Error('不支持的图片地址');
    return readImage(net,url);
  });
  ipcMain.handle('desktop-files:capture',async(e,url)=>{
    if(!allowed(e)||typeof url!=='string'||url.length>4096)throw Error('不支持的网页地址');
    return captureWebPage(BrowserWindow,BrowserWindow.fromWebContents(e.sender),url);
  });
  ipcMain.on('desktop-files:output',async(e,title,json,share)=>{
    if(!allowed(e)||typeof json!=='string'||json.length>256*1024*1024)return;
    try{
      const filename=String(title).replace(/[\\/:*?"<>|]/g,'_').slice(0,70)+'.json';
      const result=await dialog.showSaveDialog({title:'导出题库',defaultPath:path.join(app.getPath('documents'),filename),filters:[{name:'题库 JSON',extensions:['json']}]});
      if(result.canceled)return;
      await fs.writeFile(result.filePath,json,'utf8');
      if(share)shell.showItemInFolder(result.filePath);
      reply(e,'output','已导出题库','');
    }catch(error){reply(e,'output','导出失败：'+error.message,'');}
  });
  ipcMain.handle('desktop-files:backup-save',async(e,json)=>{
    if(!allowed(e)||typeof json!=='string'||json.length>512*1024*1024)throw Error('备份文件过大');
    const result=await dialog.showSaveDialog({title:'保存学习数据备份',defaultPath:path.join(app.getPath('documents'),`课程随身练-备份-${new Date().toISOString().slice(0,10)}.json`),filters:[{name:'学习数据备份',extensions:['json']}]});
    if(result.canceled)return false;await fs.writeFile(result.filePath,json,'utf8');return true;
  });
  ipcMain.handle('desktop-files:backup-read',async e=>{
    if(!allowed(e))return null;
    const result=await dialog.showOpenDialog({title:'打开学习数据备份',properties:['openFile'],filters:[{name:'学习数据备份',extensions:['json']}]});
    if(result.canceled)return null;const stat=await fs.stat(result.filePaths[0]);if(stat.size>512*1024*1024)throw Error('备份文件过大');return fs.readFile(result.filePaths[0],'utf8');
  });
  ipcMain.handle('desktop-files:screenshot',e=>{
    if(!allowed(e))return null;const picture=clipboard.readImage();return picture.isEmpty()?null:picture.toDataURL();
  });
  // When LibreOffice is already present, use its richer legacy Word parser
  // in a disposable profile. The bundled MS-DOC parser remains the fallback.
  ipcMain.handle('desktop-files:convert-doc',async(e,bytes)=>{
    if(!allowed(e)||!(bytes instanceof Uint8Array)||bytes.length>64*1024*1024)return null;
    const candidates=[process.env.ProgramFiles,process.env['ProgramFiles(x86)']].filter(Boolean).map(base=>path.join(base,'LibreOffice','program','soffice.exe'));
    let executable;for(const candidate of candidates){try{await fs.access(candidate);executable=candidate;break;}catch{}}
    if(!executable)return null;
    const folder=await fs.mkdtemp(path.join(os.tmpdir(),'course-doc-'));
    try{
      const input=path.join(folder,'source.doc');await fs.writeFile(input,bytes);
      await execute(executable,['--headless','--nologo','--nolockcheck','--nodefault',`-env:UserInstallation=${pathToFileURL(path.join(folder,'profile')).href}`,'--convert-to','docx','--outdir',folder,input],{windowsHide:true,timeout:90000,maxBuffer:1024*1024});
      const output=path.join(folder,'source.docx');const stat=await fs.stat(output);if(stat.size>128*1024*1024)return null;return new Uint8Array(await fs.readFile(output));
    }catch{return null;}finally{await fs.rm(folder,{recursive:true,force:true}).catch(()=>{});}
  });
}
module.exports={attachDesktopFiles,readPage,readImage};

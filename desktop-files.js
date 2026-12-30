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
  if(/^http:\/\//i.test(s))s='https://'+s.slice(7);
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
    else headers.Referer=parsed.origin+'/';
    const response=await net.fetch(url,{redirect:'manual',signal:AbortSignal.timeout(35000),headers});
    if(response.status>=300&&response.status<400&&response.headers.get('location')){url=await checkPublic(new URL(response.headers.get('location'),url).href);continue;}
    if(!response.ok)throw Error(`网页访问失败 HTTP ${response.status}`);
    const type=response.headers.get('content-type')||'';
    if(type&&!/text\/|application\/xhtml|application\/xml/i.test(type))throw Error('此网址未返回可识别的网页文字');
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
    else headers.Referer=parsed.origin+'/';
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
async function captureWebPageImages(BrowserWindow,net,rawUrl) {
  const url=await checkPublic(rawUrl);
  const parsed=new URL(url);
  const isWx=isWeChatHost(parsed.hostname);
  const VIEW_W=1120,VIEW_H=2000,OVERLAP=120,STEP=VIEW_H-OVERLAP,MAX_TILES=20;
  const win=new BrowserWindow({
    width:VIEW_W,height:VIEW_H,show:false,
    paintWhenInitiallyHidden:true,
    webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true,offscreen:true,backgroundThrottling:false}
  });
  win.webContents.setUserAgent(CHROME_UA);
  win.webContents.setAudioMuted(true);
  win.webContents.setWindowOpenHandler(()=>({action:'deny'}));
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  try{
    const loaded=new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>resolve('timeout'),22000);
      win.webContents.once('did-finish-load',()=>{clearTimeout(timer);resolve('ok');});
      win.webContents.once('did-fail-load',(_e,code,desc)=>{
        if(code===-3)return; // ERR_ABORTED on sub-navigation
        clearTimeout(timer);reject(Error('无法加载网页：'+(desc||code)));
      });
    });
    win.loadURL(url,{httpReferrer:isWx?'https://mp.weixin.qq.com/':undefined}).catch(()=>{});
    await loaded;
    await wait(350);
    // Inspect page state: title, verification check, WeChat picture-post check.
    const meta=await win.webContents.executeJavaScript(`(() => {
      const html = document.documentElement ? document.documentElement.outerHTML : '';
      const jsContent = document.querySelector('#js_content');
      const bodyText = ((jsContent || document.body)?.innerText || '').trim();
      const titleEl = document.querySelector('#activity-name') || document.querySelector('h1.rich_media_title');
      let title = (titleEl?.textContent || document.querySelector('meta[property="og:title"]')?.getAttribute('content') || document.title || '').trim();
      const verifyHit = /wappoc_appmsgcaptcha|环境异常|访问过于频繁|请在微信客户端打开链接|cf-browser-verification|Just a moment|人机验证|安全验证/i.test(html);
      const needsVerify = verifyHit && bodyText.length < 160;
      const picUrls = [];
      if (bodyText.length < 40) {
        const block = html.match(/picture_page_info_list\\s*=\\s*\\[([\\s\\S]*?)\\]\\.slice\\(/i) || html.match(/picture_page_info_list\\s*=\\s*\\[([\\s\\S]*?)\\]\\s*;/i);
        if (block) {
          const seen = new Set();
          for (const m of block[1].matchAll(/cdn_url\\s*:\\s*(?:JsDecode\\()?\\s*['"]([^'"]+)['"]/gi)) {
            let u = m[1].replace(/\\\\x26/gi, '&').replace(/\\\\\\//g, '/').replace(/&amp;/g, '&');
            if (/^http:\\/\\/mmbiz\\.qpic\\.cn\\//i.test(u)) u = 'https://' + u.slice(7);
            if (/^https:\\/\\/mmbiz\\.qpic\\.cn\\//i.test(u) && !seen.has(u)) { seen.add(u); picUrls.push(u); }
          }
        }
      }
      return { title, bodyLen: bodyText.length, needsVerify, picUrls: picUrls.slice(0, 40) };
    })()`);
    if(meta.needsVerify)return {title:meta.title||'',tiles:[],needsVerify:true,mode:'verify'};
    if(meta.picUrls&&meta.picUrls.length){
      const tiles=[];
      for(const u of meta.picUrls){
        try{tiles.push(await readImage(net,u));}catch{}
      }
      if(tiles.length)return {title:meta.title||'',tiles,needsVerify:false,mode:'wechat-images'};
    }
    // Prepare page: activate lazy images, clean WeChat chrome/overlays, wait for images.
    await win.webContents.executeJavaScript(`(async () => {
      document.querySelectorAll('.qr_code_pc,.js_qrcode_img,.rich_media_meta_list,#js_pc_qr_code,.weui-dialog,.rich_media_tool,#js_tags_preview_toast,.rich_media_area_extra').forEach(e => e.remove());
      let hasLazy = false;
      document.querySelectorAll('img').forEach(img => {
        const lazy = img.getAttribute('data-src') || img.getAttribute('data-original') || img.getAttribute('data-actualsrc');
        if (lazy || img.getAttribute('loading') === 'lazy') hasLazy = true;
        if (lazy && (!img.src || img.src.startsWith('data:') || img.src !== lazy)) {
          img.src = lazy.replace(/^http:\\/\\/mmbiz\\.qpic\\.cn\\//i, 'https://mmbiz.qpic.cn/');
        }
        img.loading = 'eager';
      });
      // Pre-scroll only when lazy images exist (bounded to 18000px).
      if (hasLazy) {
        const maxPre = Math.min(document.documentElement.scrollHeight || 0, 18000);
        for (let y = 0; y < maxPre; y += 1800) {
          window.scrollTo(0, y);
          await new Promise(r => setTimeout(r, 35));
        }
        window.scrollTo(0, 0);
      }
      const imgs = [...document.querySelectorAll('img')].filter(img => img.src && !img.complete);
      if (imgs.length) {
        await Promise.race([
          Promise.all(imgs.map(img => new Promise(r => { img.onload = img.onerror = r; }))),
          new Promise(r => setTimeout(r, 2000))
        ]);
      }
      // Hide fixed/sticky bars so they do not repeat on every captured tile.
      const style = document.createElement('style');
      style.textContent = 'html,body{overflow-x:hidden !important;} ::-webkit-scrollbar{display:none !important;}';
      (document.head || document.documentElement).appendChild(style);
      document.querySelectorAll('*').forEach(el => {
        const pos = getComputedStyle(el).position;
        if (pos === 'fixed' || pos === 'sticky') {
          el.style.setProperty('visibility', 'hidden', 'important');
        }
      });
    })()`);
    await wait(100);
    const bounds=await win.webContents.executeJavaScript(`(() => {
      const target = document.querySelector('#js_content') || document.querySelector('article,main,[role="main"]');
      const fullH = Math.max(document.documentElement.scrollHeight || 0, document.body?.scrollHeight || 0, ${VIEW_H});
      if (target) {
        const rect = target.getBoundingClientRect();
        const top = Math.max(0, Math.floor(rect.top + window.scrollY - 24));
        const bottom = Math.min(fullH, Math.ceil(rect.bottom + window.scrollY + 24));
        if (bottom - top >= 200) return { startY: top, endY: bottom, fullH };
      }
      return { startY: 0, endY: fullH, fullH };
    })()`);
    const tiles=[];
    const maxEnd=Math.min(bounds.endY,bounds.startY+MAX_TILES*STEP+OVERLAP);
    let y=bounds.startY,prevActualY=-1;
    while(y<maxEnd&&tiles.length<MAX_TILES){
      const actualY=await win.webContents.executeJavaScript(`(async () => {
        window.scrollTo(0, ${y});
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        return Math.round(window.scrollY);
      })()`);
      if(prevActualY>=0&&actualY<=prevActualY)break;
      win.webContents.invalidate();
      await wait(80);
      let image=await win.webContents.capturePage();
      if(image.isEmpty()){
        win.webContents.invalidate();
        await wait(200);
        image=await win.webContents.capturePage();
      }
      if(image.isEmpty())break;
      const size=image.getSize();
      if(prevActualY>=0&&actualY-prevActualY<VIEW_H-OVERLAP&&size.height>200){
        const cut=Math.max(0,Math.min(size.height-120,(prevActualY+VIEW_H-OVERLAP)-actualY));
        if(cut>40&&size.height-cut>=120)image=image.crop({x:0,y:cut,width:size.width,height:size.height-cut});
      }
      const jpeg=image.toJPEG(82);
      if(jpeg&&jpeg.length>1024)tiles.push('data:image/jpeg;base64,'+jpeg.toString('base64'));
      prevActualY=actualY;
      if(actualY+VIEW_H>=maxEnd)break;
      y=actualY+STEP;
    }
    return {title:meta.title||'',tiles,needsVerify:false,mode:'offscreen-tiles'};
  }finally{
    if(!win.isDestroyed())win.destroy();
  }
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
  ipcMain.handle('desktop-files:capture-images',async(e,url)=>{
    if(!allowed(e)||typeof url!=='string'||url.length>4096)throw Error('不支持的网页地址');
    return captureWebPageImages(BrowserWindow,net,url);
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
module.exports={attachDesktopFiles,readPage,readImage,captureWebPageImages};

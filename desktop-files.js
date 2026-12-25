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
async function checkPublic(raw) {
  const url=new URL(raw);
  if(url.protocol!=='https:'||url.username||url.password||url.port&&url.port!=='443')throw Error('请输入公开的 HTTPS 网页地址');
  const addresses=await dns.lookup(url.hostname,{all:true});
  if(!addresses.length||addresses.some(a=>!publicAddress(a.address)))throw Error('仅支持公开网页');
  return url.href;
}
async function readPage(net,raw) {
  let url=await checkPublic(raw);
  for(let i=0;i<6;i++) {
    const response=await net.fetch(url,{redirect:'manual',signal:AbortSignal.timeout(35000),headers:{Accept:'text/html,text/plain,application/xhtml+xml'}});
    if(response.status>=300&&response.status<400&&response.headers.get('location')){url=await checkPublic(new URL(response.headers.get('location'),url).href);continue;}
    if(!response.ok)throw Error(`网页访问失败 HTTP ${response.status}`);
    const type=response.headers.get('content-type')||'';
    if(!/text\/|application\/xhtml/i.test(type))throw Error('此网址未返回可识别的网页文字');
    const reader=response.body.getReader(),chunks=[];let size=0;
    try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>12*1024*1024)throw Error('网页内容过大，请复制所需文字');chunks.push(Buffer.from(value));}}finally{await reader.cancel().catch(()=>{});}
    const body=Buffer.concat(chunks),charset=type.match(/charset=([\w-]+)/i)?.[1]||body.subarray(0,4096).toString('ascii').match(/charset=["']?([\w-]+)/i)?.[1]||'utf-8';
    try{return new TextDecoder(charset==='gb2312'?'gb18030':charset).decode(body);}catch{return body.toString('utf8');}
  }
  throw Error('网页重定向次数过多');
}
function attachDesktopFiles({app,ipcMain,net,dialog,shell,clipboard}) {
  const allowed=e=>e.senderFrame?.url?.startsWith('app://course/');
  const reply=(e,id,error,body)=>{if(!e.sender.isDestroyed())e.sender.send('desktop-files:reply',id,error,body);};
  ipcMain.on('desktop-files:read',async(e,id,url)=>{
    if(!allowed(e)||typeof url!=='string'||url.length>4096)return;
    try{reply(e,id,'',await readPage(net,url));}catch(error){reply(e,id,error.message,'');}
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
module.exports={attachDesktopFiles,readPage};

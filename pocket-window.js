'use strict';
const {app, BrowserWindow, ipcMain, dialog, session}=require('electron');
const path=require('node:path');
const address="https://course-pocket-30306.app.workbuddy.host/?sharecode=FUFA6J3P4A";
const origin=new URL(address).origin;
const isCloud=u=>{try{return new URL(u).origin===origin}catch{return false}};
const isLocal=u=>/^app:\/\/course\/(bank|local)\.html([?#]|$)/.test(u);
const isStudyPage=u=>{try{const parsed=new URL(u);return parsed.protocol==='app:'&&parsed.hostname==='course'}catch{return false}};
const syncAddress=mode=>{const u=new URL(address);u.searchParams.set('deviceSync',mode);u.searchParams.set('syncV','2');u.searchParams.set('_t',String(Date.now()));return u.href};
const cloudAddress=()=>{const u=new URL(address);u.searchParams.set('syncV','2');u.searchParams.set('_t',String(Date.now()));return u.href};
const MAX_SYNC_BYTES=17*1024*1024;
function attach(parent){
 const owner=parent.webContents;
 let popup=null,popupOpening=false;
 let background=null,ready=null,syncFlight=null;
 const checkedSender=event=>event.sender===owner&&event.senderFrame===owner.mainFrame&&isStudyPage(owner.getURL());
 const partition='persist:course-pocket-cloud';
 const store=session.fromPartition(partition);
 const flushSession=()=>{try{store.flushStorageData()}catch{}};
 const onBeforeQuit=()=>flushSession();
 app.on('before-quit',onBeforeQuit);
 store.setPermissionRequestHandler((_wc,_perm,callback)=>callback(false));
 store.setPermissionCheckHandler(()=>false);
 const secure=wc=>{
  wc.setWindowOpenHandler(()=>({action:'deny'}));
  for(const ev of ['will-navigate','will-redirect'])wc.on(ev,(e,url)=>{if(!isCloud(url))e.preventDefault()});
 };
 const resetBackground=()=>{
  try{store.flushStorageData()}catch{}
  if(background&&!background.isDestroyed())background.destroy();
  background=null;ready=null;
 };
 const timeout=(promise,ms)=>new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(Error('云题库连接超时')),ms);
  promise.then(value=>{clearTimeout(timer);resolve(value)},error=>{clearTimeout(timer);reject(error)});
 });
 const service=async()=>{
  if(!background||background.isDestroyed()){
   try{await store.clearCache()}catch{}
   background=new BrowserWindow({show:false,webPreferences:{sandbox:true,nodeIntegration:false,contextIsolation:true,partition,backgroundThrottling:false}});
   secure(background.webContents);
   ready=background.loadURL(syncAddress('1'));
  }
  await timeout(ready,25000);
  if(!isCloud(background.webContents.getURL()))throw Error('云题库地址异常');
  return background.webContents;
 };
 const onSync=async(event,action,args)=>{
  if(!checkedSender(event)||!['status','manifest','get','put','progress'].includes(action)||typeof args!=='string'||Buffer.byteLength(args)>MAX_SYNC_BYTES)return {ok:false,code:'error',message:'同步请求无效'};
  if(popupOpening||(popup&&!popup.isDestroyed())||syncFlight)return {ok:false,code:'busy',message:'账号窗口或同步任务正在使用云端会话，请稍后重试'};
  const task=(async()=>{
   try{
    const wc=await service();
    const call=`(async()=>{if(location.origin!==${JSON.stringify(origin)}||typeof window.CoursePocketWeb?.sync!=='function')return {ok:false,code:'unavailable',message:'云端同步服务尚未就绪'};return await window.CoursePocketWeb.sync(${JSON.stringify(action)},JSON.parse(${JSON.stringify(args)}))})()`;
    const result=await timeout(wc.executeJavaScript(call),60000);
    if(!result||typeof result!=='object'||Buffer.byteLength(JSON.stringify(result))>MAX_SYNC_BYTES)throw Error('云端返回的题库过大或无效');
    if(!result.ok&&(result.code==='unavailable'||result.message==='未知 action'))resetBackground();
    store.flushStorageData();return result;
   }catch(error){resetBackground();return {ok:false,code:'network',message:'暂时无法同步，联网后重试'}}
  })();
  syncFlight=task;try{return await task}finally{if(syncFlight===task)syncFlight=null}
 };
 const open=async(event,input,account=false)=>{
  if(!checkedSender(event)||(!account&&!isLocal(owner.getURL()))||typeof input!=='string'||Buffer.byteLength(input)>2097152)return;
  if(popup&&!popup.isDestroyed()){popup.focus();return}
  if(popupOpening)return;
  popupOpening=true;
  // The official SDK rotates refresh tokens. Only one remote WebContents may
  // use this persistent session at a time, including during login/logout.
  try{if(syncFlight)await syncFlight;resetBackground()}finally{popupOpening=false}
  if(parent.isDestroyed()||owner.isDestroyed()||!isStudyPage(owner.getURL()))return;
  let info=null;
  if(input){const o=JSON.parse(input);info={title:o.title,count:o.items.length}}
  const w=popup=new BrowserWindow({parent,modal:true,width:1120,height:810,minWidth:420,minHeight:520,autoHideMenuBar:true,
    title:(account?'账号与同步':'云题库')+' · 课程随身练',icon:path.join(__dirname,'build','icon.png'),
    webPreferences:{sandbox:true,nodeIntegration:false,contextIsolation:true,partition,preload:path.join(__dirname,'pocket-preload.js'),webviewTag:false,spellcheck:false}});
  w.setMenu(null);
  const wc=w.webContents;
  const current=()=>!w.isDestroyed()&&isCloud(wc.getURL());
  const run=async(method,data)=>{
    if(!current())return;
    return wc.executeJavaScript("location.origin==="+JSON.stringify(origin)+" && window.CoursePocketWeb?window.CoursePocketWeb."+method+"("+JSON.stringify(data)+"):false");
  };
  let transferResult;
  const done=value=>{transferResult=value;if(!w.isDestroyed())w.close()};
  let busy=false;
  const signal=async(e,action)=>{
    if(busy||!current()||e.sender!==wc||e.senderFrame!==wc.mainFrame||!isCloud(e.senderFrame.url))return;
    if(action==='account-signed-in'||action==='account-signed-out'){
     flushSession();
     if(account&&action==='account-signed-in'){w.close();return;}
     if(!owner.isDestroyed()&&isStudyPage(owner.getURL()))owner.send('course-sync:refresh',action==='account-signed-in');
     return;
    }
    busy=true;
    try{
      if(action==='choose')done('choose');
      if(action==='save'){
        const raw=await run('take',null);
        if(typeof raw==='string'&&raw.length>0&&Buffer.byteLength(raw)<=2097152)done(raw);
        else if(current())dialog.showErrorBox('未保存','请确认题库大小不超过 2 MB。');
      }
      if(action==='upload'&&input){
        const ok=await run('upload',input);
        if(ok===true){input='';info=null}
      }
    }catch(err){if(current())dialog.showErrorBox('传题失败','请重新打开云题库后再试。')}
    finally{busy=false}
  };
  ipcMain.on('course-pocket:signal',signal);
  w.on('close',()=>{try{store.flushStorageData()}catch{}});
  w.once('closed',()=>{
   ipcMain.removeListener('course-pocket:signal',signal);popup=null;input='';resetBackground();
   if(!owner.isDestroyed()&&isStudyPage(owner.getURL())){
    owner.send('course-sync:refresh',account);
    if(transferResult!==undefined&&isLocal(owner.getURL()))owner.send('course-pocket:result',transferResult);
   }
  });
  secure(wc);
  wc.on('did-finish-load',async()=>{
    if(!current()||account)return;
    try{if(!await run('attach',info)&&current())dialog.showErrorBox('云题库','页面暂时不可用，请检查网络后重新打开。')}catch{}
  });
  const start=()=>wc.loadURL(account?syncAddress('account'):cloudAddress()).catch(async()=>{
    if(w.isDestroyed())return;
    const {response}=await dialog.showMessageBox(w,{message:'无法连接云题库',detail:'本地题库仍可正常使用。',buttons:['重试','关闭'],cancelId:1});
    if(!w.isDestroyed()){if(!response)start();else w.close()}
  });
  start();
 };
 const onOpen=(e,input)=>open(e,input).catch(()=>dialog.showErrorBox('云题库','无法打开，请重试。'));
 const onAccount=e=>open(e,'',true).catch(()=>dialog.showErrorBox('账号','无法连接账号服务，请重试。'));
 ipcMain.on('course-pocket:open',onOpen);
 ipcMain.on('course-sync:account',onAccount);
 ipcMain.handle('course-sync:request',onSync);
 parent.once('closed',()=>{app.removeListener('before-quit',onBeforeQuit);ipcMain.removeListener('course-pocket:open',onOpen);ipcMain.removeListener('course-sync:account',onAccount);ipcMain.removeHandler('course-sync:request');flushSession();resetBackground();if(popup&&!popup.isDestroyed())popup.destroy()});
}
module.exports={attach};

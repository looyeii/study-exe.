'use strict';
const {contextBridge,ipcRenderer}=require('electron');
if(window.top===window && location.origin==="https://course-pocket-30306.app.workbuddy.host"){
 contextBridge.exposeInMainWorld('PocketHost',{signal:kind=>{
   if(['choose','save','upload','account-signed-in','account-signed-out'].includes(kind))ipcRenderer.send('course-pocket:signal',kind);
 }});
}

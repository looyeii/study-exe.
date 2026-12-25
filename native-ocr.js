'use strict';
const { Worker }=require('node:worker_threads');
const path=require('node:path');
const crypto=require('node:crypto');
const os=require('node:os');
function attachNativeOCR({ipcMain,app}){
 const sessions=new Map();
 const allowed=event=>event.senderFrame?.url?.startsWith('app://course/');
 function dispose(id){const s=sessions.get(id);if(!s)return;sessions.delete(id);s.sender.removeListener('destroyed',s.onDestroy);for(const p of s.pending.values()){clearTimeout(p.timer);p.reject(Error('OCR 已停止'));}s.pending.clear();s.worker.terminate().catch(()=>{});}
 function send(s,msg){return new Promise((resolve,reject)=>{const id=++s.seq,timer=setTimeout(()=>{s.pending.delete(id);reject(Error('原生 OCR 超时'));dispose(s.id);},120000);s.pending.set(id,{resolve,reject,timer});s.worker.postMessage({...msg,id});});}
 ipcMain.handle('native-ocr:open',async(event,options)=>{
  if(!allowed(event))throw Error('来源无效');
  for(const [id,s] of sessions)if(s.owner===event.sender.id)dispose(id);
  const id=crypto.randomUUID(),threads=Math.max(1,Math.min(16,os.availableParallelism(),Number(options?.threads)||4));
  const worker=new Worker(path.join(__dirname,'native-ocr-worker.js'),{workerData:{models:path.join(__dirname,'renderer','import','paddle'),backend:options?.backend==='cpu'?'cpu':'auto',threads}});
  const s={id,worker,owner:event.sender.id,sender:event.sender,onDestroy:()=>dispose(id),pending:new Map(),seq:0};sessions.set(id,s);
  worker.on('message',message=>{const p=s.pending.get(message.id);if(!p)return;s.pending.delete(message.id);clearTimeout(p.timer);if(message.error)p.reject(Error(message.error));else p.resolve(message);});
  worker.on('error',()=>dispose(id));worker.on('exit',()=>dispose(id));event.sender.once('destroyed',s.onDestroy);
  try{const result=await send(s,{type:'init'});return {id,backend:result.backend,threads};}catch(error){dispose(id);throw error;}
 });
 ipcMain.handle('native-ocr:run',async(event,id,model,input,dims)=>{
  const s=sessions.get(id);if(!allowed(event)||!s||s.owner!==event.sender.id||!['det','rec','second'].includes(model)||!(input instanceof Float32Array)||!Array.isArray(dims)||dims.length!==4||!Number.isInteger(dims[0])||dims[0]<1||dims[0]>4||dims[1]!==3||dims[0]*dims[2]*dims[3]*3!==input.length||input.length>16000000)throw Error('OCR 请求无效');
  return send(s,{type:'run',model,input,dims});
 });
 ipcMain.handle('native-ocr:close',(event,id)=>{const s=sessions.get(id);if(s?.owner===event.sender.id)dispose(id);});
 app.on('before-quit',()=>{for(const id of sessions.keys())dispose(id);});
}
module.exports={attachNativeOCR};

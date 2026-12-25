'use strict';
// Native ONNX inference is isolated from Electron's main and renderer threads.
const { parentPort, workerData }=require('node:worker_threads');
const path=require('node:path');
const ort=require('onnxruntime-node');
const filenames={det:'det.onnx',rec:'ch_PP-OCRv5_rec_server_infer.onnx'};
const sessions=new Map();
let backend=workerData.backend==='cpu'?'cpu':'dml';
async function release(){for(const session of sessions.values())await session.release();sessions.clear();}
async function model(name){
 if(sessions.has(name))return sessions.get(name);
 const options={executionProviders:[backend],executionMode:'sequential',enableMemPattern:backend==='cpu',intraOpNumThreads:workerData.threads,interOpNumThreads:1,graphOptimizationLevel:'all'};
 const session=await ort.InferenceSession.create(path.join(workerData.models,filenames[name]),options);sessions.set(name,session);return session;
}
async function initialize(){try{await model('det');await model('rec');}catch(error){if(backend==='cpu')throw error;await release();backend='cpu';await model('det');await model('rec');}}
async function run(name,input,dims){
 const session=await model(name),tensor=new ort.Tensor('float32',input,dims);
 const outputs=await session.run({[session.inputNames[0]]:tensor});
 const output=outputs[session.outputNames[0]],data=Float32Array.from(output.data),shape=output.dims;
 output.dispose();tensor.dispose();return {data,dims:shape,backend};
}
parentPort.on('message',async msg=>{
 try{
  if(msg.type==='init'){await initialize();parentPort.postMessage({id:msg.id,backend});return;}
  let output;
  try{output=await run(msg.model,msg.input,msg.dims);}catch(error){if(backend==='cpu')throw error;await release();backend='cpu';output=await run(msg.model,msg.input,msg.dims);}
  parentPort.postMessage({id:msg.id,...output},[output.data.buffer]);
 }catch(error){parentPort.postMessage({id:msg.id,error:String(error.message||error)});}
});

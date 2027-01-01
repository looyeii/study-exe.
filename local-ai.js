'use strict';
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const { spawn } = require('node:child_process');
const { Readable } = require('node:stream');
const { pipeline } = require('node:stream/promises');
const { setTimeout: delay } = require('node:timers/promises');
const { createServer } = require('node:net');

const MODEL_REPOS = ['Qwen3.5-2B', 'Qwen3.5-4B', 'Qwen3.5-9B'];
const MODEL_REVISIONS=['f6d5376be1edb4d416d56da11e5397a961aca8ae','e87f176479d0855a907a41277aca2f8ee7a09523','3885219b6810b007914f3a7950a8d1b469d598a5'];
const MODEL_FILES = [
  [1280835840,'aaf42c8b7c3cab2bf3d69c355048d4a0ee9973d48f16c731c0520ee914699223'],
  [2740937888,'00fe7986ff5f6b463e62455821146049db6f9313603938a70800d1fb69ef11a4'],
  [5680522464,'03b74727a860a56338e042c4420bb3f04b2fec5734175f4cb9fa853daf52b7e8'],
  null,
  [668227264,'7035e9cb8d7c6a9681d07eef9a364783e86ea4cd73faab2eabb4f43a101830c7'],
  [672423616,'cd88edcf8d031894960bb0c9c5b9b7e1fea6ebee02b9f7ce925a00d12891f864'],
  [918166080,'f70dc3509053962b0d0d3ee8a7eacebf5d60aa560cad78254ae8698516ae029f'],
  null
];
const RELEASE = 'b8806';
const RUNTIMES = {
  'cpu-x64': [['llama-b8806-bin-win-cpu-x64.zip',40103467,'9c7b4c33181497e390a70b3b5edc31c417228bb6675f79203810317a7bbc3046']],
  'cpu-arm64': [['llama-b8806-bin-win-cpu-arm64.zip',32903971,'fd586ae1896f4135007e18322cb0c3abddc121886d4ddc3e0ad9f7c72cf0b318']],
  'vulkan-x64': [['llama-b8806-bin-win-vulkan-x64.zip',59071289,'48c4617e4964d5ab564d0d637deb8f030c4b94c6c2a4cc81e66fca3c512de888']],
  'opencl-arm64': [['llama-b8806-bin-win-opencl-adreno-arm64.zip',34098175,'efef5ca0ad50aa84286988c7118e104ad52c2d8454b2f5819539e358843d8999']],
  'cuda-x64': [['llama-b8806-bin-win-cuda-12.4-x64.zip',258472573,'0595a3ae007449f38ed6840db7ba79796cea42b684fa5e8d596fd2388994486e'],['cudart-llama-bin-win-cuda-12.4-x64.zip',391443627,'8c79a9b226de4b3cacfd1f83d24f962d0773be79f1e7b75c6af4ded7e32ae1d6']]
};
const sizeOf = file => { try { return fs.statSync(file).size; } catch { return 0; } };
const hashFile = async file => {
  const hash = crypto.createHash('sha256');
  for await (const chunk of fs.createReadStream(file)) hash.update(chunk);
  return hash.digest('hex');
};
function readJson(file, fallback) { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; } }
function saveJson(file, value) { const tmp = file + '.tmp'; fs.writeFileSync(tmp, JSON.stringify(value)); fs.renameSync(tmp, file); }

function modelDescriptor(index) {
  const entry = MODEL_FILES[index];
  if (!entry) return null;
  const name = MODEL_REPOS[index % 4];
  const filename = index < 4 ? `${name}-Q4_K_M.gguf` : 'mmproj-F16.gguf';
  return { size: entry[0], sha: entry[1], url: `https://huggingface.co/unsloth/${name}-GGUF/resolve/${MODEL_REVISIONS[index%4]}/${filename}`, filename: `${name}-${index < 4 ? 'Q4_K_M' : 'mmproj-F16'}.gguf` };
}
function freePort() {
  return new Promise((resolve,reject) => {
    const server = createServer();
    server.once('error',reject);
    server.listen(0,'127.0.0.1',() => { const port=server.address().port; server.close(error => error ? reject(error) : resolve(port)); });
  });
}

class LocalAI {
  constructor({ root, net, app, powerMonitor }) {
    this.root=root; this.net=net; this.app=app; this.powerMonitor=powerMonitor;
    fs.mkdirSync(root,{recursive:true});
    this.configFile=path.join(root,'settings.json');
    this.config={ profile:'auto', backend:'auto', custom:{}, external:'', externalModel:'', ...readJson(this.configFile,{}) };
    this.state={ busy:false, fetching:-1, status:'', engineStatus:'', resident:-1, pinned:false, backend:'', gpuFailed:false };
    this.hardware={ arch:process.arch, threads:os.availableParallelism(), memory:os.totalmem(), gpu:[], npu:false };
    this.controller=null; this.server=null; this.session=null;
    this.aliases=new Set();
    app.getGPUInfo('complete').then(info => { this.hardware.gpu=(info.gpuDevice||[]).map(device=>({name:device.deviceString || device.driverVendor || '',vendorId:device.vendorId,active:device.active})); }).catch(()=>{});
  }
  settings() { return {...this.config,hardware:{...this.hardware,freeMemory:os.freemem(),battery:this.powerMonitor?.isOnBatteryPower()||false}}; }
  updateSettings(value) {
    if (this.state.busy || this.state.fetching>=0) throw Error('请等待当前任务结束');
    const next={...this.config};
    if (['auto','eco','balanced','performance'].includes(value.profile)) next.profile=value.profile;
    if (['auto','cpu','vulkan','cuda','opencl'].includes(value.backend)) next.backend=value.backend;
    if (typeof value.external==='string') {
      const raw=value.external.trim().replace(/\/$/,'');
      if (raw) { const url=new URL(raw); if (!['http:','https:'].includes(url.protocol)||!['127.0.0.1','localhost','[::1]'].includes(url.hostname)||url.username||url.password||url.search||url.hash) throw Error('本地服务仅支持回环地址，例如 http://127.0.0.1:11434/v1'); }
      next.external=raw;
    }
    if (typeof value.externalModel==='string') next.externalModel=value.externalModel.trim().slice(0,200);
    this.config=next; saveJson(this.configFile,this.config); this.unload();this.state.gpuFailed=false;this.state.engineStatus=''; return this.settings();
  }
  pathFor(index) { const d=modelDescriptor(index); return d?path.join(this.root,d.filename):this.config.custom?.[index]||''; }
  ready(index) {
    const file=this.pathFor(index),d=modelDescriptor(index);
    if(!file)return false;
    if(!d)return sizeOf(file)>1024;
    try{return sizeOf(file)===d.size&&fs.readFileSync(file+'.verified','utf8')===d.sha;}catch{return false;}
  }
  info(index) {
    const d=modelDescriptor(index),file=this.pathFor(index),ready=this.ready(index);
    return {ok:process.platform==='win32',ready: (index===3||index===7)&&this.config.external ? true:ready, size:d?.size||sizeOf(file), bytes:ready?sizeOf(file):sizeOf(file+'.part'), fetch:this.state.fetching, busy:this.state.busy, message:this.state.status, engineStatus:this.state.engineStatus, pinned:this.state.pinned, resident:this.state.resident, gpuOption:true, gpu:this.config.backend!=='cpu', gpuFailed:this.state.gpuFailed, custom:index===3||index===7, external:!!this.config.external, backend:this.state.backend};
  }
  async downloadFile(url, file, size, sha, signal) {
    const part=file+'.part'; let offset=sizeOf(part);
    if (offset>size) { fs.truncateSync(part,0); offset=0; }
    if (offset<size) {
      const response=await this.net.fetch(url,{signal,headers:offset?{Range:`bytes=${offset}-`}:{}});
      if (!response.ok) throw Error(`下载失败 HTTP ${response.status}`);
      const resumed=offset>0&&response.status===206&&response.headers.get('content-range')?.startsWith(`bytes ${offset}-`);
      await pipeline(Readable.fromWeb(response.body),fs.createWriteStream(part,{flags:resumed?'a':'w'}),{signal});
    }
    if (sizeOf(part)!==size) throw Error('下载尚未完成，可继续下载');
    this.state.status='正在校验 SHA-256';
    if (await hashFile(part)!==sha) { fs.unlinkSync(part); throw Error('下载文件校验失败，请重新下载'); }
    if(signal.aborted) throw Error('已暂停');
    fs.renameSync(part,file);
  }
  fetchModel(index) {
    const d=modelDescriptor(index); if (!d||this.state.busy||this.state.fetching>=0||this.ready(index)) return;
    this.controller=new AbortController(); this.state.fetching=index; this.state.status='正在下载';
    const file=this.pathFor(index);
    this.downloadFile(d.url,file,d.size,d.sha,this.controller.signal).then(()=>{fs.writeFileSync(file+'.verified',d.sha);this.state.status='已安装';}).catch(error=>{this.state.status=this.controller?.signal.aborted?'已暂停':error.message;}).finally(()=>{this.state.fetching=-1;this.controller=null;});
  }
  pause() { this.controller?.abort(); }
  remove(index) {
    if (this.state.busy||this.state.fetching>=0||this.state.resident>=0&&this.state.resident%4===index%4&&this.state.pinned) return;
    if (this.state.resident>=0&&this.state.resident%4===index%4) this.unload();
    const d=modelDescriptor(index); if (!d) { delete this.config.custom[index]; saveJson(this.configFile,this.config); return; }
    for(const suffix of ['', '.part','.verified']) try{fs.unlinkSync(this.pathFor(index)+suffix);}catch{}
  }
  async chooseCustom(index,dialog) {
    if (![3,7].includes(index)||this.state.busy||this.state.fetching>=0) return false;
    const result=await dialog.showOpenDialog({properties:['openFile'],filters:[{name:'GGUF 模型',extensions:['gguf']}]});
    if(result.canceled)return false;
    const file=result.filePaths[0],fd=fs.openSync(file,'r'),magic=Buffer.alloc(4);
    try{fs.readSync(fd,magic,0,4,0);}finally{fs.closeSync(fd);}
    if(magic.toString()!=='GGUF') throw Error('所选文件并非 GGUF 模型');
    this.unload(); this.config.custom[index]=file;saveJson(this.configFile,this.config);return true;
  }
  candidates() {
    const arch=process.arch==='arm64'?'arm64':'x64',cpu='cpu-'+arch;
    let backend=this.config.backend;
    if(backend==='auto') backend=arch==='arm64'?'opencl':this.hardware.gpu.some(device=>[0x10de,0x1002,0x8086].includes(device.vendorId))?'vulkan':'cpu';
    if(this.config.profile==='eco'||this.powerMonitor?.isOnBatteryPower()&&this.config.profile==='auto') backend='cpu';
    const selected=backend+'-'+arch;
    return selected!==cpu&&RUNTIMES[selected]?[selected,cpu]:[cpu];
  }
  async runtime(backend,signal) {
    const folder=path.join(this.root,RELEASE,backend),exe=path.join(folder,'llama-server.exe');
    if(fs.existsSync(exe)&&fs.existsSync(path.join(folder,'.verified'))) return exe;
    fs.mkdirSync(folder,{recursive:true});
    const AdmZip=require('adm-zip');
    for(const [name,size,sha] of RUNTIMES[backend]) {
      const file=path.join(folder,name);
      this.state.engineStatus=`正在准备 ${backend} 运行时（${Math.round(size/1e6)} MB）`;
      if(sizeOf(file)!==size||await hashFile(file)!==sha) await this.downloadFile(`https://github.com/ggml-org/llama.cpp/releases/download/${RELEASE}/${name}`,file,size,sha,signal);
      const zip=new AdmZip(file);
      for(const entry of zip.getEntries()) {
        if(entry.isDirectory)continue;
        const name=path.basename(entry.entryName);
        if(!/^(?:llama-server\.exe|[^/\\]+\.dll|[^/\\]+\.(?:txt|md))$/i.test(name))continue;
        fs.writeFileSync(path.join(folder,name),entry.getData());
      }
      fs.unlinkSync(file);
    }
    if(!fs.existsSync(exe))throw Error('运行时缺少 llama-server.exe');
    fs.writeFileSync(path.join(folder,'.verified'),RELEASE); return exe;
  }
  async modelArgument(file,workingDirectory) {
    const relative=path.relative(workingDirectory,file);
    if(/^[\x20-\x7e]+$/.test(relative))return relative;
    if(/^[\x20-\x7e]+$/.test(file))return file;
    // Some Windows multimodal loaders still use narrow CRT file APIs.
    // Pass an ASCII relative name, even when the Windows account or model
    // folder contains Chinese or other non-ASCII characters.
    const stat=fs.statSync(file),folder=path.join(this.root,'aliases');
    fs.mkdirSync(folder,{recursive:true});
    const key=crypto.createHash('sha256').update(`${file}\n${stat.size}\n${stat.mtimeMs}`).digest('hex').slice(0,24);
    const alias=path.join(folder,key+'.gguf');
    if(!fs.existsSync(alias)){
      try{fs.linkSync(file,alias);}catch{
        try{fs.symlinkSync(file,alias,'file');}catch{
          this.state.engineStatus='正在创建模型的 Windows 兼容路径';
          const temp=alias+'.part';await fs.promises.copyFile(file,temp);fs.renameSync(temp,alias);
        }
      }
    }
    this.aliases.add(alias);return path.relative(workingDirectory,alias);
  }
  async prepare(index,vision,signal) {
    if(index===3&&this.config.external){this.state.resident=index+(vision?4:0);this.state.backend='external';this.state.engineStatus='本机 API 服务 · '+(this.config.externalModel||'默认模型');return {external:true,url:this.config.external,model:this.config.externalModel||'local'};}
    const desired=index+(vision?4:0);
    const compatible=this.state.resident===desired||(!vision&&this.state.resident===index+4);
    if(this.session&&compatible&&this.server&&!this.server.killed)return this.session;
    this.unload();
    if(!this.ready(index)||vision&&!this.ready(index+4))throw Error('请先下载所需模型组件');
    const needs=sizeOf(this.pathFor(index))+(vision?sizeOf(this.pathFor(index+4)):0)+650*1024*1024;
    const failures=[];
    const attempts=this.candidates().flatMap(backend=>vision&&!backend.startsWith('cpu')?[{backend,visionGpu:true},{backend,visionGpu:false}]:[{backend,visionGpu:false}]);
    for(const {backend,visionGpu} of attempts) {
      try {
        const cpu=backend.startsWith('cpu'),minimum=cpu?Math.min(needs,os.totalmem()*.7):Math.min(needs,Math.max(1200*1024*1024,needs*.28));
        if(os.freemem()<minimum)throw Error('可用内存不足，请关闭其他程序或选择更小模型');
        const exe=await this.runtime(backend,signal),port=await freePort(),key=crypto.randomBytes(24).toString('hex');
        const workingDirectory=path.dirname(exe),model=await this.modelArgument(this.pathFor(index),workingDirectory);
        const threads=Math.max(1,Math.min(this.hardware.threads-1,this.config.profile==='eco'?2:this.config.profile==='performance'?16:8));
        const args=['-m',model,'--host','127.0.0.1','--port',String(port),'--api-key',key,'-c',vision?'4096':'2048','-b','512','-ub','256','-np','1','-t',String(threads),'-ngl',cpu?'0':'auto'];
        if(vision){args.push('--mmproj',await this.modelArgument(this.pathFor(index+4),workingDirectory));if(!visionGpu)args.push('--no-mmproj-offload');}
        else args.push('--no-mmproj');
        this.state.engineStatus=`正在加载模型 · ${backend}`;
        const child=spawn(exe,args,{cwd:workingDirectory,windowsHide:true,stdio:['ignore','ignore','pipe']});
        this.server=child;let logs='',exited=false;
        child.stderr.on('data',chunk=>{logs=(logs+chunk.toString()).slice(-4000);});
        child.stderr.on('error',()=>{});
        child.on('error',error=>{logs=error.message;exited=true;});child.on('exit',()=>{exited=true;if(this.server===child){this.server=null;this.session=null;this.state.resident=-1;this.state.pinned=false;}});
        const url=`http://127.0.0.1:${port}`,headers={Authorization:`Bearer ${key}`};
        for(let i=0;i<240;i++) {
          if(signal.aborted)throw Error('已取消');
          if(exited)throw Error('模型运行时未能启动：'+logs.slice(-500));
          try{const response=await fetch(url+'/health',{headers,signal:AbortSignal.timeout(1200)});if(response.ok){this.session={url,headers};this.state.resident=desired;this.state.backend=backend;this.state.engineStatus=`已加载 · ${backend}`;return this.session;}}catch{}
          await delay(500,undefined,{signal});
        }
        throw Error('模型加载超时');
      }catch(error){failures.push(backend+'：'+error.message);this.unload();if(signal.aborted)throw error;this.state.gpuFailed=!backend.startsWith('cpu');}
    }
    throw Error(failures.join('\n').slice(0,1800)||'模型加载失败');
  }
  async run(index,prompt,image,reply) {
    if(this.state.busy||this.state.fetching>=0){reply('', '模型正在处理其他任务');return;}
    this.state.busy=true;this.controller=new AbortController();const signal=this.controller.signal;
    try {
      const connection=await this.prepare(index,!!image,signal);
      const chat=!!image||connection.external;
      const defaultVisionPrompt='请按从上到下、从左到右的顺序，逐行原样抄写图片中真实可见的全部试题文字。保留题号、选项字母、上下标和公式；题干与每个选项各占一行（选项格式为 A. 原文）。只输出图片中真实印出的文字，图片中没有的文字一律不要输出，严禁回答问题、严禁猜测或补写答案、不要输出代码块。';
      const visionPrompt=(prompt&&String(prompt).trim())||defaultVisionPrompt;
      const user=image?[{type:'text',text:visionPrompt},{type:'image_url',image_url:{url:image}}]:String(prompt).replace(/<\|im_(?:start|end)\|>/g,'').replace(/<\/?think>/g,'');
      const body=chat?{model:connection.model||'local',messages:[{role:'user',content:user}],temperature:0,repeat_penalty:1.07,repeat_last_n:128,max_tokens:image?1536:512,stream:false,chat_template_kwargs:{enable_thinking:false}}:{prompt,temperature:0,repeat_penalty:1.05,repeat_last_n:128,n_predict:512,stop:['<|im_end|>','<|endoftext|>'],cache_prompt:true};
      const url=connection.url+(connection.external?(connection.url.endsWith('/v1')?'':'/v1')+'/chat/completions':chat?'/v1/chat/completions':'/completion');
      const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json',...connection.headers},body:JSON.stringify(body),signal:AbortSignal.any([signal,AbortSignal.timeout(image?600000:240000)])});
      if(!response.ok)throw Error(`本地模型 HTTP ${response.status}`);
      const value=await response.json(); const content=chat?value.choices?.[0]?.message?.content:value.content;
      if(typeof content!=='string'||!content.trim())throw Error('本地模型未返回内容');
      reply(content.trim(),'');
    }catch(error){reply('',signal.aborted?'已取消':error.message);}
    finally{this.state.busy=false;this.controller=null;}
  }
  async start(index,vision){
    if(this.state.busy||this.state.fetching>=0)return;this.state.busy=true;this.controller=new AbortController();
    try{await this.prepare(index,vision,this.controller.signal);this.state.pinned=true;}catch(error){this.state.engineStatus=error.message;}finally{this.controller=null;this.state.busy=false;}
  }
  unload(){if(this.server){this.server.kill();this.server=null;}for(const alias of this.aliases)try{fs.unlinkSync(alias);this.aliases.delete(alias);}catch{}this.session=null;this.state.resident=-1;this.state.pinned=false;this.state.backend='';}
  stop(){this.controller?.abort();this.unload();}
  finish(){if(!this.state.pinned){this.unload();this.state.engineStatus='';}}
}

function attachLocalAI(electron) {
  const {app,ipcMain,net,dialog,powerMonitor}=electron;
  const service=new LocalAI({root:path.join(app.getPath('userData'),'local-ai'),app,net,powerMonitor});
  const allowed=event=>event.senderFrame?.url?.startsWith('app://course/');
  ipcMain.on('local-ai:info',(event,index)=>{event.returnValue=allowed(event)?JSON.stringify(service.info(Number(index))):'{}';});
  ipcMain.handle('local-ai:settings',event=>{if(allowed(event))return service.settings();});
  ipcMain.handle('local-ai:configure',(event,value)=>{if(!allowed(event))return;return service.updateSettings(value||{});});
  ipcMain.handle('local-ai:choose',(event,index)=>allowed(event)&&service.chooseCustom(index,dialog));
  ipcMain.on('local-ai:action',(event,action,index,value)=>{
    if(!allowed(event))return;
    if(action==='download')service.fetchModel(index);
    else if(action==='pause')service.pause();
    else if(action==='remove')service.remove(index);
    else if(action==='start')service.start(index,!!value);
    else if(action==='stop')service.stop();
    else if(action==='finish')service.finish();
    else if(action==='gpu') { try{service.updateSettings({backend:value?'auto':'cpu'});}catch{} }
  });
  ipcMain.on('local-ai:run',(event,index,id,prompt,image)=>{
    if(!allowed(event)||!Number.isInteger(index)||index<0||index>3||typeof id!=='string'||id.length>100)return;
    if(typeof prompt!=='string'||prompt.length>24000||image&&(!/^data:image\/(?:png|jpeg|webp);base64,/.test(image)||image.length>24000000))return;
    service.run(index,prompt,image,(text,error)=>{ if(!event.sender.isDestroyed())event.sender.send('local-ai:reply',id,text,error); });
  });
  app.on('before-quit',()=>service.stop());
  return service;
}
module.exports={attachLocalAI,LocalAI,modelDescriptor,RUNTIMES};

'use strict';
const modelPanel=(()=>{
 const $=s=>document.querySelector(s);
 let timer,active=false,stop=false,mode=-1;
 const names=['Qwen3.5-2B','Qwen3.5-4B','Qwen3.5-9B','自定义本地模型'];
 const visionIndex=k=>k+4;
 const info=k=>JSON.parse(LocalQwen.info(k));
 if(window.LocalQwen?.onReply)LocalQwen.onReply((id,text,error)=>window.qwenReply?.(id,text,error));
 function mount(){
   clearInterval(timer);
   const area=$('#models');
   if(!area)return;
   const local=window.LocalQwen&&info(0).ok;
   if(!local&&!window.CloudImport)return;
   const file=!!$('#file');
   area.innerHTML='<label>识别模式<select id="engine"><option>标准识别</option>'+names.map(name=>'<option>'+name+'</option>').join('')+'</select></label>'+
     '<div id="modelInfo" hidden>'+(file?'<label id="taskLabel">AI 功能<select id="task"><option>文字分题与校对</option><option>读图分题</option></select></label>':'')+
     '<small id="modelHint"></small><progress id="modelProgress" max="100" hidden></progress><div id="weights"></div><div id="projector"></div></div>';
   if(!local||mode>=0&&!info(mode).ready)mode=-1;
   if(!local)for(const option of [...$('#engine').options].slice(1))option.disabled=true;
   if(window.CloudImport){
     $('#engine').add(new Option('DeepSeek 云端识别','deepseek'));
     $('#engine').add(new Option('其他云端识别','cloud'));
     cloudPanel.mount(area);
   }
   const select=$('#engine'),bar=$('#modelProgress');
   $('#modelInfo').insertAdjacentHTML('beforeend','<label id="fullLabel"><input type="checkbox" id="fullProof"> 逐题校对</label>');
   if(local&&info(0).gpuOption){
     $('#modelInfo').insertAdjacentHTML('afterbegin','<label><input type="checkbox" id="useGpu"> 自动 GPU 加速</label><small id="gpuStatus"></small>');
     $('#useGpu').onchange=event=>{LocalQwen.enableGpu(event.target.checked);refresh()};
   }
   select.selectedIndex=mode+1;
   if(window.CloudImport&&localStorage.getItem('import-use-cloud')==='1'){
     const saved=localStorage.getItem('import-cloud-channel');
     select.value=saved==='deepseek'||!saved&&localStorage.getItem('import-cloud-provider')==='2'?'deepseek':'cloud';
   }
   const remoteMode=()=>select.value==='cloud'||select.value==='deepseek';
   function buttons(id,k){
     const row=$(id),extra=k===4;
     row.innerHTML='<div class="row"><button type="button" id="'+(extra?'visionFetch':'modelFetch')+'"></button><button type="button" id="'+(extra?'visionDelete':'modelDelete')+'"></button></div>';
     const [get,del]=row.querySelectorAll('button');
     const label=extra?'视觉组件':'文字模型';
     get.onclick=async()=>{
       const index=mode+k,v=info(index);
       if(v.custom){try{await LocalQwen.choose(index);}catch(e){alert(e.message)} }
       else if(v.fetch===index)LocalQwen.pause();
       else if(confirm('下载 '+names[mode]+' '+label+'（约 '+(v.size/1e9).toFixed(2)+' GB，首次运行还需下载适配运行时）？'))LocalQwen.download(index);
       refresh()
     };
     del.onclick=()=>{
       if(confirm('清除'+label+'和未完成的下载？不影响已保存的题库。'))LocalQwen.remove(mode+k);
       refresh()
     };
     return (state,locked)=>{
       const downloading=state.fetch===mode+k;
       get.hidden=state.ready;get.disabled=locked||state.busy||(!downloading&&state.fetch>=0);
       get.textContent=state.custom?'选择 '+label+' GGUF':downloading?'暂停下载':(state.bytes?'续传':'下载')+label+' '+(state.size/1e9).toFixed(2)+' GB';
       del.hidden=!state.bytes&&!state.ready;del.disabled=locked||(state.pinned&&state.resident%4===mode)||state.busy||state.fetch>=0;
       del.textContent='删除'+label;
     };
   }
   area.insertAdjacentHTML('beforeend','<div id="engineControl" hidden><small id="engineState" role="status"></small><div class="row"><button id="preload" type="button">提前开启模型</button><button id="unload" type="button">关闭模型</button></div></div>');
   $('#preload').onclick=()=>{
    const v=info(mode);
    if(v.pinned&&!confirm('将关闭当前模型并加载所选模型，继续吗？'))return;
    LocalQwen.startModel(mode,direct());refresh();
   };
   $('#unload').onclick=()=>{LocalQwen.stopModel();refresh()};
   const base=buttons('#weights',0),vision=buttons('#projector',4);
   function refresh(){
     if(!area.isConnected){clearInterval(timer);return}
     if(window.CloudImport){cloudPanel.sync();cloudPanel.status()}
     const v=local?info(Math.max(0,mode)):{fetch:-1},locked=active||$('#preview')?.disabled;
     select.disabled=locked||v.fetch>=0||!!v.busy;
     const control=$('#engineControl'),start=$('#preload'),end=$('#unload');
     const held=v.pinned&&v.resident>=0;
     if($('#useGpu')){
       $('#useGpu').checked=!!v.gpu;
       $('#useGpu').disabled=locked||held||v.busy||v.gpuFailed;
       $('#gpuStatus').textContent=v.backend?'推理后端：'+v.backend:v.gpuFailed?'本次 GPU 加速不可用，尝试 CPU。':held?'关闭模型后可切换加速方式。':'';
     }
     control.hidden=!local||!LocalQwen.startModel||(mode<0&&!held&&!v.engineStatus);
     const expected=mode+(direct()?4:0);
     const loaded=held&&expected===v.resident;
     start.hidden=mode<0||loaded;end.hidden=!held&&!(v.busy&&v.engineStatus);
     start.disabled=locked||v.busy||v.fetch>=0||!v.ready||(direct()&&!info(visionIndex(mode)).ready);
     end.disabled=active||(!v.busy&&locked);
     start.textContent=held?'切换并开启模型':'提前开启模型';
     const desc=held?names[v.resident%4]+' · '+(v.resident>=4?'读图':'文字')+'已开启，关闭后释放内存。':'提前开启可减少首次等待，关闭不会删除模型。';
     $('#engineState').textContent=v.engineStatus||desc;
     if($('#preview')&&!active&&$('#preview').textContent==='解析并预览')$('#preview').disabled=!!v.busy;
     $('#modelInfo').hidden=mode<0;
     if(mode<0)return;
     const f=$('#file')?.files[0],task=$('#task');
     const supportsImage=file&&(!f||/\.(pdf|jpg|jpeg|png|webp|bmp)$/i.test(f.name)||/^(image\/|application\/pdf)/.test(f.type));
     if(task){
       if(!supportsImage)task.selectedIndex=0;
       $('#taskLabel').hidden=!supportsImage;
       task.disabled=locked||v.busy||v.fetch>=0;
     }
     const readingImage=task?.selectedIndex===1,p=info(visionIndex(mode));
     $('#fullLabel').hidden=readingImage;
     $('#projector').hidden=!readingImage;
     base(v,locked);vision(p,locked);
     const now=v.fetch>=4?p:v;
     bar.hidden=v.fetch<0;bar.value=now.size?Math.min(100,(now.bytes||0)*100/now.size):0;
     const ready=v.ready&&(!readingImage||p.ready);
     $('#modelHint').textContent=(v.fetch>=0?now.message+' '+bar.value.toFixed(1)+'% · 请保持前台':ready?'已安装 · 本地运行':v.message||'下载后离线使用')+'。'+
      (readingImage&&!ready?'读图需下载文字模型和视觉组件。':'');
   }
   select.onchange=()=>{
     if(window.CloudImport){
       localStorage.setItem('import-use-cloud',remoteMode()?'1':'0');
       if(remoteMode())localStorage.setItem('import-cloud-channel',select.value);
     }
     mode=remoteMode()?-1:select.selectedIndex-1;refresh()};
   if(file){$('#task').onchange=refresh;$('#file').addEventListener('change',refresh);$('#force').addEventListener('change',refresh)}
   const resume=()=>{clearInterval(timer);mode=remoteMode()?-1:select.selectedIndex-1;refresh();timer=setInterval(refresh,900)};
   area.resumeModel=resume;resume();
 }
 function selected(){
   if(!$('#engine'))return -1;
   if(window.LocalQwen&&info(0).busy)throw Error('模型正在运行，请稍后再试。');
   if(['cloud','deepseek'].includes($('#engine').value))return -2;
   const k=$('#engine').selectedIndex-1;
   if(k>=0&&!info(k).ready)throw Error('请先下载文字模型，或切回标准识别。');
   if(k>=0&&direct()&&!info(visionIndex(k)).ready)throw Error('请下载对应的视觉组件，或选择文字校对。');
   return k;
 }
 function direct(){return mode>=0&&$('#task')?.selectedIndex===1}
 function ask(k,prompt,tile){
   const id=Date.now()+'-'+Math.floor(Math.random()*1e8);
   return new Promise((resolve,reject)=>{
     const limit=setTimeout(()=>reject(Error('模型响应超时')),tile?600000:240000);
     window.qwenReply=(token,text,err)=>{
       if(id!==token)return;
       clearTimeout(limit);if(err)reject(Error(err));else resolve(text);
     };
     if(tile)LocalQwen.readImage(k,id,tile);
     else LocalQwen.run(k,id,prompt);
   });
 }
 async function readTile(canvas,k){
   const text=await ask(k,null,canvas.toDataURL('image/jpeg',.92));
   if(!text.trim())throw Error('此区域未识别到内容，请尝试标准识别。');
   return text.replace(/^\x60{3}[^\n]*\n|\n\x60{3}\s*$/g,'').trim();
 }
 function finish(){LocalQwen.finish();delete window.qwenReply}
 async function restructure(q,k){
   const body=q.raw?.split(/\n(?:参考答案|正确答案|答案|解析|详解)/)[0];
   if(!body||body.length>145||/[<>]/.test(body))return;
   const prompt='<|im_start|>system\n把一道试题的题干和各选项分行。逐字抄写，保留题号。选项格式 A. 原文。不要解答或补写。<|im_end|>\n<|im_start|>user\n'+body+'<|im_end|>\n<|im_start|>assistant\n<think>\n\n</think>\n\n';
   const reply=await ask(k,prompt);
   const parts=medical.local(reply);
   if(parts.length===1)medical.accept(q,parts[0],q.raw);
 }
 async function review(items,k,action,structureOnly=false){
   if(k<0)return '';
   active=true;stop=false;
   const cancel=document.createElement('button');
   cancel.type='button';cancel.textContent='停止校对，保留已处理的题目';
   cancel.onclick=()=>{stop=true;cancel.disabled=true;cancel.textContent='正在停止';LocalQwen.stopModel()};
   action.after(cancel);
   let edits=0,processed=0,note='';
   const cache=new Map();
   let batchFailures=0;
   try{
     for(let i=0;i<items.length;i++){
       importProgress.report('refine',i,items.length);
       if(stop||!action.isConnected)break;
       const q=items[i];
       const suspect=medical.broken(q);
       if(suspect){
         await restructure(q,k);
       }
       if(structureOnly||stop)continue;
       const risky=/贵门|旦白|[泌液激]索|[C稀][1I]−|[钠钾钙]离予/.test([q.stem,...q.options].join('\n'));
       if(!$('#fullProof').checked&&!risky&&!/核对选项|答案文字与选项不一致/.test(q.check||''))continue;
       const jobs=QwenReview.jobs(q);
       if(!jobs.length)continue;
       const missing=jobs.filter(job=>!cache.has(job.s));
       const length=missing.reduce((n,job)=>n+job.s.length+4,0);
       if(missing.length>1&&length<=96&&batchFailures<2&&missing.every(job=>!job.s.includes('|'))){
         const reply=await ask(k,QwenReview.batchPrompt(missing));
         const values=QwenReview.unpack(missing,reply);
         if(values){
           batchFailures=0;
           missing.forEach((job,j)=>cache.set(job.s,values[j]));
         }else batchFailures++;
       }
       for(const job of jobs){
         if(stop)break;
         if(!cache.has(job.s))cache.set(job.s,await ask(k,job.prompt));
         QwenReview.apply(q,job,cache.get(job.s));
       }
       if(q.beforeAI)edits++;
       if(!stop)processed++;
     }
   }catch(e){note=e.message+'，未处理部分保留原识别结果。'}
   finally{finish();cancel.remove();active=false}
   if(structureOnly)return note;
   return names[k]+' · 校对 '+processed+' 题，修改 '+edits+' 题。'+(stop?'已停止。':note);
 }
 return {mount,selected,review,direct,readTile,finish};
})();

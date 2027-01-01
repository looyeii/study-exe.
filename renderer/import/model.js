'use strict';
const modelPanel=(()=>{
 const $=s=>document.querySelector(s);
 let timer,active=false,stop=false,mode=-1;
 const names=['Qwen3.5-2B','Qwen3.5-4B','Qwen3.5-9B','自定义本地模型'];
 const visionIndex=k=>k+4;
 const info=k=>JSON.parse(LocalQwen.info(k));
 const PROMPT_PLAIN='请按从上到下、从左到右的顺序，逐行原样抄写图片中真实可见的全部试题文字。保留题号、选项字母、上下标和公式；题干与每个选项各占一行（选项格式为 A. 原文）。只输出图片中真实印出的文字，图片中没有的文字一律不要输出，严禁回答问题、严禁猜测或补写答案、不要输出代码块。';
 const PROMPT_COLOR='请按从上到下、从左到右的顺序，逐行抄写图片中的所有试题题干、选项和原有答案。保留题号，题干与每个选项各占一行（选项格式为 A. 原文）。若某选项有红字、高亮底色、打勾或画圈标记，保持选项原文不变，并在该题末尾单独写一行“答案：X”；无标记的题目不要写任何答案行，严禁猜测答案。不要解答问题、不要补写或解释、不要输出代码块。';
 if(window.LocalQwen?.onReply)LocalQwen.onReply((id,text,error)=>window.qwenReply?.(id,text,error));
 function mount(){
   clearInterval(timer);
   const area=$('#models');
   if(!area)return;
   const local=window.LocalQwen&&info(0).ok;
   if(!local&&!window.CloudImport)return;
   const file=!!$('#file');
   area.innerHTML='<label>识别模式<select id="engine"><option>标准识别（PaddleOCR）</option>'+names.map(name=>'<option>'+name+'</option>').join('')+'</select></label>'+
     '<div id="modelInfo" hidden><small id="modelHint"></small><progress id="modelProgress" max="100" hidden></progress><div id="downloadArea"></div>'+
     '<details id="modelManage" class="compact-details"><summary>模型运行与存储管理</summary><div id="manageBody"></div></details></div>';
   if(!local||mode>=0&&!info(mode).ready)mode=-1;
   if(!local)for(const option of [...$('#engine').options].slice(1))option.disabled=true;
   if(window.CloudImport){
     $('#engine').add(new Option('DeepSeek 云端识别','deepseek'));
     $('#engine').add(new Option('其他云端识别','cloud'));
     cloudPanel.mount(area);
   }
   const select=$('#engine'),bar=$('#modelProgress'),manageBody=$('#manageBody'),dlArea=$('#downloadArea');
   if(local&&info(0).gpuOption){
     manageBody.insertAdjacentHTML('beforeend','<label class="inline-check"><input type="checkbox" id="useGpu"> 自动 GPU 加速</label><small id="gpuStatus"></small>');
     $('#useGpu').onchange=event=>{LocalQwen.enableGpu(event.target.checked);refresh()};
   }
   manageBody.insertAdjacentHTML('beforeend','<div id="engineControl" hidden><small id="engineState" role="status"></small><div class="row"><button id="preload" type="button">提前开启模型</button><button id="unload" type="button">关闭释放内存</button></div></div><div id="weights"></div><div id="projector"></div>');
   dlArea.innerHTML='<div id="fetchWeights"></div><div id="fetchProjector"></div>';
   select.selectedIndex=mode+1;
   if(window.CloudImport&&localStorage.getItem('import-use-cloud')==='1'){
     const saved=localStorage.getItem('import-cloud-channel');
     select.value=saved==='deepseek'||!saved&&localStorage.getItem('import-cloud-provider')==='2'?'deepseek':'cloud';
   }
   const remoteMode=()=>select.value==='cloud'||select.value==='deepseek';
   function buttons(fetchWrapId,delWrapId,k){
     const fRow=$(fetchWrapId),dRow=$(delWrapId),extra=k===4;
     fRow.innerHTML='<button type="button" id="'+(extra?'visionFetch':'modelFetch')+'"></button>';
     dRow.innerHTML='<button type="button" id="'+(extra?'visionDelete':'modelDelete')+'"></button>';
     const get=fRow.querySelector('button'),del=dRow.querySelector('button');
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
     return (state,locked,showVision)=>{
       const downloading=state.fetch===mode+k;
       const hideExtra=extra&&!showVision;
       fRow.hidden=hideExtra||state.ready;
       get.hidden=hideExtra||state.ready;
       get.disabled=locked||state.busy||(!downloading&&state.fetch>=0);
       get.textContent=state.custom?'选择 '+label+' GGUF':downloading?'暂停下载':(state.bytes?'续传':'下载')+label+' '+(state.size/1e9).toFixed(2)+' GB';
       dRow.hidden=hideExtra||(!state.bytes&&!state.ready);
       del.hidden=dRow.hidden;
       del.disabled=locked||(state.pinned&&state.resident%4===mode)||state.busy||state.fetch>=0;
       del.textContent=(state.custom?'清除所选':'删除')+label;
     };
   }
   $('#preload').onclick=()=>{
    const v=info(mode);
    if(v.pinned&&!confirm('将关闭当前模型并加载所选模型，继续吗？'))return;
    LocalQwen.startModel(mode,direct());refresh();
   };
   $('#unload').onclick=()=>{LocalQwen.stopModel();refresh()};
   const base=buttons('#fetchWeights','#weights',0),vision=buttons('#fetchProjector','#projector',4);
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
       $('#gpuStatus').textContent=v.backend?'当前后端：'+v.backend:v.gpuFailed?'本次 GPU 加速不可用，已回退 CPU。':held?'关闭模型后可切换加速方式。':'';
     }
     control.hidden=!local||!LocalQwen.startModel||(mode<0&&!held&&!v.engineStatus);
     const expected=mode+(direct()?4:0);
     const loaded=held&&(expected===v.resident||(!direct()&&v.resident===mode+4));
     start.hidden=mode<0||loaded;end.hidden=!held&&!(v.busy&&v.engineStatus);
     start.disabled=locked||v.busy||v.fetch>=0||!v.ready||(direct()&&!info(visionIndex(mode)).ready);
     end.disabled=active||(!v.busy&&locked);
     start.textContent=held?'切换并开启模型':'提前开启模型';
     const desc=held?names[v.resident%4]+' · '+(v.resident>=4?'多模态':'纯文字')+'已驻留内存':'提前开启可省去首次冷启动等待';
     $('#engineState').textContent=v.engineStatus||desc;
     if($('#preview')&&!active&&$('#preview').textContent==='解析并预览')$('#preview').disabled=!!v.busy;
     $('#modelInfo').hidden=mode<0&&!held;
     if(mode<0)return;
     const files=[...($('#file')?.files||[])];
     const isVisualFile=f=>/\.(pdf|jpg|jpeg|png|webp|bmp)$/i.test(f.name)||/^(image\/|application\/pdf)/.test(f.type);
     const readingImage=file&&(!files.length||files.some(isVisualFile));
     const p=info(visionIndex(mode));
     base(v,locked,true);vision(p,locked,readingImage);
     const now=v.fetch>=4?p:v;
     bar.hidden=v.fetch<0;bar.value=now.size?Math.min(100,(now.bytes||0)*100/now.size):0;
     const ready=v.ready&&(!readingImage||p.ready);
     $('#modelHint').textContent=v.fetch>=0?(now.message+' '+bar.value.toFixed(1)+'% · 请保持应用运行'):
       ready?('✓ 已就绪 · '+(readingImage?'图片/扫描页走本地多模态直读（电子文字页秒提）':'纯文本离线结构整理')):
       ((v.message||'需先安装组件')+(readingImage&&!ready?' · 读图需同时安装文字模型与视觉组件':''));
   }
   select.onchange=()=>{
     if(window.CloudImport){
       localStorage.setItem('import-use-cloud',remoteMode()?'1':'0');
       if(remoteMode())localStorage.setItem('import-cloud-channel',select.value);
     }
     mode=remoteMode()?-1:select.selectedIndex-1;refresh()};
   if(file){$('#file').addEventListener('change',refresh);$('#force')?.addEventListener('change',refresh)}
   const resume=()=>{clearInterval(timer);mode=remoteMode()?-1:select.selectedIndex-1;refresh();timer=setInterval(refresh,900)};
   area.resumeModel=resume;resume();
 }
 function needsVision(){
   if(mode<0)return false;
   const files=[...($('#file')?.files||[])];
   if(!$('#file'))return false;
   if(!files.length)return true;
   return files.some(f=>/\.(pdf|jpg|jpeg|png|webp|bmp)$/i.test(f.name)||/^(image\/|application\/pdf)/.test(f.type));
 }
 function selected(){
   if(!$('#engine'))return -1;
   if(window.LocalQwen&&info(0).busy)throw Error('模型正在运行，请稍后再试。');
   if(['cloud','deepseek'].includes($('#engine').value))return -2;
   const k=$('#engine').selectedIndex-1;
   if(k>=0&&!info(k).ready)throw Error('请先下载文字模型，或切回标准识别。');
   if(k>=0&&direct()&&!info(visionIndex(k)).ready)throw Error('图片/PDF 需下载对应的视觉组件才能使用本地大模型读图，或切回标准识别。');
   return k;
 }
 function direct(){return needsVision()}
 function visionReady(k){return k>=0&&info(k).ready&&info(visionIndex(k)).ready}
 function ask(k,prompt,tile){
   const id=Date.now()+'-'+Math.floor(Math.random()*1e8);
   return new Promise((resolve,reject)=>{
     const limit=setTimeout(()=>reject(Error('模型响应超时')),tile?600000:240000);
     window.qwenReply=(token,text,err)=>{
       if(id!==token)return;
       clearTimeout(limit);if(err)reject(Error(err));else resolve(text);
     };
     if(tile)LocalQwen.readImage(k,id,tile,prompt||'');
     else LocalQwen.run(k,id,prompt);
   });
 }
 function cleanVisionText(text){
   return String(text||'')
     .replace(/^\x60{3}[^\n]*\n|\n\x60{3}\s*$/g,'')
     .replace(/<\|im_end\|>[\s\S]*$/,'')
     .replace(/^[ \t]*(?:答案另起一行[。.]?|只输出图片中真实.*|严禁回答问题.*|不要解答问题.*|请按从上到下.*)[ \t]*$/gm,'')
     .trim();
 }
 function hasRepetition(text){
   const lines=text.split(/\r?\n/).map(s=>s.trim()).filter(s=>s.length>=6);
   if(lines.length>=4){
     let streak=1;
     for(let i=1;i<lines.length;i++){
       streak=lines[i]===lines[i-1]?streak+1:1;
       if(streak>=3)return true;
     }
     const counts=new Map();
     for(const l of lines){
       const n=(counts.get(l)||0)+1;
       counts.set(l,n);
       if(n>=4)return true;
     }
   }
   return /(.{12,})\1{2,}/.test(text);
 }
 function mergeSplitText(topText,botText){
   const a=topText.split(/\r?\n/),b=botText.split(/\r?\n/);
   const norm=s=>s.replace(/[\s\p{P}]+/gu,'').toLowerCase();
   const maxCheck=Math.min(8,a.length,b.length);
   for(let k=maxCheck;k>=1;k--){
     let match=true;
     for(let i=0;i<k;i++){
       const x=norm(a[a.length-k+i]),y=norm(b[i]);
       if(!x||!y||(x!==y&&!(x.length>=6&&y.length>=6&&(x.includes(y)||y.includes(x))))){match=false;break;}
     }
     if(match)return [...a,...b.slice(k)].join('\n').trim();
   }
   return (topText+'\n'+botText).trim();
 }
 async function readTile(canvas,k,meta={},depth=0){
   const dataUrl=canvas.toDataURL('image/png');
   const vPrompt=meta?.hasColor?PROMPT_COLOR:PROMPT_PLAIN;
   let raw='';
   let failed=null;
   try{raw=cleanVisionText(await ask(k,vPrompt,dataUrl));}catch(e){failed=e;}
   const bad=!raw||hasRepetition(raw)||raw.length>2600;
   if((failed||bad)&&depth<1&&canvas.height>320){
     const mid=Math.floor(canvas.height/2);
     const overlap=Math.min(40,Math.floor(canvas.height*0.06));
     const makeHalf=(y0,y1)=>{
       const c=document.createElement('canvas');
       c.width=canvas.width;c.height=Math.max(1,y1-y0);
       c.getContext('2d').drawImage(canvas,0,y0,canvas.width,c.height,0,0,c.width,c.height);
       return c;
     };
     const topC=makeHalf(0,Math.min(canvas.height,mid+overlap));
     const botC=makeHalf(Math.max(0,mid-overlap),canvas.height);
     try{
       const t1=await readTile(topC,k,{hasColor:meta?.hasColor},depth+1);
       const t2=await readTile(botC,k,{hasColor:meta?.hasColor},depth+1);
       raw=mergeSplitText(t1,t2);
       failed=null;
     }finally{topC.width=1;botC.width=1;}
   }
   if(failed)throw failed;
   if(!raw)throw Error('此区域未识别到内容，请检查图片清晰度或尝试标准识别。');
   if(Array.isArray(meta?.figures)&&meta.figures.length){
     const tags=meta.figures.map(f=>f.id).filter(id=>id&&!raw.includes(id));
     if(tags.length)raw=tags.join(' ')+'\n'+raw;
   }
   return raw;
 }
 function finish(){LocalQwen.finish();delete window.qwenReply}
 async function restructure(q,k){
   const body=q.raw?.split(/\n(?:参考答案|正确答案|答案|解析|详解)/)[0];
   if(!body||body.length>520||/[<>]/.test(body))return false;
   const prompt='<|im_start|>system\n把一道试题的题干和各选项分行整理。逐字保留原文与题号，选项格式为 A. 原文，每个选项占一行。不要解答、不要补写或改写原意。<|im_end|>\n<|im_start|>user\n'+body+'<|im_end|>\n<|im_start|>assistant\n<think>\n\n</think>\n\n';
   const reply=await ask(k,prompt);
   const parts=medical.local(reply);
   if(parts.length===1){medical.accept(q,parts[0],q.raw);return true;}
   return false;
 }
 async function arrangeRawText(rawText,k,action){
   if(k<0||!rawText?.trim())return '';
   const src=String(rawText).replace(/\n{3,}/g,'\n\n').trim();
   const MAX=380,chunks=[];
   for(const para of src.split(/\n{2,}/)){
     if(!para.trim())continue;
     if(!chunks.length||(chunks[chunks.length-1].length+para.length+2)>MAX){
       if(para.length<=MAX)chunks.push(para);
       else{
         let cur='';
         for(const line of para.split('\n')){
           if(cur&&(cur.length+line.length+1)>MAX){chunks.push(cur);cur=line;}
           else cur=cur?(cur+'\n'+line):line;
         }
         if(cur)chunks.push(cur);
       }
     }else chunks[chunks.length-1]+='\n\n'+para;
   }
   if(!chunks.length)return '';
   const out=[];
   for(let i=0;i<chunks.length;i++){
     if(!action.isConnected)break;
     importProgress.setStage('refine','无题号文本标准化整理 '+(i+1)+' / '+chunks.length);
     importProgress.report('refine',i,chunks.length);
     const sys='把下面的试题文字整理为标准格式（不要使用 Markdown）：\n1. 题干\nA. 选项\nB. 选项\n要求：逐题完整保留原文，同一行横排选项拆成每行一个，若无题号按顺序补上题号；只有原文明确印出答案时才写“答案：X”，原文无答案严禁猜测或补写答案；保留 [图N] 标记。';
     const prompt='<|im_start|>system\n'+sys+'<|im_end|>\n<|im_start|>user\n'+chunks[i]+'<|im_end|>\n<|im_start|>assistant\n<think>\n\n</think>\n\n';
     const reply=cleanVisionText(await ask(k,prompt));
     if(reply)out.push(reply);
   }
   return out.join('\n\n');
 }
 async function suggestTitle(items,rawText,k){
   if(k<0||!items?.length)return '';
   try{
     const sample=items.slice(0,3).map(q=>q.stem).join('；').slice(0,220)||String(rawText||'').slice(0,220);
     if(sample.length<6)return '';
     const prompt='<|im_start|>system\n根据试题内容起一个简短准确的医学/学科题库名称，不超过12个字，只输出名称本身，不要标点引号。<|im_end|>\n<|im_start|>user\n'+sample+'<|im_end|>\n<|im_start|>assistant\n<think>\n\n</think>\n\n';
     return cleanVisionText(await ask(k,prompt)).replace(/^[「"‘“'《\s]+|[」"’”'》\s。.!！]+$/g,'').slice(0,20);
   }catch{return '';}
 }
 async function review(items,k,action){
   if(k<0)return '';
   const targets=items.filter(medical.broken);
   if(!targets.length){
     importProgress.skip?.('refine');
     return names[k]+' · 题目结构完整，无需二次整理。';
   }
   active=true;stop=false;
   const cancel=document.createElement('button');
   cancel.type='button';cancel.textContent='停止整理，保留已处理的题目';
   cancel.onclick=()=>{stop=true;cancel.disabled=true;cancel.textContent='正在停止';LocalQwen.stopModel()};
   action.after(cancel);
   let fixed=0,note='';
   try{
     for(let i=0;i<targets.length;i++){
       importProgress.setStage('refine','整理结构异常题 '+(i+1)+' / '+targets.length);
       importProgress.report('refine',i,targets.length);
       if(stop||!action.isConnected)break;
       if(await restructure(targets[i],k))fixed++;
     }
   }catch(e){note=' '+e.message+'，未处理部分保留原识别结果。'}
   finally{cancel.remove();active=false}
   return names[k]+' · 已整理 '+fixed+'/'+targets.length+' 道结构异常题。'+(stop?'已停止。':note);
 }
 return {mount,selected,review,arrangeRawText,suggestTitle,direct,visionReady,readTile,finish,nameOf:k=>names[k]||'本地模型'};
})();

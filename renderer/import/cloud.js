'use strict';
const cloudPanel=(()=>{
 const $=s=>document.querySelector(s);
 const profiles=[
  ['魔搭 · 试用额度','OpenGVLab/InternVL3_5-241B-A28B','https://modelscope.cn/my/myaccesstoken','登录魔搭 → 个人中心 → 访问令牌。|按提示验证身份，创建或复制 Access Token。|在 API-Inference 确认模型可用、试用额度及付费提供方设置。'],
  ['OpenRouter · 免费路由','openrouter/free','https://openrouter.ai/settings/keys','登录 OpenRouter → Keys → Create Key。|填写名称，创建并复制密钥。|使用 openrouter/free，额度用尽后停止调用。'],
  ['DeepSeek · 付费','deepseek-flash','https://platform.deepseek.com/api_keys','登录 DeepSeek 开放平台 → API keys → 创建 API key。|填写名称，创建后立即复制密钥。|在费用页面查看余额，按需充值。图片和文字均按用量计费。'],
  ['OpenRouter · 付费','google/gemma-4-31b-it','https://openrouter.ai/settings/keys','登录 OpenRouter → Keys → Create Key。|填写名称并设置消费上限，创建后复制密钥。|在 Credits 确认余额，选择支持图片输入的模型并填写模型 ID。'],
  ['自定义 OpenAI 兼容 API','','https://platform.openai.com/api-keys','填写服务商 HTTPS API 基础地址和模型 ID。|添加该服务商的密钥。']
 ];
 let models=profiles.map((v,i)=>localStorage.getItem('import-model-'+i)||v[1]);
 function savedProvider(key){
   const i=Number(localStorage.getItem(key)??1);
   return Number.isInteger(i)&&profiles[i]?i:1;
 }
 function confirmCloud(recognition,plan,image){
   const needed=[];
   if(recognition&&!localStorage.getItem('cloud-approved-read'))needed.push('read');
   if(plan&&!localStorage.getItem('cloud-approved-review'))needed.push('review');
   if(!needed.length)return true;
   const actions=[];
   if(recognition)actions.push('识别 · '+profiles[recognition.provider][0]+'（'+recognition.model+'）');
   if(plan)actions.push('复核 · '+profiles[plan.provider][0]+'（'+plan.model+'），共 '+plan.times+' 轮');
   const message=actions.join('\n')+'\n将向所选平台及其模型提供方发送'+(image?'图片或 PDF 页面':'题目文字')+'。每轮可能分多次请求，付费模型按用量计费。请先移除敏感内容。\n确认后，本机将记住本次启用的云端功能，今后即使更换平台、模型或复核次数，也不再询问。继续吗？';
   if(!confirm(message))return false;
   for(const key of needed)localStorage.setItem('cloud-approved-'+key,'1');
   return true;
 }
 const fees=[
 '魔搭按账号和模型提供试用额度。启用付费提供方后按其定价收费。',
 '免费路由不收模型调用费，有频率和每日额度限制，不自动转付费。',
 '每百万 Token（闲时 / 高峰，元）输入 1 / 2，缓存命中 0.02 / 0.04，输出 4 / 8。图片折算为输入 Token。',
 'Gemma 4 31B 参考价每百万 Token 输入 $0.20、输出 $0.40。其他模型及图片按所选服务商报价。',
 '按自定义服务商所公布的价格计费。'
];
const rates=['https://modelscope.cn/docs/model-service/API-Inference/intro','https://openrouter.ai/docs/api/reference/limits','https://api-docs.deepseek.com/zh-cn/quick_start/pricing','https://openrouter.ai/models','https://platform.openai.com/docs/pricing'];
function mountReview(area){
 const fee=(id,i)=>{const el=$(id);el.textContent=fees[i]+' ';const a=document.createElement('a');a.href=rates[i];a.textContent='官方计费';el.append(a)};
 area.insertAdjacentHTML('beforeend','<section id="auditBox"><label><input type="checkbox" id="auditOn"> 云端复核</label><div id="auditConfig" hidden><small id="auditFee"></small><label>复核平台<select id="auditProvider">'+profiles.map(v=>'<option>'+v[0]+'</option>').join('')+'</select></label><label>复核模型 ID<input id="auditModel" autocomplete="off"></label><button type="button" id="auditKey"></button><details id="auditHelp"><summary>申请密钥</summary><ol></ol><a>前往官方申请页面 ↗</a></details><label>复核次数<input id="auditTimes" type="number" min="1" step="1" value="1" inputmode="numeric"></label><small>每轮重新上传，按请求计费。</small></div></section>');
 const sel=$('#auditProvider'),field=$('#auditModel'),box=$('#auditConfig');
 sel.selectedIndex=savedProvider('import-audit-provider');
 const on=$('#auditOn'),times=$('#auditTimes');
 box.insertAdjacentHTML('beforeend','<label><input type="checkbox" id="auditSuspect" checked> 本地识别时仅复核异常题</label>');
 on.checked=localStorage.getItem('import-audit-on')==='1';
 box.hidden=!on.checked;
 times.value=localStorage.getItem('import-audit-times')||'1';
 times.oninput=()=>{if(Number.isSafeInteger(+times.value)&&+times.value>=1)localStorage.setItem('import-audit-times',times.value)};
 field.oninput=()=>{if(!field.readOnly)localStorage.setItem('import-audit-model-'+sel.selectedIndex,field.value.trim())};
 function configure(){
  const i=sel.selectedIndex;
  exact.hidden=i!==1;$("#auditThinkConfig").hidden=i!==2;field.value=i===1?exact.value:i===2?profiles[i][1]:(localStorage.getItem('import-audit-model-'+i)||models[i]);field.readOnly=i===1||i===2;
  fee('#auditFee',i);
  const list=$('#auditHelp ol');list.textContent='';
  for(const step of [...profiles[i][3].split('|'),'返回复核设置，点击密钥按钮保存。']){
    const li=document.createElement('li');li.textContent=step;list.appendChild(li);
  }
  $('#auditHelp a').href=profiles[i][2];status();
 }
 on.onchange=e=>{localStorage.setItem('import-audit-on',on.checked?'1':'0');box.hidden=!e.target.checked;if(!box.hidden)configure()};
 sel.onchange=()=>{localStorage.setItem('import-audit-provider',String(sel.selectedIndex));configure()};
 const exact=document.createElement('select');exact.id='freeRoute';exact.setAttribute('aria-label','免费复核模型');
 for(const [label,id] of [['自动路由','openrouter/free'],['NVIDIA Nemotron 3.5 Super VL','nvidia/nemotron-3.5-super-vl:free'],['Gemma 4 31B','google/gemma-4-31b-it:free'],['Gemma 4 26B','google/gemma-4-26b-a4b-it:free']])exact.add(new Option(label,id));
 field.parentNode.before(exact);
 const think=document.createElement('label');think.id='auditThinkConfig';think.innerHTML='<input type="checkbox" id="auditThink"> DeepSeek 深度思考';
 field.parentNode.after(think);
 exact.value=localStorage.getItem('import-free-route')||'openrouter/free';
 if(exact.selectedIndex<0)exact.selectedIndex=0;
 exact.onchange=()=>{field.value=exact.value;localStorage.setItem('import-free-route',exact.value)};
 $('#auditKey').onclick=()=>CloudImport.edit(sel.selectedIndex);
 configure();
}
function reviewPlan(){
 if(!$('#auditOn')?.checked)return null;
 const provider=$('#auditProvider').selectedIndex,model=$('#auditModel').value.trim(),times=Number($('#auditTimes').value);
 if(!Number.isSafeInteger(times)||times<1)throw Error('复核次数须为正整数。');
 if(!CloudImport.has(provider))throw Error('请先添加复核平台的密钥。');
 if(!/^[a-zA-Z0-9_./:-]{1,150}$/.test(model))throw Error('请核对复核模型 ID。');
 return {provider,model,times,thinking:provider===2&&$("#auditThink").checked,suspectsOnly:$('#auditSuspect').checked};
}
function closeText(a,b){
 const x=sameText(a),y=sameText(b);
 if(x===y)return true;
 if(!x||!y||Math.abs(x.length-y.length)>Math.max(2,x.length*.2))return false;
 const chars=[...y];
 let n=0;
 for(const c of x){const i=chars.indexOf(c);if(i>=0){n++;chars.splice(i,1)}}
 return n>=.65*Math.max(x.length,y.length);
}
function reconcile(items,votes,times){
 let changed=0,uncertain=0;
 items.forEach((q,i)=>{
  const winner=[...votes[i].values()].find(x=>x.count>times/2);
  const flag=msg=>{q.check=[msg,q.check].filter(Boolean).join(' · ');uncertain++};
  if(!winner){flag('复核结果不一致');return}
  const r=winner.row;
  // Existing diagram attachments are kept when a later pass cannot attach its own image.
  if([q.stem,...q.options].some(t=>/\[图\d+\]/.test(t))){
    const normalizeFigure=v=>sameText(v).replace(/\[图\d*\]/g,'[图]');
    const same=normalizeFigure(q.stem)===normalizeFigure(r.stem)&&q.options.length===r.options.length&&q.options.every((x,i)=>normalizeFigure(x)===normalizeFigure(r.options[i]))&&r.answer===q.answer;
    if(!same)flag('含图题复核结果有差异');return;
  }
  if(!closeText(q.stem,r.stem)||q.options.length!==r.options.length||r.options.some((o,k)=>!o||q.options[k]&&!closeText(q.options[k],o))){
    flag('题干或选项差异较大');return;
  }
  const changes=[];
  const old=[q.stem,...q.options],next=[r.stem,...r.options];
  old.forEach((s,j)=>{if(sameText(s)!==sameText(next[j]))changes.push([s,next[j]]);else next[j]=s});
  if(changes.length){
    if(!q.beforeAI)q.beforeAI={stem:q.stem,options:q.options.slice(),check:q.check||'',changes:[]};
    q.beforeAI.changes.push(...changes);
    q.stem=next[0];q.options=next.slice(1);changed++;
    q.check=['复核内容存在差异',q.check].filter(Boolean).join(' · ');
  }
  if(r.answer!==q.answer)flag('复核答案有差异，已保留原答案');
  else if(winner.count<times)flag('各轮结果有差异');
 });
 return '修改 '+changed+' 题，有差异需核对 '+uncertain+' 题。';
}
async function review(plan,items,file,text,action){
 const {provider,model,times}=plan;
 const image=!!file&&(/\.(pdf|jpg|jpeg|png|webp|bmp)$/i.test(file.name)||/^(image\/|application\/pdf)/.test(file.type));
 const range=$('#pages')?.value||'';
 if(!image&&!text.trim())return '没有可复核的文字，已跳过。';
 if(!confirmCloud(null,plan,image))return '已跳过复核。';
 const ask=request(provider,model,image,"read",plan.thinking),votes=items.map(()=>new Map());
 const cancel=document.createElement('button');cancel.type='button';cancel.textContent='停止复核，保留初次结果';action.after(cancel);
 let stopped=false,calls=0,round=0;
 cancel.onclick=()=>{stopped=true;cancel.disabled=true;cancelPending()};
 function guard(){if(stopped||!action.isConnected)throw Error('复核已停止')}
 async function send(data){
  guard();calls++;
  const result=await ask(data);guard();return result;
 }
 try{
  for(round=1;round<=times;round++){
   const chunks=[],state=provider===2?newDeepState():null,word=!!state&&/\.docx?$/i.test(file?.name||"");
   if(image){
    await readDocument(file,guard,range,false,async (tile,meta)=>{
     const s=state?await checkedSegment(state,encode(tile,.98),true,()=>!stopped&&action.isConnected,meta.last,null,plan.thinking):await send(tile.toDataURL('image/jpeg',.98));
     chunks.push(s);return s;
    },true,(done,total)=>importProgress.report('review',round-1+done/total,times));
   }else{
    let rest=text;
    while(rest){
     const end=word?wordSegments.length(rest):segmentLength(rest,state?14000:3200);
     if(word){
       const result=await checkedWordSegment(state,rest.slice(0,end),()=>!stopped&&action.isConnected,end===rest.length,plan.thinking);
       if(result.warnings.length||result.fatal)throw Error(result.warnings.join('；')||'Word 复核未完整返回');
       chunks.push(result.raw);
     }else chunks.push(state?await checkedSegment(state,rest.slice(0,end),false,()=>!stopped&&action.isConnected,end===rest.length,null,plan.thinking):await send(rest.slice(0,end)));
     rest=rest.slice(end);importProgress.report('review',round-1+(text.length-rest.length)/text.length,times);
    }
   }
   if(state)calls+=state.requests;
   const rows=aiNotes.separate(readQuestions(image||state?mergeVision(chunks):chunks));
   if(rows.length!==items.length)throw Error('复核题数与初次识别不一致，请核对是否漏题');
   rows.forEach((r,i)=>{
    if(r.no&&items[i].no&&String(r.no)!==String(items[i].no))return;
    const key=JSON.stringify([r.stem,...r.options,r.answer].map(sameText));
    const v=votes[i].get(key)||{count:0,row:r};v.count++;votes[i].set(key,v);
   });
  }
  return '已复核 '+times+' 轮（'+calls+' 次请求）。'+reconcile(items,votes,times);
 }catch(e){return e.message+'。已保留初次识别结果。'}
 finally{cancel.remove()}
}

 function mount(area){
  let p=savedProvider('import-cloud-provider');
  area.insertAdjacentHTML('beforeend','<div id="cloud" hidden><small id="fee"></small><label>服务平台<select id="provider">'+profiles.map(v=>'<option>'+v[0]+'</option>').join('')+'</select></label><label>模型 ID<input id="remoteModel" autocomplete="off"></label><button type="button" id="keyEdit"></button><details id="keyHelp"><summary id="keyTitle"></summary><ol id="guide"></ol><a id="apply">前往官方申请页面 ↗</a></details></div>'+
    '<details id="cloudAddons" class="compact-details"><summary>可选云端增强（云端复核 / AI 解析）</summary><div id="cloudAddonsBody"><label class="inline-check"><input type="checkbox" id="aiExplain"> 生成 AI 解析</label><small id="explainHint">勾选后用云端模型核对答案并生成解析（会发送识别后的题目与答案，可能计费）。</small></div></details>');
  const addonsBody=$('#cloudAddonsBody');
  $('#cloud').insertAdjacentHTML('beforeend','<div id="retryConfig"><label><input type="checkbox" id="retryParts" checked> 异常题自动重识别</label><small>每题或图块最多重试一次，可能收费。</small></div>');
  $('#cloud').insertAdjacentHTML('afterbegin','<small id="directHint" hidden>图片和 PDF 直接发送给云端视觉模型，请选择支持读图的模型。</small>');
  $('#aiExplain').onchange=sync;
  $('#file')?.addEventListener('change',sync);
  $('#cloud').insertAdjacentHTML('beforeend','<div id="deepseekThink"><label><input type="checkbox" id="useThinking"> 深度思考</label><small>适用于识别和 AI 解析，可能增加耗时及费用。</small></div>');
  const provider=$('#provider'),field=$('#remoteModel');
  $('#cloud').insertAdjacentHTML('beforeend','<div id="customEndpointBox" hidden><label>自定义 API 基础地址<input id="customEndpoint" type="url" placeholder="https://api.example.com/v1"></label><button type="button" id="saveEndpoint">保存地址</button><small>修改地址后需重新添加密钥。</small></div><label><input id="cloudStream" type="checkbox"> 流式接收（服务商支持时）</label><label><input id="cloudResume" type="checkbox" checked> 重试时复用已完成的文字分段</label><div class="row"><button type="button" id="fetchCloudModels">刷新模型列表</button><button type="button" id="cloudUsage">本次运行用量</button></div><datalist id="cloudModelList"></datalist><small id="cloudStatus" role="status"></small>');
  field.setAttribute('list','cloudModelList');
  window.DesktopCloudBridge?.endpoint().then(value=>{if($('#customEndpoint'))$('#customEndpoint').value=value||'';}).catch(()=>{});
  $('#saveEndpoint').onclick=async()=>{try{$('#customEndpoint').value=await DesktopCloudBridge.endpoint($('#customEndpoint').value);$('#cloudStatus').textContent='地址已保存，请配置密钥。';status();}catch(e){$('#cloudStatus').textContent=e.message;}};
  $('#fetchCloudModels').onclick=async()=>{const el=$('#cloudStatus');try{el.textContent='正在获取模型…';const list=await DesktopCloudBridge.models(p);$('#cloudModelList').replaceChildren(...list.map(id=>new Option(id,id)));el.textContent='取得 '+list.length+' 个模型，可在模型 ID 中选择。';}catch(e){el.textContent=e.message;}};
  $('#cloudUsage').onclick=async()=>{const u=await DesktopCloudBridge.usage();$('#cloudStatus').textContent='已返回 '+u.requests+' 次请求 · 输入 '+u.input+' Token · 输出 '+u.output+' Token'+(u.pricedRequests?' · OpenRouter 返回费用 $'+u.usd.toFixed(6):'')+'（以服务商实际返回统计为准）';};
  if(!window.__cloudProgressBound){window.__cloudProgressBound=true;DesktopCloudBridge.onProgress(value=>{const status=$('#cloudStatus');if(status)status.textContent='云端正在生成 · 已接收 '+value.characters+' 字符';});}
  function update(){
   const price=$('#fee');price.textContent=fees[p]+' ';
   const link=document.createElement('a');link.href=rates[p];link.textContent='官方计费';price.append(link);
   const v=profiles[p];provider.selectedIndex=p;field.value=models[p];field.readOnly=p===1||p===2;
   $('#customEndpointBox').hidden=p!==4;
   $('#fetchCloudModels').disabled=p===1||p===2;
   $('#keyTitle').textContent=v[0]+' · '+(p===0?'申请 Token':'申请 API Key');
   const list=$('#guide');list.textContent='';
   for(const step of [...v[3].split('|'),'返回本页，点「添加密钥」，粘贴并保存。']){
    const li=document.createElement('li');li.textContent=step;list.appendChild(li);
   }
   $('#apply').href=v[2];$('#keyHelp').open=!CloudImport.has(p);sync();status();
  }
  provider.onchange=()=>{p=provider.selectedIndex;localStorage.setItem('import-cloud-provider',String(p));
   if(p!==2)localStorage.setItem('import-general-provider',String(p));
   update()};
  field.oninput=()=>{models[p]=field.value.trim();localStorage.setItem('import-model-'+p,models[p])};
  $('#keyEdit').onclick=()=>CloudImport.edit(p);update();mountReview(addonsBody||area);
  if($('#cloudAddons')&&(localStorage.getItem('import-audit-on')==='1'||$('#aiExplain')?.checked))$('#cloudAddons').open=true;
 }
 function isVisual(){
   const file=$('#file')?.files[0];
   return !!file&&(/\.(pdf|png|jpe?g|webp|bmp)$/i.test(file.name)||/^(image\/|application\/pdf)/.test(file.type));
 }
 function sync(){
   const engine=$('#engine'),provider=$('#provider'),mode=engine.value,previous=provider.dataset.engine||'';
   provider.dataset.engine=mode;
   const dedicated=mode==='deepseek',cloud=dedicated||mode==='cloud',img=isVisual();
   if(dedicated&&provider.selectedIndex!==2){
     provider.selectedIndex=2;provider.dispatchEvent(new Event('change'));return;
   }
   if(mode==='cloud'&&provider.selectedIndex===2){
     if(previous!=='cloud'){
       const saved=Number(localStorage.getItem('import-general-provider')??1);
       provider.selectedIndex=[0,1,3,4].includes(saved)?saved:1;
       provider.dispatchEvent(new Event('change'));return;
     }
     engine.value='deepseek';engine.dispatchEvent(new Event('change'));return;
   }
   $('#cloud').hidden=!cloud&&!$('#aiExplain').checked;
   provider.parentNode.hidden=dedicated;
   provider.options[2].hidden=mode==='cloud';
   $('#remoteModel').parentNode.hidden=dedicated;
   $('#directHint').hidden=!cloud||(!img&&!(dedicated&&$('#url')&&window.BankFiles?.capturePageImages));
   $('#directHint').textContent=dedicated?($('#url')&&window.BankFiles?.capturePageImages?'DeepSeek 独立多模态直识：后台静默渲染网页并分段识图，无需跳转，不经本地 OCR。':'DeepSeek 原生高清多模态识别。'):'图片和 PDF 直接发送给所选云端视觉模型。';
   const deep=provider.selectedIndex===2;
   $('#retryConfig').hidden=!cloud||deep;
   $('#deepseekThink').hidden=!deep;
   $('#cloudStream').parentNode.hidden=deep;
   if($('#force'))$('#force').parentNode.hidden=cloud;
 }
 function explainPlan(){
   if(!$('#aiExplain')?.checked)return null;
   const p=$('#provider').selectedIndex,m=$('#remoteModel').value.trim();
   if(!CloudImport.has(p))throw Error('请为 AI 解析添加云端密钥。');
   if(!/^[a-zA-Z0-9_./:-]{1,150}$/.test(m))throw Error('请核对解析模型 ID。');
   return {ask:request(p,m,false,'explain',thinking()),name:profiles[p][0]+'（'+m+'）'};
 }
 function status(){
  const p=$('#provider').selectedIndex;
  const audit=$('#auditKey');
  if(audit){const msg=CloudImport.has($('#auditProvider').selectedIndex)?'复核密钥已配置 · 管理':'添加复核密钥';if(audit.textContent!==msg)audit.textContent=msg}
  const b=$('#keyEdit'),label=CloudImport.has(p)?'已配置 · 更换或删除密钥':'添加密钥';
  if(b&&b.textContent!==label)b.textContent=label;
 }
 function begin(image,plan){
  const p=$('#provider').selectedIndex;
  if(!CloudImport.has(p))throw Error('请先添加当前平台的密钥。');
  const provider=$('#provider').selectedIndex,model=$('#remoteModel').value.trim();
  if(!/^[a-zA-Z0-9_./:-]{1,150}$/.test(model))throw Error('请核对模型 ID');
  if(!confirmCloud({provider,model},plan,image))throw Error('已取消云端识别');
  return request(provider,model,image,"read",thinking());
 }
 function preflight(cloud,plan,image){
   if(cloud){begin(image,plan);return plan;}
   if(plan&&!confirmCloud(null,plan,image))return null;
   return plan;
 }
 function thinking(){return $('#provider').selectedIndex===2&&$('#useThinking').checked;}
 function isDeepSeek(){return $('#provider')?.selectedIndex===2;}
 function newDeepState(){return {previous:'',pending:null,pendingImage:'',accepted:null,requests:0};}
 const pending=new Map();
 function cancelPending(){for(const [id,reply] of pending){window.DesktopCloudBridge?.cancel(id);reply('','请求已取消');}}
 function bridge(invoke,limit){
   return new Promise((resolve,reject)=>{
     const id=Date.now()+'-'+Math.floor(Math.random()*1e8);
     const timeout=setTimeout(()=>{pending.delete(id);window.DesktopCloudBridge?.cancel(id);reject(Error('请求超时，请核对用量'));},limit);
     pending.set(id,(value,error)=>{
       clearTimeout(timeout);pending.delete(id);
       if(error||!value.trim())reject(Error(error||'未识别到内容'));else resolve(value.trim());
     });
     window.cloudReply=(token,value,error)=>pending.get(token)?.(value,error);
     try{invoke(id);}catch(e){pending.delete(id);clearTimeout(timeout);reject(e);}
   });
 }
 function request(provider,model,image,task="read",think=false){
   return data=>bridge(id=>CloudImport.request(provider,id,model,data,image,!!think,task,provider!==2&&!!$('#cloudStream')?.checked),
     provider===2?(think?500000:320000):135000);
 }
 function cloudError(e){return /HTTP (401|402|403)|密钥|权限|余额|额度不足|文件过大|请求体限制/.test(e.message);}
 async function checkedSegment(state,source,image,active,last,media,think=thinking()){
   const ask=request(2,'deepseek-flash',false,image?'vision-context':'context',think);
   const expected=image?[]:await segmentQuality.evidence(source);
   let feedback='',error=null;
   for(let attempt=0;attempt<5;attempt++){
     if(!active())throw Error('已停止识别');
     try{
       const payload={source,previous:state.previous,pending:state.pending?JSON.stringify(state.pending):'',feedback,last};
       if(image&&state.pendingImage)payload.priorImage=state.pendingImage;
       state.requests++;
       const raw=await ask(JSON.stringify(payload));
       if(!active())throw Error('已停止识别');
       const check=await segmentQuality.check(raw,{pending:state.pending,sourceEvidence:expected,last});
       if(check.issues.length){
         feedback=check.issues.slice(0,18).join('；');
         error=Error(feedback);
         continue;
       }
       const obj=check.obj,questions=obj.questions;
       const earlierImage=state.pendingImage,earlier=state.pending;
       state.pending=null;state.pendingImage='';
       if(questions.length&&!last&&questions.at(-1).incomplete===true){
         state.pending=questions.pop();
         if(image)state.pendingImage=source;
       }
       // A resumed question is a complete record; the earlier partial record
       // was held back, so it must not be concatenated a second time.
       for(const q of questions){delete q.continued;delete q.resumed;delete q.incomplete;delete q.answerStatus;}
       if(state.accepted&&questions.length){
         const current=questions[0],fingerprint=q=>JSON.stringify([q.no,q.stem,q.options,q.answer]).replace(/\s/g,'');
         if(current.no&&fingerprint(current)===fingerprint(state.accepted))questions.shift();
       }
       let result=JSON.stringify({questions,answers:obj.answers||[]});
       if(image&&media&&earlier&&earlierImage&&questions[0]&&JSON.stringify(earlier).includes('[图]')&&JSON.stringify(questions[0]).includes('[图]')){
         const tag='[图'+(Object.keys(media).length+1)+']';media[tag]=earlierImage;
         const first=questions[0];
         first.stem=(first.stem||'')+' '+tag;
         result=JSON.stringify({questions,answers:obj.answers||[]});
       }
       if(image)result=retainFigure(result,source,media);
       if(questions.length)state.accepted=questions.at(-1);
       state.previous=image?(state.accepted?JSON.stringify(state.accepted).slice(-2600):''):source.slice(-2200);
       return result;
     }catch(e){
       if(!active()||cloudError(e))throw e;
       error=e;
       feedback=e.message;
     }
   }
   state.pending=null;state.pendingImage='';
   throw Error('本段仍有结构异常：'+(error?.message||'未能完整识别'));
 }
 async function checkedWordSegment(state,source,active,last,think=thinking(),tolerant=false){
   const localTask=wordSegments.reference(source).catch(()=>[]);
   const initial=request(2,'deepseek-flash',false,'context',think);
   const correction=request(2,'deepseek-flash',false,'word-repair',think);
   const base={source,previous:state.previous,pending:state.pending?JSON.stringify(state.pending):'',last};
   let reference=[],obj=null,check=null,problem='',fatal=false;
   try{
     // The local task is already running while the first network request is in flight.
     state.requests++;
     const raw=await initial(JSON.stringify(base));
     obj=unpackChunk(raw);
   }catch(error){
     if(!active()||cloudError(error))throw error;
     problem=error.message;
   }
   reference=await localTask;
   if(!active())throw Error('已停止识别');
   for(let retry=0;retry<=2;retry++){
     check=wordSegments.check(obj,reference,{pending:state.pending,last,web:tolerant});
     if(!check.global.length&&!check.invalid.size)break;
     if(retry===2)break;
     if(!active())throw Error('已停止识别');
     const targeted=obj&&check.global.length===0&&check.invalid.size>0;
     const feedback=[...check.global,...(problem?[problem]:[]),...wordSegments.targets(obj||{questions:[]},check).map(t=>'第'+(t.question?.no||t.repairId)+'题：'+t.fields.join('、'))].join('；');
     try{
       const payload={...base,feedback,localReference:reference,targets:targeted?wordSegments.targets(obj,check):[]};
       state.requests++;
       const patch=unpackChunk(await correction(JSON.stringify(payload)));
       if(!active())throw Error('已停止识别');
       obj=targeted?wordSegments.apply(obj,patch,check):patch;
       problem='';
     }catch(error){
       if(!active())throw error;
       problem=error.message;
       if(cloudError(error)){fatal=true;break;}
     }
   }
   if(!active())throw Error('已停止识别');
   check=wordSegments.check(obj,reference,{pending:state.pending,last,web:tolerant});
   const warnings=check.global.slice();
   for(const [i,reasons] of check.invalid)warnings.push('第'+(obj.questions[i]?.no||i+1)+'题：'+reasons.join('、'));
   if(problem&&(warnings.length||!obj))warnings.push(problem);
   const rawList=Array.isArray(obj?.questions)?obj.questions:[];
   const accepted=[];
   for(let i=0;i<rawList.length;i++){
     const q=rawList[i];
     if(!q||typeof q!=='object')continue;
     const issues=check.invalid.get(i);
     if(issues&&!tolerant)continue;
     const row={...q};
     if(issues){
       const hasContent=String(row.stem||row.sharedStem||'').trim()||String(row.answer||'').trim()||
         (Array.isArray(row.options)?row.options.length:row.options&&typeof row.options==='object'?Object.keys(row.options).length:0);
       if(!hasContent)continue;
       if(row.options&&typeof row.options==='object'){
         const entries=Array.isArray(row.options)?row.options.map((v,k)=>typeof v==='string'?[letters[k],v]:[String(v?.label||''),String(v?.text??'')]):Object.entries(row.options);
         const fixed={};
         for(const [rawLabel,val] of entries){
           const k=normalize(String(rawLabel)).toUpperCase().replace(/[.、．)）]$/,'');
           const slot=/^[A-N]$/.test(k)?k:[...letters].find(c=>!(c in fixed));
           if(slot)fixed[slot]=fixed[slot]?fixed[slot]+' / '+String(val??''):String(val??'');
         }
         row.options=fixed;
       }
       row.importCheck=[row.importCheck,...issues].filter(Boolean).join(' · ');
     }
     accepted.push(row);
   }
   const keys=(Array.isArray(obj?.answers)?obj.answers:[]).filter(k=>k&&String(k.no??'').trim()&&typeof k.answer==='string'&&k.answer.trim());
   // A failed pending record must not contaminate later independent batches.
   state.pending=null;state.pendingImage='';
   if(accepted.length&&!last&&accepted.at(-1).incomplete===true)state.pending=accepted.pop();
   for(const q of accepted){delete q.continued;delete q.resumed;delete q.incomplete;delete q.repairId;delete q.answerStatus;}
   if(accepted.length)state.accepted=accepted.at(-1);
   state.previous=source.slice(-1800);
   if(!accepted.length&&!keys.length&&warnings.length&&!state.pending&&!(tolerant&&obj?.segmentStatus==='no_questions')){
     const error=Error('本段仍有结构异常：'+warnings.join('；'));
     if(fatal)error.message+='；后续已停止';
     throw error;
   }
   return {raw:JSON.stringify({questions:accepted,answers:keys}),warnings:tolerant&&accepted.length?[]:warnings,fatal};
 }
 function unpackChunk(raw){
   const obj=JSON.parse(raw.trim().replace(/^\x60{3}(?:json)?\s*/i,'').replace(/\s*\x60{3}$/,''));
   return Array.isArray(obj)?{questions:obj,answers:[]} : obj;
 }
 function mergeVision(chunks){
   // Suppress exact duplicates caused by the overlapping edge of adjacent images.
   const out=[];
   let prior=null;
   for(const raw of chunks){
     let obj;
     try{
       obj=unpackChunk(raw);
       if(!Array.isArray(obj.questions))return chunks;
     }catch{return chunks;}
     if(prior){
       while(obj.questions.length&&prior.questions.length){
         const a=prior.questions.at(-1),b=obj.questions[0];
         const fields=q=>JSON.stringify([q.no,q.stem,q.options,q.answer]).replace(/\[图\d+\]/g,'[图]').replace(/\s/g,'');
         if(!a.no||!b.no||fields(a)!==fields(b))break;
         obj.questions.shift();
       }
     }
     out.push(obj);prior=obj;
   }
   return out.map(x=>JSON.stringify(x));
 }
 function encode(canvas,quality=.98){
   let image=canvas.toDataURL('image/jpeg',quality);
   while(image.length>2800000&&quality>.80){quality-=.05;image=canvas.toDataURL('image/jpeg',quality);}
   return image;
 }
 function crop(canvas,y,h){
   const result=document.createElement('canvas');
   const scale=Math.min(1,1450/canvas.width);
   result.width=Math.max(1,Math.round(canvas.width*scale));result.height=Math.max(1,Math.round(h*scale));
   result.getContext('2d').drawImage(canvas,0,y,canvas.width,h,0,0,result.width,result.height);
   return result;
 }
 function retainFigure(raw,image,media){
   if(!media||!raw.includes('[图]'))return raw;
   let obj;
   try{obj=unpackChunk(raw);}catch{return raw;}
   const has=JSON.stringify(obj.questions).includes('[图]');
   if(!has)return raw;
   const tag='[图'+(Object.keys(media).length+1)+']';
   media[tag]=image;
   return JSON.stringify(obj).replace(/\[图\]/g,tag);
 }
 function brokenResponse(raw){
   const rows=readQuestions([raw]);
   return !rows.length||rows.some(q=>(medical.broken(q)&&!q.check?.includes('缺少前段'))||q.check?.includes('题号不连续'));
 }
 async function readImageData(state,dataUrl,active,last,media){
   const initial=request(2,'deepseek-flash',false,'vision-context',thinking());
   const repair=request(2,'deepseek-flash',false,'vision-repair',thinking());
   return deepseekVision.recognize(state,dataUrl,active,!!last,media,initial,repair,cloudError);
 }
 async function readImageBatch(tiles,active,media,onProgress=()=>{},concurrency=3){
   const results=new Array(tiles.length),warnings=[];
   let cursor=0,done=0,fatal='';
   const workers=Math.max(1,Math.min(concurrency,tiles.length));
   await Promise.all(Array.from({length:workers},async()=>{
     while(active()&&!fatal&&cursor<tiles.length){
       const index=cursor++;
       const localState=newDeepState();
       try{
         const res=await readImageData(localState,tiles[index],()=>active()&&!fatal,true,media);
         results[index]=res;
         if(localState.fatal){fatal=localState.fatal;cancelPending?.();}
       }catch(error){
         if(!active())break;
         if(cloudError(error)){fatal=error.message;cancelPending?.();break;}
         warnings.push('第 '+(index+1)+' 块网页图识别失败：'+error.message);
       }finally{
         done++;onProgress(done,tiles.length);
       }
     }
   }));
   const chunks=[];
   for(const group of results)if(Array.isArray(group))chunks.push(...group);
   if(fatal&&!chunks.length)throw Error(fatal);
   if(fatal)warnings.push('后续网页图块未处理：'+fatal);
   return {chunks,warnings};
 }
 async function readTile(run,canvas,active,media,state=null,meta={last:false}){
   if(state)return readImageData(state,encode(canvas,.98),active,!!meta.last,media);
   let first='',fault=null;
   const full=encode(canvas,.98);
   try{
     first=await run(full);
   }catch(e){fault=e;if(cloudError(e))throw e;}
   let suspect=!first;
   if(first)try{suspect=brokenResponse(first);}catch{suspect=true;}
   if(!active())throw Error('已停止读图');
   if(!suspect||!$('#retryParts').checked){
     if(!first)throw fault;
     return [retainFigure(first,full,media)];
   }
   // Read smaller regions in a second pass. Keep the first complete result if the
   // new pass is less complete, or if splitting makes a diagram ambiguous.
   try{
     const pieces=[],images=[];
     const step=Math.min(Math.ceil(canvas.height/2),Math.round(canvas.width*.65));
     for(let y=0;y<canvas.height;y+=Math.max(1,step)){
       if(!active())throw Error('已停止读图');
       const start=Math.max(0,y-80),end=Math.min(canvas.height,y+step+80);
       const tile=crop(canvas,start,end-start),data=encode(tile);
       tile.width=1;images.push(data);pieces.push(await run(data));
     }
     const rows=readQuestions(mergeVision(pieces));
     let prev=[];
     if(first)try{prev=readQuestions([first]);}catch{}
     if(rows.length&&rows.length>=prev.length&&!rows.some(medical.broken)){
       return pieces.map((raw,i)=>retainFigure(raw,images[i],media));
     }
   }catch(e){if(!active())throw e;}
   if(!first)throw fault||Error('图文识别失败');
   return [retainFigure(first,full,media)];
 }
 async function repair(rows,text,action){
   const candidates=medical.local(text);
   const sources=new Map(),numbers=new Map();
   for(const q of candidates)sources.set(q.no,sources.has(q.no)?null:q);
   for(const q of rows)numbers.set(q.no,numbers.has(q.no)?null:q);
   const ask=request($('#provider').selectedIndex,$('#remoteModel').value.trim(),false,'read',thinking());
   const retry=$('#retryParts').checked;
   const fixes=[];
   for(let i=0;i<candidates.length;i++){
     const source=candidates[i],q=numbers.get(source.no);
     if(!sources.get(source.no)||!source.raw)continue;
     if(!q){
       if(numbers.has(source.no)||!rows.length)continue;
       const prev=numbers.get(candidates[i-1]?.no),next=numbers.get(candidates[i+1]?.no);
       if(!prev&&!next)continue;
       if(prev&&next&&rows.indexOf(next)!==rows.indexOf(prev)+1)continue;
       if((prev&&+source.no!==+prev.no+1)||(next&&+source.no!==+next.no-1))continue;
       if(!text.includes(source.stem)||rows.some(r=>sameText(r.stem)===sameText(source.stem)))continue;
       if(!source.options.length||medical.broken(source))continue;
       fixes.push({source,prev,next});
     }else{
       if(sameText(source.stem)===sameText(q.stem)&&source.options.length===q.options.length&&
          source.options.every((o,j)=>sameText(o)===sameText(q.options[j]))&&source.answer){
         if(!q.answer&&!q.note.startsWith('原文答案冲突'))q.answer=source.answer;
         else if(q.answer&&sameText(source.answer)!==sameText(q.answer)){
           q.note='原文答案冲突 '+source.answer+' / '+q.answer+'\n'+q.note;
           q.answer='';
           medical.flag(q,'答案与原文不一致');
         }
       }
       if(!medical.broken(q)&&source.options.length>q.options.length&&sameText(source.stem)===sameText(q.stem))
         medical.flag(q,'选项数量偏少');
       if(medical.broken(q))fixes.push({source,q});
     }
   }
   let stopped=false;
   const cancel=document.createElement('button');
   cancel.type='button';cancel.textContent='停止重识别';
   cancel.onclick=()=>{stopped=true;cancel.disabled=true;cancelPending()};
   if(retry&&fixes.some(f=>f.q))action.after(cancel);
   try{
     for(const [i,{source,q,prev,next}] of fixes.entries()){
       importProgress.report('refine',i,fixes.length);
       if(!action.isConnected)return;
       let candidate=source;
       if(retry&&!stopped&&q&&source.raw.length<=3200){
         try{
           const result=aiNotes.separate(readQuestions([await ask(source.raw)]));
           if(result.length===1&&result[0].no===source.no&&!medical.broken(result[0]))candidate=result[0];
         }catch{medical.flag(q,'重识别失败')}
       }
       if(q){
         const fixed=medical.accept(q,candidate,source.raw)||
           (candidate!==source&&medical.accept(q,source,source.raw));
         if(fixed&&!q.answer&&source.answer&&!q.note.startsWith('原文答案冲突'))q.answer=source.answer;
       }else{
         // Require an independently parsed record and a neighbouring number.
         
         rows.splice(next?rows.indexOf(next):rows.indexOf(prev)+1,0,source);
       }
     }
   }finally{cancel.remove()}
   return rows;
 }
 function segmentLength(text,limit){
   let n=Math.min(limit,text.length);
   if(n<text.length){
     const next=[...text.slice(0,n).matchAll(/\n[ \t]*(?:第\d+题|\d+[.、．](?!\d))/g)].at(-1);
     if(next?.index>limit*.4)n=next.index+1;
     else if(text.lastIndexOf('\n',n-1)>limit*.4)n=text.lastIndexOf('\n',n-1)+1;
   }
   return n;
 }
 async function split(text,action,plan,word=false,web=false){
   if(!text.trim())throw Error('未提取到文字');
   const deep=isDeepSeek();
   const useSegmented=deep&&(word||web);
   const read=begin(false,plan),state=deep?newDeepState():null;
   const out=[],failures=[],total=text.length;let stopped=false;
   importProgress.report('recognition',0,total);
   const cancel=document.createElement('button');cancel.type='button';cancel.textContent='停止识别';
   cancel.onclick=()=>{stopped=true;cancel.disabled=true;cancelPending()};action.after(cancel);
   const active=()=>!stopped&&action.isConnected;
   try{
     if(!deep){
       const segments=[];let rest=text;
       while(rest){const n=segmentLength(rest,3200);segments.push(rest.slice(0,n));rest=rest.slice(n);}
       const results=new Array(segments.length),keys=new Array(segments.length);let cursor=0,done=0,fatal='';
       const resume=$('#cloudResume')?.checked;
       const remoteModel=$('#remoteModel').value,provider=$('#provider').selectedIndex;
       const endpoint=provider===4?await DesktopCloudBridge.endpoint():'';
   const jobKey=resume?'cloud-v4:'+await recognitionCache.hash(new TextEncoder().encode(provider+'\n'+remoteModel+'\n'+endpoint+'\n'+text))+':':'';
       const workers=$('#provider').selectedIndex===1?1:Math.min(3,segments.length);
       await Promise.all(Array.from({length:workers},async()=>{
         while(active()&&!fatal&&cursor<segments.length){const index=cursor++;try{const key=jobKey?jobKey+index:'';keys[index]=key;const raw=key&&await recognitionCache.get(key)||await read(segments[index]);readQuestions([raw]);results[index]=raw;if(key)await recognitionCache.put(key,raw);}catch(error){failures.push('第 '+(index+1)+' 段：'+error.message);if(cloudError(error)){fatal=error.message;cancelPending();}}finally{done+=segments[index].length;importProgress.report('recognition',done,total);}}
       }));
       out.push(...results.filter(Boolean));if(fatal&&!out.length)throw Error(fatal);if(out.length===segments.length&&!failures.length&&!stopped)await Promise.all(keys.filter(Boolean).map(key=>recognitionCache.remove(key)));text='';
     }
     while(text&&active()){
       const n=useSegmented?wordSegments.length(text):segmentLength(text,deep?14000:3200);
       try{
         if(useSegmented){
           const result=await checkedWordSegment(state,text.slice(0,n),active,n===text.length,thinking(),web);
           readQuestions([result.raw]);out.push(result.raw);
           if(result.warnings.length)failures.push(...result.warnings.map(message=>'当前段：'+message));
           if(result.fatal){failures.push('云端请求失败，后续未识别');break;}
         }else{
           const raw=deep?await checkedSegment(state,text.slice(0,n),false,active,n===text.length,null):await read(text.slice(0,n));
           readQuestions([raw]);out.push(raw);
         }
       }catch(error){
         if(!active())break;
         if(cloudError(error)){if(!out.length)throw error;failures.push(error.message+'，后续未处理');break;}
         failures.push(error.message);
       }
       text=text.slice(n);importProgress.report('recognition',total-text.length,total);
     }
     if(stopped)failures.push('识别已停止，后续未处理');
     if(state?.pending){
       const leftover={...state.pending,importCheck:[state.pending.importCheck,'跨段题目未完整识别'].filter(Boolean).join(' · ')};
       delete leftover.continued;delete leftover.resumed;delete leftover.incomplete;delete leftover.repairId;delete leftover.answerStatus;
       const rawLeft=JSON.stringify({questions:[leftover],answers:[]});
       try{readQuestions([rawLeft]);out.push(rawLeft);}catch{failures.push('最后一题未完整识别');}
       state.pending=null;
     }
     if(!out.length)throw Error(failures.join('；')||'未识别到题目');
     out.failures=failures;return out;
   }finally{cancel.remove()}
 }
 return {mount,status,sync,explainPlan,preflight,begin,split,reviewPlan,review,repair,readTile,readImageData,readImageBatch,mergeVision,cloudError,isDeepSeek,newDeepState,cancelPending,flushImagePending:(state,media)=>deepseekVision.flush(state,media)};
})();

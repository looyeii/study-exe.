'use strict';
// Stage-aware progress bar tailored to the unified recognition pipelines:
// Standard OCR, Pure Local Multimodal/Text LLM, and Cloud Vision/Text.
const importProgress=(()=>{
 let job=null;
 const $=s=>document.querySelector(s);
 const now=()=>Date.now();
 function fmtSec(ms){
   const s=Math.max(1,Math.ceil(ms/1000));
   if(s<60)return s+' 秒';
   const m=Math.floor(s/60),rem=s%60;
   if(m<60)return rem?m+' 分 '+rem+' 秒':m+' 分钟';
   return Math.floor(m/60)+' 小时 '+(m%60)+' 分钟';
 }
 function buildPipeline({mode='ocr',method='file',refine=false,review=0,explain=false}={}){
   const prepLabel=method==='url'?'网页采集':mode==='local-vision'?'准备与加载':'准备文档';
   const recLabel=mode==='local-vision'?'多模态读图':mode==='local-text'?'提取文字':mode==='deepseek'?'DeepSeek 识图':mode==='cloud'?'云端识别':'OCR 识别';
   const list=[
     ['prepare',prepLabel,method==='url'?8:4],
     ['recognition',recLabel,mode==='local-text'?18:72],
     ['structure','分题质检',6]
   ];
   if(refine)list.push(['refine',mode.startsWith('local')?'异常题整理':'结构修复',16]);
   if(review)list.push(['review','云端复核',65*review]);
   if(explain)list.push(['explain','AI 解析',26]);
   list.push(['finalize','生成预览',2]);
   return list;
 }
 function activePhaseKey(){
   if(!job)return 'prepare';
   if(job.activeKey&&job.phases[job.activeKey]&&job.phases[job.activeKey].fraction<1&&!job.phases[job.activeKey].skipped)return job.activeKey;
   for(const key of job.order){
     const p=job.phases[key];
     if(!p.skipped&&p.fraction<1)return key;
   }
   return job.order[job.order.length-1];
 }
 function snapshot(){
   if(!job)return {percent:-1,eta:'准备中…',label:'识别进度',active:'prepare'};
   let done=0,total=0;
   for(const p of Object.values(job.phases)){
     if(p.skipped)continue;
     total+=p.weight;done+=p.weight*p.fraction;
   }
   const fraction=total?done/total:0;
   const elapsed=now()-job.started;
   const elapsedText='已用 '+fmtSec(elapsed);
   const curKey=activePhaseKey();
   const cur=job.phases[curKey];
   let eta='';
   if(cur&&cur.fraction>0&&cur.fraction<1&&(curKey==='recognition'||curKey==='refine'||curKey==='review'||curKey==='explain')){
     if(!cur.firstTickAt){
       cur.firstTickAt=now();
       cur.firstTickFrac=cur.fraction;
     }
     let instantRem=0;
     const steadyFrac=cur.fraction-cur.firstTickFrac;
     const steadyMs=now()-cur.firstTickAt;
     if(steadyFrac>=0.04&&steadyMs>=600){
       instantRem=(steadyMs/steadyFrac)*(1-cur.fraction);
     }else{
       const phaseMs=Math.max(500,now()-(cur.started||job.started));
       instantRem=(phaseMs/cur.fraction)*(1-cur.fraction);
     }
     if(job.sampleKey!==curKey||job.sampleFraction!==cur.fraction){
       let tailWeight=0,passed=false;
       for(const k of job.order){
         if(k===curKey){passed=true;continue;}
         if(passed&&!job.phases[k].skipped)tailWeight+=job.phases[k].weight;
       }
       const extra=tailWeight>0&&cur.weight>0?instantRem*(tailWeight/cur.weight)*0.3:0;
       const rawRem=instantRem+extra;
       job.emaRem=job.emaRem>0&&job.sampleKey===curKey?(job.emaRem*0.4+rawRem*0.6):rawRem;
       job.sampleKey=curKey;
       job.sampleFraction=cur.fraction;
       job.targetTime=now()+job.emaRem;
     }
     const left=job.targetTime-now();
     eta=left>=1500?(elapsedText+' · 预计剩余 '+fmtSec(left)):(elapsedText+' · 当前阶段收尾中…');
   }else if(curKey==='prepare'||(curKey==='recognition'&&(!cur||cur.fraction===0))){
     eta=elapsed>=1500?(elapsedText+' · '+(job.mode==='local-vision'?'正在准备图像与本地模型…':'正在准备文档…')):'正在准备…';
   }else if(fraction>0&&fraction<1){
     eta=elapsedText+' · 正在处理 '+((cur&&cur.title)||'')+'…';
   }else{
     eta=elapsed>=2000?(elapsedText+' · 预计时间计算中'):'正在启动识别流水线…';
   }
   const defaultLabel=(cur&&cur.title)||'识别进度';
   return {
     percent:fraction>0?Math.min(99,Math.floor(fraction*100)):-1,
     eta,
     label:job.detail||defaultLabel,
     active:curKey
   };
 }
 function render(){
   if(!job)return;
   const view=snapshot(),bar=$('#importBar'),percent=$('#importPercent'),eta=$('#importEta'),cap=$('#importStageLabel');
   if(bar){
     if(view.percent<0)bar.removeAttribute('value');else bar.value=view.percent;
     if(percent)percent.textContent=view.percent<0?'准备中':view.percent+'%';
     if(eta)eta.textContent=view.eta;
     if(cap)cap.textContent=view.label;
   }
   const stepsEl=$('#importSteps');
   if(stepsEl){
     for(const chip of stepsEl.querySelectorAll('[data-step]')){
       const k=chip.dataset.step,p=job.phases[k];
       if(!p)continue;
       chip.hidden=!!p.skipped;
       const isDone=p.fraction>=1,isActive=!isDone&&k===view.active;
       chip.classList.toggle('is-done',isDone);
       chip.classList.toggle('is-active',isActive);
       const mark=chip.querySelector('.step-dot');
       if(mark)mark.textContent=isDone?'✓':isActive?'●':'○';
     }
   }
   if(job.background&&window.ImportRuntime&&(view.percent!==job.lastPercent||view.eta!==job.lastEta)){
     ImportRuntime.update(job.id,view.percent,view.eta);job.lastPercent=view.percent;job.lastEta=view.eta;
   }
 }
 function start(action,opts={}){
   if(job)throw Error('识别任务正在运行');
   const pipeline=buildPipeline(opts);
   const order=[],phases={};
   for(const [key,title,weight] of pipeline){
     if(key!=='finalize')order.push(key);
     phases[key]={title,weight,fraction:0,started:0,skipped:false,firstTickAt:0,firstTickFrac:0};
   }
   order.push('finalize');
   phases.prepare.started=now();
   const id=Date.now()+'-'+Math.floor(Math.random()*1e8);
   let background=true;
   if(window.ImportRuntime){try{background=ImportRuntime.begin(id);}catch{background=false;}}
   job={id,mode:opts.mode||'ocr',order,phases,started:now(),background,targetTime:0,emaRem:0,sampleKey:'',sampleFraction:-1,lastPercent:-2,lastEta:'',activeKey:'prepare',detail:phases.prepare.title+'…'};
   const chips=order.filter(k=>k!=='finalize').map(k=>'<span class="import-step" data-step="'+k+'"><i class="step-dot" aria-hidden="true">○</i>'+phases[k].title+'</span>').join('');
   action.insertAdjacentHTML('afterend','<section id="importProgress" class="import-progress" aria-live="polite"><div class="progress-caption"><span id="importStageLabel">'+job.detail+'</span><strong id="importPercent">准备中</strong></div><progress id="importBar" max="100" aria-label="识别进度"></progress><div id="importSteps" class="import-steps">'+chips+'</div><small id="importEta">正在启动识别流水线…</small><small id="importBackgroundHint" hidden>后台保活未开启，请暂时保持应用在前台。</small></section>');
   const hint=$('#importBackgroundHint');if(hint)hint.hidden=background;
   job.timer=setInterval(render,900);render();
   return background;
 }
 function setStage(stageOrText,detailText){
   if(!job)return;
   if(detailText!==undefined&&job.phases[stageOrText]){
     job.activeKey=stageOrText;
     if(!job.phases[stageOrText].started)job.phases[stageOrText].started=now();
     job.detail=String(detailText||job.phases[stageOrText].title);
   }else{
     job.detail=String(stageOrText||'识别进度');
   }
   render();
 }
 function report(name,done,total){
   if(!job||!job.phases[name]||!Number.isFinite(done)||!Number.isFinite(total)||total<=0)return;
   const phase=job.phases[name];
   if(phase.skipped)return;
   if(!phase.started)phase.started=now();
   job.activeKey=name;
   phase.fraction=Math.max(phase.fraction,Math.min(1,Math.max(0,done/total)));
   if(name==='prepare'&&phase.fraction>=1&&job.phases.recognition&&!job.phases.recognition.started){
     job.phases.recognition.started=now();
     job.activeKey='recognition';
   }
   render();
 }
 function skip(name){
   if(!job||!job.phases[name])return;
   job.phases[name].skipped=true;
   job.phases[name].fraction=1;
   render();
 }
 function complete(name){
   if(!job||!job.phases[name])return;
   report(name,1,1);
   const next=activePhaseKey();
   if(job.phases[next]&&!job.phases[next].started)job.phases[next].started=now();
   job.activeKey=next;
   render();
 }
 function finish(success){
   if(!job)return;
   const active=job;
   clearInterval(active.timer);
   if(success){
     const bar=$('#importBar'),percent=$('#importPercent'),eta=$('#importEta');
     if(bar)bar.value=100;if(percent)percent.textContent='100%';if(eta)eta.textContent='已完成（总用时 '+fmtSec(now()-active.started)+'）';
   }
   if(active.background&&window.ImportRuntime){
     try{ImportRuntime.finish(active.id,!!success);}catch{}
   }
   job=null;
   $('#importProgress')?.remove();
 }
 return {start,setStage,report,skip,complete,finish,isActive:()=>!!job};
})();

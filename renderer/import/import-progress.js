'use strict';
// Progress reflects completed input units; the time estimate is derived from
// per-phase measured work so prepare latency never skews recognition ETA.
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
 function snapshot(){
   if(!job)return {percent:-1,eta:'预计时间计算中',label:'识别进度'};
   let done=0,total=0;
   for(const p of Object.values(job.phases)){total+=p.weight;done+=p.weight*p.fraction;}
   const fraction=total?done/total:0;
   const elapsed=now()-job.started;
   const elapsedText='已用 '+fmtSec(elapsed);
   const main=job.phases.recognition;
   // Measure ETA from the active heavy phase (recognition / review / refine / explain)
   let eta='';
   if(main&&main.fraction>0&&main.fraction<1){
     const phaseElapsed=Math.max(500,now()-(main.started||job.started));
     if(job.sampleFraction!==main.fraction){
       const instantRem=(phaseElapsed/main.fraction)*(1-main.fraction);
       const tailWeight=total-job.phases.prepare.weight-main.weight;
       const extra=tailWeight>0?instantRem*(tailWeight/main.weight)*0.35:0;
       const rawRem=instantRem+extra;
       job.emaRem=job.emaRem>0?(job.emaRem*0.35+rawRem*0.65):rawRem;
       job.sampleFraction=main.fraction;
       job.targetTime=now()+job.emaRem;
     }
     const left=job.targetTime-now();
     eta=left>=1500?(elapsedText+' · 预计剩余 '+fmtSec(left)):(elapsedText+' · 当前分段处理中…');
   }else if(fraction>0.06&&fraction<1&&!main?.fraction){
     eta=elapsedText+' · 准备中…';
   }else if(fraction>0&&fraction<1){
     if(job.sampleFraction!==fraction){
       job.sampleFraction=fraction;
       job.targetTime=now()+((elapsed/fraction)*(1-fraction));
     }
     const left=job.targetTime-now();
     eta=left>=1500?(elapsedText+' · 预计剩余 '+fmtSec(left)):(elapsedText+' · 即将完成…');
   }else{
     eta=elapsed>=2000?(elapsedText+' · 预计时间计算中'):'预计时间计算中';
   }
   return {percent:fraction>0?Math.min(99,Math.floor(fraction*100)):-1,eta,label:job.label||'识别进度'};
 }
 function render(){
   if(!job)return;
   const view=snapshot(),bar=$('#importBar'),percent=$('#importPercent'),eta=$('#importEta'),cap=$('#importStageLabel');
   if(bar){
     if(view.percent<0)bar.removeAttribute('value');else bar.value=view.percent;
     if(percent)percent.textContent=view.percent<0?'处理中':view.percent+'%';
     if(eta)eta.textContent=view.eta;
     if(cap)cap.textContent=view.label;
   }
   if(job.background&&window.ImportRuntime&&(view.percent!==job.lastPercent||view.eta!==job.lastEta)){
     ImportRuntime.update(job.id,view.percent,view.eta);job.lastPercent=view.percent;job.lastEta=view.eta;
   }
 }
 function start(action,{refine=false,review=0,explain=false}={}){
   if(job)throw Error('识别任务正在运行');
   const weights={prepare:5,recognition:70};
   if(refine)weights.refine=18;
   if(review)weights.review=70*review;
   if(explain)weights.explain=28;
   weights.finalize=2;
   const phases=Object.fromEntries(Object.entries(weights).map(([name,weight])=>[name,{weight,fraction:0,started:0}]));
   phases.prepare.started=now();
   const id=Date.now()+'-'+Math.floor(Math.random()*1e8);
   let background=true;
   if(window.ImportRuntime){try{background=ImportRuntime.begin(id);}catch{background=false;}}
   job={id,phases,started:now(),background,targetTime:0,emaRem:0,sampleFraction:-1,lastPercent:-2,lastEta:'',label:'识别进度'};
   action.insertAdjacentHTML('afterend','<section id="importProgress" class="import-progress" aria-live="polite"><div class="progress-caption"><span id="importStageLabel">识别进度</span><strong id="importPercent">处理中</strong></div><progress id="importBar" max="100" aria-label="识别进度"></progress><small id="importEta">预计时间计算中</small><small id="importBackgroundHint" hidden>后台运行未能启动，请暂时保持应用运行。</small></section>');
   const hint=$('#importBackgroundHint');if(hint)hint.hidden=background;
   job.timer=setInterval(render,1000);render();
   return background;
 }
 function setStage(label){
   if(!job)return;
   job.label=String(label||'识别进度');
   render();
 }
 function report(name,done,total){
   if(!job||!job.phases[name]||!Number.isFinite(done)||!Number.isFinite(total)||total<=0)return;
   const phase=job.phases[name];
   if(!phase.started)phase.started=now();
   phase.fraction=Math.max(phase.fraction,Math.min(1,Math.max(0,done/total)));
   if(name==='prepare'&&phase.fraction>=1&&job.phases.recognition&&!job.phases.recognition.started){
     job.phases.recognition.started=now();
   }
   render();
 }
 function complete(name){report(name,1,1);}
 function finish(success){
   if(!job)return;
   const active=job;
   clearInterval(active.timer);
   if(success){
     const bar=$('#importBar'),percent=$('#importPercent'),eta=$('#importEta');
     if(bar)bar.value=100;if(percent)percent.textContent='100%';if(eta)eta.textContent='已完成（共 '+fmtSec(now()-active.started)+'）';
   }
   if(active.background&&window.ImportRuntime){
     try{ImportRuntime.finish(active.id,!!success);}catch{}
   }
   job=null;
   $('#importProgress')?.remove();
 }
 return {start,setStage,report,complete,finish,isActive:()=>!!job};
})();

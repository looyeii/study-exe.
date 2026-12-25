'use strict';
// Progress reflects completed input units; the time estimate is derived from
// measured work. Until enough work has completed, the bar stays indeterminate.
const importProgress=(()=>{
 let job=null;
 const $=s=>document.querySelector(s);
 const now=()=>Date.now();
 function duration(ms){
   if(!Number.isFinite(ms))return '预计时间计算中';
   const seconds=Math.max(1,Math.ceil(ms/1000));
   if(seconds<60)return '预计剩余 '+seconds+' 秒';
   const minutes=Math.ceil(seconds/60);
   if(minutes<60)return '预计剩余 '+minutes+' 分钟';
   return '预计剩余 '+Math.floor(minutes/60)+' 小时 '+(minutes%60)+' 分钟';
 }
 function snapshot(){
   if(!job)return {percent:-1,eta:'预计时间计算中'};
   let done=0,total=0;
   for(const p of Object.values(job.phases)){total+=p.weight;done+=p.weight*p.fraction;}
   const fraction=total?done/total:0;
   const main=job.phases.recognition;
   const measurable=main?.fraction>0||Object.entries(job.phases).some(([name,p])=>!['prepare','recognition','finalize'].includes(name)&&p.fraction>0);
   if(measurable&&fraction>0&&fraction<1&&job.sampleFraction!==fraction){
     job.sampleFraction=fraction;
     job.targetTime=now()+((now()-job.started)/fraction)*(1-fraction);
   }
   const eta=job.targetTime?duration(Math.max(1000,job.targetTime-now())):'预计时间计算中';
   return {percent:fraction>0?Math.min(99,Math.floor(fraction*100)):-1,eta};
 }
 function render(){
   if(!job)return;
   const view=snapshot(),bar=$('#importBar'),percent=$('#importPercent'),eta=$('#importEta');
   if(bar){
     if(view.percent<0)bar.removeAttribute('value');else bar.value=view.percent;
     if(percent)percent.textContent=view.percent<0?'处理中':view.percent+'%';
     if(eta)eta.textContent=view.eta;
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
   const phases=Object.fromEntries(Object.entries(weights).map(([name,weight])=>[name,{weight,fraction:0}]));
   const id=Date.now()+'-'+Math.floor(Math.random()*1e8);
   let background=true;
   if(window.ImportRuntime){try{background=ImportRuntime.begin(id);}catch{background=false;}}
   job={id,phases,started:now(),background,targetTime:0,sampleFraction:-1,lastPercent:-2,lastEta:''};
   action.insertAdjacentHTML('afterend','<section id="importProgress" class="import-progress" aria-live="polite"><div class="progress-caption"><span>识别进度</span><strong id="importPercent">处理中</strong></div><progress id="importBar" max="100" aria-label="识别进度"></progress><small id="importEta">预计时间计算中</small><small id="importBackgroundHint" hidden>后台运行未能启动，请暂时保持应用运行。</small></section>');
   const hint=$('#importBackgroundHint');if(hint)hint.hidden=background;
   job.timer=setInterval(render,1000);render();
   return background;
 }
 function report(name,done,total){
   if(!job||!job.phases[name]||!Number.isFinite(done)||!Number.isFinite(total)||total<=0)return;
   const phase=job.phases[name];
   phase.fraction=Math.max(phase.fraction,Math.min(1,Math.max(0,done/total)));
   render();
 }
 function complete(name){report(name,1,1);}
 function finish(success){
   if(!job)return;
   const active=job;
   clearInterval(active.timer);
   if(success){
     const bar=$('#importBar'),percent=$('#importPercent'),eta=$('#importEta');
     if(bar)bar.value=100;if(percent)percent.textContent='100%';if(eta)eta.textContent='已完成';
   }
   if(active.background&&window.ImportRuntime){
     try{ImportRuntime.finish(active.id,!!success);}catch{}
   }
   job=null;
   $('#importProgress')?.remove();
 }
 return {start,report,complete,finish,isActive:()=>!!job};
})();

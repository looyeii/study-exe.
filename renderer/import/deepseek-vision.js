'use strict';
// DeepSeek image imports keep the first usable transcription and correct only
// individual invalid records. A failed correction never invalidates a tile.
const deepseekVision=(()=>{
 const str=v=>typeof v==='string'?v.trim():typeof v==='number'?String(v):'';
 const issueText=issues=>[...new Set(issues.filter(Boolean))].join(' · ');
 function unpack(raw){
   const obj=JSON.parse(raw.trim().replace(/^\x60{3}(?:json)?\s*/i,'').replace(/\s*\x60{3}$/,''));
   if(!obj||!Array.isArray(obj.questions))throw Error('图片返回的题目结构异常');
   return {...obj,answers:Array.isArray(obj.answers)?obj.answers:[]};
 }
 function optionEntries(q){
   const opts=q?.options&&Object.keys(q.options).length?q.options:q?.sharedOptions??[];
   if(Array.isArray(opts))return opts.map((x,i)=>typeof x==='string'?[letters[i],x]:[str(x?.label),str(x?.text)]);
   if(opts&&typeof opts==='object')return Object.entries(opts).map(([k,v])=>[k,str(v)]);
   return [];
 }
 function completeFields(q){
   return Number(!!str(q?.stem||q?.sharedStem))+Number(!!str(q?.type))+Number(!!str(q?.answer))+optionEntries(q).filter(x=>x[1]).length;
 }
 async function check(obj,state,last){
   if(!obj)return {invalid:new Map(),global:['未取得图片识别结果']};
   const base=wordSegments.check(obj,[],{pending:state.pending,last});
   for(let i=0;i<obj.questions.length;i++){
     const q=obj.questions[i];
     if(!q||typeof q!=='object')continue;
     const keys=obj.answers.filter(a=>String(a?.no??'')===String(q.no??''));
     try{
       const result=await segmentQuality.check(JSON.stringify({questions:[q],answers:keys}),
         {pending:i===0?state.pending:null,last:last||i!==obj.questions.length-1});
       // Identical visible options may be faithful to the original printout.
       const specific=result.issues.filter(v=>!v.includes('选项内容重复'));
       if(specific.length)base.invalid.set(i,[...new Set([...(base.invalid.get(i)||[]),...specific])]);
     }catch(e){
       base.invalid.set(i,[...(base.invalid.get(i)||[]),'题目结构无法校验']);
     }
   }
   return base;
 }
 function sameQuestion(a,b){
   if(!a||!b)return false;
   const x=str(a.no),y=str(b.no),as=sameText(a.stem||a.sharedStem),bs=sameText(b.stem||b.sharedStem);
   if(a.chapter&&b.chapter&&a.chapter!==b.chapter)return false;
   if(x&&y&&x!==y)return false;
   if(as&&bs&&as===bs)return true;
   // Within one image a shared question number plus a matching stem prefix
   // identifies a candidate; no positional replacement of distinct questions.
   const n=Math.min(as.length,bs.length,10);
   return !!x&&x===y&&(n>=4&&as.slice(0,n)===bs.slice(0,n)||!as||!bs);
 }
 function moreUseful(old,candidate,oldIssues,newIssues){
   if(!candidate||!oldIssues.length)return false;
   if(!newIssues.length&&completeFields(candidate)>=completeFields(old)-1)return true;
   return completeFields(candidate)>=completeFields(old)&&newIssues.length<oldIssues.length;
 }
 function mergedKeys(a,b){
   const out=[],seen=new Set();
   for(const entry of [...a,...b]){
     if(!str(entry?.no)||!str(entry?.answer))continue;
     const key=JSON.stringify([str(entry.no),str(entry.answer),str(entry.chapter)]);
     if(!seen.has(key)){seen.add(key);out.push(entry);}
   }
   return out;
 }
 async function merge(obj,patch,quality,state,last,targeted){
   if(!obj)return patch;
   const revised=obj.questions.slice();
   const used=new Set();
   for(let j=0;j<patch.questions.length;j++){
     const candidate=patch.questions[j];
     if(!candidate||typeof candidate!=='object')continue;
     let i;
     if(targeted){
       i=Number(candidate.repairId)-1;
       if(!Number.isInteger(i)||!quality.invalid.has(i)||used.has(i))continue;
       if(revised[i]?.no&&candidate.no&&str(revised[i].no)!==str(candidate.no))continue;
     }else{
       i=revised.findIndex((q,k)=>!used.has(k)&&sameQuestion(q,candidate));
       if(i<0){revised.push(candidate);continue;}
     }
     used.add(i);
     const oldIssues=quality.invalid.get(i)||[];
     const proposed=revised.slice();proposed[i]=candidate;
     const candidateQuality=await check({...obj,questions:proposed,answers:mergedKeys(obj.answers,patch.answers)},state,last);
     const candidateIssues=candidateQuality.invalid.get(i)||[];
     if(moreUseful(revised[i],candidate,oldIssues,candidateIssues)){
       const replacement={...candidate};delete replacement.repairId;revised[i]=replacement;
     }
   }
   return {...obj,questions:revised,answers:mergedKeys(obj.answers,patch.answers)};
 }
 function pictureTag(image,media){
   if(!image||!media)return '';
   const existing=Object.keys(media).find(k=>media[k]===image);
   if(existing)return existing;
   const tag='[图'+(Object.keys(media).length+1)+']';media[tag]=image;return tag;
 }
 function normalizeDraft(q,issues,image,media){
   const options={};
   let lostLabel=false;
   for(const [rawLabel,value] of optionEntries(q)){
     const label=rawLabel.toUpperCase().replace(/[.、．)）]$/,'');
     if(!/^[A-N]$/.test(label)){
       lostLabel=true;
       const next=[...letters].find(k=>!(k in options));if(next)options[next]=value;
     }else if(label in options){lostLabel=true;options[label]+=' / '+value;}
     else options[label]=value;
   }
   const list=[...issues];
   if(lostLabel)list.push('原选项标签需核对');
   let stem=str(q?.stem),shared=str(q?.sharedStem),answer=str(q?.answer),type=str(q?.type);
   const rawHasFigure=JSON.stringify([stem,shared,options]).includes('[图]');
   let tag=rawHasFigure||list.length||!stem&&!shared?pictureTag(image,media):'';
   if(rawHasFigure&&tag){
     stem=stem.replace(/\[图\]/g,tag);shared=shared.replace(/\[图\]/g,tag);
     for(const k of Object.keys(options))options[k]=options[k].replace(/\[图\]/g,tag);
   }
   if(!stem&&!shared){
     stem=tag||'';
     list.push('题干未识别，请查看原图');
   }
   if(!types.includes(type)&&!/^(?:[Aa][1-4]|[Bb]1|[Xx])型?题?$/.test(type))type=Object.keys(options).length?'单选题':'简答题';
   const result={no:str(q?.no),chapter:str(q?.chapter),type,stem,options,answer};
   const note=[q?.note,q?.explanation,q?.analysis].filter(x=>typeof x==='string'&&x.trim()).map(str).join('\n');
   if(note)result.note=note;
   const blanks=Array.isArray(q?.blanks)?q.blanks:Array.isArray(q?.answerParts)?q.answerParts:null;
   if(blanks&&blanks.length&&blanks.every(x=>typeof x==='string'))result.blanks=blanks.map(s=>str(s));
   if(shared)result.sharedStem=shared;
   if(list.length){
     result.importCheck=issueText(list);
     if(tag)result.importImage=tag;
   }
   return result;
 }
 function flush(state,media){
   if(!state.pending)return '';
   const q=normalizeDraft(state.pending,['跨图块题目未完整识别'],state.pendingImage,media);
   state.pending=null;state.pendingImage='';
   return q.stem||Object.keys(q.options).length||q.answer?JSON.stringify({questions:[q],answers:[]}):'';
 }
 async function recognize(state,image,active,last,media,initial,repair,isFatal){
   const base={source:image,previous:state.previous,pending:state.pending?JSON.stringify(state.pending):'',last};
   if(state.pendingImage)base.priorImage=state.pendingImage;
   let obj=null,feedback='',fatal=false,problem='';
   for(let attempt=0;attempt<3;attempt++){
     if(!active())throw Error('已停止读图');
     const quality=await check(obj,state,last);
     if(obj&&!quality.invalid.size&&!quality.global.length)break;
     const targeted=!!obj&&!quality.global.length&&quality.invalid.size>0;
     const targets=targeted?[...quality.invalid].map(([i,fields])=>({repairId:i+1,question:obj.questions[i],fields})):[];
     feedback=[...quality.global,...targets.flatMap(t=>t.fields),problem].filter(Boolean).slice(0,18).join('；');
     try{
       state.requests++;
       const raw=await (attempt===0?initial:repair)(JSON.stringify({...base,feedback:attempt===0?'':feedback,targets}));
       if(!active())throw Error('已停止读图');
       const patch=unpack(raw);
       obj=attempt?await merge(obj,patch,quality,state,last,targeted):patch;
       problem='';
     }catch(e){
       if(!active())throw e;
       problem=e.message;
       if(isFatal(e)){fatal=true;break;}
     }
   }
   if(!obj&&fatal)throw Error(problem);
   if(!obj){
     const draft=normalizeDraft({},['图片未取得可解析题目：'+(problem||'返回格式异常')],image,media);
     if(!draft.stem)throw Error(problem||'图片未取得可解析题目');
     const prior=flush(state,media),out=prior?[prior]:[];
     out.push(JSON.stringify({questions:[draft],answers:[]}));
     return out;
   }
   const quality=await check(obj,state,last),out=[],rows=[];
   const previousPending=state.pending,previousImage=state.pendingImage;
   let priorUnresolved=false;
   state.pending=null;state.pendingImage='';
   // If no continuation was recovered, preserve the previous image draft.
   if(previousPending){
     const first=obj.questions[0];
     const resumed=first&&(sameQuestion(previousPending,first)||first.resumed===true&&!previousPending.no)&&!quality.invalid.get(0)?.some(v=>/续题|接续/.test(v));
     if(!resumed){
       priorUnresolved=true;
       const old=normalizeDraft(previousPending,['跨图块续题未完整识别'],previousImage,media);
       if(old.stem||Object.keys(old.options).length||old.answer)rows.push(old);
     }
   }
   for(let i=0;i<obj.questions.length;i++){
     const q=obj.questions[i];
     let issues=quality.invalid.get(i)||[];
     if(i===0&&priorUnresolved&&!sameQuestion(previousPending,q)){
       issues=issues.filter(v=>!/续题|接续/.test(v));
     }
     if(i===obj.questions.length-1&&!last&&q?.incomplete===true){
       state.pending=q;state.pendingImage=image;continue;
     }
     const draft=normalizeDraft(q||{},issues,image,media);
     if(i===0&&previousPending&&previousImage&&sameQuestion(previousPending,q)&&issues.length){
       const earlier=pictureTag(previousImage,media);
       if(earlier)draft.importImage=[draft.importImage,earlier].filter(Boolean).join(' ');
     }
     rows.push(draft);
   }
   if(!rows.length&&!state.pending&&!obj.answers.length&&obj.segmentStatus!=='no_questions'){
     rows.push(normalizeDraft({},['此图块未返回完整题目'],image,media));
   }
   const keys=mergedKeys(obj.answers,[]);
   if(quality.global.length&&rows.length){
     // A bad answer table or unresolved boundary is attached to the affected
     // draft and remains visible to its editor.
     if(quality.global.some(v=>!/未接续|续题/.test(v))){rows[0].importCheck=issueText([rows[0].importCheck,...quality.global]);rows[0].importImage=rows[0].importImage||pictureTag(image,media);}
   }
   if(fatal)state.fatal=problem;
   if(rows.length){
     state.accepted=rows.at(-1);
     state.previous=JSON.stringify(state.accepted).slice(-2600);
   }
   out.push(JSON.stringify({questions:rows,answers:keys}));
   return out;
 }
 return {recognize,flush};
})();

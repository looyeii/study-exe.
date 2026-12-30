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
 const answerTableRe=/(?:\d{1,4}[.．、]\s*[A-N]{1,6}\s+){2}\d{1,4}[.．、]\s*[A-N]{1,6}(?=\s|$)/;
 const supportedType=v=>types.includes(v)||/^(?:[Aa][1-4]|[Bb]1|[Xx])型?题?$/.test(v);
 // Pure structural check for DeepSeek multimodal output (no local OCR / boundary model coupling).
 async function check(obj,state,last){
   const invalid=new Map(),global=[];
   if(!obj||!Array.isArray(obj.questions)||!Array.isArray(obj.answers??[])){
     return {invalid,global:['未取得有效的图片识别结构']};
   }
   const qs=obj.questions,keys=obj.answers||[];
   if(!qs.length&&!keys.length&&obj.segmentStatus!=='no_questions')global.push('此图块未返回题目');
   if(state.pending&&!qs.length)global.push('未返回上一图块的续题');
   for(let i=0;i<qs.length;i++){
     const q=qs[i],issues=[];
     if(!q||typeof q!=='object'){invalid.set(i,['题目结构为空']);continue;}
     const tail=q.incomplete===true&&i===qs.length-1&&!last;
     if(q.incomplete===true&&!tail)issues.push('未完整识别');
     if(q.continued===true&&!(state.pending&&i===0))issues.push('续题缺少前段');
     if(state.pending&&i===0){
       if(state.pending.no&&str(q.no)&&str(q.no)!==str(state.pending.no))issues.push('未接续上一图块未完题');
       if(str(state.pending.stem)&&!str(q.stem)&&!str(q.sharedStem))issues.push('续题缺少题干');
     }
     const kind=str(q.type),stem=str(q.stem),shared=str(q.sharedStem);
     const opts=optionEntries(q);
     const isChoice=kind===types[0]||kind===types[1]||/^(?:[Aa][1-4]|[Bb]1|[Xx])型?题?$/.test(kind);
     if(!tail){
       if(!supportedType(kind))issues.push('题型为空或无效');
       if(!stem&&!shared)issues.push('缺少题干');
       if(answerTableRe.test(stem))issues.push('题干混入答案表');
       const labels=opts.map(([k])=>k.toUpperCase().replace(/[.、．)）]$/,''));
       if(isChoice&&opts.length<2)issues.push('选择题缺少选项');
       if(!isChoice&&kind!==types[2]&&opts.length)issues.push('题型与选项不匹配');
       if(labels.some(k=>k.length!==1||!letters.includes(k))||new Set(labels).size!==labels.length)issues.push('选项编号重复或无效');
       if(opts.some(([,v])=>!v))issues.push('存在空选项');
       if(opts.some(([,v])=>answerTableRe.test(v)))issues.push('选项混入答案表');
       const ans=str(q.answer);
       if(q.answerStatus==='uncertain')issues.push('答案未看清');
       if(ans&&isChoice&&opts.length){
         const ordered=opts.slice().sort((a,b)=>a[0].localeCompare(b[0])).map(x=>x[1]);
         const code=keyOf({type:kind===types[1]||/^X/i.test(kind)?types[1]:types[0],options:ordered,answer:matchAnswer(ans,ordered)||ans});
         if(!code||((kind===types[0]||/^[AB]/i.test(kind))&&code.length!==1))issues.push('答案与选项不匹配');
       }else if(ans&&kind===types[2]&&!keyOf({type:kind,answer:ans,options:[]})){
         issues.push('判断题答案格式异常');
       }
     }
     if(issues.length)invalid.set(i,[...new Set(issues)]);
   }
   if(keys.some(k=>!k||!str(k.no)||!str(k.answer)))global.push('答案表存在空字段');
   return {invalid,global};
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

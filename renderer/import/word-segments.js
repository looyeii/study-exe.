'use strict';
// Word already supplies text. Its local segmentation is reference evidence, and
// the acceptance test only checks the completeness of a question's fields.
const wordSegments=(()=>{
 const cleanText=value=>typeof value==='string'?value.trim():'';
 function choices(q){
   const source=q?.options&&Object.keys(q.options).length?q.options:q?.sharedOptions??[];
   if(Array.isArray(source))return source.map((entry,i)=>typeof entry==='string'?[letters[i],entry]:[cleanText(entry?.label),cleanText(entry?.text)]);
   if(source&&typeof source==='object')return Object.entries(source).map(([key,value])=>[key,cleanText(value)]);
   return null;
 }
 function length(text){
   const maxChars=3500,maxQuestions=15;
   const starts=[];
   for(const m of text.matchAll(/(?:^|\n)[ \t]*(?:第\s*\d+\s*题|[（(]\d+[）)]|\d+[.、．:：)）](?!\d))[ \t]*([^\n]*)/g)){
     const body=m[1].trim();
     if(!body||/^[A-N]{1,8}(?:\s|$)/.test(body)&&!/[一-龥？?]/.test(body))continue;
     if(/^(?:[A-N]{1,8}\s+)?(?:\d+[.、．]\s*[A-N]{1,8}\s*){1,}$/.test(body))continue;
     starts.push(m.index+(m[0][0]==='\n'?1:0));
   }
   const cap=starts[maxQuestions]??text.length;
   if(text.length<=maxChars&&cap===text.length)return text.length;
   const safe=starts.filter(n=>n>0&&n<=Math.min(maxChars,cap)).at(-1);
   if(safe!=null)return safe;
   // An unusually long case remains together whenever its next real question
   // boundary is reasonably close; otherwise split on a paragraph.
   const next=starts.find(n=>n>0);
   if(next!=null&&next<7000)return next;
   const line=text.lastIndexOf('\n',maxChars);
   return line>800?line+1:Math.min(maxChars,text.length);
 }
 async function reference(source){
   let text=source;
   try{text=await boundaries.split(source);}catch{}
   return medical.local(text).map(q=>({
     no:String(q.no??''),chapter:q.chapter||'',type:q.type,stem:q.stem,
     options:Object.fromEntries(q.options.map((value,i)=>[letters[i],value])),
     answer:q.answer||'',check:q.check||''
   }));
 }
 function localMatch(q,reference){
   const no=String(q?.no??''),stem=sameText(q?.stem||q?.sharedStem||'');
   if(!no||!stem)return null;
   const matches=reference.filter(r=>r.no===no&&(!q.chapter||!r.chapter||q.chapter===r.chapter));
   const same=matches.filter(r=>{
     const local=sameText(r.stem),n=Math.min(12,local.length,stem.length);
     return n>=4&&local.slice(0,n)===stem.slice(0,n);
   });
   return same.length===1?same[0]:null;
 }
 function check(obj,reference,{pending=null,last=false,web=false}={}){
   const invalid=new Map(),global=[];
   if(!obj||!Array.isArray(obj.questions)||!Array.isArray(obj.answers??[]))return {invalid,global:['缺少题目或答案表结构']};
   const qs=obj.questions,keys=obj.answers||[];
   const strongRef=reference.some(q=>q.stem&&Object.values(q.options).filter(Boolean).length>=(web?3:2));
   if(!qs.length&&!keys.length&&obj.segmentStatus!=='no_questions'&&(!web||strongRef))global.push('没有返回题目结构');
   if(!qs.length&&strongRef)global.push('本段存在完整题目但未返回');
   if(pending&&!qs.length)global.push('未返回上一段的续题');
   for(let i=0;i<qs.length;i++){
     const q=qs[i],issues=[];
     if(!q||typeof q!=='object'){invalid.set(i,['题目结构为空']);continue;}
     const tail=q.incomplete===true&&i===qs.length-1&&!last;
     if(q.incomplete===true&&!tail)issues.push('未完整识别');
     if(q.continued===true&&!(pending&&i===0))issues.push('续题缺少前段');
     if(pending&&i===0){
       if(pending.no&&String(q.no??'')!==String(pending.no))issues.push('未接续上一段未完题');
       if(pending.stem&&!cleanText(q.stem))issues.push('续题缺少题干');
     }
     const type=cleanText(q.type),options=choices(q),local=localMatch(q,reference);
     const choice=type===types[0]||type===types[1]||/^(?:[Aa][1-4]|[Bb]1|[Xx])型?题?$/.test(type);
     if(!tail){
       if(!types.includes(type)&&!choice)issues.push('题型为空或无效');
       if(!cleanText(q.stem)&&!cleanText(q.sharedStem))issues.push('缺题干');
       if(!options)issues.push('选项栏格式错误');
       else{
         const labels=options.map(([key])=>key);
         if(choice&&options.length<2)issues.push('选择题缺少选项');
         if(labels.some(key=>key.length!==1||!letters.includes(key))||new Set(labels).size!==labels.length||
           (!web&&labels.slice().sort().join('')!==letters.slice(0,labels.length)))issues.push('选项序号不完整');
         if(options.some(([,value])=>!value.trim()))issues.push('存在空选项');
         // Use only a confidently matched local question to determine how many
         // boxes the source actually contains. Duplicate text is allowed.
         if(choice&&local&&!/疑似串题|选项序号重复|题目结构待核对/.test(local.check)){
           const expected=Object.values(local.options);
           if(expected.length>=2&&expected.every(Boolean)&&options.length<expected.length)issues.push('选项栏未填满');
         }
       }
       const answer=cleanText(q.answer);
       const hasTable=keys.some(k=>String(k?.no??'')===String(q.no??'')&&cleanText(k?.answer));
       if(!answer&&!hasTable&&((local?.answer)||(!web&&!['absent','separate'].includes(q.answerStatus)&&!(local&&!local.answer))))issues.push('答案栏为空');
       if(options&&answer&&choice){
         const ordered=options.slice().sort((a,b)=>a[0].localeCompare(b[0])).map(x=>x[1]);
         const key=keyOf({type:type===types[1]||/^X/i.test(type)?types[1]:types[0],answer:matchAnswer(answer,ordered)||answer,options:ordered});
         if(!key||((type===types[0]||/^[AB]/i.test(type))&&key.length!==1))issues.push('答案栏格式不完整');
       }
       if(type===types[2]&&answer&&!keyOf({type,answer,options:[]}))issues.push('判断题答案栏格式不完整');
     }
     if(issues.length)invalid.set(i,[...new Set(issues)]);
   }
   if(keys.some(k=>!k||!String(k.no??'').trim()||!cleanText(k.answer)))global.push('答案表存在空字段');
   return {invalid,global};
 }
 function targets(obj,check){
   return [...check.invalid].map(([i,reasons])=>({repairId:i+1,question:obj.questions[i],fields:reasons}));
 }
 // Update only the records actually requested for repair. Passed records
 // remain exactly as received on the initial cloud pass.
 function apply(obj,patch,check){
   if(!patch||!Array.isArray(patch.questions))return obj;
   const updated=obj.questions.slice(),seen=new Set();
   for(const q of patch.questions){
     const id=Number(q?.repairId);
     if(!Number.isInteger(id)||!check.invalid.has(id-1)||seen.has(id))continue;
     seen.add(id);
     const old=updated[id-1];
     if(old?.no&&q.no&&String(old.no)!==String(q.no))continue;
     const replacement={...q};delete replacement.repairId;updated[id-1]=replacement;
   }
   return {...obj,questions:updated};
 }
 return {length,reference,check,targets,apply};
})();

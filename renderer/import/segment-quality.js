'use strict';
// Independent local verification uses the same boundary network and option
// classifier used by the offline OCR importer.
const segmentQuality=(()=>{
 const choiceTypes=new Set([types[0],types[1]]);
 const supportedType=value=>types.includes(value)||/^(?:[Aa][1-4]|[Bb]1|[Xx])型?题?$/.test(value);
 const plain=value=>typeof value==='string'?value.trim():'';
 const compact=value=>sameText(value).replace(/[_＿]+/g,'_');
 const answerTable=/(?:\d{1,4}[.．、]\s*[A-N]{1,6}\s+){2}\d{1,4}[.．、]\s*[A-N]{1,6}(?=\s|$)/;
 function optionsOf(q){
   const source=q.options&&Object.keys(q.options).length?q.options:q.sharedOptions??[];
   if(Array.isArray(source))return source.map((v,i)=>typeof v==='string'?[letters[i],v]:[plain(v?.label),plain(v?.text)]);
   if(source&&typeof source==='object')return Object.entries(source).map(([key,value])=>[key,plain(value)]);
   return null;
 }
 async function evidence(text){
   if(!text)return [];
   const source=await boundaries.split(text);
   const rows=medical.local(source),numbered=new Map();
   for(const m of source.matchAll(/(?:^|\n)\s*(?:第\s*(\d+)\s*题|(\d+)[.．、)）](?!\d))\s*([^\n]*)/g)){
     const no=m[1]||m[2];numbered.set(no,(numbered.get(no)||0)+1);
   }
   const result=[];
   for(const row of rows){
     if(numbered.get(String(row.no))!==1||!row.stem||row.options.length<2||medical.broken(row))continue;
     if(!row.options.every(Boolean))continue;
     // Only explicit complete option runs are independent source evidence.
     const prefix=compact(row.stem).slice(0,8);
     if(prefix.length<3)continue;
     result.push({no:String(row.no),stem:row.stem,options:row.options,answer:row.answer});
   }
   return result;
 }
 async function fieldErrors(value,field,expectedLabel){
   const issues=[];
   if(!value)return issues;
   if(answerTable.test(value))issues.push(field+'混入答案表');
   if(/(?:正确答案|参考答案|标准答案|答案|解析|详解)\s*[:：]/.test(value))issues.push(field+'混入答案或解析');
   const detections=await boundaries.classify(value);
   const optionHits=labelFeatures(value).filter(h=>h.features[7]&&h.features.reduce((sum,n,i)=>sum+n*labelWeights[i],0)>2.5);
   if(field==='题干'){
     const ordered=optionHits.filter((h,i)=>i===0||h.k>optionHits[i-1].k);
     if(ordered.some(h=>h.k===0)&&ordered.some(h=>h.k===1))issues.push('题干混入多个选项');
   }else if(expectedLabel!=null){
     if(optionHits.some(h=>h.start===0&&h.k!==expectedLabel))issues.push(field+'正文起始包含其他选项标签');
     const next=optionHits.find(h=>h.k===expectedLabel+1&&h.start>0&&
       detections.some(d=>Math.abs(d.index-h.start)<=1&&d.scores[2]>.60));
     if(next)issues.push(field+'混入下一个选项');
   }
   for(const hit of detections){
     if(!/^(?:第\d+题|\d+[.、．)])$/.test(hit.text)||hit.scores[1]<.76)continue;
     const left=value.slice(0,hit.index),right=value.slice(hit.index+hit.text.length);
     if(!left.trim()||/^\d/.test(right)||/\d$/.test(left)||!right.trim())continue;
     if(/(?:答案|解析)\s*$/.test(left))continue;
     if(/第\d+题/.test(hit.text)||(/[?？]/.test(right)&&/[A-H][.、．)）]/.test(right))||
         (hit.scores[1]>.92&&/[?？]/.test(right)&&/\s$/.test(left))){
       issues.push(field+'疑似含下一道题');break;
     }
   }
   return issues;
 }
 function matchingStem(a,b){
   const x=compact(a),y=compact(b);
   if(x===y)return true;
   const n=Math.min(12,x.length,y.length);
   return n>=5&&x.slice(0,n)===y.slice(0,n);
 }
 async function check(raw,{pending=null,sourceEvidence=[],last=false}={}){
   let obj;
   try{obj=JSON.parse(raw.trim().replace(/^\x60{3}(?:json)?\s*/i,'').replace(/\s*\x60{3}$/,''));}catch{return {issues:['返回内容无法解析为 JSON']};}
   if(!obj||Array.isArray(obj)||!Array.isArray(obj.questions)||!Array.isArray(obj.answers??[]))return {issues:['缺少题目或答案表字段']};
   const issues=[],questions=obj.questions,keys=obj.answers||[];
   const label=(q,i)=>q?.no?'第'+q.no+'题':'第'+(i+1)+'道题';
   if(!questions.length&&!keys.length&&obj.segmentStatus!=='no_questions')issues.push('未返回题目，需确认本段确实没有试题');
   if(!questions.length&&sourceEvidence.length)issues.push('原文存在完整题目但本段未返回');
   if(pending){
     const first=questions[0];
     if(!first||pending.no&&String(first.no||'')!==String(pending.no)||
       (!first.resumed&&!first.continued&&!matchingStem(plain(first.stem),plain(pending.stem))))issues.push('上一段未完题未完整接续');
     else if(pending.stem&&!compact(plain(first.stem)).includes(compact(pending.stem)))issues.push('续题缺少上一段题干');
     else{
       const old=optionsOf(pending)||[],next=optionsOf(first)||[];
       for(const [key,value] of old)if(value&&!next.some(([k,v])=>k===key&&compact(v).includes(compact(value))))issues.push('续题缺少上一段 '+key+' 项');
     }
   }
   const seen=new Set();
   for(let i=0;i<questions.length;i++){
     const q=questions[i],name=label(q,i);
     if(!q||typeof q!=='object'){issues.push(name+'格式错误');continue;}
     const tail=i===questions.length-1&&q.incomplete===true&&!last;
     if(q.incomplete===true&&!tail)issues.push(name+'未完整识别');
     if(q.continued===true&&!(pending&&i===0))issues.push(name+'续题缺少前段内容');
     const kind=plain(q.type),stem=plain(q.stem),opts=optionsOf(q);
     const isChoice=choiceTypes.has(kind)||/^(?:[Aa][1-4]|[Bb]1|[Xx])型?题?$/.test(kind);
     if(!tail&&!supportedType(kind))issues.push(name+'题型缺失或不合理');
     if(!tail&&!stem&&!plain(q.sharedStem))issues.push(name+'缺少题干');
     if(!opts){issues.push(name+'选项格式异常');continue;}
     const labels=opts.map(([key])=>key);
     if(labels.some(key=>!letters.includes(key)||key.length!==1)||new Set(labels).size!==labels.length)issues.push(name+'选项编号重复或无效');
     const sorted=labels.slice().sort().join('');
     if(!tail&&sorted!==letters.slice(0,labels.length))issues.push(name+'选项编号不连续');
     if(!tail&&isChoice&&opts.length<2)issues.push(name+'选择题选项缺失');
     if(!tail&&!isChoice&&kind!==types[2]&&opts.length)issues.push(name+'题型与选项不匹配');
     if(!tail&&opts.some(([,value])=>!value))issues.push(name+'存在空选项');
     if(new Set(opts.map(([,value])=>compact(value)).filter(Boolean)).size!==opts.filter(([,value])=>value).length)issues.push(name+'选项内容重复');
     if(q.no){
       const identity=String(q.chapter||'')+'\u0000'+String(q.no);
       if(seen.has(identity))issues.push(name+'题号重复');seen.add(identity);
     }
     for(const issue of await fieldErrors(stem,'题干',null))issues.push(name+issue);
     for(const [key,value] of opts)for(const issue of await fieldErrors(value,key+' 项',letters.indexOf(key)))issues.push(name+issue);
     const answer=plain(q.answer);
     const table=keys.filter(k=>String(k?.no||'')===String(q.no||'')&&plain(k?.answer));
     const explicit=answer||table.length===1&&plain(table[0].answer)||'';
     if(!tail){
       if(explicit){
         if(isChoice){
           const ordered=opts.slice().sort((a,b)=>a[0].localeCompare(b[0])).map(x=>x[1]);
           const code=keyOf({type:kind===types[1]||/^X/i.test(kind)?types[1]:types[0],options:ordered,answer:matchAnswer(explicit,ordered)||explicit});
           if(!code||((kind===types[0]||/^[AB]/i.test(kind))&&code.length!==1))issues.push(name+'答案与选项不匹配');
         }else if(kind===types[2]&&!keyOf({type:kind,answer:explicit,options:[]}))issues.push(name+'判断题答案格式异常');
       }else if(!['absent','separate'].includes(q.answerStatus)&&
           !sourceEvidence.some(r=>r.no===String(q.no)&&!r.answer))issues.push(name+'答案栏为空且未确认原文是否提供答案');
       if(q.answerStatus==='uncertain')issues.push(name+'答案未看清');
     }
     // Independently run the local OCR's structural parser over the serialized fields.
     if(!tail&&stem&&opts.length){
       const formatted='1. '+stem+'\n'+opts.map(([key,value])=>key+'. '+value).join('\n')+(explicit?'\n答案：'+explicit:'');
       const parsed=medical.local(await boundaries.split(formatted));
       if(parsed.length>1&&parsed.some(r=>r!==parsed[0]&&r.stem&&r.options.length>=2))issues.push(name+'本地分题模型检测到多道题');
       if(parsed[0]&&parsed[0].options.length>opts.length&&parsed[0].options.filter(Boolean).length>opts.length)issues.push(name+'本地选项模型检测到额外选项');
     }
   }
   for(const entry of keys)if(!entry||!String(entry.no??'').trim()||!plain(entry.answer))issues.push('答案表存在空题号或空答案');
   for(const expected of sourceEvidence){
     const matches=questions.filter(q=>String(q?.no||'')===expected.no);
     const match=matches.find(q=>matchingStem(q.stem,expected.stem));
     if(!matches.length){issues.push('原文第'+expected.no+'题未识别');continue;}
     if(!match)continue;
     const options=optionsOf(match)||[];
     if(match.incomplete!==true&&options.length<expected.options.length)issues.push('原文第'+expected.no+'题有更多选项');
     if(expected.answer&&match.incomplete!==true&&!plain(match.answer)&&!keys.some(k=>String(k.no)===expected.no))issues.push('原文第'+expected.no+'题存在答案但未提取');
   }
   if(!issues.length){
     // Validate normal application parsing as well as raw model structure.
     const complete=questions.filter((q,i)=>!(q.incomplete===true&&i===questions.length-1&&!last)).map(q=>({...q,continued:false}));
     try{readQuestions([JSON.stringify({questions:complete,answers:keys})]);}
     catch{issues.push('题库结构无法解析');}
   }
   return {issues:[...new Set(issues)],obj};
 }
 return {evidence,check};
})();

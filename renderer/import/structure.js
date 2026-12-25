'use strict';
// Preserve explicit option labels, including gaps and column-major scans.
function readQuestions(chunks){
 const rows=[],keys=[],warnings=new Map();
 const warn=(r,s)=>{if(!warnings.has(r))warnings.set(r,new Set());warnings.get(r).add(s)};
 const fail=()=>{throw Error('AI 分题格式不完整，请缩小范围重试或切换标准识别。')};
 const str=x=>x==null?'':typeof x==='string'||typeof x==='number'?String(x).trim():fail();
 for(const chunk of chunks){
   const body=chunk.trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,'');
   if(!/^[{\[]/.test(body)||/^\[(单选|多选|判断|填空|简答|图)/.test(body)){
     if(chunks.length===1||chunks.every(s=>!/^\s*(?:```json|[{\[])/.test(s)))return parse(splitLabels(chunks.join('\n')));
     fail();
   }
   let obj;
   try{obj=JSON.parse(body)}catch{fail()}
   const qs=Array.isArray(obj)?obj:obj?.questions;
   if(!Array.isArray(qs)||!Array.isArray(obj?.answers??[]))fail();
   for(const q of qs){
     if(!q||typeof q!=='object')fail();
     const no=str(q.no),stem=str(q.stem),kind=str(q.type);
     const prev=rows.at(-1);
     const sameChapter=!q.chapter||!prev?.chapter||prev.chapter===q.chapter;
     const continuation=q.continued===true||(!stem&&q===qs[0]&&prev&&no===prev.no&&q.options);
     const join=continuation&&prev&&sameChapter&&(!no||prev.no===no);
     const r=join?prev:{no:no||String(rows.length+1),chapter:str(q.chapter),stem:'',options:[],answer:'',note:'',type:types.includes(kind)?kind:''};
     if(!join)rows.push(r);
     if(continuation)warn(r,join?'已合并跨段内容':'缺少前段');
     if(/^X型?题?$/i.test(kind))r.type=types[1];
     if(/^([Aa][1-4]|[Bb]1)型?题?$/.test(kind))r.type=types[0];
     if(!join&&q.sharedStem&&!stem.startsWith(str(q.sharedStem)))r.stem=str(q.sharedStem);
     if(stem)r.stem+=r.stem?'\n'+stem:stem;
     const opts=Object.keys(q.options||{}).length?q.options:(q.sharedOptions??[]);
     if(typeof opts!=='object')fail();
     const entries=Array.isArray(opts)?opts.map((v,i)=>typeof v==='string'?[letters[i],v]:[v?.label,v?.text]):Object.entries(opts);
     for(const [label,value] of entries){
       const k=normalize(str(label)).toUpperCase().replace(/[.、．)）]$/,'');
       if(!/^[A-N]$/.test(k))fail();
       const i=letters.indexOf(k),s=str(value).replace(/\s*\n\s*/g,' ');
       if(i!==r.options.length)warn(r,'核对选项顺序');
       while(r.options.length<=i)r.options.push('');
       if(r.options[i]){warn(r,'重复选项 '+k);r.options[i]+=' / '+s}
       else r.options[i]=s;
     }
     if(typeof q.importCheck==='string'&&q.importCheck.trim())warn(r,q.importCheck.slice(0,800));
     if(typeof q.importImage==='string'&&/^\[图\d+\](?: \[图\d+\])*$/.test(q.importImage))r.importImage=[r.importImage,q.importImage].filter(Boolean).join(' ');
     const note=[q.note,q.explanation,q.analysis].filter(x=>typeof x==='string'&&x.trim()).map(str).join('\n');
     if(note)r.note=[r.note,note].filter(Boolean).join('\n');
     const blanks=Array.isArray(q.blanks)?q.blanks:Array.isArray(q.answerParts)?q.answerParts:null;
     if(blanks&&blanks.length&&blanks.every(x=>typeof x==='string'))r.blanks=blanks.map(s=>s.trim());
     if(q.answer)keys.push([r,str(q.answer)]);
     if(!r.stem&&!r.options.length&&!r.note&&!q.answer)fail();
   }
   for(const a of obj.answers||[])keys.push([str(a.no),str(a.answer)]);
 }
 for(const [target,answer] of keys){
   const matches=typeof target==='string'?rows.filter(r=>r.no===target):[target];
   if(matches.length!==1){
     for(const r of matches.length?matches:rows.slice(-1)){warn(r,'答案表题号待核对');r.note+='\n原文答案表 '+target+'. '+answer}
     continue;
   }
   const r=matches[0],v=r.options.length?matchAnswer(answer,r.options)||answer:answer;
   if(r.answer&&r.answer!==v||r.note.startsWith('原文答案冲突')){
     r.note='原文答案冲突 '+r.answer+' / '+v+'\n'+r.note;r.answer='';
   }else r.answer=v;
 }
 for(const r of rows){
   if(r.options.length&&!isSubjective(r.type)){
     const multiple=/^[A-N]([、,，\s]*[A-N])+$/.test(r.answer);
     if(r.type!==types[1])r.type=multiple?types[1]:types[0];
     r.options.forEach((s,i)=>{if(!s)warn(r,'缺少 '+letters[i]+' 项')});
   }else if(!r.type)r.type=types[4];
   if(/(?:^|\s)[A-B][.、．]/.test(r.stem))warn(r,'题干中可能有选项');
 }
 auditRows(rows);
 for(const r of rows){
   r.check=[...(warnings.get(r)||[]),r.check].filter(Boolean).join(' · ');
   if(r.importImage)r.raw+='\n原始图块：'+r.importImage;
 }
 return normalizeQuestions(rows);
}
// A sequence is required so a single vitamin or blood group is not a delimiter.
function splitLabels(text){
 return text.split('\n').map(line=>{
   const hits=[...line.matchAll(/[（(]([A-H])[)）]|([A-H])[.．、:：)）]/g)];
   const labels=hits.map(h=>h[1]||h[2]).join('');
   if(!/^AB/.test(labels)||/^(?:参考|正确)?答案|^解析/.test(line.trim()))return line;
   for(const h of hits.reverse()){
     if(h.index>0)line=line.slice(0,h.index)+'\n'+line.slice(h.index);
   }
   return line;
 }).join('\n');
}

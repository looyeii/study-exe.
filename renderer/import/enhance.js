'use strict';
// Only the stem and options are sent for correction.
const QwenReview=(()=>{
 const instruction='你是中文印刷品的OCR校对员，只负责纠正识别错字。按医学专业用语检查这一个片段。逐字保留原文，除明显的形近错别字、英文字母大小写、离子标识错误之外不做任何改动。不要回答问题，不可改动原意。只输出校对后的片段，不解释。';
 const chat=(role,text)=>'<|im_start|>'+role+'\n'+text+'<|im_end|>\n';
 const answer='<|im_start|>assistant\n<think>\n\n</think>\n\n';
 const prefix=chat('system',instruction)+chat('user','血红旦白的含量')+answer+'血红蛋白的含量<|im_end|>\n'+chat('user','钠离子通道关闭')+answer+'钠离子通道关闭<|im_end|>\n';
 function jobs(q){
   const fields=[q.stem,...q.options];
   const seen=new Set();
   return fields.flatMap((s,i)=>{
     if(s.length<2||s.length>140||s.includes('[图')||/[<>\r\n]/.test(s)||seen.has(s))return [];
     seen.add(s);
     if(!q.check?.includes('OCR')&&s.length>=4)return [{i,s,prompt:prefix+chat('user',s)+answer}];
     if(!/[a-zA-Z0-9*²³+-]|[索腺肽酶膜液体腔脉流质酸碱脏菌球素管腺蛋病细神经淋激受氧压糖胰骨泌]|旦白|贵门|离予/.test(s))return [];
     return [{i,s,prompt:prefix+chat('user',s)+answer}];
   });
 }
 const similar=['旦蛋','索素','腺泉','液夜','腔胶','贵贲','甲申','枢抠','甙苷','未末','涎诞','肪防','脏胜','淋林','机肌','酶霉','尿尽','突实','瓣辩','淀定','胺氨','质脂','膈隔','博搏','环坏','浓农','腱键','脉泳','融溶','磷鳞','钙钩','l1I','0O','−-','*+','²2','³3'];
 function apply(q,job,response){
   const a=job.s;
   let b=response.trim().replace(/^校对后[：:]\s*/,'');
   if(/[<>\r\n]/.test(b))return false;
   // Ignore changes to spacing. Keep original spacing on prose.
   if(!/\s/.test(a))b=b.replace(/\s/g,'');
   b=b.replace(/⁺/g,'+').replace(/⁻/g,'−').replace(/\b(Cl|HCO3|SO4|NO3|OH|PO4)-(?=[^a-zA-Z0-9]|$)/g,'$1−');
   const addedCharge=b.replace(/\b(HCO3|Cl)−(?=[^a-zA-Z0-9]|$)/g,'$1').replace(/\b(Na|K)\+(?=[^a-zA-Z0-9]|$)/g,'$1')===a && b.length===a.length+1;
   if(!b||b===a||(!addedCharge&&b.length!==a.length)||/[\r\n<>]/.test(b))return false;
   const fields=[q.stem,...q.options];
   if(fields[job.i]!==a||fields.includes(b))return false;
   let count=0;
   for(let i=0;!addedCharge&&i<a.length;i++){
     if(a[i]===b[i])continue;
     if(++count>3)return false;
     if(a[i].toLowerCase()===b[i].toLowerCase())continue;
     if(/[0-9]/.test(a[i]+b[i])&&!/C[1Il][-−]/.test(a))return false;
     if(!similar.some(group=>group.includes(a[i])&&group.includes(b[i])))return false;
   }
   if(!q.beforeAI)q.beforeAI={stem:q.stem,options:q.options.slice(),check:q.check||'',changes:[]};
   q.beforeAI.changes.push([a,b]);
   if(job.i===0)q.stem=b;else q.options[job.i-1]=b;
   q.check='AI 修改待核对'+(q.beforeAI.check?' · '+q.beforeAI.check:'');
   return true;
 }
 function batchPrompt(group){
   const lines=group.map((job,i)=>(i+1)+'|'+job.s);
   return chat('system',instruction+'输入有多行，逐行独立校对，按原顺序输出所有行，保留每行的数字和竖线。')+
     chat('user','1|血红旦白\n2|钠离子通道关闭')+answer+'1|血红蛋白\n2|钠离子通道关闭<|im_end|>\n'+
     chat('user',lines.join('\n'))+answer;
 }
 function unpack(group,text){
   const lines=text.trim().split(/\r?\n/);
   if(lines.length!==group.length)return null;
   const result=[];
   for(const [i,line] of lines.entries()){
     const tag=(i+1)+'|';
     if(!line.startsWith(tag))return null;
     const value=line.slice(tag.length).trim();
     if(!value||Math.abs(value.length-group[i].s.length)>1)return null;
     result.push(value);
   }
   return result;
 }
 return {jobs,apply,batchPrompt,unpack};
})();

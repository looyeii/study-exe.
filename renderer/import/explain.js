'use strict';
const aiNotes=(()=>{
 // Only explicit explanation headings begin an ignored block. Preserve question
 // and answer boundaries, with blank lines for source location tracking.
 function strip(text){
   let skip=false;
   const heading=/(?:【(?:答案解析|试题解析|本题解析|解析|详解|答案详解|解题思路)】|\[(?:答案解析|试题解析|解析|详解)\]|(?:答案解析|试题解析|本题解析|解析|详解|答案详解|解题思路)\s*[：:])/;
   return text.split('\n').map(line=>{
     if(/^\s*(?:第\s*\d+\s*[题章节]|[（(]?\d+\s*[.、．)）](?!\d)|(?:正确|标准|参考)?答案(?:表|汇总|[：:])|【答案】|[一二三四五六七八九十]+、)/.test(line))skip=false;
     const match=heading.exec(line);
     if(match){
       const prefix=skip?'':line.slice(0,match.index);
       skip=true;return prefix;
     }
     if(skip&&!line.trim())skip=false;
     return skip?'':line;
   }).join('\n');
 }
 // Handle complete question fields only. Never infer a question's answer from a trailing key list.
 const keyList=/(?:^|\s)(?:(?:绪\s*论|(?:参考|标准|正确)?答案(?:表|汇总)?|第[一二三四五六七八九十\d]+章)[：:\s]*)?(?:\d{1,4}[．.、]\s*[A-N]{1,6}\s+){2}\d{1,4}[．.、]\s*[A-N]{1,6}(?=\s|$)/;
 function separate(items){
   for(const q of items){
     if(!q.options?.length)continue;
     const last=q.options.length-1;
     const tail=q.options[last].match(keyList);
     if(tail&&tail.index>0){
       q.options[last]=q.options[last].slice(0,tail.index).trim();
       medical.flag(q,'已分离选项后的答案表，请核对');
     }
     const matches=[...q.stem.matchAll(/[_＿]+\s*([A-Na-n]{1,6})\s*[_＿]+|[（(]\s*([A-N])\s*[）)](?=[。？?！!.\s]*$)/g)];
     if(matches.length!==1)continue;
     const m=matches[0],prefix=q.stem.slice(0,m.index);
     if(m[2]&&/(?:维生素|因子|蛋白|血型|抗体|辅酶|vitamin|factor)\s*$/i.test(prefix))continue;
     const code=(m[1]||m[2]).toUpperCase();
     if(code.length>1&&(q.type!==types[1]||/^(DNA|ADH|HLA|LDH|GABA|ACE|ECG|EEG)$/.test(code)))continue;
     if([...code].some(c=>!q.options[letters.indexOf(c)])||new Set(code).size!==code.length)continue;
     if((q.answer&&keyOf(q)!==[...code].sort().join(''))||/答案冲突|答案与原文不一致/.test((q.check||'')+(q.note||''))){
       medical.flag(q,'题干与答案冲突，请核对');continue;
     }
     q.answer=q.answer||code;
     q.stem=prefix+(m[1]?'______':'（　）')+q.stem.slice(m.index+m[0].length);
   }
   return items;
 }
 function cleanWarnings(items){
   const informational=new Set(['OCR','AI 读图','云端识别待核对','已合并跨段内容','核对选项顺序']);
   for(const q of items){
     if(q.check)q.check=q.check.split(' · ').filter(v=>!informational.has(v)).join(' · ');
     if(q.beforeAI?.check)q.beforeAI.check=q.beforeAI.check.split(' · ').filter(v=>!informational.has(v)).join(' · ');
   }
 }
 function clear(items){
   for(const q of items){
     if(/原文答案冲突|原文答案表|原文答案：/.test(q.note||''))medical.flag(q,'请核对原文答案');
   }
 }
 function format(q,r){
   if(typeof r.explanation!=='string'||!r.explanation.trim()||r.explanation.length>2400||!['agree','missing','conflict','uncertain'].includes(r.status))return '';
   const suggestion=typeof r.suggestion==='string'?r.suggestion.trim():'';
   const objective=types.slice(0,3).includes(q.type);
   const key=objective?keyOf({...q,answer:suggestion}):suggestion;
   const unsure=r.status==='uncertain'||!key||(q.type===types[0]&&key.length!==1);
    const conflict=!!q.answer&&(r.status!=='agree'||(objective&&keyOf(q)!==key)||(!objective&&!!suggestion&&sameText(q.answer)!==sameText(suggestion)));
   if(unsure){medical.flag(q,'AI 无法确定答案');return 'AI 解析 · 依据不足，请对照原题核实。\n'+r.explanation.trim()}
   let title='AI 解析';
   if(!q.answer||conflict){
     medical.flag(q,q.answer?'AI 判断与原答案有差异':'AI 建议答案待核对');
     title+=' · '+(q.answer?'与原答案有差异，':'原题未提供答案，')+'建议答案 '+suggestion+'（待核对）';
   }
   return title+'\n'+r.explanation.trim();
 }
 async function generate(items,plan,action,media={}){
   const groups=[];
   let size=0,previousImage=false;
   items.forEach((q,i)=>{
     if((q.importImage&&q.check)||/题干与答案冲突|疑似串题|原文答案冲突/.test(q.check||'')||
        [q.stem,...q.options].some(v=>keyList.test(v)||/\n\s*(?:第\d+题|\d+[.．、](?!\d).{3,})/.test(v))){
       medical.flag(q,'请先核对分题，已跳过 AI 解析');return;
     }
     const entry={id:i+1,type:q.type,stem:q.stem,options:q.options.map((text,j)=>({label:letters[j],text})),answer:q.answer};
     const refs=[...new Set(JSON.stringify(entry).match(/\[图\d+\]/g)||[])].filter(ref=>media[ref]);
     const n=JSON.stringify(entry).length;
     if(!groups.length||previousImage||refs.length||groups.at(-1).length===6||size+n>3500){groups.push([]);size=0}
     groups.at(-1).push(entry);size+=n;previousImage=!!refs.length;
   });
   if(!groups.length)return '请先核对分题，已跳过 AI 解析。';
   const eligible=groups.reduce((n,g)=>n+g.length,0);
   if(!plan.approved&&!confirm('AI 解析将向 '+plan.name+' 发送 '+eligible+' 道题的题干、选项和答案，共 '+groups.length+' 次请求，可能收费。包含已关联的题目图片。原答案不变，请核实生成内容。继续吗？'))return '已跳过 AI 解析。';
   let stopped=false,done=0,reason='';
   const cancel=document.createElement('button');
   cancel.type='button';cancel.textContent='当前批次后停止解析';action.after(cancel);
   cancel.onclick=()=>{stopped=true;cancel.disabled=true};
   try{
     for(const [j,group] of groups.entries()){
       if(stopped||!action.isConnected)break;
       importProgress.report('explain',j,groups.length);
       const refs=[...new Set(JSON.stringify(group).match(/\[图\d+\]/g)||[])].filter(ref=>media[ref]);
       const images=refs.map(ref=>({ref,data:media[ref]}));
       const payload=JSON.stringify({questions:group,images});
       if(payload.length>7900000){
         for(const q of group)medical.flag(items[q.id-1],'关联图片过大，已跳过 AI 解析');
         continue;
       }
       let reply;
       try{reply=await plan.ask(payload);}catch(error){
         for(const q of group)medical.flag(items[q.id-1],'AI 解析请求失败');
         reason='部分解析请求失败：'+error.message+'。';
         if(/HTTP (401|402|403)|密钥|权限|余额/.test(error.message))break;
         continue;
       }
       let results;
       try{results=JSON.parse(reply.trim().replace(/^\x60{3}(?:json)?\s*/i,'').replace(/\s*\x60{3}$/,'')).results}catch{}
       if(!Array.isArray(results)){reason='部分解析返回格式异常。';for(const q of group)medical.flag(items[q.id-1],'AI 解析未生成');continue}
       for(const {id} of group){
         const matches=results.filter(r=>r?.id===id);
         const q=items[id-1],note=matches.length===1?format(q,matches[0]):'';
          if(note){q.note=q.note?q.note+'\n\n'+note:note;done++}else medical.flag(q,'AI 解析未生成');
       }
     }
   }catch(e){reason='解析已停止，'+e.message+'。'}
   finally{cancel.remove()}
   return 'AI 解析已生成 '+done+' / '+items.length+' 题。'+(stopped?'已停止。':reason);
 }
 return {strip,clear,separate,generate,cleanWarnings};
})();

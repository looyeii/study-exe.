'use strict';
const medical=(()=>{
 const numbered=/^\s*(?:第\s*(\d+)\s*题|[（(](\d+)[）)]|(\d+)[.、．:：)）](?!\d))\s*(.*)$/;
 const number=m=>Number(m[1]||m[2]||m[3]);
 const shared=/[（(【[]?[ \t]*(\d+)\s*[-—~～至–]\s*(\d+)[ \t]*题?[ \t]*(?:共用|共享)(?:以下|下列)?[ \t]*(备选答案|备选项|选项|题干|病例|材料|题目干)[ \t]*[）)】\]:：]?/g;
 function flag(q,message){
   if(!q.check?.includes(message))q.check=[q.check,message].filter(Boolean).join(' · ');
 }
 function expand(text){
   const parts=text.replace(shared,'\n$&').split('\n');
   let group=null;
   const result=[];
   for(let i=0;i<parts.length;i++){
     const line=parts[i].trim(),range=[...line.matchAll(shared)][0];
     if(range&&+range[2]>=+range[1]&&+range[2]-range[1]<100){
       const content=[line.slice(range.index+range[0].length)];
       let j=i+1;
       while(j<parts.length&&!numbered.test(parts[j])&&!parts[j].match(shared))content.push(parts[j++]);
       const first=parts[j]?.match(numbered);
       const material=content.join('\n').trim();
       if(material&&first&&number(first)===+range[1]){
         group={start:+range[1],end:+range[2],options:/答案|选项/.test(range[3]),material};
         i=j-1;continue;
       }
     }
     if(/^(?:参考|正确|标准)?答案(?:汇总|表|[:：]\s*\d)|^第.+章/.test(line))group=null;
     const m=line.match(numbered);
     if(group&&m){
       const n=number(m);
       if(n<group.start||n>group.end)group=null;
       else{
         const content=group.options?m[4].replace(/(?=答案[：:])|$/,'\n'+group.material+'\n'):group.material+'\n'+m[4];
         result.push(n+'. '+content);
         if(n===group.end)group=null;
         continue;
       }
     }
     result.push(parts[i]);
   }
   return result.join('\n');
 }
 function prepare(text){
   let raw=text.replace(/\r\n?/g,'\n')
    .replace(/^\s*(?:第\s*\d+\s*页(?:\s*共\s*\d+\s*页)?|[-—]\s*\d+\s*[-—])\s*$/gm,'')
    .replace(/^[ \t]*(?:[一二三四五六七八九十]+[、.．]\s*)?([Aa][1-4](?:\s*[\/、]\s*[Aa]?[34])?|[Bb]1|[Xx])\s*型(?:选择)?题[：:]?[ \t]*$/gm,(_,t)=>/^x/i.test(t)?'多项选择题':'单项选择题')
    .replace(/^[ \t]*(?:【|\[)(单选题?|多选题?|判断题?|填空题?|简答题?|问答题?|名词解释|论述题?)(?:】|\])\s*(\d+[.、．])/gm,'$2【$1】')
    .replace(/^(?:参考)?答案表[：:]?\s*/gm,'答案汇总\n')
    .replace(/(答案汇总\n)(?:题号\s+)?(\d+(?:[ \t]+\d+)+)\n(?:答案[：:]?\s*)?([A-N]+(?:[ \t]+[A-N]+)+)(?=\n|$)/g,(all,h,ns,vs)=>{
      const nums=ns.split(/\s+/),values=vs.split(/\s+/);
      return nums.length===values.length?h+nums.map((n,i)=>n+'.'+values[i]).join(' '):all;
    });
   if(/得分/.test(raw)&&/正确答案/.test(raw))return raw;
   // A platform may display a bare ordinal and a separate question type.
   raw=raw.replace(/^(\d+)\s*[.、．]?\s*[\[【（(](单选题?|多选题?|判断题?|填空题?|简答题?|问答题?|名词解释|论述题?)[】\]）)]\s*/gm,'$1. 【$2】')
     .replace(/^(?:我的答案|学生答案)[：:].*$/gm,'')
     .replace(/^\s*(?:请)?选择一项(?:或多项)?[：:]?\s*$/gm,'')
     .replace(/^\s*[-—]{2,}[^-\n—]{2,20}[-—]{2,}\s*$/gm,'')
     .replace(/^正确答案(?:是|为)?\s*[：:]/gm,'答案：');
   // A new unnumbered question is supported by two independent option runs.
   const lines=splitLabels(offlineLabels(expand(raw))).split('\n');
   let serial=0,seenB=false;
   for(let i=0;i<lines.length;i++){
     const line=lines[i].trim(),m=line.match(numbered);
     if(/^(?:参考)?答案汇总/.test(line))break;
     if(m){serial=number(m);seenB=false;continue}
     if(/^(?:[●◉○〇□◎✅✔☑]\s*)?B[.、．:：]/.test(line))seenB=true;
     if(!line||/^(?:(?:[●◉○〇□◎✅✔☑]\s*)?[A-N][.、．:：)）]|答案|参考答案|正确答案|解析|详解|说明[：:])/.test(line)||sectionTypeOf(line))continue;
     if(serial&&!seenB)continue;
     if(!/[?？。:：)）]$/.test(line)&&!/[（(][\s　]*[)）]/.test(line))continue;
     if(/^\s*(?:[●◉○〇□◎✅✔☑]\s*)?A[.、．:：]/.test(lines[i+1]||'')&&/^\s*(?:[●◉○〇□◎✅✔☑]\s*)?B[.、．:：]/.test(lines[i+2]||'')){
       lines[i]=(++serial)+'. '+line;
       seenB=false;
     }
   }
   return lines.join('\n');
 }
 function broken(q){
   return !q.stem||q.options.some(s=>!s)||q.options.length===1||
     (types.slice(0,2).includes(q.type)&&!q.options.length)||
     /题干中可能有选项|重复选项|选项数量偏少|疑似串题|选项序号重复/.test(q.check||'')||
     /(?:^|\s)A[.、．].*B[.、．]/s.test(q.stem);
 }
 function inspect(rows){
   let previous;
   for(const q of rows){
     if(previous&&previous.chapter===q.chapter){
       const gap=Number(q.no)-Number(previous.no);
       if(gap>1)flag(q,'疑似漏题，前一题为 '+previous.no);
       if(gap===0)flag(q,'题号重复');
     }
     if(q.options.some(s=>/[?？]\s*A[.、．]|(?:^|\s)\d+[.、．](?!\d).+[?？]/.test(s)))flag(q,'疑似串题');
     if(broken(q))flag(q,'题目结构待核对');
     previous=q;
   }
   return rows;
 }
 const preambleModel={"buckets":512,"bias":-8.135,"weights":[-0.947,0.276,0.541,-0.432,0.366,-0.507,-0.575,-0.599,-0.134,-0.277,-0.062,0.083,0.885,-0.035,0.183,0.218,-0.274,-0.527,-0.563,-0.478,0.438,-0.692,0.779,-0.29,-0.779,-0.725,0.271,-0.012,0.55,0.333,-0.386,0.211,-0.387,-0.698,0.002,-0.17,-0.404,-0.019,-0.338,-0.294,-0.215,0.325,0.382,-0.486,-0.908,0.082,0.238,-0.026,0.733,-0.225,0.926,0.088,-0.503,0.133,0.347,0.016,0.209,-0.674,1.179,-0.106,-0.194,-0.723,-0.197,0.364,0.181,-0.446,0.389,0.096,1.321,-0.039,-0.344,0.501,-0.441,0.079,0.161,0.245,0.433,0.326,-0.828,-0.122,-1.027,0.154,0.418,-0.46,0.404,-0.261,-0.498,0.295,-0.505,-0.199,-0.638,-0.326,-0.505,0.528,0.261,0.908,-0.654,0.271,-0.802,0.561,-0.176,0.153,0.621,-0.837,0.292,-0.264,-0.548,0.433,-0.682,-0.072,0.101,-0.808,0.048,-0.028,-0.242,0.381,0.122,0.718,0.134,-0.01,-0.362,-0.208,0.493,0.066,-0.027,0.126,0.369,-0.751,0.326,-0.042,-0.222,-0.432,0.242,-0.635,0.514,0.223,0.555,0.413,-0.527,0.237,0.364,-0.199,-0.334,-0.274,0.207,-0.547,0.085,0.174,0.315,-0.639,0.348,0.204,0.566,-0.083,-0.139,0.319,0.077,-0.45,0.701,0.451,0.798,-0.245,-0.727,0.528,0.116,-0.292,0.684,0.601,-0.997,-0.213,-0.267,-0.381,0.326,-0.104,0.32,0.553,-0.082,0.034,0.119,-0.051,-0.205,-0.885,0.017,0.278,-0.355,-0.184,0.77,-0.689,0.032,0.288,0.101,1.265,0.256,-0.642,-0.076,0.6,0.729,0.39,-0.525,0.008,-0.056,-0.06,-0.842,-0.605,-0.043,0.487,0.305,-0.04,-0.744,-0.282,0.337,-0.347,-0.117,0.13,-0.496,0.171,-0.69,0.159,0.511,-0.05,0.678,0.621,-0.369,-0.587,-0.335,0.076,-0.079,0.036,-0.068,0.129,0.386,0.514,0.052,0.218,0.58,0.094,0.476,-0.358,-0.032,0.083,-0.63,-0.727,-0.348,-0.312,0.036,-0.613,-0.004,0.875,0.858,0.463,0.522,0.862,-0.335,0.914,0.18,0.214,-0.265,-0.717,-0.207,-0.048,-0.683,-0.463,-0.192,-0.221,-0.805,-0.451,-0.143,0.156,0.24,-0.505,-0.583,-0.084,-0.215,-0.016,0.063,-0.236,0.567,-0.091,0.291,-0.134,0.201,-0.361,0.066,0.029,0.103,-0.428,-0.665,0.242,0.225,0.731,0.302,0.245,-0.911,0.59,-0.215,0.343,0.396,-0.395,-0.77,-0.229,-0.168,0.189,0.072,-0.398,0.22,0.151,-0.041,0.502,0.062,-0.419,0.622,0.561,-0.326,0.2,-0.267,-0.689,-0.697,0.683,0.298,-0.814,-0.52,-0.859,-0.107,-0.222,-0.712,0.696,-0.23,-0.291,0.725,-0.054,0.006,-1.049,-0.395,-0.38,-0.192,0.161,-0.524,-0.099,0.586,0.806,-0.462,-0.254,-0.817,0.156,-0.145,-0.825,0.819,-0.143,-0.913,-0.002,0.338,-0.525,0.803,0.12,-0.569,0.379,0.475,-0.476,0.022,0.795,-0.888,-0.37,-0.617,0.437,-0.669,-0.046,-0.253,0.053,0.067,0.572,0.286,0.521,-0.226,0.749,0.434,-0.479,0.78,0.591,-0.303,0.439,-0.781,0.284,-0.468,1.528,-0.144,-0.26,0.078,0.408,-0.078,-0.187,-0.457,0.067,0.055,-0.034,0.539,0.246,0.123,-0.555,0.401,-0.431,-0.183,0.201,0.109,-0.135,0.791,0.18,-0.901,-0.116,-0.022,-0.328,1.12,-0.244,0.174,-0.094,-0.58,0.103,0.049,-0.341,-0.364,0.612,-0.431,-0.154,0.868,-0.05,0.237,0.179,-0.527,0.172,0.357,-0.254,0.216,-0.744,-0.165,-0.161,-0.416,-0.063,-0.136,0.496,0.193,0.011,-0.568,-0.243,0.076,0.243,-0.285,0.306,0.219,-0.441,-0.72,-0.499,-0.302,0.38,-0.643,-0.223,-0.461,-0.661,-0.256,0.26,0.107,0.173,-0.281,-0.111,0.331,-0.344,0.575,0.962,-0.753,0.139,-0.541,-0.085,-0.121,-0.235,-0.015,0.51,-0.361,-0.539,0.903,-0.09,0.101,-0.755,-0.351,0.743,-0.657,0.254,0.132,0.938,-0.395,-0.314,0.695,-1.011,-0.286,0.586,-0.473,-0.213,-0.005,-0.325,-0.331,-0.279,0.62,0.722,0.143,-0.819,-0.477,-0.163,-0.092,0.084,-0.143,-0.063,-0.058,0.371,1.102,1.491]};
 const preambleEnc=new TextEncoder();
 const preambleCrc=Uint32Array.from({length:256},(_,n)=>{for(let j=0;j<8;j++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n;});
 function preambleHash(s){let v=-1;for(const c of preambleEnc.encode(s))v=preambleCrc[(v^c)&255]^(v>>>8);return (~v)>>>0;}
 function preambleProb(text){
   const s=String(text||'').replace(/\s+/g,'');
   if(s.length<4)return 0;
   const seen=new Set();
   let z=preambleModel.bias;
   for(const n of [2,3]){
     for(let i=0;i<=s.length-n;i++){
       const idx=preambleHash(s.slice(i,i+n))%preambleModel.buckets;
       if(!seen.has(idx)){seen.add(idx);z+=preambleModel.weights[idx];}
     }
   }
   return 1/(1+Math.exp(-Math.max(-20,Math.min(20,z))));
 }
 function filterPreambles(rows){
   if(rows.length<2)return rows;
   const firstChoice=rows.findIndex(r=>(r.options||[]).filter(Boolean).length>=3);
   if(firstChoice<=0)return rows;
   const choiceCount=rows.filter(r=>(r.options||[]).filter(Boolean).length>=3).length;
   if(choiceCount<2)return rows; // Subjective-exam safety guard
   const resetAfter=Number(rows[firstChoice].no)===1;
   return rows.filter((r,idx)=>{
     if(idx>=firstChoice)return true;
     const filled=(r.options||[]).filter(Boolean).length;
     const malformed=r.options&&r.options.length>0&&filled<=2&&r.options.some(o=>!o);
     if(filled>=3&&!malformed)return true;
     const text=(r.stem||'')+' '+(r.options||[]).join(' ');
     const p=preambleProb(text);
     return !(p>.76||(resetAfter&&p>.42));
   });
 }
 function local(text){
   const prepared=prepare(text);
   const rows=filterPreambles(parse(prepared));
   const explicit=new Set(text.split('\n').map(s=>s.match(numbered)).filter(Boolean).map(number));
   if(explicit.size&&!/得分/.test(text)){
     for(const r of rows)if(!explicit.has(+r.no))flag(r,'自动拆分，请核对题号');
   }
   return rows;
 }
 function stitch(pages){
   const result=[];
   for(const page of pages){
     let s=page.text;
     if(result.length){
       const prev=result.at(-1);
       const last=[...prev.matchAll(/(?:^|\n)\s*(\d+)[.、．](?!\d)/g)].at(-1);
       const first=s.match(/^\s*(\d+)[.、．]\s*[（(]?(?:续题|续上页|续)[）)]?[:：]?/);
       if(last&&first&&last[1]===first[1])s=s.slice(first[0].length);
     }
     result.push(s);
   }
   return result.join('\n');
 }
 // Retry input is only the suspect record. Keep all source characters and explicit keys.
 function accept(q,candidate,source){
   if(!candidate||broken(candidate)||!candidate.options.length)return false;
   const compact=s=>normalize(s).replace(/\s/g,'');
   const original=compact(source.split(/\n(?:参考答案|正确答案|答案|解析|详解)/)[0]);
   let cursor=0;
   for(const field of [candidate.stem,...candidate.options]){
     const pos=original.indexOf(compact(field),cursor);
     if(pos<0)return false;
     cursor=pos+compact(field).length;
   }
   if(candidate.options.length<q.options.filter(Boolean).length)return false;
   if(q.options.some((value,index)=>value&&sameText(value)!==sameText(candidate.options[index])&&
      !/[A-N][.．、:：]/.test(value)))return false;
   const material=s=>compact(s).replace(/[A-N][.、:）)]/g,'');
   const old=material([q.stem,...q.options].join(''));
   const body=material([candidate.stem,...candidate.options].join(''));
   let i=0;
   for(let j=0;j<body.length;j++)if(body[j]===old[i])i++;
   if(i!==old.length)return false;
   if(q.answer&&candidate.answer&&sameText(q.answer)!==sameText(candidate.answer))return false;
   q.raw=source;
   q.stem=candidate.stem;
   q.options=candidate.options.slice();
   q.type=q.type===types[1]||/^[A-N]{2,}$/.test(q.answer)?types[1]:types[0];
   flag(q,'已重新分题，请对照原文');
   return true;
 }
 return {prepare,local,stitch,inspect,broken,accept,flag};
})();

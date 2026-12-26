'use strict';
const types=['单选题','多选题','判断题','填空题','简答题','名词解释','论述题','问答题'];
const letters='ABCDEFGHIJKLMN';
function clean(s){return String(s??'').trim()}
function normalize(s){return clean(s).replace(/[Ａ-Ｚａ-ｚ０-９]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248))}
const subjectiveTypes=new Set(['填空题','简答题','问答题','名词解释','论述题']);
function isSubjective(type){return subjectiveTypes.has(type)}
function addCheck(q,message){
 if(!message)return;
 const list=String(q.check||'').split(' · ').filter(Boolean);
 if(!list.includes(message))q.check=[...list,message].join(' · ');
}
// Section headings are the most reliable type signal in imported papers.
function sectionTypeOf(line){
 let s=clean(line);
 if(!s||s.length>180||/[?？]/.test(s)||/(?:参考答案|答案要点|答案汇总|答案与解析)/.test(s))return '';
 s=s.replace(/^(?:第[一二三四五六七八九十百\d]+(?:部分|篇|章|节)?[、.．:：\s]*|[（(]?[一二三四五六七八九十百]+[）)、.．:：]\s*|\d+[.、．)）]\s*)/,'').trim();
 s=s.replace(/^[【\[]\s*/,'').replace(/\s*[】\]]$/,'');
 const m=s.match(/^(单项选择题?|单选题?|A\s*[1-4]\s*型题|B\s*1?\s*型题|读图题|多项选择题?|多选题?|不定项选择题?|X\s*型题|判断题?|填空题?|简答题?|问答题?|名词解释题?|论述题?|填图题|识图题)(?=$|[（(：:。\s])/i);
 if(!m)return '';
 const k=m[1].replace(/\s+/g,'').toUpperCase();
 if(/^单项|^单选|^A[1-4]型题|^B1?型题|^读图题/.test(k))return types[0];
 if(/^多项|^多选|^不定项|^X型题/.test(k))return types[1];
 if(/^判断/.test(k))return types[2];
 if(/^填空/.test(k))return types[3];
 if(/^简答|^填图题|^识图题/.test(k))return types[4];
 if(/^名词解释/.test(k))return types[5];
 if(/^论述/.test(k))return types[6];
 if(/^问答/.test(k))return types[7];
 return '';
}
// A fill-in stem can use underscores, empty brackets or circled numbers.
function blankCount(stem){
 const s=String(stem||'');
 const n=(s.match(/_{2,}|＿{2,}|[（(][\s　]*[）)]|[【\[]\s*[】\]]|(?:【|\[)\s*填空\d*\s*(?:】|\])/g)||[]).length;
 return n||(s.match(/[①-⑳]/g)||[]).length;
}
function normalizeFillStem(stem){
 return String(stem||'').replace(/_{2,}|＿{2,}|[（(][\s　]*[）)]|[【\[]\s*[】\]]|(?:【|\[)\s*填空\d*\s*(?:】|\])/g,'____');
}
function splitTopLevel(text,seps){
 const out=[];let buf='',depth=0;
 for(const ch of text){
  if('（(【['.includes(ch))depth++;
  else if('）)】]'.includes(ch))depth=Math.max(0,depth-1);
  if(depth===0&&seps.includes(ch)){out.push(buf);buf='';}else buf+=ch;
 }
 out.push(buf);return out.map(clean);
}
// Split only at explicit numbered markers or balanced top-level separators.
// Never silently rewrite the original answer; callers keep q.answer as-is.
function splitFillAnswer(text,expected){
 let raw=clean(text).replace(/^(?:(?:参考|正确|标准)?答案|答)\s*[:：]\s*/,'');
 if(!raw)return [];
 const n=Number(expected)||0;
 if(n===1)return [raw];
 const circled='①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳';
 const labelHits=[...raw.matchAll(/第\s*(\d+)\s*空\s*[:：]?\s*/g)];
 if(labelHits.length>=2&&labelHits[0].index===0&&labelHits.every((h,i)=>Number(h[1])===i+1)){
  return labelHits.map((h,i)=>clean(raw.slice(h.index+h[0].length,i+1<labelHits.length?labelHits[i+1].index:raw.length)));
 }
 if(circled.includes(raw[0])){
  const hits=[...raw.matchAll(/[①-⑳]/g)];
  if(hits.length>=2&&hits[0].index===0&&hits.every((h,i)=>circled.indexOf(h[0])===i)){
   return hits.map((h,i)=>clean(raw.slice(h.index+1,hits[i+1]?.index??raw.length)));
  }
 }
 if(/^[（(]\s*1\s*[）)]/.test(raw)){
  const hits=[...raw.matchAll(/[（(]\s*(\d+)\s*[）)]\s*/g)];
  if(hits.length>=2&&hits[0].index===0&&hits.every((h,i)=>Number(h[1])===i+1)){
   return hits.map((h,i)=>clean(raw.slice(h.index+h[0].length,hits[i+1]?.index??raw.length)));
  }
 }
 if(/^1\s*[.、．)）]/.test(raw)){
  const hits=[...raw.matchAll(/(?:^|[\s；;。])(\d+)\s*[.、．)）](?!\d)\s*/g)];
  if(hits.length>=2&&hits[0].index===0&&hits.every((h,i)=>Number(h[1])===i+1)){
   return hits.map((h,i)=>clean(raw.slice(h.index+h[0].length,hits[i+1]?.index??raw.length)));
  }
 }
 const lines=raw.split(/\n+/).map(clean).filter(Boolean);
 if(lines.length>=2)return lines;
 const candidates=[];
 for(const seps of ['；;','|｜','、','，,','/／']){
  const parts=splitTopLevel(raw,seps);
  if(parts.length>1&&parts.every(Boolean))candidates.push(parts);
 }
 const combined=splitTopLevel(raw,'；;|｜、，,/／');
 if(combined.length>1&&combined.every(Boolean)&&!candidates.some(parts=>parts.join('\u0000')===combined.join('\u0000')))candidates.push(combined);
 return candidates.find(parts=>parts.length===n)||candidates[0]||[raw];
}
function fillState(q){
 const count=blankCount(q.stem||'');
 let values=Array.isArray(q.blanks)?q.blanks.map(clean):[];
 const parsed=clean(q.answer)?splitFillAnswer(q.answer,count):[];
 if(count>0){
  if(values.length!==count)values=parsed.length?parsed:values;
 }else if(parsed.length)values=parsed;
 let n=Math.max(count,values.length);
 if(!n&&(clean(q.answer)||values.length))n=1;
 const padded=values.concat(Array(Math.max(0,n-values.length)).fill(''));
 return {count,n,values:padded,ok:count>0&&padded.length===count&&padded.every(Boolean)};
}
function refreshFillCheck(q){
 const saved=String(q.check||'').split(' · ').filter(v=>v&&!/^(?:未识别到空格，请核对|填空空格 \d+ 个、答案 \d+ 个，请核对|填空答案数量待核对)/.test(v));
 q.check=saved.join(' · ');
 if(q.type===types[3]){
  const state=fillState(q);
  if(!state.count)addCheck(q,'未识别到空格，请核对');
  else if((clean(q.answer)||state.values.some(Boolean))&&!state.ok)addCheck(q,`填空空格 ${state.count} 个、答案 ${state.values.filter(Boolean).length} 个，请核对`);
 }
 if(!q.check)delete q.check;
}
function inferQuestionType(q){
 if(types.includes(q.type))return q.type;
 if(q.options?.length)return /^[A-N][A-N、,，\s]+$/.test(q.answer||'')?types[1]:types[0];
 if(/^(对|错|正确|错误|√|×|是|否|T|F)$/.test(clean(q.answer)))return types[2];
 if(blankCount(q.stem))return types[3];
 if(/^名词解释/.test(clean(q.stem)))return types[5];
 if(/^(?:论述|试述|试论述)/.test(clean(q.stem)))return types[6];
 return q.type==='问答题'?q.type:types[4];
}
function settleQuestion(q,inferred=false){
 if(!q||typeof q!=='object')return q;
 if(!types.includes(q.type))q.type=inferQuestionType(q);
 if(!Array.isArray(q.options))q.options=[];
 if(inferred&&[types[3],types[4],types[7]].includes(q.type))addCheck(q,'题型自动判断，请核对');
 if(q.type===types[3]){
  q.stem=normalizeFillStem(q.stem||'');
  const count=blankCount(q.stem),current=Array.isArray(q.blanks)?q.blanks.map(clean):[];
  const parsed=clean(q.answer)?splitFillAnswer(q.answer,count):[];
  let values=current;
  if(current.length!==count)values=parsed.length?parsed:current;
  if(values.length)q.blanks=values;else delete q.blanks;
  if(!count)addCheck(q,'未识别到空格，请核对');
  else if((clean(q.answer)||values.some(Boolean))&&(values.length!==count||values.some(v=>!v)))addCheck(q,`填空空格 ${count} 个、答案 ${values.length} 个，请核对`);
 }else if(Array.isArray(q.blanks))delete q.blanks;
 return q;
}
function normalizeQuestions(rows){
 for(const q of rows||[])if(q&&typeof q==='object')settleQuestion(q,false);
 return rows;
}
function keyOf(q){
 let a=normalize(q.answer).toUpperCase().replace(/^(?:选项?|答案为|正确答案为)\s*/,'');
 if(q.type==='判断题')return /^(正确|对|是|√|✓|✔|T|TRUE|A)$/.test(a)?'A':/^(错误|错|否|×|✗|✘|X|F|FALSE|B)$/.test(a)?'B':'';
 if(!types.slice(0,2).includes(q.type))return '';
 a=a.replace(/[、\s,，;；和]/g,'');
 if(!/^[A-N]+$/.test(a)||[...a].some(c=>!q.options[letters.indexOf(c)]))return '';
 return [...new Set(a)].sort().join('');
}
function problem(q){
 if(!q.stem)return '缺题干';
 if(types.slice(0,2).includes(q.type)&&(q.options.length<2||q.options.some(v=>!v)))return '选项不完整';
 if(q.check?.includes('Word 格式标记')&&q.answer)return '核实格式标记';
 if(q.type===types[3]){
  const state=fillState(q);
  if(!state.count)return '未识别到空格';
  if(!clean(q.answer)&&!state.values.some(Boolean))return '缺答案';
  if(!state.ok)return '填空答案数量待核对';
  return '';
 }
 if(!q.answer)return q.note.startsWith('原文答案冲突')?'答案冲突':'缺答案';
 if(types.slice(0,3).includes(q.type)&&(!keyOf(q)||q.type==='单选题'&&keyOf(q).length!==1))return '核对答案';
 return '';
}
function sameText(s){
 return clean(s).normalize('NFKC').replace(/\s+/g,'').replace(/[。.]$/,'');
}
function matchAnswer(text,opts){
 const a=sameText(text);
 if(!a)return '';
 const ids=opts.map((s,i)=>sameText(s)===a?letters[i]:'').filter(Boolean);
 if(ids.length===1)return ids[0];
 const parts=text.split(/[,，;；、]\s*/);
 if(parts.length>1&&parts.length<=opts.length){
   const codes=parts.map(v=>{const list=opts.map(s=>sameText(s));const k=list.indexOf(sameText(v));return k>=0&&k===list.lastIndexOf(sameText(v))?letters[k]:''});
   if(codes.every(Boolean)&&new Set(codes).size===codes.length)return codes.sort().join('');
 }
 return '';
}
function auditRows(rows){
 const counts=new Map();
 for(const r of rows)if(r.options.length)counts.set(r.options.length,(counts.get(r.options.length)||0)+1);
 const common=[...counts].sort((a,b)=>b[1]-a[1])[0];
 rows.forEach((r,i)=>{
   const prev=rows[i-1];
   if(prev&&prev.chapter===r.chapter&&+r.no>1&&+r.no!==+prev.no+1)addCheck(r,'题号不连续');
   if(common&&common[1]>=rows.length*.8&&r.options.length&&r.options.length<common[0])addCheck(r,'选项数量偏少');
   if(new Set(r.options.map(sameText)).size!==r.options.length)addCheck(r,'选项重复');
   if(!r.raw)r.raw=[r.no+'. '+r.stem,...r.options.map((o,k)=>letters[k]+'. '+o),r.answer,r.note].join('\n');

 });
 return rows;
}
// Normalize OCR typography only for comparisons. Preserve original answers for review.
function quizText(s){
 return s.replace(/["“”]/g,'"').replace(/C[I1](?=[-−])/g,'Cl').replace(/−/g,'-');
}
// Offline line classifier for screenshot controls and scanned option markers.
function optionLine(s,expected){
 const m=s.match(/^([○〇O0o●□◎◉☑口)）:：\s]{0,6}|[Cc]\s+)([A-Ha-hＡ-Ｈａ-ｈ∈])([.．、:：，,·)）-]?)(\s*)(.+)$/);
 if(!m)return null;
 const label=normalize(m[2]).toLowerCase().replace('∈','e');
 const k=label.charCodeAt(0)-97;
 const x=[1,!!m[1],!!m[3],!!m[4],k===expected,k===0,/^[a-zA-Z]/.test(m[5]),/^[一-龥]/.test(m[5]),/^[型类与和或组]/.test(m[5]),m[5].length>2].map(Number);
 return {label,x,body:m[5]};
}
function quizLabel(s,expected){
 const prefix=s.match(/^[A-Ha-h]\s+([A-Ha-h])[.．、]/);
 if(prefix&&prefix[1].toUpperCase()===letters[expected])s=s.slice(1).trimStart();
 const h=optionLine(s,expected);
 if(!h||typeof quizWeights==='undefined'||h.x.reduce((v,x,i)=>v+x*quizWeights[i],0)<1)return s;
 return h.label+'. '+h.body;
}
function parseQuiz(raw){
 const out=[];
 let serial=0;
 const blocks=raw.replace(/\r/g,'').replace(/^[^\n]{0,15}(?:正确|错误|IEW)\s*[。.”]?\s*得分[^\n]*$/gm,line=>{serial++;return '试题 '+(line.match(/试题\s*(\d+)/)?.[1]||serial)}).split(/(?:^|\n)[ \t]*试题\s*(\d+)[^\n]*\n/);
 for(let j=1;j<blocks.length;j+=2){
   const no=blocks[j],block=blocks[j+1];
   let stem='',options=[],part=-1,solution='',check='',used=[],typeHint='',subjectiveMode=false;
   const body=block.replace(/^(\d)\s*([+−-])\s*\n([○〇O0]?\s*[a-h][.．]\s*[A-Z][a-z])(?=\s)/gm,'$3$1$2');
   const quizLines=body.split('\n').map(clean).filter(Boolean);
   for(let ix=0;ix<quizLines.length;ix++){
     let s=quizLines[ix];
     s=s.replace(/\s{5,}\S{1,5}$/,'');
     if(!s||/^(?:正|确|错|误|正确|错误|选择一项.*|选择一项或多项.*|标记试题|通知菜单.*|file:.*|\/|\d{4}\/\d+\/.*|[\uE000-\uF8FF]+)$/.test(s))continue;
     if(/^(?:correct|incorrect)\s*feedback\s*[:：]?$/i.test(s))continue;
     const kindLine=s.match(/^(?:题型\s*[:：]\s*)?(?:[【\[]\s*)?(单选题|多选题|判断题|填空题|简答题|问答题|名词解释|论述题)(?:\s*[】\]])?\s*(.*)$/);
     if(kindLine&&(!kindLine[2]||/^[【\[]/.test(s))){
       typeHint=kindLine[1];subjectiveMode=isSubjective(typeHint);used.push(s);
       s=kindLine[2];if(!s)continue;
     }
     if(/^正确答案(?:是|为|[:：])/.test(s)){
       const leading=s.replace(/^正确答案[是为]?\s*[:：]?\s*/,'');used.push(s);
       if(options.length){
         solution=leading;
         for(let k=ix+1;k<quizLines.length&&!matchAnswer(solution,options);k++){
           const tail=quizLines[k];
           if(!options.some(o=>sameText(o).startsWith(sameText(solution+tail))))break;
           solution+=tail;used.push(tail);
         }
       }else{
         const parts=[leading];
         for(let k=ix+1;k<quizLines.length;k++){
           const tail=quizLines[k];
           if(/^(?:首页|开始于|完成于|结束回顾)/.test(tail))break;
           parts.push(tail);used.push(tail);
         }
         solution=parts.join('\n');
       }
       break
     }
     if(/^(?:我|您|你)的(?:答案|回答)/.test(s))continue;
     if(/^(首页|开始于|完成于|结束回顾)/.test(s))break;
     used.push(s);
     if(subjectiveMode){
       stem+=stem?'\n'+s:s;
       continue;
     }
     s=quizLabel(s,part+1);
     s=s.replace(/^[○〇O0o●□]\s*[)）]?\s*(?=[a-hA-Hé])/,'')
        .replace(/^é(?=[.·])/,'e').replace(/^([a-h])[-·]/,'$1.')
        .replace(/“([^“”"]{1,30})[“"]/g,'“$1”').replace(/"([^"]{1,30})"/g,'“$1”');
     // If two labelled options enclose exactly as many short lines as missing
     // labels, preserve the lines as tentative options and require verification.
     if(part>=0&&part<7&&/^[一-龥]/.test(s)&&!/^.[a-h][.、:：,，]/.test(s)&&s.length<50){
       for(let n=ix+1;n<Math.min(ix+7,quizLines.length);n++){
         const label=quizLines[n].match(/^[○〇O0o●□]?\s*([a-h])[.·、:：]/);
         if(label){
           if(letters.indexOf(label[1].toUpperCase())===part+1+n-ix){
             s=letters[part+1].toLowerCase()+'.'+s;check='核对自动补齐的选项序号';
           }
           break;
         }
         if(/答案|得分|试题/.test(quizLines[n]))break;
       }
     }
     if(part>=0&&part<7&&s[0]?.toUpperCase()===letters[part+1]&&/^[A-Ha-h][一-龥]/.test(s)){
       s=s[0].toLowerCase()+'.'+s.slice(1);check='核对选项序号';
     }
     s=s.replace(/^[口局回〇O©○□]\s*(?=[“<])/,'').replace(/^[〇O口]{1,2}([a-e])\1(?=[.，,])/,'$1').replace(/^5\s+(?=\S)/,'5. ').replace(/^[^\s]{1,2}\s+_?(?=[a-h<5“。]\s*[.,，、])/,'').replace(/^([a-e])\1\s+/,'$1. ').replace(/^[©○●◎□☑口O三号]\s*(?=[a-h<“.])/,'');
     const m=s.match(/^([a-h]|[<“5。])\s*[.,．、，:：]\s*(.*)$|^([a-h])\s+(.+)$/);
     if(m||part>=0&&/^[.．]\s*/.test(s)){
       const id=m&&(m[1]||m[3]);
       const n=id&&/[a-h]/.test(id)?letters.indexOf(id.toUpperCase()):part===0&&['<','“','5'].includes(id)?2:part+1;
       if(n!==part+1||!id||!/[a-h]/.test(id))check='核对选项序号';
       if(options[n]){check='选项序号重复';s=options[n]+' / '+s}
       const duplicate=options[n];part=n;
       while(options.length<=part)options.push('');
       options[part]=duplicate?s:m?(m[2]??m[4]):s.slice(1).trim();
     }else if(part<0)stem+=s;
     else options[part]+=s;
   }
   if(isSubjective(typeHint)||(!typeHint&&!options.length)){
     const type=isSubjective(typeHint)?typeHint:(guessTypeFromStem(stem)||types[4]);
     const parsed=splitSummaryEntry([solution]);
     out.push({no,chapter:'',stem:clean(stem),options:[],answer:clean(parsed.answer),note:clean(parsed.note),type,check,raw:'试题 '+no+'\n'+used.join('\n')});
     continue;
   }
   let answer=matchAnswer(solution,options);
   if(!answer&&/^[A-H]$/i.test(solution)&&options[letters.indexOf(solution.toUpperCase())])answer=solution.toUpperCase();
   if(!answer&&solution){
     answer=matchAnswer(quizText(solution),options.map(quizText));
     if(answer)check='核对原文符号';
   }
   if(!answer&&solution&&options.length>1)check='答案文字与选项不一致';
   out.push({no,chapter:'',stem,options,answer,type:answer.length>1?types[1]:types[0],check,
      note:!answer&&solution?'原文答案：'+solution:'',raw:'试题 '+no+'\n'+used.join('\n')});
 }
  return normalizeQuestions(auditRows(out));
}
function answerHeadingInfo(t){
 const s=clean(t);
 const m=s.match(/^(?:【|\[)?\s*(参考答案|正确答案|标准答案|试题答案|答案汇总|答案表|答案解析|答案与解析|参考答案及解析|答案|答|解析|详解|解释|解答|分析)\s*(?:】|\]|[:：])\s*[:：]?\s*(.*)$/);
 if(m)return {kind:/解析|详解|解释|解答|分析/.test(m[1])?'note':'answer',label:m[1],rest:m[2]||''};
 const bare=s.replace(/[：:。]\s*$/,'');
 if(/^(?:参考答案|正确答案|标准答案|试题答案|答案汇总|答案表|答案解析|答案与解析|参考答案及解析|答案)$/.test(bare))return {kind:/解析/.test(bare)?'note':'answer',label:bare,rest:''};
 if(/^(?:解析|详解|解释|解答|分析)$/.test(bare))return {kind:'note',label:bare,rest:''};
 return null;
}
function isSummaryLabel(label){return /^(?:参考答案|正确答案|标准答案|答案汇总|答案表|答案解析|答案与解析|参考答案及解析|答案)$/.test(label)}
function numberStyle(t){
 if(/^\s*第\s*\d+\s*题/.test(t))return 'di';
 if(/^\s*[（(]\s*\d+\s*[）)]/.test(t))return 'paren';
 if(/^\s*\d+\s*[.、．:：)）]/.test(t))return 'dot';
 return '';
}
function guessTypeFromStem(stem){
 const s=clean(stem);
 if(blankCount(s))return types[3];
 if(/^名词解释/.test(s))return types[5];
 if(/^(?:论述|试述|试论述)/.test(s))return types[6];
 if(/^(?:简述|试述|说明|比较|分析|何谓|什么是|为什么|如何|请|举例|列举|解释|阐述|评价)/.test(s)||/[?？]\s*$/.test(s))return types[4];
 return '';
}
function looksLikeQuestionText(body){
 const s=clean(body);
 return /[?？]\s*$/.test(s)||(s.length>=12&&/[?？]/.test(s))||/[（(]\s*\d+\s*分\s*[）)]/.test(s)||
  /^(?:简述|试述|论述|试举例|试论述|说明|比较|分析|何谓|什么是|为什么|如何|请|举例|列举|名词解释|计算|案例|病例|解释|阐述|评价|原则|意义|措施|步骤|机制|特点|区别|联系|应用|诊断|治疗|护理|预防|指出|标出|写出|填出|概述|Describe|Explain|List)/i.test(s)||
  /(?:回答不少于|字数大于|请系统回答|请结合|请说明|请分析|是什么|有何特点|如何理解)/.test(s);
}
function splitSummaryEntry(lines){
 let raw=lines.map(clean).filter(Boolean).join('\n').trim();
 raw=raw.replace(/^(?:(?:参考|正确|标准)?答案|答)\s*[:：]\s*/,'');
 const re=/(?:^|\n|\s)(?:【\s*(?:答案解析|试题解析|解析|详解|答案详解)\s*】|(?:答案解析|试题解析|解析|详解|答案详解|解题思路|评分标准)\s*[:：])/;
 const m=raw.match(re);
 if(m)return {answer:raw.slice(0,m.index).trim(),note:raw.slice(m.index+m[0].length).trim()};
 const bare=raw.match(/(?:^|\n)\s*(?:解析|详解)\s*(?=\n|$)/);
 if(bare)return {answer:raw.slice(0,bare.index).trim(),note:raw.slice(bare.index+bare[0].length).trim()};
 return {answer:raw,note:''};
}
function parse(raw){
 raw=raw.replace(/^(试题[ \t]*\d+)[ \t]*\r?\n[ \t]*((?:正确|错误)[ \t]*得分)/gm,'$1 $2')
   .replace(/^答案与解析[：:]\s*([A-N]+)\s*$/gm,'答案：$1');
 if(/^[A-N][.．、]/m.test(raw)&&!/^试题\s*\d+[^\n]*(?:标记试题|得分)/m.test(raw))
   raw=raw.replace(/(\n[ \t]*试题[ \t]*\d+[ \t]*){2,}\s*$/,'');

 if(/(?:^|\n)\s*试题\s*\d+[^\n]*(?:得分|标记试题)/.test(raw)&&/正确答案/.test(raw))return parseQuiz(raw);
 let chapter='',section='',q,part,rows=[],batch=new Map(),end=false,summaries=[],summary=null,summaryPart='answer';
 function begin(no,stem,style){
   if(batch.has(+no))batch=new Map();
   end=false;q={no,raw:no+'. '+stem,chapter,stem:'',options:[],answer:'',note:'',type:section,style:style||numberStyle(no+'. '+stem)};rows.push(q);batch.set(+no,q);part='stem';if(stem)line(stem)}
  function line(t){
   if(!t)return;
   const a=answerHeadingInfo(t);
   if(a){part=a.kind;t=a.rest;if(!t)return}
   const subjective=isSubjective(section)||(q&&isSubjective(q.type));
   const allowOptions=!subjective&&(part==='stem'||typeof part==='number');
   const o=allowOptions&&t.match(/^(?:[（(]([A-N])[)）]|([A-N])\s*[.．、:：)）])\s*(.*)$/);
   if(o&&!a){part=letters.indexOf(o[1]||o[2]);t=o[3]}
   if(o&&!a&&allowOptions&&q.options.length===part&&part<letters.length-1){
     const split=t.split(new RegExp('\\s{2,}'+letters[part+1]+'(?=[一-龥])'));
     if(split.length===2){
       q.options.push(split[0].trim());line(letters[part+1]+'. '+split[1]);return
     }
   }
   if(typeof part==='number'){while(q.options.length<=part)q.options.push('');q.options[part]+=(q.options[part]?' ':'')+t}
   else q[part]+=(q[part]?'\n':'')+t;
 }
const rawLines=normalize(raw)
  .replace(/^(?:微信公众号|公众号)[^\n]*\d+\s*\/\s*\d+\s*$/gm,'')
  .replace(/^[ \t]*(?:【|\[)(单选题?|多选题?|判断题?|填空题?|简答题?|问答题?|名词解释|论述题?)(?:】|\])\s*(\d+\s*[.、．])/gm,'$2【$1】')
  .replace(/^([^\n]{6,60})\n(?=[一二三四五六七八九十]+、(?:填空|多项选择|单项选择|判断|简答|问答|名词解释|论述)题)/gm,(v,line)=>raw.indexOf(line)!==raw.lastIndexOf(line)?'':v)
 .replace(/[（(]\s*[（(]?\s*([A-N])(?:\s+\1)?\s*[）)](?:[）)])?(?=\s*[。.]?\s*(?:\n|$))/g,'（$1）')
 .replace(/[（(]\s*([A-N])\s*[。.]?[ \t]*\n(?=A[.、．])/g,'（$1）\n')
 .replace(/(^|\n)(\d+)[.．、]\s*([^\n]+?)\s+[Cc〈]\s+([A-E]{2,5})\s*[）)]\s*[。.]?(?=\n|$)/g,'$1$2. $3（$4）')
 .replace(/^(\d{1,3})[,，](?=\s*[^\d])/gm,'$1、')
 .replace(/^[ \t]*\d+\s*\/\s*\d+\s*$/gm,'')
 .replace(/(^|\s)[”=“](?=[A-N][.、．])/g,'$1')
 .replace(/(^|[\s])([a-n])(?=[.．、)）])/g,(_,sp,k)=>sp+k.toUpperCase())
 .replace(/([一-龥，。？）])([A-E])(?=[.．、][一-龥])/g,'$1\n$2')
 .replace(/(答案\s*[:：]\s*)([a-n]+)(?=\s|$)/g,(_,p,k)=>p+k.toUpperCase()).replace(/\r\n?/g,'\n')
 .replace(/[ \t　]+(?=[（(]?[A-N][.．、:：)）])/g,'\n')
 .replace(/(?:【|\[)?(?:参考答案|正确答案|标准答案|试题答案|答案解析|答案|解析|详解)(?:】|\]|[：:])/g,v=>'\n'+v)
  .replace(/(^|\n)(?:参考|标准|正确)?答案[:：]\s*(?=\d+\s*[.、．:：)）]\s*[A-N])/g,'\n答案汇总\n')
  .split('\n').map(clean);
 const lines=[],blankBefore=[];let gap=false;
 for(const text of rawLines){if(!text){gap=true;continue}lines.push(text);blankBefore.push(gap);gap=false}
 const questionNumber=/^(?:第\s*(\d+)\s*题[：:.、]?|[（(](\d+)[)）]|(\d+)\s*[.．、:：)）])\s*(.*)$/;
 function assign(no,answer){
   const item=batch.get(+no);
   if(item){
     item.raw+='\n答案表 '+no+'. '+answer;
     if(item.key&&item.key!==answer)item.extraKey=item.key;
     item.key=answer;
   }
 }
 const pairPattern=/(?:^|[\s,，;；])(\d+)\s*[.、．:：)）]?\s*([A-N]+|正确|错误|对|错|√|×)(?=$|[\s,，;；])/g;
 function subjectiveQuestion(){
   if(section)return isSubjective(section);
   if(!q)return false;
   if(isSubjective(q.type))return true;
   if(q.options.length)return false;
   return isSubjective(guessTypeFromStem(q.stem))&&(blankCount(q.stem)>0||!!q.answer||!!q.note);
 }
 function looksLikeQuestionSectionAfter(i){
   const m=(lines[i+1]||'').match(questionNumber);
   if(!m)return false;
   const body=m[4]||'';
   if(blankCount(body)||looksLikeQuestionText(body))return true;
   return /^(?:答|答案|参考答案|标准答案|解析|详解)[：:]?/.test(lines[i+2]||'');
 }
 function startsSummary(i,label){
   const next=lines[i+1]||'';
   if(/汇总|表|与解析|及解析|和解析/.test(label))return true;
   if(sectionTypeOf(next)){
     for(let j=i+2;j<Math.min(lines.length,i+16);j++){
       if(sectionTypeOf(lines[j]))continue;
       return !!lines[j].match(questionNumber);
     }
     return false;
   }
   const top=next.match(questionNumber);
   if(!top){
     if(!q||rows.length<2||!rows.every(r=>!r.answer))return false;
     const block=[];
     for(let j=i+1;j<lines.length&&!sectionTypeOf(lines[j]);j++)block.push(lines[j]);
     return block.length===rows.length;
   }
   if(!q)return true;
   if(q.answer||q.note)return true;
   const nums=[];
   for(let j=i+1;j<lines.length&&nums.length<50;j++){
     if(sectionTypeOf(lines[j]))break;
     const m=lines[j].match(questionNumber);
     if(m)nums.push(String(m[1]||m[2]||m[3]));
   }
   if(rows.length>1&&q&&!nums.includes(String(q.no)))return false;
   return nums.some(n=>rows.some(r=>String(r.no)===n));
 }
 function addSummaryEntry(no,text){
   const entry={no:String(no||''),groupType:summary.groupType||'',lines:[clean(text)]};
   summary.entries.push(entry);summary.current=entry;summaryPart='answer';
 }
 function appendSummary(text){
   if(!summary.current)return;
   summary.current.lines.push(text);
 }
 function isNewSubjectiveQuestion(no,body,style,i){
   if(!q)return true;
   const num=Number(no),prev=Number(q.no)||0,expected=prev+1;
   const sameStyle=!q.style||!style||q.style===style;
   const type=section||q.type||guessTypeFromStem(q.stem);
   if(num<=prev)return false;
   const prompt=looksLikeQuestionText(body),blanks=blankCount(body)>0;
   if(part==='stem'){
     if(num!==expected||!sameStyle)return false;
     if(type===types[3]&&blanks)return true;
     if(prompt)return true;
     if(blankBefore[i]&&(blanks||prompt||type===types[3]||type===types[5]||type===types[4]||type===types[6]))return true;
     return false;
   }
   if(type===types[5]&&num===expected&&sameStyle)return true;
   if(num===expected){
     if(prompt&&sameStyle)return true;
     if(type===types[3]&&blanks&&sameStyle)return true;
     if(blankBefore[i]&&sameStyle&&(prompt||blanks||type===types[5]))return true;
     return false;
   }
   return num>expected&&prompt&&sameStyle&&blankBefore[i];
 }
 for(let i=0;i<lines.length;i++){
   let t=lines[i];
   if(/^[-—_]{5,}$/.test(t))continue;
   const next=lines[i+1]||'';
   if(summary){
     const sumSub=t.match(/^(?:[一二三四五六七八九十]+[、.．]\s*)?(单项选择题?|单选题?|A\s*[1-4]\s*型题|B\s*1?\s*型题|多项选择题?|多选题?|X\s*型题|判断题?|填空题?|简答题?|问答题?|名词解释题?|论述题?)[^。\n]*(?:参考答案|答案要点|答案汇总|答案与解析)/i);
     if(sumSub){
       summary.groupType=sectionTypeOf(sumSub[1])||'';summary.current=null;summaryPart='answer';continue;
     }
     const group=sectionTypeOf(t);
     if(group){
       if(looksLikeQuestionSectionAfter(i)){
         summaries.push(summary);summary=null;
         section=group;q=null;part='stem';end=false;continue;
       }
       summary.groupType=group;summary.current=null;summaryPart='answer';continue;
     }
     const head=answerHeadingInfo(t);
     if(head){
       if(head.kind==='note'){
         if(summary.current){summary.current.lines.push(head.rest?'解析：'+head.rest:'解析：');summaryPart='note'}
       }else if(head.rest){
         appendSummary(head.rest);summaryPart='answer';
       }
       continue;
     }
     const ranges=[...t.matchAll(/(\d+)\s*[-~—至]\s*(\d+)\s*[:：]?\s*([A-N]+)/g)];
     if(ranges.length&&ranges.every(m=>+m[2]-m[1]+1===m[3].length)){
       for(const m of ranges)[...m[3]].forEach((letter,j)=>addSummaryEntry(+m[1]+j,letter));
       summary.current=null;continue;
     }
     const pairs=[...t.matchAll(pairPattern)];
     if(pairs.length>1){for(const m of pairs)addSummaryEntry(m[1],m[2]);summary.current=null;continue}
     const n=t.match(questionNumber);
     if(n){
       const no=n[1]||n[2]||n[3],body=n[4]||'';
       const lastNo=summary.entries.length?Number(summary.entries.at(-1).no):0;
       if(!summary.current||Number(no)===lastNo+1){addSummaryEntry(no,body);continue}
       appendSummary(t);continue;
     }
     if(summary.bare){
       const row=rows[summary.entries.length];
       if(row){const entry={no:String(row.no),groupType:summary.groupType||'',lines:[t]};summary.entries.push(entry);summary.current=entry;continue}
     }
     appendSummary(t);continue;
   }
   const inlineType=t.match(/^(\d+)\s*[.、．]\s*[【\[]\s*(单项选择题?|单选题?|多项选择题?|多选题?|不定项选择题?|判断题?|填空题?|简答题?|问答题?|名词解释题?|论述题?)\s*[】\]]\s*(.*)$/);
   if(inlineType){
     const type=sectionTypeOf(inlineType[2]);
     if(type){section=type;q=null;batch.clear();end=false;t=inlineType[1]+'. '+inlineType[3]}
   }
   if(/^[一-龥\s]{2,24}$/.test(t)&&!/(题|答案|汇总|表)$/.test(t)&&!/^(?:参考|标准|正确)?答案/.test(t)){
     if(/^[-—]{5,}$/.test(next)||Array.from(next.matchAll(pairPattern)).length>1)continue;
     if(/^1[.、．]/.test(next)){chapter=t;section='';q=null;end=false;batch.clear();continue}
   }
   if(/^[一-龥]{2,16}1[.．][A-N]\s+2[.．]/.test(t))t=t.replace(/^[一-龥]+/,'');
   const ranges=[...t.matchAll(/(\d+)\s*[-~—至]\s*(\d+)\s*[:：]?\s*([A-N]+)/g)];
   if(ranges.length&&ranges.every(m=>+m[2]-m[1]+1===m[3].length)){
     for(const m of ranges)[...m[3]].forEach((letter,j)=>assign(+m[1]+j,letter));
     end=true;continue;
   }
   if(/^(?:第[一二三四五六七八九十\d]+[章节篇]|专题[一二三四五六七八九十\d]+)/.test(t)&&t.length<75){chapter=t;section='';q=null;end=false;batch.clear();continue}
   const modeType=sectionTypeOf(t);
   if(modeType){section=modeType;q=null;end=false;continue}
   const heading=answerHeadingInfo(t);
   if(heading&&!heading.rest&&isSummaryLabel(heading.label)&&startsSummary(i,heading.label)){
     summary={entries:[],current:null,groupType:'',start:i,bare:!lines[i+1]?.match(questionNumber)&&!sectionTypeOf(lines[i+1]||'')};summaryPart='answer';continue;
   }
   const pairs=[...t.matchAll(pairPattern)];
   if(pairs.length>1||end&&pairs.length){for(const m of pairs)assign(m[1],m[2]);end=true;continue}
   if(end&&/^[A-N]{2,}$/.test(t)&&batch.size===t.length){[...t].forEach((v,i)=>assign(i+1,v));continue}
   if(end&&q&&!/^\d+[.、．]/.test(t)){q.answer=t;end=false;continue}
   const n=t.match(questionNumber);
   if(n){
     const no=n[1]||n[2]||n[3],body=n[4]||'',style=numberStyle(t);
     if(q&&subjectiveQuestion()){
       if(isNewSubjectiveQuestion(no,body,style,i)){begin(no,body,style);continue}
       q.raw+='\n'+t;line(t);continue;
     }
     if(/^\d+\.\d/.test(t)&&q&&+n[3]!==+q.no+1&&!/^[A-N][.．、]/.test(next)){line(t);continue}
     begin(no,body,style);continue;
   }
   if(q&&part==='answer'&&q.answer&&/^A[.、．:：]/.test(next)&&!subjectiveQuestion()){begin(String(rows.length+1),t);continue}
   if(!q){if(section||lines.length===1||/^[AＡ][.、．:：]/.test(next))begin(String(rows.length+1),t);continue}
   q.raw+='\n'+t;
   if(part==='stem'&&/^[A-N]$/.test(t)&&/^A[.、．:：]/.test(next)&&!subjectiveQuestion()){q.answer=t;continue}
   line(t)
 }
 if(summary){summaries.push(summary);summary=null}
 function applySummaryEntry(target,entry){
   const {answer:rawAnswer,note:rawNote}=splitSummaryEntry(entry.lines);
   const answer=clean(rawAnswer),note=clean(rawNote);
   target.raw=(target.raw||'')+'\n答案表 '+entry.no+'. '+entry.lines.join('\n');
   if(target.options.length){
     let value=normalize(answer);
     if(/^[A-N](?:[\s,，、;；]*[A-N])*$/.test(value))value=[...new Set(value.replace(/[^A-N]/g,''))].sort().join('');
     else value=matchAnswer(value,target.options)||value;
     if(!value)return;
     if(target.answer&&sameText(target.answer)!==sameText(value)){
       addCheck(target,'原文答案冲突，请核对');
       target.note='原文答案冲突 '+target.answer+' / '+value+'\n'+[note,target.note].filter(Boolean).join('\n');
     }else{
       target.answer=value;
       if(note)target.note=[target.note,note].filter(Boolean).join('\n');
     }
   }else{
     if(!answer&&!note)return;
     if(target.answer&&answer&&sameText(target.answer)!==sameText(answer)){
       addCheck(target,'原文答案冲突，请核对');
       target.note='原文答案冲突 '+target.answer+' / '+answer+'\n'+[note,target.note].filter(Boolean).join('\n');
     }else if(!target.answer&&answer)target.answer=answer;
     if(note)target.note=[target.note,note].filter(Boolean).join('\n');
   }
 }
 function assignSummaryEntries(){
   const used=new Set();
   for(const block of summaries){
     for(const entry of block.entries){
       if(!entry.no)continue;
       const group=entry.groupType||'';
       const pool=rows.filter(r=>!used.has(r)&&(!group||((r.type||inferQuestionType(r))===group)));
       let target=pool.find(r=>String(r.no)===String(entry.no));
       if(!target)target=pool[0];
       if(!target){
         if(rows.length)addCheck(rows.at(-1),`文末答案 ${entry.no} 未匹配，请核对`);
         continue;
       }
       used.add(target);
       applySummaryEntry(target,entry);
     }
   }
 }
 assignSummaryEntries();
 if(!rows.length&&lines.length&&lines.length<100&&lines.some(v=>/^(?:[A-N][.．、]|答案[:：])/.test(v))){
   begin('1',lines[0]);lines.slice(1).forEach(line)
 }
 for(const r of rows){
   const styled=[];
   r.options=r.options.map((v,k)=>{
     if(v.includes('⟪标⟫'))styled.push(letters[k]);
     return v.replace(/⟪标⟫/g,'');
   });
   for(const k of ['answer','note','stem'])r[k]=r[k].replace(/⟪标⟫/g,'');
   const tag=r.stem.match(/^[【\[](单选题?|多选题?|判断题?|填空题?|简答题?|问答题?|名词解释|论述题?)[】\]]/);
   if(tag){r.type=tag[1]==='名词解释'?tag[1]:tag[1].replace(/题?$/,'题');r.stem=r.stem.slice(tag[0].length).trim()}
   if(r.type===types[1]&&r.options.length)r.stem=r.stem.replace(/([^（(\s])\s+([A-N]{2,6})\s*[)）]([.。]?)$/,'$1（$2）$3');
   if(r.options.length)r.stem=r.stem.replace(/(_+)([a-n])(?=_+)/g,(_,p,c)=>p+c.toUpperCase());
   if(r.options.length&&/^[A-N]$/.test(r.key||'')){
     r.stem=r.stem.replace(new RegExp('([一-龥])\\s+'+r.key+'(?=的[一-龥]|可能|属于|导致|引起)'),'$1（　）');
   }
   const choiceish=r.options.length>0||r.type===types[2];
   let embedded=choiceish&&(
     (r.options.length&&r.stem.match(/_+\s*([A-N]+)(?![a-zA-Z0-9])\s*_*|(?:^|[^A-Za-z])([A-N])_{2,}/))||
     (r.options.length&&r.stem.match(/(?:[。！？\s]|^)\s*([A-N])\s*[。.]?$/))||
     r.stem.match(/[（(]\s*([A-N]|正确|错误|√|×|对|错)\s*[)）]/)||
     (r.options.length&&r.stem.match(/[（(]\s*([A-N]{2,8})\s*[)）]\s*[。？]?\s*$/)));
   if(embedded&&/^[（(]/.test(embedded[0])&&/^[A-N]+$/.test(embedded[1])){
     const prefix=r.stem.slice(0,embedded.index);
     const key=embedded[1];
     if(/(?:维生素|因子|蛋白|血型|抗体|辅酶|vitamin|factor)\s*$/i.test(prefix)||
        (/^(?:ACE|DNA|ADH|HLA|BUN|LDH|GABA|IgE|HCG|ECG|EEG|GFR)$/.test(key)&&!(/多选|不定项|多项选择/.test(prefix)||r.type===types[1]))||
        !r.options.length||[...key].some(c=>!r.options[letters.indexOf(c)]))embedded=null;
   }
   const inline=embedded&&(embedded[1]||embedded[2]);
   if(embedded)r.stem=r.stem.replace(embedded[0],embedded[2]?embedded[0].replace(/[A-N]_+$/,'______'):embedded[0].includes('_')?'______':'（　）');
   else if(r.options.length&&/^[A-N]$/.test(r.key||''))r.stem=r.stem.replace(new RegExp('([为是指]|\\s)'+r.key+'\\s*[。.]?$'),'$1（　）');
   const mark=styled.length<r.options.length?styled.join(''):'';
   if(mark&&!r.answer&&!inline&&!r.key)r.check='Word 格式标记';
   const candidates=[r.answer,inline,r.key,r.extraKey,mark].filter(Boolean).map(v=>{
     let value=normalize(v);
     if(r.options.length&&/^[a-hA-H](?:[\s,，、;；]*[a-hA-H])*$/.test(value))value=value.toUpperCase();
     if(!r.options.length)return value;
     if(/^[A-N]+[.．、:：]\s*/.test(value)&&value.length>2){
       const m=value.match(/^([A-N]+)[.．、:：]\s*(.+)$/);
       if(m&&matchAnswer(m[2],r.options)===m[1])return m[1];
     }
     if(/^[A-N](?:[\s,，、;；]*[A-N])*$/.test(value))return [...new Set(value.replace(/[^A-N]/g,''))].sort().join('');
     return matchAnswer(value,r.options)||value;
   });
   const answers=[...new Set(candidates)];
   delete r.extraKey;
   if(answers.length>1){
     r.note='原文答案冲突，请核对：'+answers.join(' / ')+'\n'+r.note;r.answer='';
   }else r.answer=answers[0]||'';
   delete r.key;
   if(/^[A-N](?:[\s,，、;；]+[A-N])+$/.test(r.answer))r.answer=r.answer.replace(/[\s,，、;；]/g,'');
   const split=r.answer.match(/^([A-N]+|正确|错误|对|错|√|×)[。．.，,\s]+(.+)$/s);
   if(split&&!r.note&&(r.options.length||r.type==='判断题')){r.answer=split[1];r.note=split[2]}
   const inferred=!r.type;
   if(inferred)r.type=inferQuestionType(r);
   if(r.type==='判断题'&&r.options.length===2&&/^(错|错误|否)/.test(r.options[0])){
     if(/^[AB]$/.test(r.answer))r.answer=r.answer==='A'?'错':'对';
     r.options=[];
   }
   r.answer=clean(r.answer);r.note=clean(r.note);
   settleQuestion(r,inferred);
   delete r.style;
 }
 return auditRows(rows);
}
function isWeChatUrl(url){
 return /(?:^|\/\/)mp\.weixin\.qq\.com(?:\/|$)/i.test(String(url||''));
}
function normalizeImportUrl(raw){
 let s=String(raw||'').trim();
 const found=s.match(/https?:\/\/[^\s<>"'）)】\]]+/i);
 if(found)s=found[0];
 else if(/^mp\.weixin\.qq\.com\//i.test(s))s='https://'+s;
 s=s.replace(/[.,;，。；]+$/,'');
 if(/^http:\/\/mp\.weixin\.qq\.com\//i.test(s))s='https://'+s.slice(7);
 return s;
}
function extractPictureListUrls(html){
 const urls=[],seen=new Set();
 const block=html.match(/picture_page_info_list\s*=\s*\[([\s\S]*?)\]\.slice\(/i)||html.match(/picture_page_info_list\s*=\s*\[([\s\S]*?)\]\s*;/i);
 if(!block)return urls;
 for(const m of block[1].matchAll(/cdn_url\s*:\s*(?:JsDecode\()?\s*['"]([^'"]+)['"]/gi)){
   let u=m[1].replace(/\\x26/gi,'&').replace(/\\\//g,'/').replace(/&amp;/g,'&');
   if(/^http:\/\/mmbiz\.qpic\.cn\//i.test(u))u='https://'+u.slice(7);
   if(/^https:\/\/mmbiz\.qpic\.cn\//i.test(u)&&!seen.has(u)){seen.add(u);urls.push(u)}
 }
 return urls;
}
function isChoiceAnswerLine(s){
 return /^答案[：:]\s*([A-E](?:[\s,，、]*[A-E])*)\s*$/i.test(s);
}
function normalizeWeChatText(text){
 const noise=/^(?:——\s*祝你考试顺利\s*——|预览时标签不可点|微信扫一扫|关注该公众号|使用小程序|轻点两下取消赞|轻点两下取消推荐|选择一项[：:]?|（部分题目存在图片缺失[^）]*）)$/;
 let rawLines=text.replace(/\r\n?/g,'\n').split('\n').map(s=>s.replace(/\u00a0/g,' ').trim());
 const compact=[];let prevBlank=false;
 for(const s of rawLines){
   if(!s){if(!prevBlank&&compact.length){compact.push('');prevBlank=true}continue}
   if(noise.test(s))continue;
   compact.push(s);prevBlank=false;
 }
 let lines=compact;
 lines=lines.map(s=>s?s.replace(/^试题答案\s*[:：]\s*/,'答案：').replace(/^[1-9]\s*[.、．]\s*([A-N]\s*[.、．:：)）])/,'$1').replace(/^([A-E])\s+(?=\S)/,'$1. ').replace(/^([A-E])([一-龥])/,(_,k,ch)=>k+'. '+ch):'');
 // Drop standalone answer-section divider headers directly above "答案汇总" (e.g. "参考答案" + "客观题（第 1-70 题）")
 for(let i=lines.length-1;i>=1;i--){
   if(lines[i]==='答案汇总'){
     let j=i-1;
     while(j>=0&&(!lines[j]||/^(?:参考答案|标准答案|客观题|选择题)(?:[（(][^）)]*[）)])?\s*$/.test(lines[j]))){
       lines.splice(j,1);j--;i--;
     }
   }
 }
 // Fix false-positive letter-dot when a normal English sentence starts with "A " or "I ".
 const nonBlank=(idx,dir)=>{for(let j=idx+dir;j>=0&&j<lines.length;j+=dir)if(lines[j])return lines[j];return ''};
 lines=lines.map((s,i)=>{
   const m=s.match(/^([A-E])\. ([a-z].*)$/);
   if(!m)return s;
   const prev=nonBlank(i,-1),next=nonBlank(i,1);
   const nearOpt=/^[A-E][.．、]/.test(prev)||/^[A-E][.．、]/.test(next);
   return nearOpt?s:(m[1]+' '+m[2]);
 });
 // Auto-label 4-5 unlabelled option lines directly before "答案：A-E"
 for(let i=0;i<lines.length;i++){
   if(!isChoiceAnswerLine(lines[i]))continue;
   const prevIdx=[];
   for(let j=i-1;j>=0&&prevIdx.length<6;j--)if(lines[j])prevIdx.unshift(j);
   if(prevIdx.length>=2&&/^[A-E][.．、:：)）]/.test(lines[prevIdx.at(-1)]))continue;
   for(const count of [5,4]){
     if(prevIdx.length<=count)continue;
     const idxs=prevIdx.slice(prevIdx.length-count);
     const stemIdx=prevIdx[prevIdx.length-count-1];
     const slice=idxs.map(k=>lines[k]);
     const stem=lines[stemIdx]||'';
     if(slice.every(v=>v.length>=1&&v.length<=48&&!/^(?:答案|解析|第|[一二三四五六七八九十]+[、.．]|\d+[.、．]|[A-E][.．、]|\[图\d+\])/.test(v)&&!sectionTypeOf(v)&&!/[？?]\s*$/.test(v))&&
        stem.length>=4&&!/^(?:答案|解析)/.test(stem)&&!sectionTypeOf(stem)&&(/[？?：:(（)）]\s*$/.test(stem)||stem.length>12)){
       for(let k=0;k<count;k++)lines[idxs[k]]=letters[k]+'. '+slice[k];
       break;
     }
   }
 }
 // Auto-number unnumbered question blocks separated by "答案：" (e.g. WX_3, WX_4)
 const ansCount=lines.filter(l=>/^答案[：:]/.test(l)).length;
 const numberedCount=lines.filter(l=>/^\d+\s*[.、．)）]/.test(l)).length;
 if(ansCount>=3&&numberedCount<ansCount*0.35){
   const out=[];let qNo=0,needStart=true;
   const isChapterHeading=l=>/^[一二三四五六七八九十]+[、.．]\s*(?:\d{2,4}|.*(?:期末|考试|测验|真题|试卷|卷))/.test(l)&&!sectionTypeOf(l);
   for(let i=0;i<lines.length;i++){
     const l=lines[i];
     if(!l){out.push(l);continue}
     if(isChapterHeading(l)||sectionTypeOf(l)){out.push(l);needStart=true;continue}
     if(/^答案[：:]/.test(l)){
       out.push(l);
       const next=nonBlank(i,1),next2=nonBlank(lines.indexOf(next,i+1),1);
       const lookahead=lines.slice(i+1,i+12).filter(Boolean).slice(0,8);
       needStart=!next||isChapterHeading(next)||!!sectionTypeOf(next)||/^[A-E][.．、]/.test(next2)||
         (!/^(?:答案|解析)/.test(next)&&lookahead.some(v=>/^答案[：:]/.test(v)));
       continue;
     }
     if(needStart&&!/^(?:\d+\s*[.、．)）]|[A-E][.．、]|解析[：:]|\[图\d+\])/.test(l)){
       out.push((++qNo)+'. '+l);needStart=false;
     }else{
       out.push(l);
     }
   }
   lines=out;
 }
 return lines.join('\n');
}
function extractWebPage(html,sourceUrl=''){
 const raw=String(html||'');
 if(!/<(?:html|body|p|div|li|br|article|section)\b/i.test(raw)){
   return {title:'',text:raw,imageUrls:{},isWeChat:isWeChatUrl(sourceUrl),needsCapture:false};
 }
 const isWeChat=isWeChatUrl(sourceUrl)||/id=["']js_content["']|var\s+msg_title\s*=|wappoc_appmsgcaptcha|rich_media_content/i.test(raw);
 const tpl=document.createElement('template');tpl.innerHTML=raw;
 const container=tpl.content;
 const titleEl=container.querySelector('#activity-name')||container.querySelector('h1.rich_media_title');
 let title=clean(titleEl?.textContent||'');
 if(!title){
   const og=container.querySelector('meta[property="og:title"]')?.getAttribute('content');
   title=clean(og||'');
 }
 if(!title){
   const mt=raw.match(/var\s+msg_title\s*=\s*['"]([^'"]+)['"]/i);
   if(mt)title=clean(mt[1].replace(/\\x26/gi,'&').replace(/&amp;/g,'&'));
 }
 if(!title)title=clean(container.querySelector('title')?.textContent||'');

 const jsContent=container.querySelector('#js_content');
 const root=jsContent||container.querySelector('article,main')||container;
 const captchaHit=/wappoc_appmsgcaptcha|环境异常|访问过于频繁|请在微信客户端打开链接/i.test(raw);

 // Unwrap text inside SVG <foreignObject> before removing decorative SVGs
 root.querySelectorAll('svg').forEach(svg=>{
   const kept=[];
   svg.querySelectorAll('foreignObject').forEach(fo=>{
     const t=fo.innerHTML.trim();
     if(t)kept.push(t);
   });
   if(kept.length){
     const div=document.createElement('div');
     div.innerHTML=kept.join('\n');
     svg.replaceWith(div);
   }else{
     svg.remove();
   }
 });

 root.querySelectorAll('input,textarea').forEach(e=>{
   const kind=(e.getAttribute('type')||'text').toLowerCase();
   if(e.localName==='input'&&!['text','search','number','tel','email','url',''].includes(kind)){e.remove();return}
   e.replaceWith('____');
 });
 root.querySelectorAll('u').forEach(e=>{if(!e.textContent.trim())e.replaceWith('____')});
 root.querySelectorAll('script,style,noscript,iframe,nav,footer,select,button,template,object,.qr_code_pc,.js_qrcode_img,.rich_media_meta_list,.weui-dialog,[hidden],[aria-hidden="true"]').forEach(e=>e.remove());

 // Handle tables: remove exam-cover metadata tables; convert answer-key tables to 答案汇总
 root.querySelectorAll('table').forEach(tbl=>{
   const rows=[...tbl.querySelectorAll('tr')].map(tr=>[...tr.querySelectorAll('th,td')].map(td=>clean(td.textContent))).filter(r=>r.some(Boolean));
   if(!rows.length)return;
   const flat=rows.flat().join(' ');
   if(/题型/.test(flat)&&/(?:题量|满分|分值|合计|总分)/.test(flat)&&!/答案/.test(flat)){
     tbl.remove();return;
   }
   const pairs=[];
   let pairHits=0,pairSlots=0;
   const isAns=v=>/^[A-N](?:[\s,，、;；]*[A-N])*$|^(?:正确|错误|对|错|√|×|T|F)$/i.test(v);
   for(const r of rows){
     if(r.some(c=>/^题号$/.test(c))&&r.some(c=>/答案/.test(c)))continue;
     for(let c=0;c+1<r.length;c+=2){
       const no=r[c],ans=r[c+1];
       if(!no&&!ans)continue;
       pairSlots++;
       if(/^\d{1,4}$/.test(no)&&isAns(ans)){pairHits++;pairs.push([Number(no),ans.replace(/\s+/g,'')])}
     }
   }
   if(pairs.length>=3&&pairHits>=pairSlots*0.5){
     pairs.sort((a,b)=>a[0]-b[0]);
     const div=document.createElement('div');
     div.textContent='\n答案汇总\n'+pairs.map(([no,ans])=>no+'. '+ans).join('\n')+'\n';
     tbl.replaceWith(div);
   }
 });

 // Mark red/highlighted choice option clues in WeChat articles (like Word ⟪标⟫)
 if(isWeChat){
   root.querySelectorAll('span,strong,b,font,p,section').forEach(el=>{
     const st=el.getAttribute('style')||'';
     const isRed=/color\s*:\s*(?:#(?:ff0000|e60000|c00000|d92142|f00)\b|rgb\(\s*(?:2[0-5]\d|19\d)\s*,\s*[0-5]?\d\s*,\s*[0-5]?\d\s*\)|red\b)/i.test(st);
     if(!isRed)return;
     const t=clean(el.textContent);
     if(t&&/^[A-N]\s*[.．、)）]\s*\S/.test(t)&&!el.querySelector('span[style*="color"]'))el.append('⟪标⟫');
   });
 }

 // Extract content images (data-src / src) into [图n] placeholders
 const imageUrls={};
 let imgCount=0;
 if(isWeChat){
   root.querySelectorAll('img').forEach(img=>{
     let src=clean(img.getAttribute('data-src')||img.getAttribute('src')||'');
     if(/^http:\/\/mmbiz\.qpic\.cn\//i.test(src))src='https://'+src.slice(7);
     if(!/^https:\/\//i.test(src)||/qlogo\.cn|qrcode|wx_fmt=svg/i.test(src)){img.remove();return}
     const w=Number(img.getAttribute('data-w')||img.getAttribute('width')||0);
     const ratio=Number(img.getAttribute('data-ratio')||0);
     if((w>0&&w<60)||(/wx_fmt=gif/i.test(src)&&(ratio>5||(ratio>0&&ratio<0.15)))){img.remove();return}
     if(imgCount>=80){img.remove();return}
     const tag='[图'+(++imgCount)+']';
     imageUrls[tag]=src;
     img.replaceWith('\n'+tag+'\n');
   });
 }

 root.querySelectorAll('ol').forEach(list=>{
   const style=list.getAttribute('style')||'';
   const alpha=list.type?.toLowerCase()==='a'||/list-style-type\s*:\s*(?:upper|lower)-(?:alpha|latin)/i.test(style)||!!list.parentElement?.closest('li');
   let i=Number(list.getAttribute('start'))||1;
   for(const item of list.children){
     if(item.localName!=='li')continue;
     if(!/^\s*(?:[A-N]|\d+)[.、．:：]/.test(item.textContent))item.prepend((alpha?letters[i-1]||i:i)+'. ');
     item.before(alpha?'\n':'\n\n');i++;
   }
 });
 root.querySelectorAll('p,br,li,div,h1,h2,h3,h4,td,tr,section,label,legend').forEach(e=>e.after('\n'));
 let text=root.textContent.replace(/\u00a0/g,' ');

 // Handle WeChat picture-post (小绿书) when #js_content is empty
 if(isWeChat&&clean(text).length<30&&imgCount===0){
   const pics=extractPictureListUrls(raw);
   if(pics.length){
     const tags=[];
     for(const u of pics.slice(0,80)){
       const tag='[图'+(++imgCount)+']';
       imageUrls[tag]=u;tags.push(tag);
     }
     text=(clean(text)?clean(text)+'\n':'')+tags.join('\n');
   }
 }

 const needsCapture=isWeChat&&((!jsContent&&imgCount===0)||(captchaHit&&clean(text).length<80&&imgCount===0));
 if(isWeChat&&!needsCapture)text=normalizeWeChatText(text);
 return {title,text,imageUrls,isWeChat,needsCapture};
}
function pageText(text){
 return extractWebPage(text).text;
}
async function docx(file){
 const zip=await JSZip.loadAsync(file), media={};let size=0;
 async function read(path,kind='string'){
   const entry=zip.file(path);
   if(!entry|| (size+=entry._data.uncompressedSize)>Math.min(256*1024*1024,Math.max(32*1024*1024,(navigator.deviceMemory||4)*16*1024*1024)))throw Error('文档解压后超过当前设备的处理范围，请分卷导入。');
   return entry.async(kind)
 }
 const xml=async p=>new DOMParser().parseFromString(await read(p),'application/xml');
 const doc=await xml('word/document.xml'), rels={},runs={},styles={};
 const all=(node,name)=>Array.from(node.getElementsByTagNameNS('*',name));
 const val=(e)=>e?.getAttribute('w:val');
 const mathNamespace='http://schemas.openxmlformats.org/officeDocument/2006/math';
 function formula(node){
   const children=[...node.children],part=name=>{const el=children.find(c=>c.localName===name);return el?formula(el):''};
   switch(node.localName){
     case 't':return node.textContent;
     case 'f':return '('+part('num')+')/('+part('den')+')';
     case 'sSup':return part('e')+'^('+part('sup')+')';
     case 'sSub':return part('e')+'_('+part('sub')+')';
     case 'sSubSup':return part('e')+'_('+part('sub')+')^('+part('sup')+')';
     case 'rad':return (part('deg')?part('deg')+'次':'')+'√('+part('e')+')';
     default:return children.filter(c=>!c.localName.endsWith('Pr')).map(formula).join('');
   }
 }
 if(zip.file('word/_rels/document.xml.rels'))for(const e of all(await xml('word/_rels/document.xml.rels'),'Relationship'))rels[e.getAttribute('Id')]=e.getAttribute('Target');
 if(zip.file('word/numbering.xml')){
   const nums=await xml('word/numbering.xml');
   for(const n of all(nums,'num')){
     const id=val(all(n,'abstractNumId')[0]);
     const group=all(nums,'abstractNum').find(e=>e.getAttribute('w:abstractNumId')===id);
     if(group)styles[n.getAttribute('w:numId')]=all(group,'lvl').map(e=>val(all(e,'numFmt')[0]));
   }
 }
 const out=[],table=new Map();
 for(const tbl of all(doc,'tbl')){
   let cols,nums,seq=0;
   for(const row of all(tbl,'tr')){
     const cells=all(row,'tc').map(td=>all(td,'t').map(t=>t.textContent).join('').trim());
     const ps=all(row,'p');
     if(!ps.length||all(row,'blip').length)continue;
     const first=cells[0],body=cells.slice(1);
     let line;
     if(cells.includes('题干')&&cells.includes('答案')){cols=cells;line=''}
     else if(cols){
       const num=cells[cols.indexOf('题号')]||String(++seq);
       line=num+'. '+cells[cols.indexOf('题干')];
       cols.forEach((key,i)=>{
         if(!cells[i])return;
         if(/^(?:选项)?[A-N]$/.test(key))line+='\n'+key.slice(-1)+'. '+cells[i];
         if(/^(答案|解析)$/.test(key))line+='\n'+key+'：'+cells[i];
       });
     }else if(first==='题号'&&body.every(n=>/^\d+$/.test(n))){nums=body;line=''}
     else if(nums&&/^(参考)?答案$/.test(first)&&body.length===nums.length){
       line='答案汇总\n'+body.map((v,k)=>nums[k]+'. '+v.trim()).join('\n');
     }
     if(line!==undefined)ps.forEach((p,i)=>table.set(p,i?'':line));
   }
 }
 for(const p of all(doc,'p')){
   if(table.has(p)){if(table.get(p))out.push(table.get(p));continue}
   let s='';
   const num=val(all(p,'numId')[0]),level=val(all(p,'ilvl')[0])||0;
   const kind=styles[num]?.[level];
   if(num&&num!=='0'&&(!kind||/decimal|Letter/.test(kind))){
     const k=num+'-'+level;const count=runs[k]=(runs[k]||0)+1;
     s=(kind?.includes('Letter')?letters[count-1]:count)+'. ';
   }
   for(const e of all(p,'*')){
     if(e.namespaceURI===mathNamespace){
       if(e.localName==='oMath')s+=formula(e);
       continue;
     }
     if(e.localName==='r'){
       const u=all(e,'u')[0];
       if(u&&!['none','false','0'].includes(val(u)||'single')){
         const txt=all(e,'t').map(t=>t.textContent).join('');
         if(!txt.trim()&&!all(e,'drawing').length&&!all(e,'pict').length&&!all(e,'object').length&&!/_{2,}$/.test(s))s+='____';
       }
     }
     if(e.localName==='t'){
       const run=e.parentNode,style=k=>all(run,k)[0];
       const marked=/^(FF0000|C00000|E60000)$/i.test(val(style('color'))||'')||
         ['highlight','b','u'].some(k=>style(k)&&!['none','false','0'].includes(val(style(k))));
       const v=e.textContent;
       const underline=style('u');
       if(underline&&!['none','false','0'].includes(val(underline)||'single')&&!v.trim())continue;
       s+=v;
       if(marked&&v.trim()&&!/^[A-N]$/.test(v)&&/(^|\s)[A-N]\s*[.．、)）]/.test(s)&&!/\s[B-N][.．、)）].*\s[C-N][.．、)）]/.test(v))s+='⟪标⟫';
     }
     if(e.localName==='br')s+='\n';
     if(e.localName==='tab')s+=' ';
     if(['blip','imagedata'].includes(e.localName)){
       const path=rels[e.getAttribute('r:embed')||e.getAttribute('r:id')];
       if(!/^media\/[^/]+\.(png|jpe?g|gif|webp)$/i.test(path))continue;
       const id='[图'+(Object.keys(media).length+1)+']';
       media[id]='data:image/'+path.split('.').pop().toLowerCase().replace(/^jpg$/,'jpeg')+';base64,'+await read('word/'+path,'base64');
       s+=id;
     }
   }
   if(s.trim())out.push(s)
 }
 return {text:out.join('\n'),media};
}

'use strict';
// Same 61 context features and embedding + tanh classifier as segmenter/train.py.
const boundaries=(()=>{
 const encoder=new TextEncoder();
 const table=Uint32Array.from({length:256},(_,n)=>{
   for(let j=0;j<8;j++)n=n&1?0xedb88320^(n>>>1):n>>>1;
   return n;
 });
 function hash(s){
   let v=-1;
   for(const c of encoder.encode(s))v=table[(v^c)&255]^(v>>>8);
   return (~v)&32767;
 }
 let weights;
 async function load(){
   if(weights)return weights;
   const response=await fetch('/import/boundaries.bin');
   if(!response.ok)throw Error('分题模型加载失败');
   const data=new Float32Array(await response.arrayBuffer());
   if(data.length!==32768*48+48+240+5)throw Error('分题模型不完整');
   weights=data;
   return data;
 }
 function probability(text,match,data){
   const token=match[0],a=match.index,b=a+token.length;
   const left=text.slice(Math.max(0,a-12),a).padStart(12,'^');
   const right=text.slice(b,b+12).padEnd(12,'$');
   const seq=left+right,features=seq.split('');
   for(let j=0;j<23;j++)features.push(seq.slice(j,j+2));
   const labels=s=>s.replace(/[^A-Ha-h]/g,'');
   features.push(token,token[0],token.slice(-1),token.replace(/\d/g,'0'),
     labels(text.slice(Math.max(0,a-45),a)).slice(-2),labels(text.slice(b,b+45)).slice(0,2));
   for(const c of [left[11],right[0],right.trimStart().slice(0,1)]){
     features.push(/[一-龥]/.test(c)?'han':/[A-Za-z]/.test(c)?'alpha':/\d/.test(c)?'num':c);
   }
   for(const flag of [/^\d/.test(token),/^\d/.test(right),token.startsWith('第'),/^\s*[一-龥]/.test(right),/\s$/.test(left)])
     features.push(flag?'True':'False');
   const base=32768*48;
   const h=data.slice(base,base+48),scores=data.slice(-5);
   features.forEach((v,i)=>{
     const index=48*hash(i+'/'+v);
     for(let j=0;j<48;j++)h[j]+=data[index+j];
   });
   for(let j=0;j<48;j++){
     const value=Math.tanh(h[j]);
     for(let k=0;k<5;k++)scores[k]+=value*data[base+48+j*5+k];
   }
   const mx=Math.max(...scores),exps=scores.map(v=>Math.exp(v-mx)),sum=exps.reduce((a,b)=>a+b,0);
   return exps.map(v=>v/sum);
 }
 async function split(text){
   if(/得分/.test(text)&&/正确答案/.test(text))return text;
   const parts=[];
   let last=0,work=0,previous=0;
   let data;
   for(const m of text.matchAll(/第\d{1,3}题|\d{1,3}[.、．)](?!\d)/g)){
     const number=Number(m[0].match(/\d+/)[0]);
     const context=text.slice(Math.max(last,m.index-260),m.index);
     if(!context||/(?:^|\n)[ \t]*$/.test(context)){
       previous=number;
       continue;
     }
     if(!/[B-H][.、．)）:：]|[?？。]|答案[：:]|(?:^|\s)[B-H][ \t]+\S/.test(context))continue;
     const next=text.slice(m.index+m[0].length,m.index+m[0].length+240);
     if(!/[AＡ][.、．)）:：\s]|[？?]/.test(next)||/^\s*[A-N]+(?:\s*(?:\n|$|\d+[.、．)]|第\d+题))/.test(next))continue;
     if((/^\d/.test(m[0])&&/\d$/.test(context))||/(?:答案|解析)[：:]\s*$/.test(context))continue;
     if(!data)data=await load();
     const confidence=probability(text,m,data)[1];
     const sequential=number===previous+1&&(/[B-H][.．、)）]|答案[：:]|(?:^|\s)[B-H][ \t]+\S/.test(context));
     if(confidence>(sequential ? .55 : .90)){
       parts.push(text.slice(last,m.index));
       last=m.index;
       previous=number;
     }
     if(++work%80===0)await new Promise(resolve=>setTimeout(resolve,0));
   }
   parts.push(text.slice(last));
   return parts.join('\n');
 }
 async function classify(text){
   const data=await load(),result=[];
   for(const match of text.matchAll(/第\d{1,3}题|\d{1,3}[.、．)]|[A-Ha-h][.、．)）:：·]?|答案[：:]|解析[：:]/g)){
     const scores=probability(text,match,data);
     result.push({text:match[0],index:match.index,scores});
   }
   return result;
 }
 return {split,classify};
})();

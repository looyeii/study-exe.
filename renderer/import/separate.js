'use strict';
// Candidate features shared by the trainer and the offline importer.
function labelFeatures(s){
 const hits=[...s.matchAll(/[（(【\[]?([A-Ha-h])(?:[.．、:：)）】\]·]|(?=\s|[一-龥]))/g)];
 return hits.map((m,j)=>{
   const start=m.index,end=start+m[0].length,k=m[1].toUpperCase().charCodeAt(0)-65;
   const left=s.slice(0,start),right=s.slice(end),prev=hits[j-1],next=hits[j+1];
   const before=prev&&prev[1].toUpperCase().charCodeAt(0)===64+k;
   const after=next&&next[1].toUpperCase().charCodeAt(0)===66+k;
   const features=[1,!start||/\s$/.test(left),!right.trim(),/^\s/.test(right),
     /[?？:：。；）)]$/.test(left),/[a-zA-Z]$/.test(left),/[a-zA-Z]/.test(right[0]||''),
     /[.．、:：)）】\]·]$/.test(m[0]),m[0].length>2,!!before,!!after,k===0,
     /(?:维生素|蛋白|因子|血型|免疫球蛋白|辅酶|抗体|抗原|答案[:：]?)\s*$/.test(left),
     /^(?:型|组|期|类|相|区|和|或|与|细胞|受体|抗原|抗体|因子|凝集原|亚基|链)/.test(right),/^[a-z]$/.test(m[1]),
     !!next&&next.index-end<2,!!prev&&start-prev.index<3];
   return {start,end,k,features:features.map(Number)};
 });
}
// Accept only a complete ordered run, never a lone letter in a medical term.
function orderedOptions(s){
 const hits=[...s.matchAll(/([A-Ha-h])([.．、)）])(?=\s*[^.\d\s]|\s*\d)/g)];
 const starts=hits.filter(h=>h[1].toLowerCase()==='a');
 if(starts.length===1){
   const first=starts[0],run=hits.slice(hits.indexOf(first)).filter(h=>h[2]===first[2]&&/[A-H]/.test(h[1])===/[A-H]/.test(first[1]));
   if(run.length>=3&&run.every((h,i)=>h[1].charCodeAt(0)===first[1].charCodeAt(0)+i&&h[2]===first[2])&&
      !/(?:答案|解析)[：:]/.test(s.slice(0,first.index))&&
      (first.index===0||/[\s?？:：。.)）]$/.test(s.slice(0,first.index))||
       (run.length>=4&&run.every(h=>/[a-z]/i.test(s[h.index+2]))))){
     for(const h of run.reverse())s=s.slice(0,h.index).trimEnd()+'\n'+h[1].toUpperCase()+'. '+s.slice(h.index+2).trimStart();
     return s;
   }
 }
 // Missing punctuation in OCR. Require four consecutive whitespace-delimited labels.
 const bare=[...s.matchAll(/(?<=\s)([a-hA-H])(?=[一-龥A-Za-z0-9])/g)];
 for(let i=0;i+3<bare.length;i++){
   const first=bare[i][1];
   if(!/[Aa]/.test(first))continue;
   const run=[];
   for(const h of bare.slice(i,i+8)){
     if(h[1].charCodeAt(0)!==first.charCodeAt(0)+run.length)break;
     run.push(h);
   }
   if(run.length<4||!/[一-龥]/.test(s)||run.some(h=>/(?:维生素|蛋白|因子|血型|抗体)\s*$/.test(s.slice(Math.max(0,h.index-6),h.index))))continue;
   for(const h of run.reverse())s=s.slice(0,h.index).trimEnd()+'\n'+h[1].toUpperCase()+'. '+s.slice(h.index+1);
   return s;
 }
 return null;
}
function offlineLabels(raw){
 if(/(?:得分|标记试题)/.test(raw)&&/正确答案/.test(raw))return raw;
 // Keep end-of-stem keys attached before the label detector sees them.
 raw=raw.replace(/[ \t]*[（(][ \t]*([a-hA-H](?:[ \t,，、]*[a-hA-H]){0,7})[ \t]*[)）](?=[ \t]*\n\s*[Aa][.．、)）])/g,
   (all,a,index,input)=>{
     const key=a.replace(/[^a-h]/gi,'').toUpperCase();
     if(new Set(key).size!==key.length||/(?:维生素|因子|蛋白|血型|抗体|辅酶|vitamin|factor)\s*$/i.test(input.slice(Math.max(0,index-16),index)))return all;
     return '（'+key+'）';
   });
 const result=[];
 const parts=raw.replace(/\r/g,'').split(/(?=^(?:[ \t]*)(?:第\s*\d+\s*题|\d+[.、．)）](?!\d)|(?:参考|正确)?答案|解析|详解))/m);
 for(const part of parts){
   if(/^\s*(?:答案|参考答案|正确答案|解析|详解)/.test(part)||part.length>6000){result.push(part);continue}
   const s=part.replace(/[Ａ-Ｈａ-ｈ]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248));
   const ordered=orderedOptions(s);
   if(ordered!==null){result.push(ordered);continue}
   const hits=labelFeatures(s).filter(h=>!/^\s*[)）]*[。.]*[ \t]*(?:\n|$)/.test(s.slice(h.end))&&h.features.reduce((v,x,i)=>v+x*labelWeights[i],0)>0.6);
   const group=[];
   for(const h of hits){
     if(!group.length&&h.k!==0)continue;
     if(h.k===0&&group.length===1){group[0]=h;continue}
     if(group.some(g=>g.k===h.k))continue;
     if(h.k>group.length+2)continue;
     group.push(h);
   }
   if(group.length<2||!group.some(h=>h.k===1)&&group.length<3||
      group.length===2&&!group.every(h=>h.features[7]||h.features[1]&&h.features[3])){result.push(part);continue}
   let t=part;
   for(const h of group.reverse()){
     t=t.slice(0,h.start).trimEnd()+'\n'+'ABCDEFGH'[h.k]+'. '+t.slice(h.end).trimStart();
   }
   result.push(t);
 }
 return result.join('');
}

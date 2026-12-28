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
     for(const h of run.reverse()){
       let pre=s.slice(0,h.index),icon='';
       const im=pre.match(/(^|[\s])([●◉○〇□◎✅✔☑])[ \t]*$/);
       if(im){icon=im[2]+' ';pre=pre.slice(0,pre.length-im[0].length+im[1].length);}
       s=pre.trimEnd()+'\n'+icon+h[1].toUpperCase()+'. '+s.slice(h.index+2).trimStart();
     }
     return s;
   }
 }
 // Missing punctuation in OCR. Search for a strictly increasing valid label subsequence.
 const ansCutMatch=s.match(/(?:^|\n)\s*(?:(?:参考|正确|标准)?答案|解析|详解)\s*[：:]/);
 const ansCut=ansCutMatch?ansCutMatch.index:s.length;
 const searchStr=s.slice(0,ansCut);
 if(/[一-龥]/.test(searchStr)){
   const bare=[...searchStr.matchAll(/(?<=\s)([a-hA-H])(?=[\p{L}\p{N}])/gu)].filter(h=>{
     const isUpper=h[1]>='A'&&h[1]<='H';
     const nextCh=searchStr[h.index+1]||'';
     if(isUpper&&!/[Ⅰ-Ⅻⅰ-ⅻ0-9]/.test(nextCh)&&/(?:维生素|蛋白|因子|血型|抗体|辅酶|抗原|免疫球蛋白)\s*$/.test(searchStr.slice(Math.max(0,h.index-8),h.index)))return false;
     return true;
   });
   const charCls=ch=>{
     if(!ch)return 'other';
     if(/[一-龥]/.test(ch))return 'han';
     if(/[0-9]/.test(ch))return 'digit';
     if(/[a-z]/.test(ch))return 'lower';
     if(/[A-Z]/.test(ch))return 'upper';
     if(/[Ⅰ-Ⅻⅰ-ⅻ]/.test(ch))return 'roman';
     if(/[α-ωΑ-Ω]/.test(ch))return 'greek';
     return 'other';
   };
   let bestRun=null,bestRunScore=0;
   for(const isUpper of [false,true]){
     const cands=bare.filter(h=>(h[1]>='A'&&h[1]<='H')===isUpper).map(h=>{
       const k=h[1].toUpperCase().charCodeAt(0)-65;
       const nextCh=searchStr[h.index+1]||'';
       const cls=charCls(nextCh);
       let base=2.0;
       if(!isUpper&&cls==='lower')base=-3.5;
       else if(isUpper&&cls==='lower')base=-2.5;
       if(k===0&&/[?？:：。.)）]\s*$/.test(searchStr.slice(Math.max(0,h.index-10),h.index)))base+=1.5;
       return {h,k,idx:h.index,cls,base};
     });
     if(cands.length<4)continue;
     const dp=new Array(cands.length).fill(null);
     for(let i=0;i<cands.length;i++){
       const c=cands[i];
       if(c.k===0){
         dp[i]={score:c.base,prev:-1,len:1,prevSeg:0};
         continue;
       }
       for(let j=0;j<i;j++){
         if(!dp[j]||cands[j].k!==c.k-1)continue;
         const segLen=searchStr.slice(cands[j].idx+1,c.idx).trim().length;
         if(segLen<1)continue;
         let step=c.base+2.5+(c.cls===cands[j].cls?1.5:0)+(segLen===1?-1.0:segLen===2?-0.3:0.4);
         if(dp[j].prev>=0)step-=0.3*Math.abs(Math.log((segLen+4)/(dp[j].prevSeg+4)));
         const sc=dp[j].score+step;
         if(!dp[i]||sc>dp[i].score)dp[i]={score:sc,prev:j,len:dp[j].len+1,prevSeg:segLen};
       }
     }
     for(let i=0;i<cands.length;i++){
       if(!dp[i]||dp[i].len<4)continue;
       const tailLen=searchStr.slice(cands[i].idx+1).trim().length;
       if(tailLen<1)continue;
       let sc=dp[i].score;
       if(dp[i].prev>=0)sc-=0.3*Math.abs(Math.log((tailLen+4)/(dp[i].prevSeg+4)));
       if(sc>bestRunScore){
         bestRunScore=sc;
         const run=[];
         for(let p=i;p>=0;p=dp[p].prev)run.push(cands[p].h);
         run.reverse();
         bestRun=run;
       }
     }
   }
   if(bestRun&&bestRun.length>=4){
     for(const h of bestRun.slice().reverse())s=s.slice(0,h.index).trimEnd()+'\n'+h[1].toUpperCase()+'. '+s.slice(h.index+1);
     return s;
   }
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
   const ansCutMatch=s.match(/(?:^|\n)\s*(?:(?:参考|正确|标准)?答案|解析|详解)\s*[：:]/);
   const ansCut=ansCutMatch?ansCutMatch.index:s.length;
   const hits=labelFeatures(s).map(h=>({...h,score:h.features.reduce((v,x,i)=>v+x*labelWeights[i],0),delim:s.slice(h.start,h.end).replace(/[（(【\[\sA-Ha-h]/g,'')}))
     .filter(h=>h.start<ansCut&&!/^\s*[)）]*[。.]*[ \t]*(?:\n|$)/.test(s.slice(h.end))&&h.score>0.6);
   const dp=new Array(hits.length).fill(null);
   for(let i=0;i<hits.length;i++){
     const hi=hits[i];
     const capScore=Math.min(hi.score,12);
     if(hi.k===0){
       dp[i]={score:capScore,prev:-1,count:1,prevLen:0};
     }
     for(let j=0;j<i;j++){
       if(!dp[j])continue;
       const hj=hits[j];
       if(hi.start<=hj.end||hi.k<=hj.k)continue;
       const dk=hi.k-hj.k;
       if(dk>2||hi.k>dp[j].count+2)continue;
       const gap=s.slice(hj.end,hi.start);
       const segLen=gap.trim().length;
       if(segLen<1)continue;
       let crossesBlock=false;
       if(/\n[ \t]*\n/.test(gap)){
         for(let m=j+1;m<i;m++){if(hits[m].k===0||hits[m].k===hi.k){crossesBlock=true;break;}}
       }
       if(crossesBlock)continue;
       let step=capScore+(dk===1?3.0:-2.0);
       if(hi.features[7]===hj.features[7]&&hi.features[14]===hj.features[14]){
         step+=(hi.delim===hj.delim?1.5:0.4);
       }
       if(/\n[ \t]*\n/.test(gap))step-=4.0;
       if(segLen<=1)step-=1.2;
       if(dp[j].prev>=0)step-=0.35*Math.abs(Math.log((segLen+4)/(dp[j].prevLen+4)));
       const sc=dp[j].score+step;
       if(!dp[i]||sc>dp[i].score)dp[i]={score:sc,prev:j,count:dp[j].count+1,prevLen:segLen};
     }
   }
   let group=[],bestScore=-Infinity;
   for(let i=0;i<hits.length;i++){
     if(!dp[i]||dp[i].count<2)continue;
     const tailLen=s.slice(hits[i].end,ansCut).trim().length;
     if(tailLen<1)continue;
     const chain=[];
     for(let p=i;p>=0;p=dp[p].prev)chain.push(hits[p]);
     chain.reverse();
     if(!chain.some(h=>h.k===1)&&chain.length<3)continue;
     if(chain.length===2&&!chain.every(h=>h.features[7]||h.features[1]&&h.features[3]))continue;
     let sc=dp[i].score;
     if(dp[i].prev>=0)sc-=0.35*Math.abs(Math.log((tailLen+4)/(dp[i].prevLen+4)));
     if(tailLen<=1)sc-=1.2;
     if(sc>bestScore||(sc===bestScore&&chain.length>group.length)){bestScore=sc;group=chain;}
   }
   if(group.length<2){result.push(part);continue}
   let t=part;
   for(const h of group.slice().reverse()){
     let pre=t.slice(0,h.start),icon='';
     const im=pre.match(/(^|[\s])([●◉○〇□◎✅✔☑])[ \t]*$/);
     if(im){icon=im[2]+' ';pre=pre.slice(0,pre.length-im[0].length+im[1].length);}
     t=pre.trimEnd()+'\n'+icon+'ABCDEFGH'[h.k]+'. '+t.slice(h.end).trimStart();
   }
   result.push(t);
 }
 return result.join('');
}

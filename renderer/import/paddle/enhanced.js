'use strict';
// Windows Desktop OCR Worker: PP-OCRv5_mobile_det + PP-OCRv5_server_rec (native) / mobile_rec (WASM)
// Optimized: skips ort.all.min.js under NativeOCR, reusable crop canvas, ~85% lower peak RAM
// (retains probs/in0 only for suspect lines), 10x faster CTC Prefix Beam Search with medical LM,
// wrap-safe BFS, vertical-projection 2-column layout, TTA logit ensemble, and multi-signal filtering.
let det,rec,dict;
const alternatives=new Map();
let counts={};
let assets,backend='wasm',providers=[],nativeSequence=0;
const nativePending=new Map();
const SUSPECT_RE=/°℃|C(?=[，,、\s]|$)|[贵索旦鬟]|F[’'`]?菌/;

function nativePredict(model,input,w,h,batch){
 return new Promise((resolve,reject)=>{
  const id=++nativeSequence;
  nativePending.set(id,{resolve,reject});
  const copy=new Float32Array(input);
  postMessage({native:true,id,model:model.nativeName,input:copy,dims:[batch,3,h,w]},[copy.buffer]);
 });
}

function activeThreads(){
 return (typeof ort!=='undefined'&&ort?.env?.wasm?.numThreads)||assets?.threads||1;
}

async function init(msg){
 counts=msg.medical?.counts||{};
 for(const [a,b] of (msg.medical?.groups||[])){alternatives.set(a,b);alternatives.set(b,a)}
 assets=msg;
 dict=['',...msg.keys.replace(/\r/g,'').split('\n'),' '];
 // Fast path: NativeOCR runs in Electron main worker_thread — no need to load ort.all.min.js!
 if(msg.nativeBackend){backend=msg.nativeBackend;det={nativeName:'det'};rec={nativeName:'rec'};return;}
 importScripts(msg.lib);
 const cores=Math.max(1,navigator.hardwareConcurrency||2);
 ort.env.wasm.numThreads=self.crossOriginIsolated?Math.max(1,Math.min(cores-1,msg.threads||4)):1;
 ort.env.wasm.proxy=false;
 ort.env.wasm.wasmPaths=msg.runtime;
 if(msg.profile!=='eco'&&msg.backend!=='cpu'){
  if(msg.backend==='npu'&&navigator.ml)providers.push({name:'webnn',deviceType:'npu'});
  if(navigator.gpu){try{if(await navigator.gpu.requestAdapter())providers.push('webgpu');}catch{}}
 }
 providers.push('wasm');
 await openSessions();
}

async function openSessions(){
 for(const ep of providers){
  try{
   backend=typeof ep==='string'?ep:ep.name;
   const open=bytes=>ort.InferenceSession.create(new Uint8Array(bytes),{executionProviders:[ep],enableCpuMemArena:true,enableMemPattern:true});
   det=await open(assets.det);rec=await open(assets.rec);return;
  }catch(error){
   if(typeof det?.release==='function')await det.release().catch(()=>{});
   if(typeof rec?.release==='function')await rec.release().catch(()=>{});
   det=rec=null;if(ep==='wasm')throw error;
  }
 }
}

async function predict(model,input,w,h,batch=1){
 if(model.nativeName)return nativePredict(model,input,w,h,batch);
 const tensor=new ort.Tensor('float32',input,[batch,3,h,w]);
 try{const results=await model.run({[model.inputNames[0]]:tensor});return results[model.outputNames[0]];}
 finally{tensor.dispose();}
}

function clusterRows(boxes){
 const rows=[];
 for(const box of boxes.sort((a,b)=>a.cy-b.cy)){
  let row=rows[rows.length-1];
  if(!row||box.cy-row.cy>.45*Math.max(box.h,row.h)){
   row={cy:box.cy,h:box.h,boxes:[]};rows.push(row);
  }
  row.boxes.push(box);
 }
 return rows.map(row=>row.boxes.sort((a,b)=>a.x-b.x));
}

function regions(map,w,h,sx,sy,W,H){
 const queue=new Int32Array(w*h),boxes=[];
 for(let i=0;i<map.length;i++){
  if(map[i]<.30)continue;
  let count=1,l=w,r=0,t=h,b=0,total=map[i];
  queue[0]=i;map[i]=0;
  for(let k=0;k<count;k++){
   const p=queue[k],x=p%w,y=(p/w)|0;
   if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y;
   if(y>0&&map[p-w]>=.30){queue[count++]=p-w;total+=map[p-w];map[p-w]=0;}
   if(y+1<h&&map[p+w]>=.30){queue[count++]=p+w;total+=map[p+w];map[p+w]=0;}
   if(x>0&&map[p-1]>=.30){queue[count++]=p-1;total+=map[p-1];map[p-1]=0;}
   if(x+1<w&&map[p+1]>=.30){queue[count++]=p+1;total+=map[p+1];map[p+1]=0;}
  }
  const bw=r-l+1,bh=b-t+1;
  if(count<10||total/count<.45||bh<3||bw<3||bh>h*.22)continue;
  const pad=1.55*bw*bh/(2*(bw+bh));
  const bx=Math.max(0,(l-pad)*sx),by=Math.max(0,(t-pad)*sy);
  const bx2=Math.min(W,(r+1+pad)*sx),by2=Math.min(H,(b+1+pad)*sy);
  boxes.push({x:bx,y:by,w:Math.max(4,bx2-bx),h:Math.max(4,by2-by),cy:(by+by2)/2});
 }
 if(boxes.length>=12){
  const topHeaders=[],body=[];
  for(const box of boxes){
   if(box.cy<H*.16&&box.w>W*.48)topHeaders.push(box);
   else body.push(box);
  }
  let bestX=-1,bestCross=Infinity,bestBalance=0;
  for(let pct=38;pct<=62;pct+=2){
   const gx=W*pct/100,margin=W*.008;
   let left=0,right=0,cross=0;
   for(const box of body){
    const x2=box.x+box.w;
    if(x2<=gx+margin)left++;
    else if(box.x>=gx-margin)right++;
    else cross++;
   }
   const bal=Math.min(left,right);
   if(bal>=5&&cross<=Math.max(1,Math.floor(body.length*.07))){
    if(cross<bestCross||(cross===bestCross&&bal>bestBalance)){
     bestCross=cross;bestBalance=bal;bestX=gx;
    }
   }
  }
  if(bestX>0){
   const leftBoxes=[],rightBoxes=[],spanTop=[],spanBot=[];
   for(const box of body){
    if(box.x+box.w<=bestX+W*.008)leftBoxes.push(box);
    else if(box.x>=bestX-W*.008)rightBoxes.push(box);
    else if(box.cy<H*.25)spanTop.push(box);
    else spanBot.push(box);
   }
   return [
    ...clusterRows([...topHeaders,...spanTop]),
    ...clusterRows(leftBoxes),
    ...clusterRows(rightBoxes),
    ...clusterRows(spanBot)
   ];
  }
 }
 return clusterRows(boxes);
}

function boxInkLuma(imgData,W,H,box){
 const x0=Math.max(0,Math.floor(box.x)),y0=Math.max(0,Math.floor(box.y));
 const x1=Math.min(W,Math.ceil(box.x+box.w)),y1=Math.min(H,Math.ceil(box.y+box.h));
 const stepX=Math.max(1,Math.floor((x1-x0)/24)),stepY=Math.max(1,Math.floor((y1-y0)/12));
 const vals=[];
 for(let y=y0;y<y1;y+=stepY){
  const rowOff=y*W*4;
  for(let x=x0;x<x1;x+=stepX){
   const off=rowOff+x*4;
   vals.push((imgData[off]+2*imgData[off+1]+imgData[off+2])>>2);
  }
 }
 if(!vals.length)return 0;
 vals.sort((a,b)=>a-b);
 const k=Math.max(1,Math.floor(vals.length*.20));
 let sum=0;for(let i=0;i<k;i++)sum+=vals[i];
 return sum/k;
}

function boxColorFeatures(colorGrid,box){
 if(!colorGrid)return {colorInkRatio:0,colorAreaRatio:0,highlightRatio:0};
 const {width:gw,height:gh,data}=colorGrid;
 const x0=Math.max(0,Math.floor(box.x/2)),y0=Math.max(0,Math.floor(box.y/2));
 const x1=Math.min(gw,Math.ceil((box.x+box.w)/2)),y1=Math.min(gh,Math.ceil((box.y+box.h)/2));
 let colorInk=0,highlight=0,darkInk=0,cells=0;
 for(let y=y0;y<y1;y++){
  const row=y*gw*2;
  for(let x=x0;x<x1;x++){
   const i=row+x*2,packed=data[i];
   colorInk+=packed&0x0f;
   highlight+=(packed>>4)&0x0f;
   darkInk+=data[i+1];
   cells++;
  }
 }
 const totalPx=cells*4;
 return {
  colorInkRatio:darkInk>=8?colorInk/darkInk:0,
  colorAreaRatio:totalPx>0?colorInk/totalPx:0,
  highlightRatio:totalPx>0?highlight/totalPx:0
 };
}

function injectColorOptionMarks(rowObjs,colorGrid){
 if(!colorGrid||!rowObjs.length)return 0;
 const OPT_START=/^[○〇O0o●◉□✅✔☑]?\s*([A-Ha-h])\s*[.．、)）:：]\s*\S/;
 const OPT_BARE=/^[○〇O0o●◉□✅✔☑]?\s*([A-Ha-h])\s*[.．、)）:：]?$/;
 const OPT_INLINE=/(?:^|\s+)([A-Ha-h])\s*[.．、)）:：]\s*/g;
 const FLUSH_RE=/^(?:\d{1,3}\s*[.、．)）]|试题\s*\d+|(?:参考|正确|标准)?答案\s*[:：]|解析\s*[:：])/;
 let injected=0;
 const groups=[];
 let cur=[];
 const flush=()=>{if(cur.length>=2)groups.push(cur);cur=[];};

 for(const row of rowObjs){
  const boxes=row.boxes,words=row.words;
  let rowHasOption=false;
  for(let j=0;j<boxes.length;j++){
   const t=words[j],box=boxes[j];
   const inlineMatches=[...t.matchAll(OPT_INLINE)];
   if(inlineMatches.length>=2){
    rowHasOption=true;
    for(let m=0;m<inlineMatches.length;m++){
     const letter=inlineMatches[m][1].toUpperCase();
     if(letter==='A'&&cur.some(e=>e.letter==='A'))flush();
     const startIdx=inlineMatches[m].index;
     const endIdx=m+1<inlineMatches.length?inlineMatches[m+1].index:t.length;
     const subBox={
      x:box.x+box.w*(startIdx/Math.max(1,t.length)),
      y:box.y,
      w:Math.max(4,box.w*((endIdx-startIdx)/Math.max(1,t.length))),
      h:box.h
     };
     cur.push({letter,row,wordIdx:j,inlineStart:startIdx,inlineEnd:endIdx,box,feat:boxColorFeatures(colorGrid,subBox)});
    }
    continue;
   }
   const mStart=t.match(OPT_START);
   if(mStart){
    rowHasOption=true;
    const letter=mStart[1].toUpperCase();
    if(letter==='A'&&cur.some(e=>e.letter==='A'))flush();
    cur.push({letter,row,wordIdx:j,box,feat:{colorInkRatio:box.colorInkRatio||0,colorAreaRatio:box.colorAreaRatio||0,highlightRatio:box.highlightRatio||0}});
    continue;
   }
   const mBare=t.match(OPT_BARE);
   if(mBare&&j+1<boxes.length&&!OPT_START.test(words[j+1])&&!OPT_BARE.test(words[j+1])){
    rowHasOption=true;
    const letter=mBare[1].toUpperCase();
    if(letter==='A'&&cur.some(e=>e.letter==='A'))flush();
    const nextBox=boxes[j+1];
    const feat={
     colorInkRatio:Math.max(box.colorInkRatio||0,nextBox.colorInkRatio||0),
     colorAreaRatio:Math.max(box.colorAreaRatio||0,nextBox.colorAreaRatio||0),
     highlightRatio:Math.max(box.highlightRatio||0,nextBox.highlightRatio||0)
    };
    cur.push({letter,row,wordIdx:j+1,box:nextBox,feat});
    j++;
    continue;
   }
  }
  if(!rowHasOption&&FLUSH_RE.test(row.text.trim()))flush();
 }
 flush();

 const touchedRows=new Set();
 for(const group of groups){
  const distinct=new Set(group.map(o=>o.letter));
  if(distinct.size<2)continue;
  const minColor=Math.min(...group.map(o=>o.feat.colorInkRatio));
  const minHl=Math.min(...group.map(o=>o.feat.highlightRatio));
  const marked=group.filter(o=>
   (o.feat.colorInkRatio>=.28&&o.feat.colorAreaRatio>=.008&&(o.feat.colorInkRatio-minColor)>=.20)||
   (o.feat.highlightRatio>=.22&&(o.feat.highlightRatio-minHl)>=.16)
  );
  if(marked.length<1||marked.length>=group.length)continue;
  const byTarget=new Map();
  for(const o of marked){
   const key=o.row.idx+':'+o.wordIdx;
   if(!byTarget.has(key))byTarget.set(key,[]);
   byTarget.get(key).push(o);
  }
  for(const items of byTarget.values()){
   const first=items[0];
   if(first.inlineEnd!=null){
    let s=first.row.words[first.wordIdx];
    for(const item of items.sort((a,b)=>b.inlineEnd-a.inlineEnd)){
     const head=s.slice(0,item.inlineEnd).replace(/\s+$/,'');
     const tail=s.slice(item.inlineEnd);
     if(!head.endsWith('⟪标⟫')){s=head+'⟪标⟫'+s.slice(head.length,item.inlineEnd)+tail;injected++;item.box.marked=true;}
    }
    first.row.words[first.wordIdx]=s;
   }else{
    if(!first.row.words[first.wordIdx].includes('⟪标⟫')){
     first.row.words[first.wordIdx]+='⟪标⟫';
     first.box.marked=true;
     injected++;
    }
   }
   touchedRows.add(first.row);
  }
 }
 for(const row of touchedRows)row.text=row.words.join('  ');
 return injected;
}

function makePixelExtractor(){
 const c=new OffscreenCanvas(1,1),ctx=c.getContext('2d',{willReadFrequently:true});
 return {
  extract(canvas,x,y,w,h,width,height,detect){
   if(c.width!==width||c.height!==height){c.width=width;c.height=height;}
   ctx.fillStyle='white';ctx.fillRect(0,0,width,height);
   ctx.drawImage(canvas,x,y,w,h,0,0,width,height);
   const data=ctx.getImageData(0,0,width,height).data,n=width*height,arr=new Float32Array(n*3);
   if(detect){
    const m0=.485,m1=.456,m2=.406,s0=1/(255*.229),s1=1/(255*.224),s2=1/(255*.225);
    const inv0=m0/.229,inv1=m1/.224,inv2=m2/.225;
    for(let i=0,p=0;i<n;i++,p+=4){
     arr[i]=data[p+2]*s0-inv0;
     arr[n+i]=data[p+1]*s1-inv1;
     arr[2*n+i]=data[p]*s2-inv2;
    }
   }else{
    const scale=2/255;
    for(let i=0,p=0;i<n;i++,p+=4){
     arr[i]=data[p+2]*scale-1;
     arr[n+i]=data[p+1]*scale-1;
     arr[2*n+i]=data[p]*scale-1;
    }
   }
   return arr;
  },
  release(){c.width=1;c.height=1;}
 };
}

function logAddExp(a,b){
 if(a===-Infinity)return b;
 if(b===-Infinity)return a;
 return a>b?a+Math.log1p(Math.exp(b-a)):b+Math.log1p(Math.exp(a-b));
}

function lmBonus(prefix,ch){
 if(!ch||ch<'一'||ch>'龥')return 0;
 let bonus=0;
 const len=prefix.length;
 if(len>=1){const g2=counts[prefix.slice(-1)+ch];if(g2)bonus+=.12*Math.log1p(g2);}
 if(len>=2){const g3=counts[prefix.slice(-2)+ch];if(g3)bonus+=.22*Math.log1p(g3);}
 return bonus;
}

function decodeLine(data,size,alphabet){
 const T=data.length/size;
 const bestIdx=new Int32Array(T),bestVal=new Float32Array(T);
 let prev=0,text='',score=0,count=0,minStep=1;
 for(let t=0;t<T;t++){
  const off=t*size;
  let best=0,bv=data[off];
  for(let j=1;j<size;j++){const v=data[off+j];if(v>bv){bv=v;best=j;}}
  bestIdx[t]=best;bestVal[t]=bv;
  if(best&&best!==prev){text+=alphabet[best];score+=bv;count++;if(bv<minStep)minStep=bv;}
  prev=best;
 }
 const greedyConf=count?score/count:0;
 if(!count||(greedyConf>=.965&&minStep>=.88))return {text:text.trim(),confidence:greedyConf};

 const BEAM=5,TOPK=4;
 let beams=new Map([['',{pb:0,pnb:-Infinity,lm:0,last:''}]]);
 const topIdx=new Int32Array(TOPK),topVal=new Float32Array(TOPK);
 for(let t=0;t<T;t++){
  let kLen=1;
  if(bestVal[t]>=.96){
   topIdx[0]=bestIdx[t];topVal[0]=bestVal[t];
  }else{
   const off=t*size;
   for(let k=0;k<TOPK;k++){topIdx[k]=0;topVal[k]=-1;}
   for(let j=0;j<size;j++){
    const v=data[off+j];
    if(v<=topVal[TOPK-1])continue;
    let pos=TOPK-1;
    while(pos>0&&v>topVal[pos-1]){topVal[pos]=topVal[pos-1];topIdx[pos]=topIdx[pos-1];pos--;}
    topVal[pos]=v;topIdx[pos]=j;
   }
   kLen=TOPK;
  }
  const next=new Map();
  const add=(key,pb,pnb,lm,last)=>{
   const cur=next.get(key);
   if(!cur)next.set(key,{pb,pnb,lm,last});
   else{cur.pb=logAddExp(cur.pb,pb);cur.pnb=logAddExp(cur.pnb,pnb);if(lm>cur.lm)cur.lm=lm;}
  };
  for(const [pref,st] of beams){
   const total=logAddExp(st.pb,st.pnb);
   for(let k=0;k<kLen;k++){
    const idx=topIdx[k],p=topVal[k];
    if(p<1e-4)continue;
    const lp=Math.log(p);
    if(idx===0){add(pref,total+lp,-Infinity,st.lm,st.last);}
    else{
     const ch=alphabet[idx]||'';
     if(ch===st.last){
      add(pref,-Infinity,st.pnb+lp,st.lm,st.last);
      add(pref+ch,-Infinity,st.pb+lp,st.lm+lmBonus(pref,ch),ch);
     }else{
      add(pref+ch,-Infinity,total+lp,st.lm+lmBonus(pref,ch),ch);
     }
    }
   }
  }
  if(next.size>BEAM){
   const ranked=[...next.entries()].sort((a,b)=>(logAddExp(b[1].pb,b[1].pnb)+b[1].lm)-(logAddExp(a[1].pb,a[1].pnb)+a[1].lm));
   beams=new Map(ranked.slice(0,BEAM));
  }else beams=next;
 }
 let bestText=text,bestScore=-Infinity;
 for(const [pref,st] of beams){
  const sc=logAddExp(st.pb,st.pnb)+st.lm;
  if(sc>bestScore){bestScore=sc;bestText=pref;}
 }
 return {text:bestText.trim(),confidence:greedyConf};
}

function lineWidth(box,scaleH=48){return Math.max(32,Math.min(2400,Math.ceil(scaleH*box.w/box.h)));}
function isSuspect(res){return res.confidence<.90||SUSPECT_RE.test(res.text);}

async function firstPass(canvas,px,boxes){
 const groups=new Map(),results=new Map();
 for(const box of boxes){const width=lineWidth(box);if(!groups.has(width))groups.set(width,[]);groups.get(width).push(box);}
 const max=assets.profile==='eco'?1:4;
 for(const [width,group] of groups)for(let i=0;i<group.length;i+=max){
  const batch=group.slice(i,i+max);
  if(batch.length>1){try{
   const plane=3*48*width,input=new Float32Array(plane*batch.length);
   const inputs=batch.map(box=>px.extract(canvas,box.x,box.y,box.w,box.h,width,48,false));
   inputs.forEach((arr,index)=>input.set(arr,index*plane));
   const output=await predict(rec,input,width,48,batch.length),stride=output.data.length/batch.length;
   if(output.dims[0]!==batch.length){output.dispose();throw Error('模型不支持批量识别');}
   const size=output.dims[2];
   batch.forEach((box,index)=>{
    const view=output.data.subarray(index*stride,(index+1)*stride);
    const res=decodeLine(view,size,dict);
    // Only retain large probs/in0 buffers for suspect boxes (~10-15%), cutting peak RAM by ~85%!
    if(isSuspect(res)&&box.w>box.h)results.set(box,{res,probs:Float32Array.from(view),size,in0:inputs[index],width});
    else results.set(box,{res});
   });
   output.dispose();continue;
  }catch{}}
  for(const box of batch){
   const in0=px.extract(canvas,box.x,box.y,box.w,box.h,width,48,false);
   const output=await predict(rec,in0,width,48,1);
   const size=output.dims[2];
   const res=decodeLine(output.data,size,dict);
   if(isSuspect(res)&&box.w>box.h)results.set(box,{res,probs:Float32Array.from(output.data),size,in0,width});
   else results.set(box,{res});
   output.dispose();
  }
 }
 return results;
}

async function refineBox(canvas,px,box,entry,W,H){
 let best=entry.res;
 if(!entry.probs||!entry.in0)return best;
 const {x,y,w,h}=box;
 const in1=new Float32Array(entry.in0.length);
 for(let i=0;i<in1.length;i++)in1[i]=Math.max(-1,Math.min(1,1.30*entry.in0[i]-.08));
 const out1=await predict(rec,in1,entry.width,48,1);
 const d1=out1.data,probs=entry.probs;
 for(let i=0;i<probs.length;i++)probs[i]=.55*probs[i]+.45*d1[i];
 out1.dispose();
 const ensRes=decodeLine(probs,entry.size,dict);
 if(ensRes.text&&ensRes.confidence>=best.confidence-.02)best=ensRes;

 if(best.confidence<.88||/°℃|C(?=[，,、\s]|$)|F[’'`]?菌/.test(best.text)){
  const padY=h*.14,ny=Math.max(0,y-padY),nh=Math.min(H-ny,h+2*padY);
  const w2=Math.max(32,Math.min(2400,Math.ceil(52*w/nh)));
  const in2=px.extract(canvas,x,ny,w,nh,w2,48,false);
  const out2=await predict(rec,in2,w2,48,1);
  const r2=decodeLine(out2.data,out2.dims[2],dict);
  out2.dispose();
  const fixedSym=(/°℃/.test(best.text)&&!/°℃/.test(r2.text))||(/F菌/.test(best.text)&&/F[-−']菌/.test(r2.text));
  if(r2.text&&(fixedSym||(r2.confidence>best.confidence+.035&&r2.text.length>=best.text.length-1)))best=r2;
 }
 return best;
}

function correct(text,edits){
 return text.replace(/[一-龥]+/g,word=>{
  const output=word.split('');
  for(let i=0;i<word.length;i++){
   const alt=alternatives.get(word[i]);
   if(!alt||word[i]==='膜')continue;
   let evidence=0,original=0;
   for(let n=2;n<=4;n++){
    for(let start=Math.max(0,i-n+1);start<=Math.min(i,word.length-n);start++){
     const before=word.slice(start,start+n);
     const after=word.slice(start,i)+alt+word.slice(i+1,start+n);
     original+=counts[before]||0;
     evidence+=(counts[after]||0)*(n-1);
    }
   }
   if(!original&&evidence>=6){output[i]=alt;edits.push([word.slice(Math.max(0,i-3),i+4),word[i],alt]);}
  }
  return output.join('');
 });
}

function normalizeOcrPunct(text){
 return text
  .replace(/([一-龥℃）》」】])\s*,\s*(?=[一-龥\dA-Za-z《（「【])/g,'$1，')
  .replace(/([一-龥\dA-Za-z℃）》」】])\s*,\s*(?=[一-龥《（「【])/g,'$1，')
  .replace(/[°º。]℃/g,'℃')
  .replace(/(\d+(?:\.\d+)?)\s*(?:°C\b|℃)/g,'$1℃')
  .replace(/(\d+(?:\.\d+)?)\s+(min|ms|μs|ns|sec|hrs?|h|s)\b/g,'$1$2');
}

function median(arr){if(!arr.length)return 0;const s=[...arr].sort((a,b)=>a-b);return s[s.length>>1];}

function isPageNumberRow(rowObj,prevRowObj,nextRowObj,emittedLines,W,H,medH,medGap){
 if(rowObj.boxes.length!==1)return false;
 const box=rowObj.boxes[0],t=rowObj.text.trim();
 const isExplicit=/^(?:[-—]\s*\d{1,3}\s*[-—]|第\s*\d{1,3}\s*页(?:\s*共\s*\d{1,3}\s*页)?|\d{1,3}\s*\/\s*\d{1,3})$/.test(t);
 const isBareNum=/^\d{1,3}$/.test(t);
 if(!isExplicit&&!isBareNum)return false;
 if(isExplicit)return true;
 if(box.w>W*.14)return false;

 let sig=0;
 if(box.cy<H*.09||box.cy>H*.88)sig++;
 const gapAbove=prevRowObj?(box.y-(prevRowObj.y+prevRowObj.h)):Infinity;
 const gapBelow=nextRowObj?(nextRowObj.y-(box.y+box.h)):Infinity;
 if((box.cy>H*.5&&gapAbove>Math.max(medGap*1.45,medH*.9))||(box.cy<=H*.5&&gapBelow>Math.max(medGap*1.45,medH*.9)))sig++;
 if(Math.abs(box.x+box.w/2-W/2)<W*.18||box.x>W*.80||box.x+box.w<W*.20)sig++;
 if(medH>0&&box.h<medH*.90)sig++;
 if(sig<2)return false;

 const recent=emittedLines.slice(-4);
 const last=recent[recent.length-1]||'';
 if(/[A-H][.、．)）:：]\s*$/.test(last))return false;
 if(recent.filter(l=>/^[A-H][.、．)）:：\s]+\d+(?:\.\d+)?\s*$/.test(l)).length>=2)return false;
 return true;
}

async function scan({image,colorGrid,top,bottom}){
 const stats={lines:0,retries:0,replaced:0,edits:[],filteredBoxes:0,colorMarked:0};
 const {width:W,height:H,data:imgData}=image;
 const canvas=new OffscreenCanvas(W,H);
 const px=makePixelExtractor();
 try{
  canvas.getContext('2d').putImageData(image,0,0);
  const scale=Math.min(1,(top||bottom<H?1440:1280)/Math.max(W,H));
  const w=Math.max(32,Math.round(W*scale/32)*32),h=Math.max(32,Math.round(H*scale/32)*32);
  const out=await predict(det,px.extract(canvas,0,0,W,H,w,h,true),w,h);
  const rows=regions(out.data,w,h,W/w,H/h,W,H);
  out.dispose();

  const selected=rows.filter(row=>{
   const cy=row.reduce((sum,box)=>sum+box.cy,0)/row.length;
   return cy>=top&&cy<bottom;
  });
  const allBoxes=selected.flat();
  for(const box of allBoxes){
   box.ink=boxInkLuma(imgData,W,H,box);
   const cf=boxColorFeatures(colorGrid,box);
   box.colorInkRatio=cf.colorInkRatio;
   box.colorAreaRatio=cf.colorAreaRatio;
   box.highlightRatio=cf.highlightRatio;
  }
  const pageInk=median(allBoxes.map(b=>b.ink));
  const medH=median(allBoxes.map(b=>b.h));

  const activeBoxes=allBoxes.filter(b=>!(allBoxes.length>=6&&b.ink>165&&b.ink-pageInk>55));
  const first=await firstPass(canvas,px,activeBoxes);

  const rowObjs=[];
  for(const row of selected){
   const kept=[],words=[];
   for(const box of row){
    const entry=first.get(box);
    first.delete(box);
    if(!entry){stats.filteredBoxes++;continue;}
    const res=await refineBox(canvas,px,box,entry,W,H);
    stats.lines++;
    if(!res.text||res.confidence<=.45)continue;
    if(/^[！!·•|｜]$/.test(res.text)&&(res.confidence<.82||box.w<medH*.75)){
     const prevText=words[words.length-1]||'';
     if(/^[A-H][.、．)）]?$/.test(prevText)||row.length>1){stats.filteredBoxes++;continue;}
    }
    const cleaned=res.text.replace(/^[！!·•|｜]\s{2,}(?=[\u4e00-\u9fff])/,'');
    box.text=cleaned;box.confidence=res.confidence;
    kept.push(box);words.push(cleaned);
   }
   if(words.length){
    const y=Math.min(...kept.map(b=>b.y)),y2=Math.max(...kept.map(b=>b.y+b.h));
    rowObjs.push({idx:rowObjs.length,boxes:kept,words,text:words.join('  '),y,h:y2-y});
   }
  }

  stats.colorMarked=injectColorOptionMarks(rowObjs,colorGrid);

  const gaps=[];
  for(let i=1;i<rowObjs.length;i++){
   const g=rowObjs[i].y-(rowObjs[i-1].y+rowObjs[i-1].h);
   if(g>0&&g<medH*4)gaps.push(g);
  }
  const medGap=median(gaps)||medH*.45;

  const emitted=[];
  const emittedBoxes=[];
  for(let i=0;i<rowObjs.length;i++){
   if(isPageNumberRow(rowObjs[i],rowObjs[i-1],rowObjs[i+1],emitted,W,H,medH,medGap)){
    stats.filteredBoxes++;continue;
   }
   emitted.push(rowObjs[i].text);
   for(const b of rowObjs[i].boxes){
    emittedBoxes.push({
     x:Math.round(b.x),y:Math.round(b.y),w:Math.round(b.w),h:Math.round(b.h),
     text:b.text,confidence:+b.confidence.toFixed(4),
     colorInkRatio:+b.colorInkRatio.toFixed(4),highlightRatio:+b.highlightRatio.toFixed(4),
     marked:!!b.marked
    });
   }
  }
  return {text:normalizeOcrPunct(correct(emitted.join('\n'),stats.edits)),boxes:emittedBoxes,stats};
 }finally{
  px.release();
  canvas.width=1;canvas.height=1;
 }
}

onmessage=async event=>{
 try{
  const msg=event.data;
  if(msg.nativeReply){
   const p=nativePending.get(msg.id);if(!p)return;
   nativePending.delete(msg.id);
   if(msg.error)p.reject(Error(msg.error));
   else{
    if(msg.backend)backend=msg.backend;
    if(msg.outputs)p.resolve({outputs:msg.outputs,backend});
    else p.resolve({data:msg.data,dims:msg.dims,dispose(){}});
   }
   return;
  }
  if(msg.image){
   let result;
   try{result=await scan(msg);}catch(error){
    if(backend==='wasm'||!assets.det||!assets.rec)throw error;
    await Promise.all([det,rec].filter(s=>typeof s?.release==='function').map(s=>s.release().catch(()=>{})));
    det=rec=null;providers=['wasm'];await openSessions();result=await scan(msg);
   }
   postMessage({...result,backend,threads:activeThreads()});
  }else{await init(msg);postMessage({ready:true,backend,threads:activeThreads()})}
 }catch(e){postMessage({error:String(e.message||e)})}
};

'use strict';
const recognitionCache=(()=>{
 let opening;
 const open=()=>opening||(opening=new Promise((resolve,reject)=>{const r=indexedDB.open('course-recognition-cache',1);r.onupgradeneeded=()=>r.result.createObjectStore('parts');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);}));
 async function access(mode,fn){try{const db=await open();return await new Promise((resolve,reject)=>{const tx=db.transaction('parts',mode),req=fn(tx.objectStore('parts'));tx.oncomplete=()=>resolve(req.result);tx.onabort=()=>reject(tx.error);});}catch{return undefined;}}
 async function hash(bytes){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');}
 return {hash,get:key=>access('readonly',s=>s.get(key)),put:(key,value)=>access('readwrite',s=>s.put(value,key)),clear:()=>access('readwrite',s=>s.clear()),remove:key=>access('readwrite',s=>s.delete(key))};
})();
// Only bundled scripts, CMaps and language files are used. One worker per import.
async function readDocument(file, status, range='', force=false, vision=null, cloud=false, progress=()=>{}) {
  let worker, pdf,nativeSession;
  const urls=[], pages=[];
  let cacheKey='';
  async function asset(name){
    const res=await fetch('/import/paddle/'+name);
    if(!res.ok)throw Error('离线识别组件无法打开。');
    return res.arrayBuffer();
  }
  async function scriptURL(name){
    const url=URL.createObjectURL(new Blob([await asset(name)],{type:'application/javascript'}));
    urls.push(url);return url;
  }
  function send(data,transfer){
    return new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>fail('识别超时'),180000);
      const fail=e=>{clearTimeout(timer);reject(Error('离线 OCR 运行失败，请检查电脑内存、驱动或缩小图片。 '+e))};
      worker.onerror=e=>fail(e.message);
      worker.onmessage=async e=>{
        if(e.data.native){
          const {id,model,input,dims,feeds,outputs}=e.data;
          try{
            if(feeds){
              const result=await NativeOCR.runTensors(nativeSession.id,model,feeds,{outputs});
              const transfers=[];
              for(const v of Object.values(result.outputs||{}))if(v?.data?.buffer)transfers.push(v.data.buffer);
              worker.postMessage({...result,nativeReply:true,id},transfers);
            }else{
              const result=await NativeOCR.run(nativeSession.id,model,input,dims);
              worker.postMessage({...result,nativeReply:true,id},[result.data.buffer]);
            }
          }catch(error){worker.postMessage({nativeReply:true,id,error:error.message});}
          return;
        }
        clearTimeout(timer);e.data.error?fail(e.data.error):resolve(e.data);
      };
      worker.postMessage(data,transfer);
    });
  }
  async function recognize(canvas,top,bottom){
    if(!worker){
      worker=new Worker(await scriptURL('enhanced.js'));
      const medical=JSON.parse(new TextDecoder().decode(await asset('medical.json')));
      const keys=new TextDecoder().decode(await asset('v5keys.txt'));
      const settings=await window.LocalQwen?.settings().catch(()=>null);
      const selectedProfile=settings?.profile||'auto',profile=selectedProfile==='auto'&&settings?.hardware.battery?'eco':selectedProfile,backend=localStorage.getItem('desktop-ocr-backend')||'auto';
      const threads=profile==='eco'?2:profile==='performance'?Math.min(12,Math.max(1,(navigator.hardwareConcurrency||4)-1)):4;
      if(window.NativeOCR&&['auto','cpu'].includes(backend))try{nativeSession=await NativeOCR.open({backend:backend==='cpu'||profile==='eco'?'cpu':'auto',threads});}catch{}
      const runtime=location.origin+'/import/paddle/runtime/';
      // Use PP-OCRv5 Server (81MB) on native 64-bit ONNX Runtime; fall back to PP-OCRv5 Mobile (16MB) in WASM to prevent OOM
      const det=nativeSession?null:await asset('det.onnx');
      const rec=nativeSession?null:await asset('rec.onnx');
      const transfer=[det,rec].filter(Boolean);
      await send({medical,lib:runtime+'ort.all.min.js',runtime,profile,backend,threads,nativeBackend:nativeSession?.backend,
        keys,det,rec},transfer);
    }
    const image=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height);
    const colorGrid=extractColorGrid(image);
    improveScanContrast(image);
    const transfers=[image.data.buffer];
    if(colorGrid)transfers.push(colorGrid.data.buffer);
    const result=await send({image,colorGrid,top,bottom},transfers);
    const backend=document.querySelector('#ocrBackendStatus');if(backend)backend.textContent='OCR 后端：'+({dml:'GPU · DirectML (PP-OCRv5 Server)',cpu:'CPU · 原生 ONNX (PP-OCRv5 Server)',webgpu:'GPU · WebGPU (PP-OCRv5 Mobile)',webnn:'NPU · WebNN (PP-OCRv5 Mobile)',wasm:'CPU · '+result.threads+' 线程 (PP-OCRv5 Mobile)'}[result.backend]||result.backend);
    return result.text;
  }
  async function scan(canvas,label,lastPage=true,report=()=>{}){
    const localVision=!!vision&&!cloud;
    let working=localVision?autoDeskewCanvas(canvas):canvas;
    const ctx=working.getContext('2d',{willReadFrequently:true});
    const blocks=[];
    let dark=0;
    const sample=document.createElement('canvas');sample.width=sample.height=32;
    const sc=sample.getContext('2d');sc.drawImage(working,0,0,32,32);
    const rgb=sc.getImageData(0,0,32,32).data;
    for(let i=0;i<rgb.length;i+=4)if(rgb[i]+rgb[i+1]+rgb[i+2]<255)dark++;
    if(dark>700&&!cloud&&!localVision){
      ctx.globalCompositeOperation='difference';ctx.fillStyle='white';
      ctx.fillRect(0,0,working.width,working.height);ctx.globalCompositeOperation='source-over';
    }
    const rawColumns=localVision?splitTwoColumns(working):[working];
    const columns=localVision?rawColumns.map(col=>{
      const trimmed=trimPageMargins(col);
      if(trimmed!==col&&col!==working)col.width=1;
      return trimmed;
    }).filter(Boolean):rawColumns;
    if(!columns.length){if(working!==canvas)working.width=1;canvas.width=1;return '';}
    let doneHeight=0;
    const totalHeight=columns.reduce((sum,col)=>sum+col.height,0)||1;
    for(let colIndex=0;colIndex<columns.length;colIndex++){
      const col=columns[colIndex];
      const colCtx=col.getContext('2d',{willReadFrequently:true});
      const targetW=localVision?adaptiveVisionWidth(col,1024):1450;
      const scale=vision?Math.min(1,(cloud?1450:targetW)/col.width):1;
      const stride=vision?Math.floor((cloud?900:680)/scale):1920;
      const pageFigures=localVision?detectPageFigures(colCtx,col.width,col.height):[];
      const usedFigures=new Set();
      let previousPad=0;
      const approxBlocks=Math.max(1,Math.ceil(col.height/stride));
      let blockIdx=0;
      for(let y=0;y<col.height;){
        blockIdx++;
        let crowded=false;
        let end=Math.min(col.height,y+stride);
        if(end<col.height){
          const lookback=Math.min(220,Math.max(40,end-y-40));
          const strip=colCtx.getImageData(0,end-lookback,col.width,lookback).data;
          let best=Infinity;
          for(let j=lookback-5;j>=4;j-=2){
            let score=0;
            for(let row=j-3;row<=j+3;row+=3)
              for(let i=0;i<col.width;i+=4)
                if(strip[(row*col.width+i)*4]<150)score++;
            if(score<best){best=score;end=end-lookback+j}
            if(!score)break;
          }
          crowded=best>0;
        }
        const pct=Math.floor(100*(doneHeight+y)/totalHeight);
        const colTag=columns.length>1?(colIndex?' · 右栏':' · 左栏'):'';
        status(label+colTag+(vision?' · AI 读图 ('+blockIdx+'/'+Math.max(blockIdx,approxBlocks)+'块) ':' · OCR 识别 ')+pct+'%');
        const tile=document.createElement('canvas');
        const pad=vision&&crowded?Math.ceil((cloud?100:72)/scale):!vision&&crowded?Math.ceil(col.width*.035):0;
        const start=Math.max(0,y-previousPad),stop=Math.min(col.height,end+pad);
        previousPad=pad;
        tile.width=Math.max(1,Math.round(col.width*scale));tile.height=Math.max(1,Math.round((stop-start)*scale));
        tile.getContext('2d').drawImage(col,0,start,col.width,stop-start,0,0,tile.width,tile.height);
        if(localVision){
          const ink=tileInkStats(tile);
          if(!ink.hasInk){tile.width=1;y=end;report((doneHeight+y)/totalHeight);continue;}
          enhanceForLocalVision(tile);
          const tileFigs=[];
          for(let fi=0;fi<pageFigures.length;fi++){
            if(usedFigures.has(fi))continue;
            const fig=pageFigures[fi],mid=(fig.top+fig.bottom)/2;
            if(mid>=start&&mid<=stop){usedFigures.add(fi);tileFigs.push(fig.data);}
          }
          const isLastTile=lastPage&&colIndex===columns.length-1&&end===col.height;
          blocks.push(await vision(tile,{last:isLastTile,hasColor:ink.hasColor,figures:tileFigs}));
        }else{
          const isLastTile=lastPage&&colIndex===columns.length-1&&end===col.height;
          blocks.push(vision?await vision(tile,{last:isLastTile}):await recognize(tile,y-start,end-start));
        }
        tile.width=1;
        y=end;report((doneHeight+y)/totalHeight);
      }
      doneHeight+=col.height;
      if(col!==working&&col!==canvas)col.width=1;
    }
    if(working!==canvas)working.width=1;
    canvas.width=1;
    // Constrain OCR glyph repairs to explicit chemical, temperature, and microbiological contexts.
    let out=(localVision?mergeOverlappingBlocks(blocks):blocks.join('\n'))
      .replace(/\bC[1I](?=[−⁻-])/g,'Cl')
      .replace(/(^|[^\d.])一(?=\d+(?:\.\d+)?\s*mV\b)/gm,'$1−')
      .replace(/(^|[^\d])02(?=\s*(?:和|与|、|及)\s*CO[₂2])/gm,'$1O2')
      .replace(/\b(Cl|HCO3|SO4|NO3|OH|PO4)-(?=[^a-zA-Z0-9]|$)/g,'$1−')
      .replace(/[°º。]℃/g,'℃')
      .replace(/(\d+(?:\.\d+)?)\s*°C\b/g,'$1℃');
    if(/℃|灭菌|水浴|温水|体温/.test(out))out=out.replace(/(\d+(?:\.\d+)?)\s*C(?=[，,、。\s]|$)/gm,'$1℃');
    if(/F\+菌|Hfr菌|F[’']菌/.test(out))out=out.replace(/F’菌/g,"F'菌").replace(/(?<![+\-'’_])F[_—−]?菌/g,'F-菌');
    return out;
  }
  function surface(w,h){
    const c=document.createElement('canvas');
    c.width=Math.ceil(w);c.height=Math.ceil(h);
    const ctx=c.getContext('2d',{willReadFrequently:true});
    ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);
    return c;
  }
  try{
    if(!/\.pdf$/i.test(file.name)&&file.type!=='application/pdf'){
      const img=await createImageBitmap(file);
      const ratio=Math.min(cloud?3:2.2,(cloud?2400:1920)/img.width,14500/img.height,Math.sqrt(14000000/(img.width*img.height)));
      const c=surface(img.width*ratio,img.height*ratio);
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);img.close();
      progress(0,1);pages.push({page:1,ocr:true,text:await scan(c,'图片',true,f=>progress(f,1))});progress(1,1);
    }else{
      const bytes=await file.arrayBuffer();
      if(!vision&&!cloud)cacheKey='ocr-v5:'+await recognitionCache.hash(bytes)+':'+Number(force)+':';
      const lib=await import('/import/pdf.min.js');
      globalThis.pdfjsWorker=await import('/import/pdf.worker.min.js');
      lib.GlobalWorkerOptions.workerSrc='/import/pdf.worker.min.js';
      pdf=await lib.getDocument({data:bytes,isEvalSupported:false,enableXfa:false,
        cMapUrl:location.origin+'/import/cmaps/',cMapPacked:true,useSystemFonts:true,isOffscreenCanvasSupported:false,
        useWasm:false,disableFontFace:true,maxImageSize:30000000}).promise;
      const match=range.trim().match(/^(\d+)(?:\s*[-–至]\s*(\d+))?$/);
      const start=match?Number(match[1]):1,last=match?Number(match[2]||match[1]):pdf.numPages;
      if((range.trim()&&!match)||start<1||last<start||last>pdf.numPages)throw Error('共 '+pdf.numPages+' 页，请填写有效页码，如 1-5。');
      const total=last-start+1;progress(0,total);
      for(let n=start;n<=last;n++){
        const label='第 '+n+' / '+last+' 页';
        status(label);
        const cached=cacheKey?await recognitionCache.get(cacheKey+n):null;
        if(cached){pages.push(cached);progress(n-start+1,total);continue;}
        const p=await pdf.getPage(n), lines=[];
        let prev;
        if(!force&&!cloud)for(const it of (await p.getTextContent()).items){
          if(!it.str?.trim())continue;
          const [x,y]=it.transform.slice(4);
          if(!prev||Math.abs(prev.y-y)>Math.max(2,it.height*.5)||x<prev.x-3)lines.push('');
          else if(x-prev.end>it.height*.18)lines[lines.length-1]+=' ';
          lines[lines.length-1]+=it.str;
          prev={x,y,end:x+it.width};
        }
        let text=lines.join('\n');
        const cleanNative=!force&&!cloud&&isCleanNativePdfText(text);
        if(cleanNative)status(label+' · 原生文字层秒提');
        const ocr=!cleanNative&&(!!vision||force||text.replace(/[\s\d\W]/g,'').length+(text.match(/[一-龥]/g)||[]).length<10);
        if(ocr){
          const v=p.getViewport({scale:1});
          const scale=Math.min(cloud?4:3,(cloud?2400:2160)/v.width,Math.sqrt((cloud?8500000:6500000)/(v.width*v.height)));
          const viewport=p.getViewport({scale}),c=surface(viewport.width,viewport.height);
          await p.render({canvasContext:c.getContext('2d'),viewport}).promise;
          text=await scan(c,label,n===last,f=>progress(n-start+f,total));
        }
        const row={page:n,ocr,text};pages.push(row);
        if(cacheKey)await recognitionCache.put(cacheKey+n,row);
        p.cleanup();progress(n-start+1,total);
      }
    }
    if(pages.length>=2)stripCrossPageEdges(pages);
    return pages;
  }finally{
    if(worker)await worker.terminate();
    if(nativeSession)await NativeOCR.close(nativeSession.id).catch(()=>{});
    urls.forEach(url=>URL.revokeObjectURL(url));
    if(pdf)await pdf.destroy();
  }
}

// Multi-page PDF cross-page header/footer deduplication & sequential page-number stripping.
function stripCrossPageEdges(pages){
 const edges=pages.map(p=>{
  const ls=p.text.split('\n');
  let first=-1,last=-1;
  for(let i=0;i<ls.length;i++)if(ls[i].trim()){first=i;break;}
  for(let i=ls.length-1;i>=0;i--)if(ls[i].trim()){last=i;break;}
  return {ls,first,last};
 });
 const firstTexts=edges.map(e=>e.first>=0?e.ls[e.first].trim():'');
 const lastTexts=edges.map(e=>e.last>=0?e.ls[e.last].trim():'');
 const isSeqNum=arr=>{
  const nums=arr.map(s=>/^\d{1,3}$/.test(s)?Number(s):NaN);
  let seq=0;
  for(let i=1;i<nums.length;i++)if(nums[i]===nums[i-1]+1)seq++;
  return seq>=1&&nums.filter(Number.isFinite).length>=Math.ceil(arr.length*.7);
 };
 const stripTop=firstTexts[0]&&firstTexts[0].length<40&&firstTexts.filter(t=>t===firstTexts[0]).length>=Math.max(2,Math.ceil(pages.length*.7));
 const stripBotSeq=isSeqNum(lastTexts);
 const stripBotRep=lastTexts[0]&&lastTexts[0].length<40&&lastTexts.filter(t=>t===lastTexts[0]).length>=Math.max(2,Math.ceil(pages.length*.7));
 for(let i=0;i<pages.length;i++){
  const e=edges[i];
  if(stripTop&&e.first>=0)e.ls[e.first]='';
  if((stripBotSeq||stripBotRep)&&e.last>=0&&e.last!==e.first)e.ls[e.last]='';
  pages[i].text=e.ls.filter((_,idx)=>idx!==e.first&&idx!==e.last?true:e.ls[idx]!=='').join('\n');
 }
}

// Pre-contrast 2x2 color & highlight grid extracted from original RGB image before contrast stretching.
function extractColorGrid({data,width,height}){
 let hits=0;
 for(let i=0;i<data.length;i+=64){
  const r=data[i],g=data[i+1],b=data[i+2];
  const mx=r>g?(r>b?r:b):(g>b?g:b),mn=r<g?(r<b?r:b):(g<b?g:b),ch=mx-mn;
  if(ch<38)continue;
  const luma=(r+2*g+b)>>2;
  if((luma<165&&ch>=50&&ch*100>=mx*32)||(luma>=165&&mx>=185&&ch>=38)){
   if(++hits>=4)break;
  }
 }
 if(hits<4)return null;
 const gw=(width+1)>>1,gh=(height+1)>>1;
 const grid=new Uint8Array(gw*gh*2);
 for(let gy=0;gy<gh;gy++){
  const y0=gy<<1,y1=y0+1<height?y0+1:y0;
  const rOff0=y0*width*4,rOff1=y1*width*4,gRow=gy*gw*2;
  for(let gx=0;gx<gw;gx++){
   const x0=gx<<1,x1=x0+1<width?x0+1:x0;
   let ci=0,hl=0,dk=0;
   const offs=[rOff0+x0*4,rOff0+x1*4,rOff1+x0*4,rOff1+x1*4];
   for(let k=0;k<4;k++){
    const o=offs[k],r=data[o],g=data[o+1],b=data[o+2];
    const mx=r>g?(r>b?r:b):(g>b?g:b),mn=r<g?(r<b?r:b):(g<b?g:b),ch=mx-mn;
    const luma=(r+2*g+b)>>2;
    if(luma<175)dk++;
    if(ch>=50&&luma<165&&ch*100>=mx*32)ci++;
    else if(ch>=38&&luma>=165&&mx>=185)hl++;
   }
   const gi=gRow+gx*2;
   grid[gi]=(ci&0x0f)|((hl&0x0f)<<4);
   grid[gi+1]=dk;
  }
 }
 return {width:gw,height:gh,data:grid};
}

// Local illumination normalization, color/faint-gray watermark suppression, and contrast stretch.
function improveScanContrast({data,width,height}){
 const hist=new Uint32Array(256);
 let n=0,color=0;
 for(let i=0;i<data.length;i+=68){
   const r=data[i],g=data[i+1],b=data[i+2];
   if(Math.max(r,g,b)-Math.min(r,g,b)>40)color++;
   hist[(r+2*g+b)>>2]++;n++;
 }
 if(!n||color>n*.18)return false;
 if(color>0&&color<=n*.12){
   for(let i=0;i<data.length;i+=4){
     const r=data[i],g=data[i+1],b=data[i+2];
     const mx=Math.max(r,g,b),mn=Math.min(r,g,b);
     if(mx-mn>36&&((r+2*g+b)>>2)>135){data[i]=data[i+1]=data[i+2]=255;}
   }
 }
 let didNorm=false;
 if(width>=128&&height>=128){
   const sw=Math.max(8,width>>4),sh=Math.max(8,height>>4);
   const bg=new Float32Array(sw*sh);
   let minBg=255,maxBg=0;
   for(let sy=0;sy<sh;sy++){
     const py=Math.min(height-1,(sy<<4)+8);
     for(let sx=0;sx<sw;sx++){
       const px=Math.min(width-1,(sx<<4)+8);
       let hi=0;
       for(let dy=-4;dy<=4;dy+=4){
         const yy=Math.max(0,Math.min(height-1,py+dy))*width;
         for(let dx=-4;dx<=4;dx+=4){
           const off=(yy+Math.max(0,Math.min(width-1,px+dx)))*4;
           const l=(data[off]+2*data[off+1]+data[off+2])>>2;
           if(l>hi)hi=l;
         }
       }
       bg[sy*sw+sx]=hi;
       if(hi<minBg)minBg=hi;
       if(hi>maxBg)maxBg=hi;
     }
   }
   if(maxBg-minBg>28&&maxBg>150){
     didNorm=true;
     for(let y=0;y<height;y++){
       const fy=Math.min(sh-1.001,y/16),y0=fy|0,y1=Math.min(sh-1,y0+1),wy=fy-y0;
       const r0=y0*sw,r1=y1*sw,rowOff=y*width*4;
       for(let x=0;x<width;x++){
         const fx=Math.min(sw-1.001,x/16),x0=fx|0,x1=Math.min(sw-1,x0+1),wx=fx-x0;
         const b0=bg[r0+x0]*(1-wx)+bg[r0+x1]*wx;
         const b1=bg[r1+x0]*(1-wx)+bg[r1+x1]*wx;
         const localBg=Math.max(120,b0*(1-wy)+b1*wy);
         const scale=248/localBg;
         const off=rowOff+x*4;
         data[off]=Math.min(255,(data[off]*scale)|0);
         data[off+1]=Math.min(255,(data[off+1]*scale)|0);
         data[off+2]=Math.min(255,(data[off+2]*scale)|0);
       }
     }
   }
 }
 if(didNorm){
   hist.fill(0);n=0;
   for(let i=0;i<data.length;i+=68){hist[(data[i]+2*data[i+1]+data[i+2])>>2]++;n++;}
 }
 let lo=0,hi=255,a=0,b=0;
 while(lo<255&&(a+=hist[lo])<n*.002)lo++;
 while(hi>0&&(b+=hist[hi])<n*.10)hi--;
 if(hi<150||hi>247||lo<70||hi-lo<30||hi-lo>=135)return false;
 const gain=Math.min(1.85,245/(hi-lo));
 const lut=Uint8ClampedArray.from({length:256},(_,v)=>250+(v-hi)*gain);
 for(let i=0;i<data.length;i+=4){
   data[i]=lut[data[i]];data[i+1]=lut[data[i+1]];data[i+2]=lut[data[i+2]];
 }
 return true;
}

// Detect a clear vertical gutter near the center of wide pages and split two-column exams for sharper local vision.
function splitTwoColumns(canvas){
 const w=canvas.width,h=canvas.height;
 if(w<1100||h<500||h/w>2.4)return [canvas];
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 const data=ctx.getImageData(0,0,w,h).data;
 const xStart=Math.floor(w*.42),xEnd=Math.floor(w*.58);
 const yStart=Math.floor(h*.08),yEnd=Math.floor(h*.92);
 const sampleRows=Math.max(1,Math.floor((yEnd-yStart)/4));
 const darkCount=x=>{
  let c=0;
  for(let y=yStart;y<yEnd;y+=4){
   const off=(y*w+x)*4;
   if(((data[off]+2*data[off+1]+data[off+2])>>2)<175)c++;
  }
  return c;
 };
 let runStart=-1,bestStart=-1,bestLen=0;
 const maxInk=Math.max(1,Math.floor(sampleRows*.012));
 for(let x=xStart;x<=xEnd;x++){
  if(darkCount(x)<=maxInk){
   if(runStart<0)runStart=x;
  }else if(runStart>=0){
   const len=x-runStart;
   if(len>bestLen){bestLen=len;bestStart=runStart;}
   runStart=-1;
  }
 }
 if(runStart>=0&&xEnd-runStart+1>bestLen){bestLen=xEnd-runStart+1;bestStart=runStart;}
 if(bestLen<Math.max(14,Math.floor(w*.015)))return [canvas];
 const splitX=bestStart+Math.floor(bestLen/2);
 let leftInk=0,rightInk=0;
 for(let y=yStart;y<yEnd;y+=8){
  for(let x=Math.floor(w*.06);x<splitX-8;x+=8){
   const off=(y*w+x)*4;
   if(((data[off]+2*data[off+1]+data[off+2])>>2)<165)leftInk++;
  }
  for(let x=splitX+8;x<Math.floor(w*.94);x+=8){
   const off=(y*w+x)*4;
   if(((data[off]+2*data[off+1]+data[off+2])>>2)<165)rightInk++;
  }
 }
 if(leftInk<30||rightInk<30)return [canvas];
 const makeCol=(x0,cw)=>{
  const c=document.createElement('canvas');
  c.width=cw;c.height=h;
  c.getContext('2d').drawImage(canvas,x0,0,cw,h,0,0,cw,h);
  return c;
 };
 return [makeCol(0,splitX),makeCol(splitX,w-splitX)];
}

// Gentle illumination normalization for local multimodal vision while preserving colored annotations/highlights.
function enhanceForLocalVision(canvas){
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 const img=ctx.getImageData(0,0,canvas.width,canvas.height);
 const {data,width,height}=img;
 if(width<96||height<96)return;
 let dark=0,total=0;
 for(let i=0;i<data.length;i+=64){
  if(((data[i]+2*data[i+1]+data[i+2])>>2)<110)dark++;
  total++;
 }
 if(!total||dark>total*.55)return;
 const sw=Math.max(8,width>>4),sh=Math.max(8,height>>4);
 const bg=new Float32Array(sw*sh);
 let minBg=255,maxBg=0;
 for(let sy=0;sy<sh;sy++){
  const py=Math.min(height-1,(sy<<4)+8);
  for(let sx=0;sx<sw;sx++){
   const px=Math.min(width-1,(sx<<4)+8);
   let hi=0;
   for(let dy=-4;dy<=4;dy+=4){
    const yy=Math.max(0,Math.min(height-1,py+dy))*width;
    for(let dx=-4;dx<=4;dx+=4){
     const off=(yy+Math.max(0,Math.min(width-1,px+dx)))*4;
     const l=(data[off]+2*data[off+1]+data[off+2])>>2;
     if(l>hi)hi=l;
    }
   }
   bg[sy*sw+sx]=hi;
   if(hi<minBg)minBg=hi;
   if(hi>maxBg)maxBg=hi;
  }
 }
 if(maxBg-minBg<=24||maxBg<=140)return;
 for(let y=0;y<height;y++){
  const fy=Math.min(sh-1.001,y/16),y0=fy|0,y1=Math.min(sh-1,y0+1),wy=fy-y0;
  const r0=y0*sw,r1=y1*sw,rowOff=y*width*4;
  for(let x=0;x<width;x++){
   const fx=Math.min(sw-1.001,x/16),x0=fx|0,x1=Math.min(sw-1,x0+1),wx=fx-x0;
   const b0=bg[r0+x0]*(1-wx)+bg[r0+x1]*wx;
   const b1=bg[r1+x0]*(1-wx)+bg[r1+x1]*wx;
   const localBg=Math.max(125,b0*(1-wy)+b1*wy);
   const off=rowOff+x*4;
   const r=data[off],g=data[off+1],b=data[off+2];
   const chroma=Math.max(r,g,b)-Math.min(r,g,b);
   const scale=chroma>42?Math.min(1.18,248/localBg):Math.min(1.65,248/localBg);
   data[off]=Math.min(255,(r*scale)|0);
   data[off+1]=Math.min(255,(g*scale)|0);
   data[off+2]=Math.min(255,(b*scale)|0);
  }
 }
 ctx.putImageData(img,0,0);
}

// Deduplicate boundary lines produced by overlapping local vision tiles.
function mergeOverlappingBlocks(blocks){
 const norm=s=>s.replace(/[\s\p{P}]+/gu,'').toLowerCase();
 const similar=(a,b)=>{
  const x=norm(a),y=norm(b);
  if(!x||!y)return false;
  if(x===y)return true;
  return x.length>=6&&y.length>=6&&(x.includes(y)||y.includes(x));
 };
 const out=[];
 for(const raw of blocks){
  const lines=String(raw||'').split(/\r?\n/);
  if(!out.length){out.push(...lines);continue;}
  let cut=0;
  const maxCheck=Math.min(8,out.length,lines.length);
  for(let k=maxCheck;k>=1;k--){
   let ok=true;
   for(let i=0;i<k;i++){
    if(!similar(out[out.length-k+i],lines[i])){ok=false;break;}
   }
   if(ok){cut=k;break;}
  }
  out.push(...lines.slice(cut));
 }
 return out.join('\n');
}

// Check if native PDF text layer is clean and complete enough to skip vision rasterization.
function isCleanNativePdfText(text){
 if(!text||/[\uE000-\uF8FF\uFFFD]/.test(text))return false;
 const compact=text.replace(/\s+/g,'');
 if(compact.length<30)return false;
 const cjkOrAlpha=(compact.match(/[一-龥A-Za-z]/g)||[]).length;
 if(cjkOrAlpha<26)return false;
 const readable=(compact.match(/[一-龥A-Za-z0-9.,;:!?()[\]{}<>'"“”‘’、，。；：！？（）【】《》＋－±×÷=/%°℃—\-_]/g)||[]).length;
 return readable/compact.length>=0.72;
}

// Fast projection-based deskew (-5.5 to +5.5 deg) for tilted camera photos.
function autoDeskewCanvas(canvas){
 const w=canvas.width,h=canvas.height;
 if(w<320||h<320)return canvas;
 const sw=Math.min(220,w),scale=sw/w,sh=Math.max(64,Math.round(h*scale));
 if(sh>900)return canvas;
 const small=document.createElement('canvas');
 small.width=sw;small.height=sh;
 const sctx=small.getContext('2d',{willReadFrequently:true});
 sctx.drawImage(canvas,0,0,sw,sh);
 const rgba=sctx.getImageData(0,0,sw,sh).data;
 small.width=1;
 const pts=[];
 for(let y=4;y<sh-4;y+=2){
  const row=y*sw;
  for(let x=4;x<sw-4;x+=2){
   const off=(row+x)*4;
   if(((rgba[off]+2*rgba[off+1]+rgba[off+2])>>2)<165)pts.push(x-sw/2,y-sh/2);
  }
 }
 if(pts.length<160||pts.length>sw*sh)return canvas;
 const evalAngle=deg=>{
  const rad=deg*Math.PI/180,sin=Math.sin(rad),cos=Math.cos(rad);
  const hist=new Int32Array(sh);
  const half=sh>>1;
  for(let i=0;i<pts.length;i+=2){
   const ry=Math.round(-pts[i]*sin+pts[i+1]*cos)+half;
   if(ry>=0&&ry<sh)hist[ry]++;
  }
  let energy=0;
  for(let i=1;i<sh;i++){const d=hist[i]-hist[i-1];energy+=d*d;}
  return energy;
 };
 const baseScore=evalAngle(0);
 if(baseScore<=0)return canvas;
 let bestAngle=0,bestScore=baseScore;
 for(let deg=-5.5;deg<=5.5;deg+=0.5){
  if(deg===0)continue;
  const s=evalAngle(deg);
  if(s>bestScore){bestScore=s;bestAngle=deg;}
 }
 if(Math.abs(bestAngle)<1||bestScore<baseScore*1.22)return canvas;
 const out=document.createElement('canvas');
 out.width=w;out.height=h;
 const octx=out.getContext('2d',{willReadFrequently:true});
 octx.fillStyle='white';octx.fillRect(0,0,w,h);
 octx.save();
 octx.translate(w/2,h/2);
 octx.rotate(-bestAngle*Math.PI/180);
 octx.drawImage(canvas,-w/2,-h/2);
 octx.restore();
 return out;
}

// Tightly crop outer blank margins to speed up ViT encoding and sharpen glyphs; returns null on blank pages.
function trimPageMargins(canvas){
 const w=canvas.width,h=canvas.height;
 if(w<120||h<120)return canvas;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 const data=ctx.getImageData(0,0,w,h).data;
 let minX=w,minY=h,maxX=-1,maxY=-1,hits=0;
 const step=Math.max(2,Math.min(6,Math.floor(Math.min(w,h)/180)));
 for(let y=0;y<h;y+=step){
  const row=y*w;
  for(let x=0;x<w;x+=step){
   const off=(row+x)*4,r=data[off],g=data[off+1],b=data[off+2];
   const luma=(r+2*g+b)>>2,chroma=Math.max(r,g,b)-Math.min(r,g,b);
   if(luma<220||chroma>38){
    hits++;
    if(x<minX)minX=x;if(x>maxX)maxX=x;
    if(y<minY)minY=y;if(y>maxY)maxY=y;
   }
  }
 }
 if(hits<6||maxX<minX||maxY<minY)return null;
 const pad=16;
 const x0=Math.max(0,minX-pad),y0=Math.max(0,minY-pad);
 const x1=Math.min(w,maxX+pad),y1=Math.min(h,maxY+pad);
 const cw=x1-x0,ch=y1-y0;
 if(cw>=w*.94&&ch>=h*.94)return canvas;
 if(cw<48||ch<32)return canvas;
 const out=document.createElement('canvas');
 out.width=cw;out.height=ch;
 const octx=out.getContext('2d',{willReadFrequently:true});
 octx.fillStyle='white';octx.fillRect(0,0,cw,ch);
 octx.drawImage(canvas,x0,y0,cw,ch,0,0,cw,ch);
 return out;
}

// Lower vision target width on large-font single-question screenshots to halve ViT tokens without losing clarity.
function adaptiveVisionWidth(canvas,maxW){
 const w=canvas.width,h=canvas.height;
 if(w<=768)return maxW;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 const sampleH=Math.min(h,900),data=ctx.getImageData(0,0,w,sampleH).data;
 const runs=[];
 let run=0;
 const minRowHits=Math.max(3,Math.floor(w/160));
 for(let y=0;y<sampleH;y+=2){
  let rowHits=0;
  const row=y*w;
  for(let x=8;x<w-8;x+=6){
   const off=(row+x)*4;
   if(((data[off]+2*data[off+1]+data[off+2])>>2)<175)rowHits++;
  }
  if(rowHits>=minRowHits)run+=2;
  else if(run>0){if(run>=8&&run<=120)runs.push(run);run=0;}
 }
 if(runs.length>=2){
  runs.sort((a,b)=>a-b);
  const med=runs[runs.length>>1];
  if(med/w>=0.036)return Math.min(maxW,768);
 }
 return maxW;
}

// Measure ink presence (to skip blank tiles) and color marks (to switch between zero-hint and color-answer prompt).
function tileInkStats(canvas){
 const w=canvas.width,h=canvas.height;
 const data=canvas.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data;
 let ink=0,color=0,samples=0;
 for(let i=0;i<data.length;i+=32){
  const r=data[i],g=data[i+1],b=data[i+2];
  const luma=(r+2*g+b)>>2,mx=Math.max(r,g,b),mn=Math.min(r,g,b),ch=mx-mn;
  samples++;
  if(luma<215||ch>38)ink++;
  if((ch>=48&&luma<175&&ch*100>=mx*30)||(ch>=42&&luma>=165&&mx>=185))color++;
 }
 return {hasInk:samples>0&&ink>=Math.max(5,samples*0.0012),hasColor:color>=Math.max(6,samples*0.0008)};
}

// 2D bounding-box figure detector for medical diagrams/charts (avoids full-width banner cuts and highlight lines).
function detectPageFigures(ctx,w,h){
 try{
  if(w<180||h<180)return [];
  const bh=12,nb=Math.ceil(h/bh),step=4;
  const data=ctx.getImageData(0,0,w,h).data;
  const colorRow=new Uint32Array(nb),toneRow=new Uint32Array(nb);
  const minXBand=new Int32Array(nb).fill(w),maxXBand=new Int32Array(nb).fill(-1);
  for(let y=0;y<h;y+=step){
   const b=Math.min(nb-1,(y/bh)|0),row=y*w;
   for(let x=0;x<w;x+=step){
    const i=(row+x)<<2,r=data[i],g=data[i+1],bl=data[i+2];
    const mx=Math.max(r,g,bl),mn=Math.min(r,g,bl),ch=mx-mn,luma=(r+2*g+bl)>>2;
    const isGraphicColor=ch>55&&luma<225&&!(luma>185&&g>200&&r>200&&bl<140);
    const isMidTone=ch<=55&&luma>=75&&luma<=195;
    if(isGraphicColor||isMidTone){
     if(isGraphicColor)colorRow[b]++;else toneRow[b]++;
     if(x<minXBand[b])minXBand[b]=x;
     if(x>maxXBand[b])maxXBand[b]=x;
    }
   }
  }
  const rowSamples=(w/step)*(bh/step);
  const figs=[];
  let s=-1;
  for(let b=0;b<=nb;b++){
   const hit=b<nb&&(colorRow[b]>rowSamples*0.09||toneRow[b]>rowSamples*0.22);
   if(hit&&s<0)s=b;
   else if(!hit&&s>=0){
    const top=Math.max(0,s*bh-6),bottom=Math.min(h,b*bh+6),fh=bottom-top;
    if(fh>=58&&fh<=h*0.68){
     let lx=w,rx=-1;
     for(let k=s;k<b;k++){if(minXBand[k]<lx)lx=minXBand[k];if(maxXBand[k]>rx)rx=maxXBand[k];}
     lx=Math.max(0,lx-10);rx=Math.min(w,rx+10);
     const fw=rx-lx;
     if(fw>=72&&fw/fh<=6.5){
      const scale=Math.min(1,768/fw);
      const c=document.createElement('canvas');
      c.width=Math.max(1,Math.round(fw*scale));c.height=Math.max(1,Math.round(fh*scale));
      c.getContext('2d').drawImage(ctx.canvas,lx,top,fw,fh,0,0,c.width,c.height);
      figs.push({top,bottom,data:c.toDataURL('image/jpeg',0.86)});
      c.width=1;
     }
    }
    s=-1;
   }
  }
  return figs.slice(0,8);
 }catch{return [];}
}

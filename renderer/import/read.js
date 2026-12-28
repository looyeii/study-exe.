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
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    const blocks=[];
    let dark=0;
    const sample=document.createElement('canvas');sample.width=sample.height=32;
    const sc=sample.getContext('2d');sc.drawImage(canvas,0,0,32,32);
    const rgb=sc.getImageData(0,0,32,32).data;
    for(let i=0;i<rgb.length;i+=4)if(rgb[i]+rgb[i+1]+rgb[i+2]<255)dark++;
    if(dark>700&&!cloud){
      ctx.globalCompositeOperation='difference';ctx.fillStyle='white';
      ctx.fillRect(0,0,canvas.width,canvas.height);ctx.globalCompositeOperation='source-over';
    }
    // Split tall screenshots at nearly blank rows to bound OCR working memory.
    const scale=vision?Math.min(1,(cloud?1450:960)/canvas.width):1;
    const stride=vision?Math.floor((cloud?900:872)/scale):1920;
    let previousPad=0;
    for(let y=0;y<canvas.height;){
      let crowded=false;
      let end=Math.min(canvas.height,y+stride);
      if(end<canvas.height){
        const strip=ctx.getImageData(0,end-220,canvas.width,220).data;
        let best=Infinity;
        for(let j=215;j>=4;j-=2){
          let score=0;
          for(let row=j-3;row<=j+3;row+=3)
            for(let i=0;i<canvas.width;i+=4)
              if(strip[(row*canvas.width+i)*4]<150)score++;
          if(score<best){best=score;end=y+stride-220+j}
          if(!score)break;
        }
        crowded=best>0;
      }
      status(label+(vision?' · AI 读图 ':' · 识别文字 ')+Math.floor(100*y/canvas.height)+'%');
      const tile=document.createElement('canvas');
      const pad=cloud&&vision&&crowded?Math.ceil(100/scale):!vision&&crowded?Math.ceil(canvas.width*.035):0;
      const start=Math.max(0,y-previousPad),stop=Math.min(canvas.height,end+pad);
      previousPad=pad;
      tile.width=Math.max(1,Math.round(canvas.width*scale));tile.height=Math.max(1,Math.round((stop-start)*scale));
      tile.getContext('2d').drawImage(canvas,0,start,canvas.width,stop-start,0,0,tile.width,tile.height);
      blocks.push(vision?await vision(tile,{last:lastPage&&end===canvas.height}):await recognize(tile,y-start,end-start));
      tile.width=1;
      y=end;report(y/canvas.height);
    }
    canvas.width=1;
    // Constrain OCR glyph repairs to explicit chemical, temperature, and microbiological contexts.
    let out=blocks.join('\n')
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
        if(!force&&!vision)for(const it of (await p.getTextContent()).items){
          if(!it.str?.trim())continue;
          const [x,y]=it.transform.slice(4);
          if(!prev||Math.abs(prev.y-y)>Math.max(2,it.height*.5)||x<prev.x-3)lines.push('');
          else if(x-prev.end>it.height*.18)lines[lines.length-1]+=' ';
          lines[lines.length-1]+=it.str;
          prev={x,y,end:x+it.width};
        }
        let text=lines.join('\n');
        const ocr=!!vision||force||text.replace(/[\s\d\W]/g,'').length+(text.match(/[一-龥]/g)||[]).length<10;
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

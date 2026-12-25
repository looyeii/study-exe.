'use strict';
// MS-CFB directory + MS-DOC FibRgFcLcb97.Clx and PlcPcd. Only read main story text.
async function legacyWord(file){
 const buf=new Uint8Array(await file.arrayBuffer());
 if(typeof window!=='undefined'&&window.BankFiles?.convertDoc&&buf.length<=64*1024*1024){try{const converted=await BankFiles.convertDoc(buf);if(converted?.length)return await docx(new File([converted],file.name.replace(/\.doc$/i,'.docx')));}catch{}}
 const bad=()=>{throw Error('无法读取此 .doc。请用 Word 97–2003 文档或另存为 .docx。')};
 if(buf.length<64)bad();
 const view=a=>new DataView(a.buffer,a.byteOffset,a.byteLength);
 const u16=(a,i)=>view(a).getUint16(i,true),u32=(a,i)=>view(a).getUint32(i,true);
 const utf=new TextDecoder('utf-16le');
 if(u16(buf,0)===0x4b50)return docx(file);
 if(![208,207,17,224,161,177,26,225].every((v,i)=>buf[i]===v)){
   const head=new TextDecoder().decode(buf.subarray(0,1024));
   if(/<(html|body|table|p)\b/i.test(head)){
     const html=new TextDecoder(/charset\s*=\s*["']?(gb|cp936)/i.test(head)?'gb18030':'utf-8').decode(buf);
     return {text:pageText(html),media:{}};
   }
   bad()
 }
 if(buf.length<512||![9,12].includes(u16(buf,30))||u16(buf,32)!==6)bad();
 const unit=1<<u16(buf,30),limit=Math.floor(buf.length/unit)-1;
 function sector(i){
   if(i>=limit)bad();
   return buf.subarray((i+1)*unit,(i+2)*unit);
 }
 const fat=[],seen=new Set(),count=u32(buf,44);
 if(!count||count>limit)bad();
 function addFat(block,start,end){
   for(let i=start;i<end&&fat.length<count;i+=4){
     const id=u32(block,i);if(id<limit)fat.push(sector(id));
   }
 }
 addFat(buf,76,512);
 for(let next=u32(buf,68);fat.length<count&&next<limit;){
   if(seen.has(next))bad();seen.add(next);
   const block=sector(next);addFat(block,0,unit-4);next=u32(block,unit-4);
 }
 if(fat.length!==count)bad();
 let mini,miniFat;
 function chain(id,len,small=false){
   const width=small?64:unit,visited=new Set(),pieces=[];
   if(len>buf.length||len>24*1024*1024)bad();
   let total=0;
   while(id<0xfffffffa&&(len===undefined||total<len)){
     if(visited.has(id)||total>24*1024*1024)bad();visited.add(id);
     const part=small?mini.subarray(id*64,id*64+64):sector(id);
     if(part.length!==width)bad();
     pieces.push(part);total+=width;
     if(small)id=u32(miniFat,id*4);
     else{
       const f=fat[Math.floor(id*4/unit)];
       if(!f)bad();
       id=u32(f,id*4%unit);
     }
   }
   if(total<(len||0))bad();
   const out=new Uint8Array(total);pieces.forEach((v,i)=>out.set(v,i*width));
   return out.subarray(0,len??total);
 }
 const directory=chain(u32(buf,48)),entries=new Map();
 for(let pos=0;pos+128<=directory.length;pos+=128){
   const length=u16(directory,pos+64);
   if(length<2||length>64)continue;
   const name=utf.decode(directory.subarray(pos,pos+length-2));
   entries.set(name,[u32(directory,pos+116),u32(directory,pos+120)]);
 }
 const stream=name=>{
   const obj=entries.get(name);if(!obj)bad();
   if(obj[1]>=4096)return chain(...obj);
   if(!mini){
     mini=chain(...entries.get('Root Entry'));
     miniFat=chain(u32(buf,60),u32(buf,64)*unit);
   }
   return chain(...obj,true);
 };
 const word=stream('WordDocument');
 if(word.length<426||u16(word,0)!==0xa5ec)bad();
 const flags=u16(word,10);
 if(flags&0x8100)throw Error('该 Word 文档受密码保护，请先解密。');
 const table=stream(flags&512?'1Table':'0Table');
 const cpMax=u32(word,76),off=u32(word,418),len=u32(word,422);
 if(cpMax>5000000||off+len>table.length)bad();
 let pos=off;
 while(table[pos]===1)pos+=3+u16(table,pos+1);
 if(table[pos]!==2)bad();
 const size=u32(table,pos+1),n=(size-4)/12;
 if(!Number.isInteger(n)||n<1||n>200000||pos+5+size>off+len)bad();
 pos+=5;
 let text='';
 const western=new TextDecoder('windows-1252');
 for(let i=0;i<n;i++){
   const start=u32(table,pos+i*4),end=Math.min(cpMax,u32(table,pos+i*4+4));
   if(start>=cpMax)break;
   if(end<start)bad();
   const fc=u32(table,pos+4*(n+1)+i*8+2),compact=!!(fc&0x40000000);
   const from=(fc&0x3fffffff)/(compact?2:1),to=from+(end-start)*(compact?1:2);
   if(to>word.length)bad();
   text+=(compact?western:utf).decode(word.subarray(from,to));
 }
 text=text.replace(/\x13[^\x13\x14\x15]*\x14/g,'').replace(/\x13[^\x13\x15]*\x15/g,'')
   .replace(/[\x07\x0b\x0c\r]/g,'\n').replace(/[\x00-\x06\x08\x0e-\x1f]/g,'').trim();
 if(!text)bad();return {text,media:{}};
}

// Match separate answer chapters by heading and exact question number.
function wordSections(text){
 const parts=text.split(/^\s*【参考答案】?\s*$/m);
 if(parts.length!==2)return null;
 const split=t=>{
   const groups=new Map();let mode='';
   for(const line of t.split('\n').map(clean).filter(Boolean)){
     const m=line.match(/^[一二三四五六七八九十]+[.、．]\s*(名词解释|填空题|选择题|问答题|简答题|判断题|论述题)[：:]?$/);
     if(m){mode=m[1];if(!groups.has(mode))groups.set(mode,[]);continue}
     if(mode&&!/^[ABX]\d?型题[：:]?$/.test(line))groups.get(mode).push(line);
   }
   return groups;
 };
  const questions=split(parts[0]),answers=split(parts[1]);
  if(questions.size<2||[...questions.keys()].some(k=>!answers.has(k)))return null;
  // Subjective sections need the full answer-zone parser: their answers can
  // contain numbered points, multiple paragraphs and per-blank lists.
  if([...questions.keys()].some(k=>['填空题','问答题','简答题','名词解释','论述题'].includes(k)))return null;
 const number=/^(\d{1,4})[.、．]\s*(.*)$/;
 const collect=lines=>{
   const rows=[];let current;
   for(const s of lines){
     const m=s.match(number);
     if(m){current={no:m[1],text:m[2]};rows.push(current)}
     else if(current)current.text+='\n'+s;
   }
   return rows;
 };
 const out=[];
 for(const [name,lines] of questions){
   let qs=collect(lines);
   if(!qs.length&&name==='名词解释')qs=lines.map((text,i)=>({text,no:String(i+1)}));
   const keys=new Map(),ambiguous=new Set();
   const add=(no,v)=>{if(keys.has(no)&&keys.get(no)!==v)ambiguous.add(no);keys.set(no,v)};
   if(name==='选择题'){
     const list=answers.get(name).join(' ').replace(/(\d+)([A-E])\.(?=\s|$)/g,'$1.$2');
     for(const m of list.matchAll(/(?:^|\s)(\d+)\s*[.、．]?\s*([A-H]+)(?=\s|$)/g))add(m[1],m[2]);
   }else for(const item of collect(answers.get(name)))add(item.no,item.text);
   if(!qs.length)return null;
   const seen=new Set();
   for(const {no,text:body} of qs){
     const a=ambiguous.has(no)||seen.has(no)?'':keys.get(no)||'';
     seen.add(no);
     const raw=no+'. '+body+(a?'\n参考答案：'+a:'');
     let row;
     if(name==='选择题'){
       const options=[],pieces=body.split(/(?:^|\s+)([A-H])[.．、:：)）]\s*/m);
       for(let i=1;i<pieces.length;i+=2){
         const ix=letters.indexOf(pieces[i]);while(options.length<=ix)options.push('');
         options[ix]=clean(pieces[i+1]).replace(/\n/g,' ');
       }
       row={stem:clean(pieces[0]),type:a.length>1?types[1]:types[0],options};
     }else row={stem:body,type:name==='填空题'?types[3]:name==='判断题'?types[2]:types[4],options:[]};
     out.push({...row,no,answer:a,chapter:name,note:'',raw,check:ambiguous.has(no)?'答案冲突':''});
   }
 }
 return auditRows(out);
}

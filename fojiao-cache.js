'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');

const APP_ID = 'wx5cb411f38f53a2eb';
const CACHE_NAME = /^qFile-([A-Za-z0-9_-]{1,128})\.q\.df$/;
const ID = /^[A-Za-z0-9_-]{1,128}$/;
const MAX_BYTES = 32 * 1024 * 1024;
const TYPE = new Map([[1,'单选题'],[2,'多选题'],[4,'判断题'],[5,'填空题']]);

// Only the logged-in user's ordinary mini-program question files are read.
async function listCache(root = path.join(process.env.APPDATA || '', 'Tencent', 'xwechat', 'radium', 'users')) {
  if (!process.env.APPDATA && !path.isAbsolute(root)) return [];
  let users;
  try { users = await fs.readdir(root,{withFileTypes:true}); }
  catch (err) { if (err.code === 'ENOENT') return []; throw err; }
  const result = [];
  for (const profile of users.filter(d => d.isDirectory() && !d.isSymbolicLink())) {
    const folder = path.join(root, profile.name,'applet','local',APP_ID,'usr');
    let files;
    try { files = await fs.readdir(folder,{withFileTypes:true}); }
    catch (err) { if (err.code === 'ENOENT' || err.code === 'ENOTDIR') continue; throw err; }
    for (const file of files) {
      const match = CACHE_NAME.exec(file.name);
      if (!match || !file.isFile() || file.isSymbolicLink()) continue;
      const filename = path.join(folder,file.name);
      try {
        const st = await fs.stat(filename);
        if (st.size > 0 && st.size <= MAX_BYTES) result.push({id:match[1],modified:st.mtimeMs,size:st.size,filename});
      } catch (err) { if (err.code !== 'ENOENT') throw err; }
    }
  }
  return result.sort((a,b) => b.modified-a.modified);
}

function parseLink(input) {
  const s = String(input || '').trim().replace(/^\\#/,'#');
  if (!s || s.length > 2000) throw Error('请粘贴佛脚分享链接、题库 ID 或小程序页面路径。');
  if (ID.test(s)) return {kind:'id',id:s};
  let m = s.match(/^(?:题库\s*ID\s*[:：]\s*|\/?pages\/paper\?id=)([A-Za-z0-9_-]{1,128})$/i);
  if (m) return {kind:'id',id:m[1]};
  m = s.match(/^#小程序:\/\/佛脚刷题\/([A-Za-z0-9_-]{1,128})$/);
  if (m) return {kind:'share',share:m[1]};
  if (s.startsWith('weixin://dl/business/')) {
    const u = new URL(s);
    const appid = u.searchParams.get('appid');
    const page = u.searchParams.get('path') || '';
    const id = new URLSearchParams(u.searchParams.get('query') || '').get('id');
    if (appid === APP_ID && /^\/?pages\/paper$/.test(page) && id && ID.test(id)) return {kind:'id',id};
  }
  throw Error('无法识别此链接，请使用佛脚刷题的分享链接或题库 ID。');
}

function convert(cache, id, title = '') {
  if (!cache || !Array.isArray(cache.fdata) || !cache.fdata.length) throw Error('缓存不是完整的佛脚题库。请在微信内打开并加载题目。');
  if (cache.fdata.length > 30000) throw Error('题库题数过多，请分批处理。');
  let missingAnswers = 0, missingNotes = 0;
  const items = cache.fdata.map((q,i) => {
    const where = '第 '+(i+1)+' 题';
    if (!q || typeof q.s !== 'string' || !q.s.trim()) throw Error(where+'缺少题干。');
    const type = TYPE.get(Number(q.k));
    if (!type) throw Error(where+'为尚未验证的题型（'+q.k+'），已保留原缓存。');
    if (q.m || q.p) throw Error(where+'含未支持的附加内容，请使用原题库核对。');
    if (typeof q.a !== 'string' || typeof q.e !== 'string') throw Error(where+'答案或解析格式无法确认。');
    let answer = q.a, options = Array.isArray(q.o) ? q.o.slice() : [];
    if (options.some(v=>typeof v!=='string') || options.length>14) throw Error(where+'选项格式不受支持。');
    if (type === '单选题' || type === '多选题') {
      if (options.length<2) throw Error(where+'选项不足。');
    } else if (type === '判断题') {
      if (options.length === 0) options = ['对','错'];
      if (answer === 'A') answer = '对';
      if (answer === 'B') answer = '错';
    } else if (type === '填空题' && /^\s*\[/.test(answer)) {
      let blanks;
      try { blanks = JSON.parse(answer); } catch { throw Error(where+'填空答案格式无效。'); }
      if (!Array.isArray(blanks)||blanks.some(v=>typeof v!=='string')) throw Error(where+'填空答案格式不受支持。');
      answer = blanks.map((v,j)=>'('+(j+1)+') '+v).join('\n');
    }
    if (!answer.trim()) missingAnswers++;
    if (!q.e.trim()) missingNotes++;
    return {no:i+1,chapter:'',type,stem:q.s,options,answer,note:q.e,sourceQuestionId:q.i};
  });
  return {format:'course-bank-1',title:String(title||'佛脚题库 '+id).trim(),media:{},items,
    source:{service:'佛脚刷题',id},summary:{count:items.length,missingAnswers,missingNotes}};
}

async function readCache(id, title='', expected=null, root) {
  if (typeof id!=='string'||!ID.test(id)) throw Error('题库 ID 无效。');
  const entries = (await listCache(root)).filter(e=>e.id===id);
  const file = expected ? entries.find(e=>e.modified===expected.modified&&e.size===expected.size) : entries[0];
  if (!file) throw Error('未找到对应缓存，或文件已经更新。请在微信内打开对应题库，再刷新检测。');
  const bytes = await fs.readFile(file.filename);
  if (bytes.length > MAX_BYTES) throw Error('题库文件过大。');
  const check = await fs.stat(file.filename);
  if (check.mtimeMs!==file.modified || check.size!==file.size || bytes.length!==file.size) throw Error('微信正在更新题库，请稍后重试。');
  let cache;
  try { cache = JSON.parse(bytes.toString('utf8').replace(/^\uFEFF/,'')); }
  catch { throw Error('微信题库文件还未写完或格式不支持，请稍后重试。'); }
  return convert(cache,id,title);
}
function attachFojiaoCache(ipcMain) {
  const allowed = e => e.senderFrame === e.sender.mainFrame && /^app:\/\/course\/(?:bank|local)\.html(?:[?#]|$)/.test(e.senderFrame.url);
  ipcMain.handle('fojiao:list', async e => {
    if (!allowed(e)) throw Error('仅允许从题库页读取。');
    return (await listCache()).map(({id,modified,size})=>({id,modified,size}));
  });
  ipcMain.handle('fojiao:parse', (e,input)=>{
    if (!allowed(e)) throw Error('仅允许从题库页读取。');
    return parseLink(input);
  });
  ipcMain.handle('fojiao:read', async (e,id,title,expected)=>{
    if (!allowed(e)) throw Error('仅允许从题库页读取。');
    return readCache(id,String(title||'').slice(0,120),expected);
  });
}
module.exports = {listCache,parseLink,convert,readCache,attachFojiaoCache};

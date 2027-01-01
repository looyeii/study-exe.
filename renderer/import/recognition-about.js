'use strict';
const recognitionAbout=(()=>{
 function mount(root){
   const footer=root.querySelector('#privacy');
   if(!footer)return;
   const btnTarget=footer.querySelector('#privacyHead')||footer;
   btnTarget.insertAdjacentHTML('beforeend','<button type="button" id="recognitionAbout" class="about-entry">识别架构与原理</button>');
   footer.insertAdjacentHTML('beforeend',
    '<dialog id="recognitionDialog" class="recognition-dialog"><div class="about-header"><h2>关于识别架构与原理</h2><button type="button" id="closeRecognition" aria-label="关闭">×</button></div>'+
    '<h3>运行架构</h3><div class="architecture" role="img" aria-label="文档在电脑预处理，分别进入本地识别或者云端识别，结果在电脑合并并保存">'+
    '<div class="arch-box arch-main">文件、网页或粘贴文字</div><div class="arch-arrow">↓</div><div class="arch-box">文字提取 · PDF 渲染 · 高清分块</div><div class="arch-arrow">↓</div>'+
    '<div class="arch-lanes"><div class="arch-lane"><h4>本地识别</h4><div class="arch-box">PaddleOCR / 本地 Qwen</div><div class="arch-arrow">↓</div><div class="arch-box">分题模型<br>题干、选项、答案</div></div>'+
    '<div class="arch-lane cloud-lane"><h4>云端识别</h4><div class="arch-box">DeepSeek / 其他 API</div><div class="arch-arrow">↓</div><div class="arch-box">结构化题目<br>异常检查与修正</div></div></div>'+
    '<div class="arch-arrow">↓</div><div class="arch-box arch-main">本地题库预览与保存</div></div>'+
    '<h3>本地识别原理</h3><div class="architecture">'+
    '<div class="arch-lanes"><div class="arch-lane"><h4>标准识别（PaddleOCR）</h4><div class="arch-box">图片 / PDF 经 PaddleOCR 提字</div><div class="arch-arrow">↓</div><div class="arch-box">本地分题模型结构化</div></div><div class="arch-lane"><h4>本地大模型（Qwen3.5 · 零 OCR）</h4><div class="arch-box">图片 / PDF 直接多模态读图<br>Word / TXT / 网页直提文字</div><div class="arch-arrow">↓</div><div class="arch-box">分题质检 · 异常题大模型重排</div></div></div>'+
    '<div class="arch-arrow">↓</div><div class="arch-box arch-main">题目结构化 · 题库预览</div></div>'+
    '<h3>DeepSeek 识别原理</h3><div class="architecture">'+
    '<div class="arch-lanes"><div class="arch-lane"><h4>Word 文档</h4><div class="arch-box">本地分题 + 云端分题</div><div class="arch-arrow">↓</div><div class="arch-box">检查必要字段</div></div><div class="arch-lane cloud-lane"><h4>图片 / PDF</h4><div class="arch-box">高清原生多模态读图</div><div class="arch-arrow">↓</div><div class="arch-box">逐题结构校验</div></div></div>'+
    '<div class="arch-arrow">↓</div><div class="arch-box">正常题直接保留<br>异常题针对性修正（最多两轮）</div><div class="arch-arrow">↓</div><div class="arch-box arch-main">合并结果 · 题库预览</div></div>'+
    '<div class="about-note"><b>可选 AI 解析</b><p>本地和云端识别均可在识别后调用云端 AI，根据题目和已有答案生成解析。</p><b>后台任务</b><p>扫描与模型调用由后台服务维持，进度和预计时间按实际处理量更新。题库及预览保存在本机。</p></div>'+
    '</dialog>');
   const dialog=root.querySelector('#recognitionDialog');
   root.querySelector('#recognitionAbout').onclick=()=>{if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');};
   root.querySelector('#closeRecognition').onclick=()=>{if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');};
   dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 }
 return {mount};
})();

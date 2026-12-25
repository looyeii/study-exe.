# Changelog

All notable changes to this project will be documented in this file.

## [4.0.0] - 2026-12-25

### Added
- **PP-OCRv5 全链路升级**：Windows 原生 64 位 `NativeOCR`（DirectML GPU / 多线程 CPU）升级至 `PP-OCRv5_mobile_det` + `PP-OCRv5_server_rec`（80.7 MB，18,385 词表），浏览器 WASM 降级自动回落至 `PP-OCRv5_mobile_rec`。
- **CTC Prefix Beam Search + 医学 LM 重打分**：对低置信度时间步展开 Top-K Beam Search 并结合 23,893 条非基准医学 N-gram 重打分。
- **多视角 TTA 概率融合**：对疑难与上标/符号行自动生成对比度锐化与垂直扩边视角并做概率均值融合。
- **多信号版面与噪声过滤**：垂直投影双栏检测重排、双线性局部光照归一化、浅色/彩色水印抑制、跨页/多信号页码过滤与 512 桶非题块卷头分类器。
- **RL v2 分题模型与选项分离权重**：基于严格零泄露非基准医学语料进行 SCST REINFORCE 强化学习优化。

### Fixed
- 修复 `NativeOCR` 转移 `ArrayBuffer` 导致 TTA 二次识别报 `OCR 请求无效` 及 `det?.release is not a function` 异常。
- 修复连通域 BFS 水平越界回绕问题。
- 修复 `boundaries.js` Softmax 数值溢出风险与连题数字尾/大写字母开头题干误拦截问题。

### Performance
- 仅对 ~10%–15% 疑难行保留 TTA 概率与输入缓存，单页 OCR 峰值内存降低约 **85%**。
- Beam Search 对高置信度时间步（`>= 0.96`）跳过全词表扫描，解码提速约 **10×**。
- 原生模式下跳过加载浏览器端 `ort.all.min.js`，并复用单张裁图 `OffscreenCanvas`。

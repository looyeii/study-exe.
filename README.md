# 课程随身练 · Windows 桌面版 (Course Pocket Desktop)

<p align="center">
  <img src="build/icon.png" width="96" height="96" alt="课程随身练图标" />
</p>

<p align="center">
  <strong>基于 Electron + PP-OCRv5 原生加速 + 强化学习分题模型的离线医学题库学习与智能导题工作台</strong>
</p>

<p align="center">
  <img alt="Version" src="https://img.shields.io/badge/version-4.0.0-blue.svg" />
  <img alt="Platform" src="https://img.shields.io/badge/platform-Windows%20x64%20%7C%20arm64-0078D6.svg" />
  <img alt="Electron" src="https://img.shields.io/badge/Electron-45-47848F.svg" />
  <img alt="OCR" src="https://img.shields.io/badge/OCR-PP--OCRv5%20Server-brightgreen.svg" />
  <img alt="License" src="https://img.shields.io/badge/license-MIT-green.svg" />
</p>

---

## 核心特性

- **原生 64 位离线高精度 OCR（PP-OCRv5）**
  - 通过 Electron 主进程独立 `worker_thread` 调用 `onnxruntime-node`，自动启用 **DirectML GPU** 或多线程 **原生 CPU** 推理，搭载 **PP-OCRv5 Mobile Det + PP-OCRv5 Server Rec（80.7 MB，18,385 词表）**；在不支持原生后端时自动降级至 WASM `PP-OCRv5 Mobile` 防 OOM。
  - 内置 **CTC Prefix Beam Search + 医学 N-gram 语言模型重打分**、**多视角 TTA 概率融合（含上标扩边视角）**、**双线性局部光照归一化与去水印**、**垂直投影双栏检测重排**、**跨页/多信号页码与卷头须知过滤**。
- **离线强化学习（RL）智能分题与结构化解析**
  - 自研轻量神经网络分题模型 `boundaries.bin`（61 维上下文哈希特征 + 48 隐层）与 17 维选项标签权重 `label_weights.js`，经 SCST REINFORCE 强化学习优化，支持单题多布局、连续粘连题、无题号连排题、高难噪声与跨页续题拼接。
  - 内置 512 桶字符 n-gram 非题块卷头分类器，自动过滤试卷考场纪律与答题卡说明，同时保护纯简答题卷。
- **多引擎协同（完全离线 / 本地 LLM / 云端多模态）**
  - 支持直接导入 Word（`.doc/.docx`）、PDF（文字型与扫描版）、图片、TXT、JSON 以及本地缓存题库。
  - 可选接入本地 Qwen（GGUF / llama.cpp）或云端多模态 API（DeepSeek / 魔搭 / OpenRouter / 自定义 OpenAI 兼容接口）进行疑难复核与 AI 解析，密钥使用 Windows DPAPI（Electron `safeStorage`）加密保存在本机。
- **沉浸式桌面刷题与复习工作台**
  - 支持深色/浅色主题、命令面板（快捷搜索题库与复习清单）、错题本、复习清单与个人云端进度同步、应用内自动检查更新（`electron-updater`）。

---

## 识别架构概览

```text
文档 / 图片 / 扫描 PDF / Word / TXT
        │
        ▼
  预处理（双线性局部光照归一化 · 浅色/彩色水印抑制 · 高清切块）
        │
        ├──▶ 原生 64 位 NativeOCR (DirectML GPU / CPU · PP-OCRv5 Server)
        │      └─ 垂直投影双栏重排 → 多视角 TTA 融合 → CTC Beam Search + 医学 LM
        │      └─ 墨色水印过滤 + 跨页/多信号页码过滤 + 63 组医学词典纠错
        │
        ▼
  智能分题（boundaries.bin 边界模型 + label_weights 选项分离 + 卷头非题块过滤）
        │
        ▼
  结构化题库（单选 / 多选 / 判断 / 填空 / 简答 / 名词解释 / 论述）→ 预览 / 刷题 / 同步
```

---

## 快速开始（本地开发与打包）

### 环境要求

- **Node.js** `>= 20.x`（推荐 22+）
- **Windows 10 / 11**（x64 或 arm64）

### 1. 克隆仓库并安装依赖

```bash
git clone https://github.com/looyeii/study-exe..git
cd study-exe.
npm install
```

### 2. 下载 PP-OCRv5 Server 识别权重（80.7 MB）

为保持 Git 仓库轻量，第三方大体积权重 `ch_PP-OCRv5_rec_server_infer.onnx` 未直接提交至 Git，运行下方命令一键拉取：

```bash
npm run download-models
```

### 3. 本地启动与冒烟测试

```bash
# 启动桌面端
npm start

# 运行内置端到端冒烟测试（验证界面、资源与原生 OCR）
npm run smoke
```

### 4. 构建 Windows 安装包（NSIS）

```bash
# 仅构建 Windows x64 安装包（输出至 dist/x64/）
npm run dist:x64

# 同时构建 x64 + arm64
npm run dist
```

---

## 目录结构

```text
.
├── main.js                   # Electron 主进程、窗口管理、自动更新与冒烟测试
├── preload.js                # 安全的上下文隔离预加载桥接
├── native-ocr.js             # 原生 ONNX Runtime IPC 调度
├── native-ocr-worker.js      # 独立 worker_thread（DirectML / CPU 推理）
├── local-ai.js               # 本地 Qwen / GGUF 推理管理
├── cloud-bridge.js           # 云端多模态识别与 AI 解析桥接（DPAPI 加密密钥）
├── desktop-files.js          # 本地文件与导入导出管理
├── fojiao-cache.js           # 本地题库缓存解析工具
├── build-windows.cjs         # electron-builder Windows NSIS 打包脚本
├── scripts/
│   └── download-models.mjs   # PP-OCRv5 Server 权重一键下载脚本
├── build/                    # 应用图标资源
└── renderer/                 # 前端页面与离线识别引擎
    ├── desktop/              # 桌面工作台 UI、设置与云端桥接
    └── import/               # 分题模型、选项分离、预处理与 PaddleOCR Worker
        ├── boundaries.js / boundaries.bin
        ├── separate.js / label_weights.js
        ├── medical.js / parse.js / structure.js / read.js
        └── paddle/           # PP-OCRv5 模型、医学词典与 WASM/Native Worker
```

---

## 隐私与免责声明

- **离线优先**：未主动启用云端识别、AI 解析或云端同步时，所有试题、图片与识别结果均仅在本机处理和保存，不会上传至任何第三方服务器。
- **合法合规**：本项目仅供个人学习与课程复习工具研发参考。请仅处理您拥有合法使用权的学习资料，遵守所在地法律法规及所在院校的考试纪律与版权规定。

---

## 开源协议与致谢

- 本项目源代码采用 [MIT License](LICENSE) 开源。
- 离线 OCR 能力基于 [PaddleOCR (PP-OCRv5)](https://github.com/PaddlePaddle/PaddleOCR)、[RapidOCR](https://github.com/RapidAI/RapidOCR) 与 [ONNX Runtime](https://github.com/microsoft/onnxruntime)，相关第三方组件遵循各自开源协议（详见 `renderer/import/paddle/` 下对应 LICENSE 文件）。

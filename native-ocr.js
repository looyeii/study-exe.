'use strict';
const { Worker } = require('node:worker_threads');
const path = require('node:path');
const crypto = require('node:crypto');
const os = require('node:os');

const ALLOWED_MODELS = new Set(['det', 'rec', 'second', 'layout', 'struct']);
const ALLOWED_TYPES = new Set(['float32', 'int64', 'int32', 'uint8', 'bool']);
const TYPE_BYTES = { float32: 4, int64: 8, int32: 4, uint8: 1, bool: 1 };
const MAX_TENSOR_BYTES = 64 * 1024 * 1024;

function validateDims(dims) {
  if (!Array.isArray(dims) || dims.length < 1 || dims.length > 8) return -1;
  let total = 1;
  for (const d of dims) {
    if (!Number.isInteger(d) || d < 0 || d > 16000000) return -1;
    total *= d;
    if (total > 16000000) return -1;
  }
  return total;
}

function normalizeFeedSpec(spec) {
  if (!spec || typeof spec !== 'object') throw Error('Tensor 描述无效');
  const type = spec.type || 'float32';
  if (!ALLOWED_TYPES.has(type)) throw Error('不支持的 Tensor 类型: ' + type);
  const count = validateDims(spec.dims);
  if (count < 0) throw Error('Tensor 维度无效');
  const data = spec.data;
  let typed;
  if (type === 'float32') {
    typed = data instanceof Float32Array ? data : (Array.isArray(data) ? Float32Array.from(data) : null);
  } else if (type === 'int64') {
    if (data instanceof BigInt64Array) typed = data;
    else if (data instanceof Int32Array || Array.isArray(data)) typed = BigInt64Array.from(data, v => BigInt(v));
    else typed = null;
  } else if (type === 'int32') {
    typed = data instanceof Int32Array ? data : (Array.isArray(data) ? Int32Array.from(data) : null);
  } else {
    typed = data instanceof Uint8Array ? data : (Array.isArray(data) ? Uint8Array.from(data) : null);
  }
  if (!typed || typed.length !== count) throw Error('Tensor 数据长度与维度不匹配');
  if (typed.length * TYPE_BYTES[type] > MAX_TENSOR_BYTES) throw Error('Tensor 超出大小限制');
  return { type, dims: spec.dims.slice(), data: typed };
}

function validateFeeds(feeds) {
  if (!feeds || typeof feeds !== 'object' || Array.isArray(feeds)) throw Error('feeds 必须为命名对象');
  const entries = Object.entries(feeds);
  if (!entries.length || entries.length > 32) throw Error('feeds 数量无效');
  const clean = {};
  let totalBytes = 0;
  for (const [name, spec] of entries) {
    if (!name || typeof name !== 'string' || name.length > 128) throw Error('输入名称无效');
    const normalized = normalizeFeedSpec(spec);
    totalBytes += normalized.data.byteLength;
    if (totalBytes > MAX_TENSOR_BYTES) throw Error('总输入 Tensor 超出大小限制');
    clean[name] = normalized;
  }
  return clean;
}

function attachNativeOCR({ ipcMain, app }) {
  const sessions = new Map();
  const allowed = event => event.senderFrame?.url?.startsWith('app://course/');

  function dispose(id) {
    const s = sessions.get(id);
    if (!s) return;
    sessions.delete(id);
    s.sender.removeListener('destroyed', s.onDestroy);
    for (const p of s.pending.values()) {
      clearTimeout(p.timer);
      p.reject(Error('OCR 已停止'));
    }
    s.pending.clear();
    s.worker.terminate().catch(() => {});
  }

  function send(s, msg) {
    return new Promise((resolve, reject) => {
      const id = ++s.seq;
      const timer = setTimeout(() => {
        s.pending.delete(id);
        reject(Error('原生 OCR 超时'));
        dispose(s.id);
      }, 120000);
      s.pending.set(id, { resolve, reject, timer });
      s.worker.postMessage({ ...msg, id });
    });
  }

  ipcMain.handle('native-ocr:open', async (event, options) => {
    if (!allowed(event)) throw Error('来源无效');
    for (const [id, s] of sessions) if (s.owner === event.sender.id) dispose(id);
    const id = crypto.randomUUID();
    const threads = Math.max(1, Math.min(16, os.availableParallelism(), Number(options?.threads) || 4));
    const preload = Array.isArray(options?.models)
      ? options.models.filter(m => ALLOWED_MODELS.has(m))
      : ['det', 'rec'];
    const worker = new Worker(path.join(__dirname, 'native-ocr-worker.js'), {
      workerData: {
        models: path.join(__dirname, 'renderer', 'import', 'paddle'),
        backend: options?.backend === 'cpu' ? 'cpu' : 'auto',
        threads,
        preload: preload.length ? preload : ['det', 'rec'],
      },
    });
    const s = {
      id, worker, owner: event.sender.id, sender: event.sender,
      onDestroy: () => dispose(id), pending: new Map(), seq: 0,
    };
    sessions.set(id, s);
    worker.on('message', message => {
      const p = s.pending.get(message.id);
      if (!p) return;
      s.pending.delete(message.id);
      clearTimeout(p.timer);
      if (message.error) p.reject(Error(message.error));
      else p.resolve(message);
    });
    worker.on('error', () => dispose(id));
    worker.on('exit', () => dispose(id));
    event.sender.once('destroyed', s.onDestroy);
    try {
      const result = await send(s, { type: 'init' });
      return { id, backend: result.backend, threads, protocol: result.protocol || 2 };
    } catch (error) {
      dispose(id);
      throw error;
    }
  });

  ipcMain.handle('native-ocr:run', async (event, id, model, input, dims) => {
    const s = sessions.get(id);
    if (!allowed(event) || !s || s.owner !== event.sender.id || !ALLOWED_MODELS.has(model)) {
      throw Error('OCR 请求无效');
    }
    // Unified multi-input convenience: if input is a named feeds dictionary, runTensors.
    if (input && typeof input === 'object' && !(input instanceof Float32Array) && !ArrayBuffer.isView(input)) {
      const feeds = validateFeeds(input);
      const outputs = Array.isArray(dims?.outputs) ? dims.outputs.map(String) : undefined;
      return send(s, { type: 'runTensors', model, feeds, outputs });
    }
    if (
      !(input instanceof Float32Array) || !Array.isArray(dims) || dims.length !== 4 ||
      !Number.isInteger(dims[0]) || dims[0] < 1 || dims[0] > 4 || dims[1] !== 3 ||
      dims[0] * dims[2] * dims[3] * 3 !== input.length || input.length > 16000000
    ) {
      throw Error('OCR 请求无效');
    }
    return send(s, { type: 'run', model, input, dims });
  });

  ipcMain.handle('native-ocr:run-tensors', async (event, id, model, feeds, options) => {
    const s = sessions.get(id);
    if (!allowed(event) || !s || s.owner !== event.sender.id || !ALLOWED_MODELS.has(model)) {
      throw Error('推理请求无效');
    }
    const cleanFeeds = validateFeeds(feeds);
    const outputs = Array.isArray(options?.outputs)
      ? options.outputs.filter(v => typeof v === 'string' && v.length > 0 && v.length <= 128)
      : undefined;
    return send(s, { type: 'runTensors', model, feeds: cleanFeeds, outputs });
  });

  ipcMain.handle('native-ocr:close', (event, id) => {
    const s = sessions.get(id);
    if (s?.owner === event.sender.id) dispose(id);
  });

  app.on('before-quit', () => {
    for (const id of sessions.keys()) dispose(id);
  });
}

module.exports = { attachNativeOCR, validateFeeds, normalizeFeedSpec };

'use strict';
// Native ONNX inference is isolated from Electron's main and renderer threads.
// Supports both legacy single-input float32 calls and unified multi-input/multi-type
// named tensor dictionaries (float32 / int64 / int32 / uint8 / bool) for OCR,
// layout detection (exam_layout.onnx), and 2D structure models (exam_struct_int8.onnx).
const { parentPort, workerData } = require('node:worker_threads');
const fs = require('node:fs');
const path = require('node:path');
const ort = require('onnxruntime-node');

const DEFAULT_MODELS = {
  det: 'det.onnx',
  rec: 'ch_PP-OCRv5_rec_server_infer.onnx',
  layout: 'exam_layout.onnx',
  struct: 'exam_struct_int8.onnx',
};
const modelMap = { ...DEFAULT_MODELS, ...(workerData.modelMap || {}) };
const sessions = new Map();
let backend = workerData.backend === 'cpu' ? 'cpu' : 'dml';

function resolveModelPath(name) {
  const entry = modelMap[name];
  if (!entry) throw Error('未知模型: ' + name);
  const full = path.isAbsolute(entry) ? entry : path.join(workerData.models, entry);
  if (fs.existsSync(full)) return full;
  if (name === 'rec') {
    const mobile = path.join(workerData.models, 'rec.onnx');
    if (fs.existsSync(mobile)) return mobile;
  }
  throw Error('模型文件不存在: ' + entry);
}

async function release() {
  for (const session of sessions.values()) {
    try { await session.release(); } catch {}
  }
  sessions.clear();
}

async function getSession(name, forceCpu = false) {
  const ep = forceCpu ? 'cpu' : backend;
  const key = name + ':' + ep;
  if (sessions.has(key)) return { session: sessions.get(key), ep };
  const options = {
    executionProviders: [ep],
    executionMode: 'sequential',
    enableMemPattern: ep === 'cpu',
    enableCpuMemArena: true,
    intraOpNumThreads: workerData.threads || 4,
    interOpNumThreads: 1,
    graphOptimizationLevel: 'all',
  };
  const session = await ort.InferenceSession.create(resolveModelPath(name), options);
  sessions.set(key, session);
  return { session, ep };
}

async function initialize() {
  const preload = Array.isArray(workerData.preload) ? workerData.preload : ['det', 'rec'];
  try {
    for (const name of preload) await getSession(name);
  } catch (error) {
    if (backend === 'cpu') throw error;
    await release();
    backend = 'cpu';
    for (const name of preload) await getSession(name);
  }
}

function toTypedArray(type, data) {
  switch (type) {
    case 'float32':
      if (data instanceof Float32Array) return data;
      if (ArrayBuffer.isView(data)) return new Float32Array(data.buffer, data.byteOffset, data.byteLength / 4);
      return Float32Array.from(data);
    case 'int64':
      if (data instanceof BigInt64Array) return data;
      if (ArrayBuffer.isView(data) && !(data instanceof Int32Array) && !(data instanceof Uint32Array) && !(data instanceof Float32Array)) {
        return new BigInt64Array(data.buffer, data.byteOffset, data.byteLength / 8);
      }
      return BigInt64Array.from(data, v => BigInt(v));
    case 'int32':
      if (data instanceof Int32Array) return data;
      if (ArrayBuffer.isView(data) && data.BYTES_PER_ELEMENT === 4 && !(data instanceof Float32Array)) {
        return new Int32Array(data.buffer, data.byteOffset, data.byteLength / 4);
      }
      return Int32Array.from(data);
    case 'uint8':
    case 'bool':
      if (data instanceof Uint8Array) return data;
      if (ArrayBuffer.isView(data)) return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
      return Uint8Array.from(data);
    default:
      throw Error('不支持的 Tensor 类型: ' + type);
  }
}

function fromOrtTensor(tensor) {
  const type = tensor.type;
  const dims = Array.from(tensor.dims, Number);
  let data;
  switch (type) {
    case 'float32': data = Float32Array.from(tensor.data); break;
    case 'int64': data = BigInt64Array.from(tensor.data); break;
    case 'int32': data = Int32Array.from(tensor.data); break;
    case 'uint8':
    case 'bool': data = Uint8Array.from(tensor.data); break;
    default:
      if (ArrayBuffer.isView(tensor.data)) {
        data = new Uint8Array(tensor.data.buffer.slice(tensor.data.byteOffset, tensor.data.byteOffset + tensor.data.byteLength));
      } else {
        throw Error('不支持的输出 Tensor 类型: ' + type);
      }
  }
  return { type, dims, data };
}

function product(dims) {
  let n = 1;
  for (const d of dims) n *= d;
  return n;
}

async function runSingle(name, input, dims) {
  const { session, ep } = await getSession(name);
  const tensor = new ort.Tensor('float32', input, dims);
  let outputs;
  try {
    outputs = await session.run({ [session.inputNames[0]]: tensor });
    const output = outputs[session.outputNames[0]];
    const data = Float32Array.from(output.data);
    const shape = Array.from(output.dims, Number);
    return { data, dims: shape, backend: ep, threads: workerData.threads || 4 };
  } finally {
    tensor.dispose();
    if (outputs) {
      for (const value of Object.values(outputs)) {
        if (value && typeof value.dispose === 'function') value.dispose();
      }
    }
  }
}

async function runTensors(name, feeds, requestedOutputs) {
  // Models with int64 inputs or int8 quantization run most reliably on CPU.
  const hasNonFloat = Object.values(feeds).some(spec => spec && spec.type && spec.type !== 'float32');
  const forceCpu = backend === 'cpu' || hasNonFloat || /int8/i.test(String(modelMap[name] || ''));
  const { session, ep } = await getSession(name, forceCpu);
  const ortFeeds = {};
  const created = [];
  let rawOutputs;
  try {
    for (const [rawKey, spec] of Object.entries(feeds)) {
      const inputName = rawKey === '__first__' ? session.inputNames[0] : rawKey;
      const type = spec.type || 'float32';
      const dims = Array.from(spec.dims, Number);
      const typed = toTypedArray(type, spec.data);
      if (typed.length !== product(dims)) {
        throw Error(`输入 ${inputName} 元素数不匹配: ${typed.length} !== ${product(dims)}`);
      }
      const tensor = new ort.Tensor(type, typed, dims);
      ortFeeds[inputName] = tensor;
      created.push(tensor);
    }
    rawOutputs = Array.isArray(requestedOutputs) && requestedOutputs.length
      ? await session.run(ortFeeds, requestedOutputs)
      : await session.run(ortFeeds);
    const outputs = {};
    const transfers = [];
    for (const [outName, outTensor] of Object.entries(rawOutputs)) {
      const converted = fromOrtTensor(outTensor);
      outputs[outName] = converted;
      if (converted.data && converted.data.buffer) transfers.push(converted.data.buffer);
    }
    return { payload: { outputs, backend: ep, threads: workerData.threads || 4 }, transfers };
  } finally {
    for (const t of created) t.dispose();
    if (rawOutputs) {
      for (const value of Object.values(rawOutputs)) {
        if (value && typeof value.dispose === 'function') value.dispose();
      }
    }
  }
}

parentPort.on('message', async msg => {
  try {
    if (msg.type === 'init') {
      await initialize();
      parentPort.postMessage({ id: msg.id, backend, threads: workerData.threads || 4, protocol: 2 });
      return;
    }
    if (msg.type === 'runTensors') {
      let result;
      try {
        result = await runTensors(msg.model, msg.feeds, msg.outputs);
      } catch (error) {
        if (backend === 'cpu') throw error;
        await release();
        backend = 'cpu';
        result = await runTensors(msg.model, msg.feeds, msg.outputs);
      }
      parentPort.postMessage({ id: msg.id, ...result.payload }, result.transfers);
      return;
    }
    if (msg.type === 'info') {
      const { session, ep } = await getSession(msg.model);
      parentPort.postMessage({
        id: msg.id,
        backend: ep,
        inputNames: session.inputNames,
        outputNames: session.outputNames,
      });
      return;
    }
    let output;
    try {
      output = await runSingle(msg.model, msg.input, msg.dims);
    } catch (error) {
      if (backend === 'cpu') throw error;
      await release();
      backend = 'cpu';
      output = await runSingle(msg.model, msg.input, msg.dims);
    }
    parentPort.postMessage({ id: msg.id, ...output }, [output.data.buffer]);
  } catch (error) {
    parentPort.postMessage({ id: msg.id, error: String(error.message || error) });
  }
});

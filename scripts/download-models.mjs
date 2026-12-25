#!/usr/bin/env node
/**
 * Download large third-party PP-OCRv5 Server recognition model (80.7 MB)
 * required for Windows native 64-bit ONNX Runtime (DirectML / CPU) acceleration.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pipeline } from 'node:stream/promises';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TARGET = path.resolve(__dirname, '..', 'renderer', 'import', 'paddle', 'ch_PP-OCRv5_rec_server_infer.onnx');
const URL = 'https://www.modelscope.cn/models/RapidAI/RapidOCR/resolve/v3.5.0/onnx/PP-OCRv5/rec/ch_PP-OCRv5_rec_server_infer.onnx';
const EXPECTED_MIN_BYTES = 80_000_000;

async function main() {
  if (fs.existsSync(TARGET) && fs.statSync(TARGET).size >= EXPECTED_MIN_BYTES) {
    console.log('[OK] Model already exists:', TARGET);
    return;
  }
  fs.mkdirSync(path.dirname(TARGET), { recursive: true });
  console.log('[Download] Fetching PP-OCRv5 Server rec ONNX from ModelScope...');
  const res = await fetch(URL);
  if (!res.ok || !res.body) {
    throw new Error(`Download failed: HTTP ${res.status} ${res.statusText}`);
  }
  const tmp = TARGET + '.part';
  await pipeline(res.body, fs.createWriteStream(tmp));
  const size = fs.statSync(tmp).size;
  if (size < EXPECTED_MIN_BYTES) {
    fs.rmSync(tmp, { force: true });
    throw new Error(`Downloaded file too small (${size} bytes).`);
  }
  fs.renameSync(tmp, TARGET);
  console.log(`[Done] Saved ${TARGET} (${(size / 1024 / 1024).toFixed(1)} MB)`);
}

main().catch((err) => {
  console.error('[Error]', err.message || err);
  process.exit(1);
});

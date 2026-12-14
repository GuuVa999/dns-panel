// 一键部署（走 Cloudflare REST API）
// 用法：
//   1. cp .env.example .env   然后填入自己的值
//   2. node deploy.mjs
//
// 说明：本账号下 wrangler deploy 会产出无法启动的脚本（边缘 1101），
// 所以这里用 dry-run 打包 + REST API 直传。

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execSync } from 'node:child_process';

// ---------- 读取 .env（不依赖第三方库） ----------
const ENV_FILE = path.join(process.cwd(), '.env');
if (!fs.existsSync(ENV_FILE)) {
  console.error('缺少 .env 文件，请先执行：cp .env.example .env 并填入自己的配置');
  process.exit(1);
}

const ENV = {};
for (const raw of fs.readFileSync(ENV_FILE, 'utf8').split(/\r?\n/)) {
  const line = raw.trim();
  if (!line || line.startsWith('#')) continue;
  const eq = line.indexOf('=');
  if (eq < 0) continue;
  const key = line.slice(0, eq).trim();
  let value = line.slice(eq + 1).trim();
  // 支持用引号包裹（密码里含 # 等字符时必须加引号）
  if (/^["'].*["']$/.test(value)) value = value.slice(1, -1);
  ENV[key] = value;
}

const REQUIRED = [
  'CF_ACCOUNT_ID', 'CF_API_TOKEN', 'KV_NAMESPACE_ID',
  'CF_ZONE_ID', 'RUN_SECRET', 'SUB_TOKEN',
  'UUID', 'HOST', 'PATH', 'SUBAPI', 'ADDAPI', 'SUB_GEN_URL'
];
const missing = REQUIRED.filter(k => !ENV[k] || ENV[k].startsWith('替换'));
if (missing.length) {
  console.error('以下配置未填写：' + missing.join(', '));
  process.exit(1);
}

const ACCOUNT_ID = ENV.CF_ACCOUNT_ID;
const CF_TOKEN = ENV.CF_API_TOKEN;

// ---------- 打包 ----------
function build(main, outdir, name) {
  const toml = `.tmp-wrangler-${name}.toml`;
  fs.writeFileSync(toml, `name = "${name}"\nmain = "${main}"\ncompatibility_date = "2025-09-07"\n`);
  try {
    execSync(`wrangler deploy --dry-run -c ${toml} --outdir ${outdir}`, { stdio: 'pipe' });
  } finally {
    fs.rmSync(toml, { force: true });
  }
  return fs.readFileSync(path.join(outdir, main), 'utf8');
}

// ---------- 上传 ----------
async function put(name, code, meta) {
  const fd = new FormData();
  fd.append('metadata', new Blob([JSON.stringify(meta)], { type: 'application/json' }), 'metadata');
  fd.append('worker.js', new Blob([code], { type: 'application/javascript+module' }), 'worker.js');

  const res = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/workers/scripts/${name}`,
    { method: 'PUT', headers: { Authorization: 'Bearer ' + CF_TOKEN }, body: fd }
  );
  const data = await res.json();
  if (!data.success) throw new Error(`${name} 上传失败：${JSON.stringify(data.errors)}`);
  console.log('✓ 上传成功:', name);
}

// ---------- 绑定（全部来自 .env） ----------
const PANEL_BINDINGS = [
  { type: 'kv_namespace', name: 'IP_CACHE', namespace_id: ENV.KV_NAMESPACE_ID },
  { type: 'secret_text', name: 'CF_API_TOKEN', text: ENV.CF_API_TOKEN },
  { type: 'secret_text', name: 'CF_ZONE_ID', text: ENV.CF_ZONE_ID },
  { type: 'secret_text', name: 'RUN_SECRET', text: ENV.RUN_SECRET },
  { type: 'secret_text', name: 'TOKEN', text: ENV.SUB_TOKEN },
  { type: 'secret_text', name: 'SUB_GEN_URL', text: ENV.SUB_GEN_URL }
];

const SUB_BINDINGS = [
  { type: 'secret_text', name: 'TOKEN', text: ENV.SUB_TOKEN },
  { type: 'secret_text', name: 'UUID', text: ENV.UUID },
  { type: 'secret_text', name: 'HOST', text: ENV.HOST },
  { type: 'secret_text', name: 'PATH', text: ENV.PATH },
  { type: 'secret_text', name: 'PROXYIP', text: ENV.PROXYIP || 'proxy.mia.xx.kg' },
  { type: 'secret_text', name: 'SUBAPI', text: ENV.SUBAPI },
  { type: 'secret_text', name: 'ADDAPI', text: ENV.ADDAPI }
];

const META = { main_module: 'worker.js', compatibility_date: '2025-09-07' };

const panelCode = build('merged-worker.js', 'build-panel', 'dns-panel');
await put('dns-panel', panelCode, { ...META, bindings: PANEL_BINDINGS });

const subCode = build('gen-worker.js', 'build-sub', 'sub-gen');
await put('sub-gen', subCode, { ...META, bindings: SUB_BINDINGS });

fs.rmSync('build-panel', { recursive: true, force: true });
fs.rmSync('build-sub', { recursive: true, force: true });
console.log('完成。');

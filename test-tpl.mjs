// 本地直跑 Worker 逻辑，验证 /api/tpl 与 /t/<id> 全链路（不依赖线上可达性）
import worker from "./merged-worker.js";

const store = new Map();
const kv = {
  async get(key) { return store.has(key) ? store.get(key) : null; },
  async put(key, value) { store.set(key, value); },
  async delete(key) { store.delete(key); }
};

// 测试用的假值，不接触任何真实密钥
const TEST_SECRET = "test-password-123";

const env = {
  IP_CACHE: kv,
  RUN_SECRET: TEST_SECRET,
  TOKEN: "testtoken123456",
  CF_API_TOKEN: "dummy",
  CF_ZONE_ID: "dummy"
};

// 预置节点表缓存（格式与 /ip 输出一致，均为示例数据）
store.set("formatted_ips", [
  "1.1.1.1:443#HK",
  "2.2.2.2:8443#HK",
  "3.3.3.3:443#TW",
  "4.4.4.4:38443#US"
].join("\n"));

const LINK = "vless://00000000-0000-0000-0000-000000000000@example.com:443?encryption=none&security=tls&sni=example.com&type=ws&host=example.com&path=/test&max_early_data=2560&early_data_header_name=Sec-WebSocket-Protocol#%E6%B5%8B%E8%AF%95";

const AUTH = "Basic " + btoa("admin:" + TEST_SECRET);
const BASE = "https://dns.nuts.ccwu.cc";

let pass = 0, fail = 0;
function check(name, ok, extra = "") {
  if (ok) { pass++; console.log("  PASS " + name); }
  else { fail++; console.log("  FAIL " + name + (extra ? " -> " + extra : "")); }
}

// 1. 未登录访问生成接口
let res = await worker.fetch(new Request(BASE + "/api/tpl", { method: "POST", body: "{}" }), env, {});
check("未登录被拦 401", res.status === 401, res.status);

// 2. 正常生成
res = await worker.fetch(new Request(BASE + "/api/tpl", {
  method: "POST",
  headers: { Authorization: AUTH, "Content-Type": "application/json" },
  body: JSON.stringify({ link: LINK })
}), env, {});
const created = await res.json();
check("/api/tpl 成功", created.success === true, JSON.stringify(created));
check("节点数量=4", created.count === 4, created.count);
check("返回订阅地址", /\/t\/[A-Za-z0-9]{6,24}$/.test(created.url || ""), created.url);

const id = created.id;

// 3. 订阅正文（base64）
res = await worker.fetch(new Request(BASE + "/t/" + id), env, {});
const body = await res.text();
check("/t/<id> 200", res.status === 200, res.status);
check("是 base64", /^[A-Za-z0-9+/=]+$/.test(body.trim()), body.slice(0, 40));

const raw = Buffer.from(body, "base64").toString("utf8");
const links = raw.split("\n").filter(Boolean);
check("解码后 4 条节点", links.length === 4, links.length);

// 4. 地址端口已替换、其余参数保留
const first = new URL(links[0]);
check("第1条地址=1.1.1.1", first.hostname === "1.1.1.1", first.hostname);
check("第1条端口=443", first.port === "443", first.port);
check("sni 保留", first.searchParams.get("sni") === "example.com");
check("path 保留", first.searchParams.get("path") === "/test");
check("host 保留", first.searchParams.get("host") === "example.com");
check("uuid 保留", first.username === "00000000-0000-0000-0000-000000000000", first.username);
check("备注=地区", decodeURIComponent(first.hash.slice(1)) === "HK", first.hash);

const second = new URL(links[1]);
check("第2条端口=8443", second.port === "8443", second.port);
check("第4条地址=4.4.4.4", new URL(links[3]).hostname === "4.4.4.4", new URL(links[3]).hostname);

// 5. ?raw=1
res = await worker.fetch(new Request(BASE + "/t/" + id + "?raw=1"), env, {});
const rawBody = await res.text();
check("?raw=1 明文", rawBody.trim().startsWith("vless://"), rawBody.slice(0, 20));
check("明文也是 4 条", rawBody.split("\n").filter(Boolean).length === 4);

// 6. 非法 / 过期
check("非法 id 400", (await worker.fetch(new Request(BASE + "/t/ab"), env, {})).status === 400);
check("不存在的 id 404", (await worker.fetch(new Request(BASE + "/t/zzzzzzzzzzzz"), env, {})).status === 404);

// 7. 非法链接
res = await worker.fetch(new Request(BASE + "/api/tpl", {
  method: "POST",
  headers: { Authorization: AUTH, "Content-Type": "application/json" },
  body: JSON.stringify({ link: "http://example.com" })
}), env, {});
const bad = await res.json();
check("非法链接被拒", bad.success === false && /链接格式/.test(bad.message || ""), JSON.stringify(bad));

// 8. 面板页面能出按钮
res = await worker.fetch(new Request(BASE + "/", { headers: { Authorization: AUTH } }), env, {});
const html = await res.text();
check("面板含生成按钮", html.includes("生成订阅链接") && html.includes("tplInput"));
check("/ip 仍正常", (await worker.fetch(new Request(BASE + "/ip"), env, {})).status === 200);

console.log("\n结果: " + pass + " 通过, " + fail + " 失败");
process.exit(fail ? 1 : 0);

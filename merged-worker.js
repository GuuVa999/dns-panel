/**
 * ============================================================================
 *  Cloudflare Worker 合并版
 *    A. DNS 节点切换面板   (页面 + API，全部需要 Basic 登录)
 *    B. 优选 IP 订阅文本   (公开访问，可用 ?refresh 强制刷新)
 *
 *  需要绑定：
 *    KV Namespace :  IP_CACHE
 *    Secrets/Vars :  CF_API_TOKEN、CF_ZONE_ID、RUN_SECRET
 *                    以及生成器的 TOKEN、UUID、host、PATH、PROXYIP、SUBAPI、ADDAPI
 *    Cron Trigger :  *\/30 * * * *   （建议值，随订阅源更新频率调整）
 *
 *  路由一览：
 *    GET  /  (或 /panel)   DNS 节点切换面板              [需登录]
 *    GET  /api/nodes        节点列表 + 当前 DNS          [需登录]
 *    POST /api/select       切换到指定 IP                [需登录]
 *    POST /api/next         切换到下一个节点            [需登录]
 *    GET  /ip               纯文本 IP 列表               [公开]
 *    GET  /ipv4.txt         同上                         [公开]
 *    GET  /txt              同上                         [公开]
 *    GET  /...?refresh      跳过 KV 缓存，立即回源       [公开]
 *    GET  /sub              客户端订阅（vless 链接，可加 ?format=clash 等） [公开]
 *                            不带 host/uuid 参数时等价于 /<TOKEN>
 *    POST /api/tpl          生成模板订阅：存一条节点链接，返回订阅地址    [需登录]
 *    GET  /t/<id>           模板订阅正文：按节点表展开成 N 个节点        [公开]
 *                            链接里的地址/端口逐个替换，其余参数不变
 *                            加 ?raw=1 返回明文（默认 base64）
 *    GET  /<TOKEN>          同上，口令入口               [公开]
 *
 *  注：把 ROOT_IS_TEXT 设为 true 时，根路径 / 会返回订阅文本，面板走 /panel。
 * ============================================================================
 */

// ==========================================
// 0. 配置区
// ==========================================

// 订阅生成器（原 mi2sub / cmliu 优选订阅生成器）跑在独立脚本上，
// 由 env.SUB_GEN_URL 指定。这样对外仍然只有 dns.nuts.ccwu.cc 一个入口。

// 面板的节点来源（与订阅文本同一个上游，bestcf 原始格式）
const NODE_SOURCE_URL = "https://bestcf.pages.dev/xinyitang3/ipv4.txt";

// 面板只保留某个端口时填端口号，例如 443；null 表示全部端口都显示
const NODE_ONLY_PORT = null;

// 订阅文本的来源（原 Worker 2）
const SUB_SOURCE_URL = "https://bestcf.pages.dev/xinyitang3/ipv4.txt";

// 被切换的 DNS A 记录
const RECORD_NAME = "yx.nuts.ccwu.cc";

const API = "https://api.cloudflare.com/client/v4";

// KV 缓存
const KV_KEY = "formatted_ips";
const KV_TTL = 2400;

// 订阅文本里要剔除的推广关键词
const PROMO_KEYWORDS = ["分享免费", "BestCF", "优选网", "pages.dev"];

// 订阅文本是否需要登录。原 Worker 2 是公开的，默认保持公开。
// 想私有化改成 true 即可（此时也走 RUN_SECRET 的 Basic 认证）。
const AUTH_FOR_TEXT = false;

// 兼容开关：原来第二个 Worker 的根路径 / 返回的就是订阅文本。
// 如果你的旧订阅链接就是「域名/」，把它改成 true —— 根路径继续返回文本，
// 面板自动挪到 /panel，客户端无需改地址。
// 保持 false 时：/ 是面板，订阅用 /ip。
const ROOT_IS_TEXT = false;

// 订阅文本对外暴露的所有路径
const TEXT_PATHS = new Set(["/ip", "/ipv4", "/ipv4.txt", "/txt"]);

// ==========================================
// 1. 网页控制面板
// ==========================================

const PAGE = String.raw`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>DNS 节点切换面板</title>
<style>
*{box-sizing:border-box}
body{
  margin:0;padding:22px 14px;
  background:#101522;color:#e8edf7;
  font-family:Arial,"Microsoft YaHei",sans-serif
}
.container{max-width:760px;margin:auto}
h1{font-size:24px;margin:8px 0}
.sub{color:#9aa8bd;font-size:13px;margin-bottom:22px}
.panel{
  background:#1b2535;border:1px solid #2d3a50;
  border-radius:14px;padding:17px;margin-bottom:16px
}
.label{font-size:13px;color:#9aa8bd;margin-bottom:9px}
.current{
  font-size:23px;font-weight:bold;color:#55d6a5;
  word-break:break-all
}
.info{font-size:12px;color:#9aa8bd;margin-top:8px}
button{
  border:0;border-radius:9px;padding:11px 15px;
  cursor:pointer;font-size:14px;font-weight:bold
}
button:disabled{opacity:.45;cursor:not-allowed}
.primary{background:#2388ed;color:white}
.secondary{background:#33435c;color:white}
.actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
.list-title{
  display:flex;justify-content:space-between;
  align-items:center;margin-bottom:12px
}
.count{font-size:12px;color:#9aa8bd}
.node{
  display:flex;align-items:center;justify-content:space-between;
  gap:12px;padding:13px 11px;margin-top:8px;
  background:#253247;border:1px solid #35445b;
  border-radius:10px
}
.node.active{border-color:#35c99a;background:#193a39}
.node-info{min-width:0}
.ip{font-size:15px;font-weight:bold;word-break:break-all}
.region{font-size:12px;color:#9aa8bd;margin-top:5px}
.node button{flex-shrink:0;background:#3b5273;color:white}
.node.active button{background:#237b63}
#status{
  color:#a9bad2;font-size:13px;
  line-height:1.7;white-space:pre-wrap
}
.notice{font-size:12px;color:#91a1b8;line-height:1.7}
.notice code{
  background:#253247;border-radius:5px;
  padding:2px 5px;color:#9fd7ff;word-break:break-all
}
.footer{text-align:center;color:#687990;font-size:11px;margin:22px 0}
.tabs{display:flex;gap:8px;margin:0 0 18px}
.tab{
  flex:1;background:#1b2535;border:1px solid #2d3a50;
  color:#9aa8bd;border-radius:11px;padding:12px 8px;
  font-size:14px;font-weight:bold;cursor:pointer;
  transition:background .15s,border-color .15s,color .15s
}
.tab.on{background:#1d3350;border-color:#2388ed;color:#eaf4ff}
.tab small{display:block;font-size:11px;font-weight:normal;color:#7f8ea6;margin-top:4px}
.tab.on small{color:#8fb6e0}
.view[hidden]{display:none}
.urlline{
  display:flex;gap:10px;align-items:center;
  background:#253247;border:1px solid #35445b;
  border-radius:10px;padding:11px 12px;margin-top:8px
}
.urlline code{
  flex:1;min-width:0;font-size:12px;color:#9fd7ff;
  word-break:break-all;line-height:1.5
}
.urlline button{
  flex-shrink:0;background:#3b5273;color:white;
  padding:8px 12px;font-size:12px
}
.urlline button.ok{background:#237b63}
.hint{font-size:12px;color:#8b9ab1;line-height:1.8;margin-top:10px}
textarea{
  width:100%;min-height:104px;resize:vertical;
  background:#253247;border:1px solid #35445b;border-radius:10px;
  color:#dbe6f6;font-family:Consolas,Menlo,monospace;
  font-size:12px;line-height:1.6;padding:11px 12px;outline:none
}
textarea:focus{border-color:#2388ed}
textarea::placeholder{color:#6c7c93}
.meta{font-size:12px;color:#8b9ab1;line-height:1.8;margin-top:9px;word-break:break-all}
.meta b{color:#55d6a5}
.step{font-size:13px;color:#9aa8bd;margin-bottom:9px}
.step b{color:#9fd7ff}
@media(max-width:420px){
  .node{align-items:flex-start}
  .node button{padding:9px;font-size:12px}
  .tab{font-size:13px;padding:10px 6px}
}
</style>
</head>
<body>
<div class="container">
  <h1>DNS 节点切换面板</h1>
  <div class="sub">手动选择节点 · 一键切换 DNS · 全部上游节点</div>

  <div class="tabs">
    <button class="tab on" id="tabIP" onclick="showView('ip')">
      优选 IP<small>节点列表与 DNS 切换</small>
    </button>
    <button class="tab" id="tabSub" onclick="showView('sub')">
      优选订阅生成器<small>导入链接生成订阅</small>
    </button>
  </div>

  <div class="view" id="view-ip">
  <div class="panel">
    <div class="label">当前 DNS 节点</div>
    <div class="current" id="currentIP">正在读取...</div>
    <div class="info" id="currentInfo">目标域名：yx.nuts.ccwu.cc</div>
    <div class="actions">
      <button class="primary" id="nextBtn" onclick="nextNode()">切换下一个</button>
      <button class="secondary" onclick="loadNodes()">刷新节点列表</button>
    </div>
  </div>

  <div class="panel">
    <div class="list-title">
      <strong>可用节点列表</strong>
      <span class="count" id="count">读取中...</span>
    </div>
    <div id="nodes"></div>
  </div>

  <div class="panel">
    <div class="label">执行状态</div>
    <div id="status">正在连接 Worker...</div>
  </div>

  <div class="panel notice">
    使用说明：点击任意节点右侧的「切换」按钮，即可将 DNS 指向该节点。
    页面展示上游返回的全部节点及其端口（同一个 IP 多个端口只保留一条），不会自动更换你选择的节点。
    切换操作只修改 yx.nuts.ccwu.cc 的 A 记录 IP。
  </div>
  </div>

  <div class="view" id="view-sub" hidden>
    <div class="panel">
      <div class="step"><b>①</b> 导入一条节点链接</div>
      <textarea id="tplInput" spellcheck="false"
        placeholder="vless://uuid@你的域名:443?type=ws&amp;security=tls&amp;sni=xxx&amp;path=/xxx#备注"></textarea>
      <div class="actions">
        <button class="primary" id="genBtn" onclick="genSub()">生成订阅链接</button>
        <button class="secondary" onclick="pasteLink()">从剪贴板粘贴</button>
      </div>
      <div class="hint">
        支持 <code>vless</code> / <code>vmess</code> / <code>trojan</code> / <code>ss</code>。
        生成的订阅会沿用这条链接的全部参数（sni、host、path、uuid 都不动），
        只把「地址」和「端口」逐个换成节点表里的值，备注换成节点地区。
      </div>
    </div>

    <div class="panel" id="resultPanel" hidden>
      <div class="step"><b>②</b> 复制订阅地址，导入客户端</div>
      <div class="urlline">
        <code id="subUrl">生成中...</code>
        <button id="cpBtn" onclick="copySub(this)">复制</button>
      </div>
      <div class="meta" id="subMeta"></div>
      <div class="step" style="margin-top:16px"><b>③</b> 首个节点预览</div>
      <div class="urlline"><code id="subSample" style="font-size:11px"></code></div>
      <div class="hint">
        客户端刷新订阅时，会自动按节点表当前数量重建节点：新增的 IP 自动出现，
        下线的 IP 自动消失，不需要改任何配置。想直接看明文（不 base64）在地址后面加 <code>?raw=1</code>。
      </div>
    </div>

    <div class="panel notice">
      订阅地址本身就是口令，别公开分享。节点表每 30 分钟更新一次，订阅内容跟着变。
    </div>
  </div>

  <div class="footer">SG / HK / JP / TW / 其他地区 · DNS Switch</div>
</div>

<script>
let nodeList = [];
let currentIP = "";

function showView(name) {
  const isIP = name !== "sub";

  document.getElementById("view-ip").hidden = !isIP;
  document.getElementById("view-sub").hidden = isIP;

  document.getElementById("tabIP").className = isIP ? "tab on" : "tab";
  document.getElementById("tabSub").className = isIP ? "tab" : "tab on";

  try {
    history.replaceState(null, "", isIP ? location.pathname : "#sub");
  } catch (e) {}

  if (isIP && nodeList.length === 0) loadNodes();
}

function copyUrl(btn, text) {
  const done = function() {
    const old = btn.textContent;
    btn.textContent = "已复制";
    btn.className = "ok";
    setTimeout(function() {
      btn.textContent = old;
      btn.className = "";
    }, 1400);
  };

  if (navigator.clipboard && location.protocol === "https:") {
    navigator.clipboard.writeText(text).then(done).catch(function() {
      fallbackCopy(text, done);
    });
  } else {
    fallbackCopy(text, done);
  }
}

function fallbackCopy(text, done) {
  const area = document.createElement("textarea");
  area.value = text;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();

  try {
    document.execCommand("copy");
    done();
  } catch (e) {
    alert("复制失败，请手动选中地址复制");
  }

  document.body.removeChild(area);
}

function status(message) {
  document.getElementById("status").textContent = message;
}

async function api(path, method, body) {
  const options = {
    method: method || "GET",
    headers: {}
  };

  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  const response = await fetch(path, options);
  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "请求失败");
  }

  return data;
}

async function loadNodes() {
  status("正在读取上游节点和当前 DNS...");
  document.getElementById("nodes").textContent = "加载中...";

  try {
    const data = await api("/api/nodes");

    nodeList = data.nodes;
    currentIP = data.currentIP;

    document.getElementById("currentIP").textContent =
      currentIP || "尚未获取";

    document.getElementById("currentInfo").textContent =
      "目标域名：yx.nuts.ccwu.cc";

    document.getElementById("count").textContent =
      "共 " + nodeList.length + " 个节点";

    renderNodes();

    status("节点列表读取成功。当前 DNS：" + (currentIP || "未知"));

  } catch (error) {
    document.getElementById("nodes").textContent = "读取失败";
    status("读取失败：" + error.message);
  }
}

function renderNodes() {
  const box = document.getElementById("nodes");
  box.replaceChildren();

  nodeList.forEach(function(node) {
    const active = node.ip === currentIP;

    const item = document.createElement("div");
    item.className = active ? "node active" : "node";

    const info = document.createElement("div");
    info.className = "node-info";

    const ip = document.createElement("div");
    ip.className = "ip";
    ip.textContent = node.index + ". " + node.ip + ":" + node.port;

    const region = document.createElement("div");
    region.className = "region";
    region.textContent = node.region || "未标记地区";

    info.appendChild(ip);
    info.appendChild(region);

    const btn = document.createElement("button");
    btn.textContent = active ? "当前使用" : "切换";
    btn.disabled = active;

    if (!active) {
      btn.onclick = function() {
        selectNode(node.ip);
      };
    }

    item.appendChild(info);
    item.appendChild(btn);
    box.appendChild(item);
  });
}

async function selectNode(ip) {
  if (ip === currentIP) return;

  const confirmed = confirm(
    "确定切换到节点 " + ip + " 吗？\n\n切换后将更新 DNS 解析。"
  );

  if (!confirmed) return;

  setBusy(true);
  status("正在切换到 " + ip + " ...");

  try {
    const data = await api("/api/select", "POST", { ip: ip });

    currentIP = data.newIP;
    renderNodes();

    document.getElementById("currentIP").textContent = currentIP;

    status(
      "切换成功！\n原 IP：" + data.oldIP +
      "\n新 IP：" + data.newIP
    );

    await loadNodes();

  } catch (error) {
    status("切换失败：" + error.message);
  } finally {
    setBusy(false);
  }
}

async function nextNode() {
  if (nodeList.length === 0) {
    status("没有节点，请先刷新列表");
    return;
  }

  const confirmed = confirm("切换到列表中的下一个节点？");
  if (!confirmed) return;

  setBusy(true);
  status("正在切换下一个节点...");

  try {
    const data = await api("/api/next", "POST");

    currentIP = data.newIP;
    document.getElementById("currentIP").textContent = currentIP;

    status(
      "切换成功！\n新 IP：" + data.newIP
    );

    await loadNodes();

  } catch (error) {
    status("切换失败：" + error.message);
  } finally {
    setBusy(false);
  }
}

function setBusy(busy) {
  document.getElementById("nextBtn").disabled = busy;

  document.querySelectorAll(".node button").forEach(function(btn) {
    if (!btn.disabled || btn.textContent !== "当前使用") {
      btn.disabled = busy;
    }
  });
}

function setGenBusy(busy) {
  const btn = document.getElementById("genBtn");
  btn.disabled = busy;
  btn.textContent = busy ? "生成中..." : "生成订阅链接";
}

async function pasteLink() {
  try {
    const text = await navigator.clipboard.readText();
    if (text) {
      document.getElementById("tplInput").value = text.trim();
      localStorage.setItem("tpl_link", text.trim());
    }
  } catch (e) {
    alert("读取剪贴板失败，请手动粘贴（Ctrl+V）");
  }
}

function copySub(btn) {
  copyUrl(btn, document.getElementById("subUrl").textContent);
}

async function genSub() {
  const input = document.getElementById("tplInput");
  const link = (input.value || "").trim();

  if (!link) {
    alert("请先粘贴一条节点链接，例如 vless://...");
    return;
  }

  localStorage.setItem("tpl_link", link);
  setGenBusy(true);

  try {
    const data = await api("/api/tpl", "POST", { link: link });

    document.getElementById("subUrl").textContent = data.url;
    document.getElementById("subSample").textContent = data.sample || "（暂无节点）";
    document.getElementById("subMeta").textContent =
      "共 " + data.count + " 个节点，全部来自节点表（IP 与端口逐个替换）。" +
      "明文地址：" + data.url + "?raw=1";

    document.getElementById("resultPanel").hidden = false;
    document.getElementById("resultPanel").scrollIntoView({ behavior: "smooth", block: "nearest" });

  } catch (error) {
    alert("生成失败：" + error.message);
  } finally {
    setGenBusy(false);
  }
}

(function restoreTpl() {
  const saved = localStorage.getItem("tpl_link");
  if (saved) document.getElementById("tplInput").value = saved;
})();

if (location.hash === "#sub") {
  showView("sub");
} else {
  loadNodes();
}
</script>
</body>
</html>`;

// ==========================================
// 2. 清理不可见字符
// ==========================================

function cleanText(text) {
  return text
    .replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, "")
    .replace(/\u00A0/g, " ")
    .trim();
}

// ==========================================
// 3. 通用工具
// ==========================================

function json(data, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store"
    }
  });
}

function normalizePath(pathname) {
  if (pathname.length <= 1) return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

// ==========================================
// 4. 获取上游节点（面板用）
//    上游行格式：IP:port#品牌 | 地区标签 | IP:port
//    另有更新时间行：IP:port#品牌 | MM-DD HH:MM | 站点名
// ==========================================

function parseNodes(text) {
  const nodes = [];
  const seen = new Set();
  const TIME_LINE = /^\d{1,2}-\d{1,2}\s+\d{1,2}:\d{2}$/;

  for (const line of text.split(/\r?\n/)) {
    const trimmed = cleanText(line);
    if (!trimmed) continue;

    // 推广行整行跳过
    if (PROMO_KEYWORDS.some(kw => trimmed.includes(kw))) continue;

    const match = trimmed.match(
      /^((?:\d{1,3}\.){3}\d{1,3}):(\d{1,5})\s*#\s*(.*)$/
    );

    if (!match) continue;

    const ip = match[1];
    const port = Number(match[2]);
    const fields = match[3]
      .split("|")
      .map(field => cleanText(field))
      .filter(Boolean);

    // 更新时间行：字段里带 12-13 11:08 这类时间，不是真节点
    if (fields.some(field => TIME_LINE.test(field))) continue;

    // 第一个字段是品牌名，第二个字段才是地区；只有一个字段时退化为品牌名
    const region = fields.length >= 2 ? fields[1] : (fields[0] || "未标记地区");

    const parts = ip.split(".");
    const validIP =
      parts.length === 4 &&
      parts.every(part =>
        /^\d{1,3}$/.test(part) &&
        Number(part) >= 0 &&
        Number(part) <= 255
      );

    if (!validIP) continue;
    if (NODE_ONLY_PORT !== null && port !== NODE_ONLY_PORT) continue;

    // 同一个 IP 会出现多个端口，DNS 只看 IP，只保留第一条
    if (seen.has(ip)) continue;

    seen.add(ip);

    nodes.push({
      ip,
      port,
      region,
      line: trimmed
    });
  }

  return nodes;
}

async function getNodes() {
  const response = await fetch(NODE_SOURCE_URL, {
    headers: {
      "User-Agent": "DNS-Switch-Panel/1.0"
    }
  });

  if (!response.ok) {
    throw new Error("上游获取失败：HTTP " + response.status);
  }

  const text = await response.text();

  if (!text.trim()) {
    throw new Error("上游返回内容为空");
  }

  const nodes = parseNodes(text);

  if (nodes.length === 0) {
    throw new Error("上游没有找到可用节点");
  }

  return nodes;
}

// ==========================================
// 5. Cloudflare DNS 查询
// ==========================================

async function getDNSRecord(env) {
  const headers = {
    Authorization: "Bearer " + env.CF_API_TOKEN,
    "Content-Type": "application/json"
  };

  const params = new URLSearchParams({
    type: "A",
    name: RECORD_NAME,
    per_page: "100"
  });

  const response = await fetch(
    API + "/zones/" + env.CF_ZONE_ID +
    "/dns_records?" + params,
    { headers }
  );

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error("DNS 查询失败：" + JSON.stringify(data.errors));
  }

  const records = data.result.filter(record =>
    record.type === "A" &&
    record.name.toLowerCase() === RECORD_NAME.toLowerCase()
  );

  if (records.length !== 1) {
    throw new Error(
      "目标 A 记录数量为 " + records.length +
      "，必须恰好一条，停止操作"
    );
  }

  return {
    record: records[0],
    headers
  };
}

// ==========================================
// 6. 更新 DNS，只修改 IP
// ==========================================

async function updateDNS(env, targetIP) {
  const result = await getDNSRecord(env);
  const record = result.record;

  if (record.content === targetIP) {
    return {
      status: "unchanged",
      oldIP: record.content,
      newIP: targetIP
    };
  }

  const response = await fetch(
    API + "/zones/" + env.CF_ZONE_ID +
    "/dns_records/" + record.id,
    {
      method: "PATCH",
      headers: result.headers,
      body: JSON.stringify({
        content: targetIP
      })
    }
  );

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error("DNS 更新失败：" + JSON.stringify(data.errors));
  }

  return {
    status: "updated",
    oldIP: record.content,
    newIP: targetIP
  };
}

// ==========================================
// 7. 读取节点列表及当前 DNS
// ==========================================

async function listNodes(env) {
  const results = await Promise.all([
    getNodes(),
    getDNSRecord(env)
  ]);

  const nodes = results[0];
  const currentIP = results[1].record.content;

  return {
    currentIP,
    total: nodes.length,
    nodes: nodes.map((node, index) => ({
      index: index + 1,
      ip: node.ip,
      port: node.port,
      region: node.region,
      current: node.ip === currentIP
    }))
  };
}

// ==========================================
// 8. 手动指定 IP 切换
// ==========================================

async function selectNode(env, ip) {
  if (typeof ip !== "string" || !ip) {
    throw new Error("缺少节点 IP");
  }

  const nodes = await getNodes();
  const node = nodes.find(item => item.ip === ip);

  if (!node) {
    throw new Error("该 IP 不在当前上游 443 节点列表中");
  }

  const result = await updateDNS(env, node.ip);

  return {
    ...result,
    region: node.region,
    line: node.line
  };
}

// ==========================================
// 9. 切换下一个节点
// ==========================================

async function nextNode(env) {
  const data = await listNodes(env);

  const currentIndex = data.nodes.findIndex(
    node => node.ip === data.currentIP
  );

  const nextIndex = currentIndex < 0
    ? 0
    : (currentIndex + 1) % data.nodes.length;

  const node = data.nodes[nextIndex];

  const result = await updateDNS(env, node.ip);

  return {
    ...result,
    index: nextIndex + 1,
    total: data.total,
    region: node.region
  };
}

// ==========================================
// 10. 订阅文本：格式清洗（原 Worker 2 逻辑）
// ==========================================

// 去掉零宽字符等不可见控制符（上游地区名里夹带的反爬字符）
function stripInvisible(text) {
  if (!text) return text;
  return String(text).replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, "");
}

function formatIPs(rawText) {
  const lines = rawText.split("\n");
  const nodes = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    // 过滤 1：跳过时间戳行（格式如 #06-18 15:32）
    if (/^\d+\.\d+\.\d+\.\d+:\d+#\d{2}-\d{2}\s\d{2}:\d{2}$/.test(trimmed)) {
      continue;
    }

    // 过滤 2：跳过推广行
    if (PROMO_KEYWORDS.some(kw => trimmed.includes(kw))) {
      continue;
    }

    // 匹配标准节点格式: IP:Port#字段1 | 字段2(地区) | ...
    const match = trimmed.match(
      /^(\d+\.\d+\.\d+\.\d+:\d+)#\s*[^|]+\|\s*([^|]+?)\s*(?:\|.*|$)/
    );

    if (match) {
      const ipPort = match[1];
      // 上游地区名里夹着零宽字符（H\u200BK 这种），这里统一剥掉，避免客户端解析异常
      const region = cleanText(match[2])
        .replace(/[\s\|]+$/g, "")
        .trim();
      nodes.push(`${ipPort}#${region}`);
    }
  }

  return nodes.join("\n");
}

async function fetchFormattedText() {
  const response = await fetch(SUB_SOURCE_URL, {
    headers: {
      "Cache-Control": "no-cache",
      "Pragma": "no-cache"
    }
  });

  if (!response.ok) {
    throw new Error("订阅源获取失败：HTTP " + response.status);
  }

  const text = formatIPs(await response.text());

  if (!text.trim()) {
    throw new Error("订阅源没有可用节点");
  }

  return text;
}

async function serveText(request, env, forceRefresh) {
  const headers = {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "public, max-age=2100, stale-while-revalidate=300",
    "Access-Control-Allow-Origin": "*"
  };

  if (request.method === "HEAD") {
    return new Response(null, { headers });
  }

  try {
    let data = null;

    if (!forceRefresh) {
      data = await env.IP_CACHE.get(KV_KEY);
    }

    if (!data) {
      data = await fetchFormattedText();
      await env.IP_CACHE.put(KV_KEY, data, { expirationTtl: KV_TTL });
    }

    // KV 里可能残留旧 Worker 写入的脏文本（地区名夹零宽字符），出口统一清洗
    return new Response(stripInvisible(data), { headers });

  } catch (error) {
    // 回源失败时兜底：尽量返回上一份缓存，别让订阅直接断掉
    try {
      const stale = await env.IP_CACHE.get(KV_KEY);
      if (stale) {
        return new Response(stripInvisible(stale), {
          headers: {
            ...headers,
            "X-Cache-Stale": "1"
          }
        });
      }
    } catch (cacheError) {
      console.error("读取兜底缓存失败：", cacheError);
    }

    return new Response("Error: " + error.message, { status: 500 });
  }
}

// ==========================================
// 11. 模板订阅生成器
//     导入一条节点链接 → 生成订阅地址 → 客户端按节点表展开
// ==========================================

const TPL_KEY_PREFIX = "tpl:";
const TPL_TTL = 15552000; // 180 天
const TPL_ID = /^[A-Za-z0-9]{6,24}$/;
// 只接受「协议://...@地址:端口」这类能替换地址端口的链接
const TPL_LINK = /^(vless|vmess|trojan|ss):\/\/\S+$/i;

function b64encode(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function b64decode(text) {
  const normalized = text.replace(/-/g, "+").replace(/_/g, "/").replace(/\s+/g, "");
  const padded = normalized + "===".slice((normalized.length + 3) % 4);
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, ch => ch.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function randomId(length = 12) {
  const alphabet = "abcdefghijkmnpqrstuvwxyz23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  let out = "";
  for (const byte of bytes) out += alphabet[byte % alphabet.length];
  return out;
}

// 把一条节点链接里的「地址:端口」换成指定 IP:端口，其余参数原样保留
function applyTemplate(tpl, ip, port, region) {
  const label = region ? "#" + encodeURIComponent(region) : "";

  // vmess 是 base64 套 JSON，单独处理
  if (/^vmess:\/\//i.test(tpl)) {
    try {
      const json = JSON.parse(b64decode(tpl.slice("vmess://".length)));
      json.add = ip;
      json.port = String(port);
      if (region) json.ps = region;
      return "vmess://" + b64encode(JSON.stringify(json));
    } catch (error) {
      return null;
    }
  }

  const schemeEnd = tpl.indexOf("://");
  if (schemeEnd < 0) return null;

  const rest = tpl.slice(schemeEnd + 3);
  const hashAt = rest.indexOf("#");
  const beforeHash = hashAt >= 0 ? rest.slice(0, hashAt) : rest;

  let head = beforeHash;
  let query = "";
  const queryAt = beforeHash.indexOf("?");
  if (queryAt >= 0) {
    head = beforeHash.slice(0, queryAt);
    query = beforeHash.slice(queryAt);
  }

  // userinfo 可能含 @（ss 的密码里有），取最后一个 @
  const at = head.lastIndexOf("@");
  const userinfo = at >= 0 ? head.slice(0, at + 1) : "";
  let hostport = at >= 0 ? head.slice(at + 1) : head;

  // vless/ws 一般没有路径段，少数会带 /，一并剥掉
  const slash = hostport.indexOf("/");
  if (slash >= 0) hostport = hostport.slice(0, slash);

  if (!hostport) return null;

  // 原来有没有端口都要能换上去
  let host = hostport;
  if (hostport.startsWith("[")) {
    const close = hostport.indexOf("]");
    host = hostport.slice(0, close + 1);
  } else {
    const colon = hostport.lastIndexOf(":");
    if (colon > 0) host = hostport.slice(0, colon);
  }

  if (!host) return null;

  return tpl.slice(0, schemeEnd + 3) + userinfo + ip + ":" + port + query + label;
}

// 节点表（KV 缓存里的 ip:port#地区 文本）→ 数组
async function loadNodeLines(env) {
  let text = await env.IP_CACHE.get(KV_KEY);

  if (!text) {
    text = await fetchFormattedText();
    await env.IP_CACHE.put(KV_KEY, text, { expirationTtl: KV_TTL });
  }

  const nodes = [];

  for (const line of stripInvisible(text).split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    const match = trimmed.match(/^((?:\d{1,3}\.){3}\d{1,3}):(\d{1,5})#?(.*)$/);
    if (!match) continue;

    nodes.push({
      ip: match[1],
      port: match[2],
      region: cleanText(match[3])
    });
  }

  return nodes;
}

async function buildTemplateLinks(env, tpl) {
  const nodes = await loadNodeLines(env);
  const links = [];

  for (const node of nodes) {
    const link = applyTemplate(tpl, node.ip, node.port, node.region);
    if (link) links.push(link);
  }

  if (links.length === 0) {
    throw new Error("节点表为空，暂时无法生成订阅");
  }

  return links;
}

async function serveTemplateSub(request, env, tpl, raw) {
  const links = await buildTemplateLinks(env, tpl);
  const body = raw ? links.join("\n") : b64encode(links.join("\n"));

  const headers = {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-store",
    "Access-Control-Allow-Origin": "*",
    "Profile-Update-Interval": "12",
    "X-Node-Count": String(links.length)
  };

  if (request.method === "HEAD") {
    return new Response(null, { headers });
  }

  return new Response(body, { headers });
}

// ==========================================
// 11.1 身份验证
// ==========================================

function authorized(request, env) {
  if (!env.RUN_SECRET) return false;

  let expected;
  try {
    expected = "Basic " + btoa("admin:" + env.RUN_SECRET);
  } catch (error) {
    // RUN_SECRET 含非 Latin-1 字符时 btoa 会抛错
    console.error("RUN_SECRET 必须是纯 ASCII 字符：", error);
    return false;
  }

  const actual = request.headers.get("Authorization") || "";

  return actual === expected;
}

function unauthorized() {
  return new Response("需要登录节点管理面板", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="DNS Node Manager", charset="UTF-8"',
      "Cache-Control": "no-store"
    }
  });
}

// ==========================================
// 11. 订阅生成器的入口判断
// ==========================================

// /sub 任意子路径，以及 /<TOKEN> 这个口令路径，都交给生成器
// 口令值本身由生成器内部校验；这里只判断「像不像口令」，避免口令变量
// 与 URL 不一致时被面板路由截走返回「接口不存在」
const TOKEN_LIKE = /^\/[A-Za-z0-9_-]{8,64}$/;

function isSubGeneratorPath(path, env) {
  if (path === "/sub" || path.startsWith("/sub/")) return true;

  const token = (env.TOKEN || "").trim();

  if (token) {
    const exact = token
      .split(",")
      .map(item => item.trim())
      .some(item => item && path === "/" + item);

    if (exact) return true;
  }

  return TOKEN_LIKE.test(path);
}

// /sub 不带 host/uuid 参数时，等价于口令地址，方便直接当订阅链接用。
// 生成器跑在独立的 Worker 上（env.SUB_GEN_URL），这里只做同域转发，
// 这样对外仍然只有 dns.nuts.ccwu.cc 一个入口。
async function delegateSub(request, env, path) {
  const token = (env.TOKEN || "").split(",")[0].trim();
  const url = new URL(request.url);

  const bare =
    token &&
    (path === "/sub" || path === "/sub/") &&
    !url.searchParams.has("host") &&
    !url.searchParams.has("uuid");

  const base = (env.SUB_GEN_URL || "").trim().replace(/\/+$/, "");

  if (!base) {
    return new Response("未配置 SUB_GEN_URL（订阅生成器地址）", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  }

  const targetPath = bare ? "/" + token : path;
  const target = base + targetPath + (url.search ? url.search : "");

  try {
    const headers = new Headers(request.headers);
    headers.delete("host");
    headers.delete("cf-connecting-ip");
    headers.delete("cf-ipcountry");
    headers.delete("cf-ray");
    headers.delete("cf-visitor");

    const forwarded = new Request(target, {
      method: request.method,
      headers,
      redirect: "manual"
    });

    return await fetch(forwarded);
  } catch (error) {
    console.error("订阅生成器转发失败：", error && error.message);

    return new Response(
      "订阅生成器转发失败：" + ((error && error.message) || String(error)),
      {
        status: 502,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store"
        }
      }
    );
  }
}

// ==========================================
// 12. Worker 入口
// ==========================================

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = normalizePath(url.pathname);

    // ---------- B. 订阅文本（默认公开） ----------
    if (TEXT_PATHS.has(path) || (ROOT_IS_TEXT && path === "/")) {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return new Response("Method Not Allowed", { status: 405 });
      }

      if (AUTH_FOR_TEXT && !authorized(request, env)) {
        return unauthorized();
      }

      return serveText(request, env, url.searchParams.has("refresh"));
    }

    // ---------- D. 模板订阅（公开，地址即口令） ----------
    // /t/<id> 由面板「优选订阅生成器」生成，导入客户端后自动按节点表展开
    if (path.startsWith("/t/")) {
      const id = path.slice(3);

      if (!TPL_ID.test(id)) {
        return new Response("订阅地址无效", {
          status: 400,
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        });
      }

      try {
        const tpl = await env.IP_CACHE.get(TPL_KEY_PREFIX + id);

        if (!tpl) {
          return new Response("订阅不存在或已过期，请回面板重新生成", {
            status: 404,
            headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
          });
        }

        return await serveTemplateSub(request, env, tpl, url.searchParams.get("raw") === "1");

      } catch (error) {
        return new Response("生成订阅失败：" + error.message, {
          status: 500,
          headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
        });
      }
    }

    // ---------- C. 订阅生成器（公开，靠 TOKEN 路径当口令） ----------
    if (isSubGeneratorPath(path, env)) {
      return await delegateSub(request, env, path);
    }

    // ---------- A. 面板与接口（全部要求登录） ----------
    if (!authorized(request, env)) {
      return unauthorized();
    }

    try {
      // 网页控制面板
      if ((path === "/" || path === "/panel") && request.method === "GET") {
        const token = (env.TOKEN || "").split(",")[0].trim();

        const html = PAGE
          .replaceAll("__SUB_URL__", url.origin + "/ip")
          .replaceAll("__VLESS_URL__", url.origin + "/sub")
          .replaceAll(
            "__VLESS_SUB__",
            token ? url.origin + "/" + token : url.origin + "/sub"
          );

        return new Response(html, {
          headers: {
            "Content-Type": "text/html; charset=UTF-8",
            "Cache-Control": "no-store"
          }
        });
      }

      // 生成模板订阅：存一条节点链接，返回订阅地址
      if (path === "/api/tpl" && request.method === "POST") {
        const body = await request.json().catch(() => ({}));
        const link = cleanText(String(body.link || ""));

        if (!TPL_LINK.test(link)) {
          throw new Error("链接格式不对，请粘贴 vless:// vmess:// trojan:// ss:// 开头的完整链接");
        }

        const id = randomId(12);

        await env.IP_CACHE.put(TPL_KEY_PREFIX + id, link, {
          expirationTtl: TPL_TTL
        });

        // 顺手算一下节点数量 + 第一条样例，方便面板直接展示
        let count = 0;
        let sample = "";

        try {
          const links = await buildTemplateLinks(env, link);
          count = links.length;
          sample = links[0];
        } catch (error) {
          count = 0;
        }

        return json({
          success: true,
          id,
          count,
          sample,
          url: url.origin + "/t/" + id
        });
      }

      // 获取节点列表
      if (path === "/api/nodes" && request.method === "GET") {
        const data = await listNodes(env);

        return json({
          success: true,
          ...data
        });
      }

      // 点击指定节点切换
      if (path === "/api/select" && request.method === "POST") {
        const body = await request.json();
        const result = await selectNode(env, body.ip);

        return json({
          success: true,
          message: "节点切换成功",
          ...result
        });
      }

      // 切换下一个节点
      if (path === "/api/next" && request.method === "POST") {
        const result = await nextNode(env);

        return json({
          success: true,
          message: "已切换到下一个节点",
          ...result
        });
      }

      return json({
        success: false,
        message:
          "接口不存在。客户端订阅请用 /sub，或在面板里复制「客户端订阅」那一行的完整地址。"
      }, 404);

    } catch (error) {
      console.error("执行失败：", error);

      return json({
        success: false,
        message: error.message
      }, 500);
    }
  },

  // Cron 定时刷新订阅缓存
  async scheduled(event, env, ctx) {
    try {
      const data = await fetchFormattedText();

      await env.IP_CACHE.put(KV_KEY, data, { expirationTtl: KV_TTL });

      console.log(`[Cron] ✅ Refreshed at ${new Date().toISOString()}`);
    } catch (error) {
      console.error(`[Cron] ❌ Refresh failed: ${error.message}`);
    }
  }
};

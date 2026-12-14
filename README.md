# Cloudflare DNS 节点切换面板 + 优选订阅生成器

一套部署在 Cloudflare Workers 上的工具，包含两个脚本：

| 脚本 | 作用 |
|---|---|
| `dns-panel` | 管理面板、纯文本节点表 `/ip`、DNS 切换接口、模板订阅生成器 |
| `sub-gen` | mi2sub 订阅生成器，由 `dns-panel` 内部转发，不对外暴露 |

对外只需要一个域名，例如 `dns.example.com`，面板和订阅都走它。

---

## 一、功能

### 面板（`https://你的域名/`，Basic 登录）

- **优选 IP** 页：显示上游节点表全部节点（含端口、地区），点击即可把目标域名的 A 记录切到该 IP；支持「切换下一个」。
- **优选订阅生成器** 页：粘贴一条节点链接 → 生成订阅地址。客户端导入该订阅后，会自动按节点表数量展开成对应数量的节点，每条只替换 IP 和端口，其余参数（UUID、sni、host、path 等）原样保留。

### 公开接口

| 路径 | 说明 |
|---|---|
| `/ip`、`/ipv4.txt`、`/txt` | 纯文本节点表，`IP:port#地区`，每行一个；`?refresh` 跳过缓存 |
| `/sub` | mi2sub 生成的 vless 订阅（由 `dns-panel` 转发到 `sub-gen`） |
| `/t/<id>` | 模板订阅：按节点表展开的 N 个节点，默认 base64，`?raw=1` 返回明文 |

---

## 二、部署步骤

### 1. 准备 Cloudflare 后台（只需做一次）

1. **创建 KV Namespace**，名字随意（例如 `IP_CACHE`），记下它的 **Namespace ID**。
2. 在目标域名的 DNS 里加一条占位记录，让路由能命中（记录值随便填，CF 会接管）：
   ```
   类型  名称                      内容      代理状态
   AAAA  dns.example.com          100::     已代理（橙色云）
   ```
3. **不要**给这个域名同时配置 Workers 自定义域名和 Worker Route —— 两者并存会导致脚本起不来（详见「踩坑记录」）。本方案统一用 Route：
   ```
   Workers → 路由 → 添加路由
   路由：dns.example.com/*
   服务：dns-panel
   ```
4. 确认域名的 SSL 模式不是「完全（严格）」导致回源校验失败（占位记录没有真实源站，用「灵活」或默认即可）。

### 2. 配置本地环境变量

```bash
cp .env.example .env
```

编辑 `.env`，至少填这几项：

| 变量 | 说明 |
|---|---|
| `CF_API_TOKEN` | Cloudflare API Token，需要 Workers Scripts 编辑权限 |
| `CF_ACCOUNT_ID` | 账户 ID（后台右侧栏可见） |
| `KV_NAMESPACE_ID` | 第 1 步创建的 KV Namespace ID |
| `CF_ZONE_ID` | 目标域名所在 Zone 的 ID |
| `RUN_SECRET` | 面板登录密码（用户名固定 `admin`） |
| `SUB_TOKEN` | 订阅口令，随便一串随机字符 |
| `UUID` / `HOST` / `PATH` | 你自己的 vless 节点参数 |
| `ADDAPI` | `https://你的域名/ip`，生成器用它拉节点表 |
| `SUB_GEN_URL` | `https://sub-gen.<你的workers.dev子域>` |

> 密码里含 `#` 时必须用引号包起来，例如 `RUN_SECRET="abc#123"`。

### 3. 部署

需要本机装有 Node.js 18+ 和 wrangler（脚本用 `wrangler deploy --dry-run` 打包）：

```bash
npm install -g wrangler
wrangler login          # 让 wrangler 拿到打包权限
node deploy.mjs
```

看到两行「上传成功」即完成。`deploy.mjs` 会依次上传 `dns-panel` 和 `sub-gen` 两个脚本。

### 4. 验证

```bash
curl https://你的域名/ip          # 应返回节点表
curl https://你的域名/sub         # 应返回 base64 订阅
```

浏览器打开 `https://你的域名/`，用 `admin` + `RUN_SECRET` 登录。

---

## 三、定时任务

脚本里注册了 Cron：`*/30 * * * *`，每 30 分钟把上游节点表写进 KV（key `formatted_ips`，TTL 2400 秒）。部署后脚本自动生效，无需额外操作。

`/ip` 有 `stale-while-revalidate` 兜底：上游挂了会返回上一份缓存，不会直接断掉订阅。

---

## 四、源码说明

| 文件 | 说明 |
|---|---|
| `merged-worker.js` | 主 Worker：面板 HTML、API、订阅文本、模板订阅生成 |
| `gen-worker.js` | `sub-gen` 入口，包装 mi2sub |
| `lib/sub-generator.js` | mi2sub 原始代码（仅改了导出方式） |
| `deploy.mjs` | 打包 + REST API 直传，所有配置从 `.env` 读取 |
| `wrangler.toml` | 供参考的配置模板（KV ID 需自行替换） |
| `test-tpl.mjs` | 本地自测：进程内直跑 Worker 逻辑，23 项断言 |
| `.env.example` | 配置模板 |
| `.gitignore` | 排除 `.env` 和构建产物 |

自测（不需要真实密钥和网络）：

```bash
node test-tpl.mjs
```

---

## 五、踩坑记录（很重要）

1. **不要用 `wrangler deploy` 直接部署本账号的脚本** —— 会产出边缘一请求就报 `1101` 的脚本。必须用 `node deploy.mjs` 走 REST API 直传（`multipart` + `metadata.main_module`）。
2. **Route 和自定义域名不能同时绑同一个 hostname** —— 会互相冲突导致 522/1101。本方案只用 Route。
3. **转发 `/sub` 时不能把原始 `request` 当 init** —— 会带上原 `Host` 头抛异常。要 `new Headers()` 删掉 `host` 和 `cf-*` 头，再 `fetch(forwarded)` 并直接透传响应。
4. **57 KB 的 mi2sub 合进主脚本会让整个 Worker 起不来** —— 所以拆成 `dns-panel` + `sub-gen` 两个脚本，面板内部转发。
5. **上游地区名里夹零宽字符（U+200B）** —— KV 可能残留旧 Worker 写的脏数据，订阅输出口统一做 `stripInvisible()` 清洗。
6. **面板密码必须纯 ASCII** —— `btoa()` 遇到非 Latin-1 字符会抛错。
7. **脚本名一旦进入坏状态** —— 同内容换名字能跑、原名仍失败时，删掉脚本重建即可。

---

## 六、安全

- 所有密钥只在 `.env` 里，`.gitignore` 已排除，**不要提交 `.env`**。
- `/t/<id>` 的地址本身就是订阅口令，拿到地址的人就能用，别公开分享。
- 模板订阅默认有效期 180 天，到期后回面板重新生成。
- 如果仓库设为公开，注意 `.env.example` 会暴露你使用的上游和架构思路。

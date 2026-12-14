// 订阅生成器入口：把 lib/sub-generator.js（原 mi2sub 代码）当默认导出
import gen from "./lib/sub-generator.js";
export default { fetch: (req, env) => gen.fetch(req, env) };

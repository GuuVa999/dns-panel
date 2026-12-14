// 来源：mi2sub（cmliu 优选订阅生成器），逻辑未改动，仅把导出改成 export default
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// _worker.js
var \u5FEB\u901F\u8BA2\u9605\u8BBF\u95EE\u5165\u53E3 = ["auto"];
var addresses = [];
var addressesapi = [];
var addressesnotls = [];
var addressesnotlsapi = [];
var addressescsv = [];
var DLS = 7;
var remarkIndex = 1;
var subConverter = "SUBAPI.cmliussss.net";
var subConfig = atob("aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL2NtbGl1L0FDTDRTU1IvbWFpbi9DbGFzaC9jb25maWcvQUNMNFNTUl9PbmxpbmVfRnVsbF9NdWx0aU1vZGUuaW5p");
var subProtocol = "https";
var noTLS = "false";
var link;
var \u96A7\u9053\u7248\u672C\u4F5C\u8005 = atob("ZWQ=");
var \u83B7\u53D6\u4EE3\u7406IP;
var proxyIPs = [
  atob("cHJveHlpcC5meHhrLmRlZHluLmlv")
];
var \u5339\u914DPROXYIP = [];
var socks5DataURL = "";
var BotToken = "";
var ChatID = "";
var \u4E34\u65F6\u4E2D\u8F6C\u57DF\u540D = [];
var \u4E34\u65F6\u4E2D\u8F6C\u57DF\u540D\u63A5\u53E3 = "";
var EndPS = "";
var \u534F\u8BAE\u7C7B\u578B = atob(`VkxFU1M=`);
var FileName = "\u4F18\u9009\u8BA2\u9605\u751F\u6210\u5668";
var SUBUpdateTime = 6;
var total = 24;
var timestamp = 41023296e5;
var regex = /^(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}|\[.*\]):?(\d+)?#?(.*)?$/;
var fakeUserID;
var fakeHostName;
var httpsPorts = ["2053", "2083", "2087", "2096", "8443"];
var \u6709\u6548\u65F6\u95F4 = 7;
var \u66F4\u65B0\u65F6\u95F4 = 3;
var MamaJustKilledAMan = ["telegram", "twitter", "miaoko"];
var proxyIPPool = [];
var socks5Data;
var alpn = "";
var \u7F51\u7EDC\u5907\u6848 = `<a href='https://t.me/CMLiussss'>\u840CICP\u5907-20240707\u53F7</a>`;
var \u989D\u5916ID = "0";
var \u52A0\u5BC6\u65B9\u5F0F = "auto";
var \u7F51\u7AD9\u56FE\u6807;
var \u7F51\u7AD9\u5934\u50CF;
var \u7F51\u7AD9\u80CC\u666F;
var xhttp = "";
async function \u6574\u7406\u4F18\u9009\u5217\u8868(api) {
  if (!api || api.length === 0) return [];
  let newapi = "";
  const controller = new AbortController();
  const timeout = setTimeout(() => {
    controller.abort();
  }, 2e3);
  try {
    const responses = await Promise.allSettled(api.map((apiUrl) => fetch(apiUrl, {
      method: "get",
      headers: {
        "Accept": "text/html,application/xhtml+xml,application/xml;",
        "User-Agent": FileName + atob("IChodHRwczovL2dpdGh1Yi5jb20vY21saXUvV29ya2VyVmxlc3Myc3ViKQ==")
      },
      signal: controller.signal
      // 将AbortController的信号量添加到fetch请求中，以便于需要时可以取消请求
    }).then((response) => response.ok ? response.text() : Promise.reject())));
    for (const [index, response] of responses.entries()) {
      if (response.status === "fulfilled") {
        const content = await response.value;
        const lines = content.split(/\r?\n/);
        let \u8282\u70B9\u5907\u6CE8 = "";
        let \u6D4B\u901F\u7AEF\u53E3 = "443";
        if (lines[0].split(",").length > 3) {
          const idMatch = api[index].match(/id=([^&]*)/);
          if (idMatch) \u8282\u70B9\u5907\u6CE8 = idMatch[1];
          const portMatch = api[index].match(/port=([^&]*)/);
          if (portMatch) \u6D4B\u901F\u7AEF\u53E3 = portMatch[1];
          for (let i = 1; i < lines.length; i++) {
            const columns = lines[i].split(",")[0];
            if (columns) {
              newapi += `${columns}:${\u6D4B\u901F\u7AEF\u53E3}${\u8282\u70B9\u5907\u6CE8 ? `#${\u8282\u70B9\u5907\u6CE8}` : ""}
`;
              if (api[index].includes("proxyip=true")) proxyIPPool.push(`${columns}:${\u6D4B\u901F\u7AEF\u53E3}`);
            }
          }
        } else {
          if (api[index].includes("proxyip=true")) {
            proxyIPPool = proxyIPPool.concat((await \u6574\u7406(content)).map((item) => {
              const baseItem = item.split("#")[0] || item;
              if (baseItem.includes(":")) {
                const port = baseItem.split(":")[1];
                if (!httpsPorts.includes(port)) {
                  return baseItem;
                }
              } else {
                return `${baseItem}:443`;
              }
              return null;
            }).filter(Boolean));
          }
          newapi += content + "\n";
        }
      }
    }
  } catch (error) {
    console.error(error);
  } finally {
    clearTimeout(timeout);
  }
  const newAddressesapi = await \u6574\u7406(newapi);
  return newAddressesapi;
}
__name(\u6574\u7406\u4F18\u9009\u5217\u8868, "\u6574\u7406\u4F18\u9009\u5217\u8868");
async function \u6574\u7406\u6D4B\u901F\u7ED3\u679C(tls) {
  if (!tls) {
    console.error("TLS\u53C2\u6570\u4E0D\u80FD\u4E3A\u7A7A");
    return [];
  }
  if (!Array.isArray(addressescsv) || addressescsv.length === 0) {
    console.warn("\u6CA1\u6709\u53EF\u7528\u7684CSV\u5730\u5740\u5217\u8868");
    return [];
  }
  function parseCSV(text) {
    return text.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n").filter((line) => line.trim() !== "").map((line) => line.split(",").map((cell) => cell.trim()));
  }
  __name(parseCSV, "parseCSV");
  const csvPromises = addressescsv.map(async (csvUrl) => {
    try {
      const response = await fetch(csvUrl);
      if (!response.ok) {
        throw new Error(`HTTP\u9519\u8BEF ${response.status}: ${response.statusText}`);
      }
      const text = await response.text();
      const rows = parseCSV(text);
      const [header, ...dataRows] = rows;
      const tlsIndex = header.findIndex((col) => col.toUpperCase() === "TLS");
      if (tlsIndex === -1) {
        throw new Error("CSV\u6587\u4EF6\u7F3A\u5C11\u5FC5\u9700\u7684\u5B57\u6BB5");
      }
      return dataRows.filter((row) => {
        const tlsValue = row[tlsIndex].toUpperCase();
        const speed = parseFloat(row[row.length - 1]);
        return tlsValue === tls.toUpperCase() && speed > DLS;
      }).map((row) => {
        const ipAddress = row[0];
        const port = row[1];
        const dataCenter = row[tlsIndex + remarkIndex];
        const formattedAddress = `${ipAddress}:${port}#${dataCenter}`;
        if (csvUrl.includes("proxyip=true") && row[tlsIndex].toUpperCase() === "TRUE" && !httpsPorts.includes(port)) {
          proxyIPPool.push(`${ipAddress}:${port}`);
        }
        return formattedAddress;
      });
    } catch (error) {
      console.error(`\u5904\u7406CSV ${csvUrl} \u65F6\u51FA\u9519:`, error);
      return [];
    }
  });
  const results = await Promise.all(csvPromises);
  return results.flat();
}
__name(\u6574\u7406\u6D4B\u901F\u7ED3\u679C, "\u6574\u7406\u6D4B\u901F\u7ED3\u679C");
async function \u6574\u7406(\u5185\u5BB9) {
  var \u66FF\u6362\u540E\u7684\u5185\u5BB9 = \u5185\u5BB9.replace(/[	|"'\r\n]+/g, ",").replace(/,+/g, ",");
  if (\u66FF\u6362\u540E\u7684\u5185\u5BB9.charAt(0) == ",") \u66FF\u6362\u540E\u7684\u5185\u5BB9 = \u66FF\u6362\u540E\u7684\u5185\u5BB9.slice(1);
  if (\u66FF\u6362\u540E\u7684\u5185\u5BB9.charAt(\u66FF\u6362\u540E\u7684\u5185\u5BB9.length - 1) == ",") \u66FF\u6362\u540E\u7684\u5185\u5BB9 = \u66FF\u6362\u540E\u7684\u5185\u5BB9.slice(0, \u66FF\u6362\u540E\u7684\u5185\u5BB9.length - 1);
  const \u5730\u5740\u6570\u7EC4 = \u66FF\u6362\u540E\u7684\u5185\u5BB9.split(",");
  return \u5730\u5740\u6570\u7EC4;
}
__name(\u6574\u7406, "\u6574\u7406");
async function sendMessage(type, ip, add_data = "") {
  if (!BotToken || !ChatID) return;
  try {
    let msg = "";
    const response = await fetch(`http://ip-api.com/json/${ip}?lang=zh-CN`);
    if (response.ok) {
      const ipInfo = await response.json();
      msg = `${type}
IP: ${ip}
\u56FD\u5BB6: ${ipInfo.country}
<tg-spoiler>\u57CE\u5E02: ${ipInfo.city}
\u7EC4\u7EC7: ${ipInfo.org}
ASN: ${ipInfo.as}
${add_data}`;
    } else {
      msg = `${type}
IP: ${ip}
<tg-spoiler>${add_data}`;
    }
    const url = `https://api.telegram.org/bot${BotToken}/sendMessage?chat_id=${ChatID}&parse_mode=HTML&text=${encodeURIComponent(msg)}`;
    return fetch(url, {
      method: "GET",
      headers: {
        "Accept": "text/html,application/xhtml+xml,application/xml;",
        "Accept-Encoding": "gzip, deflate, br",
        "User-Agent": "Mozilla/5.0 Chrome/90.0.4430.72"
      }
    });
  } catch (error) {
    console.error("Error sending message:", error);
  }
}
__name(sendMessage, "sendMessage");
async function nginx() {
  const text = `
	<!DOCTYPE html>
	<html>
	<head>
	<title>Welcome to nginx!</title>
	<style>
		body {
			width: 35em;
			margin: 0 auto;
			font-family: Tahoma, Verdana, Arial, sans-serif;
		}
	</style>
	</head>
	<body>
	<h1>Welcome to nginx!</h1>
	<p>If you see this page, the nginx web server is successfully installed and
	working. Further configuration is required.</p>
	
	<p>For online documentation and support please refer to
	<a href="http://nginx.org/">nginx.org</a>.<br/>
	Commercial support is available at
	<a href="http://nginx.com/">nginx.com</a>.</p>
	
	<p><em>Thank you for using nginx.</em></p>
	</body>
	</html>
	`;
  return text;
}
__name(nginx, "nginx");
function surge(content, url, path) {
  let \u6BCF\u884C\u5185\u5BB9;
  if (content.includes("\r\n")) {
    \u6BCF\u884C\u5185\u5BB9 = content.split("\r\n");
  } else {
    \u6BCF\u884C\u5185\u5BB9 = content.split("\n");
  }
  let \u8F93\u51FA\u5185\u5BB9 = "";
  for (let x of \u6BCF\u884C\u5185\u5BB9) {
    if (x.includes(atob(atob("UFNCMGNtOXFZVzRz")))) {
      const host = x.split("sni=")[1].split(",")[0];
      const \u5907\u6539\u5185\u5BB9 = `skip-cert-verify=true, tfo=false, udp-relay=false`;
      const \u6B63\u786E\u5185\u5BB9 = `skip-cert-verify=true, ws=true, ws-path=${path}, ws-headers=Host:"${host}", tfo=false, udp-relay=false`;
      \u8F93\u51FA\u5185\u5BB9 += x.replace(new RegExp(\u5907\u6539\u5185\u5BB9, "g"), \u6B63\u786E\u5185\u5BB9).replace("[", "").replace("]", "") + "\n";
    } else {
      \u8F93\u51FA\u5185\u5BB9 += x + "\n";
    }
  }
  \u8F93\u51FA\u5185\u5BB9 = `#!MANAGED-CONFIG ${url.href} interval=86400 strict=false` + \u8F93\u51FA\u5185\u5BB9.substring(\u8F93\u51FA\u5185\u5BB9.indexOf("\n"));
  return \u8F93\u51FA\u5185\u5BB9;
}
__name(surge, "surge");
function getRandomProxyByMatch(CC, socks5Data2) {
  const lowerCaseMatch = CC.toLowerCase();
  let filteredProxies = socks5Data2.filter((proxy) => proxy.toLowerCase().endsWith(`#${lowerCaseMatch}`));
  if (filteredProxies.length === 0) {
    filteredProxies = socks5Data2.filter((proxy) => proxy.toLowerCase().endsWith(`#us`));
  }
  if (filteredProxies.length === 0) {
    return socks5Data2[Math.floor(Math.random() * socks5Data2.length)];
  }
  const randomProxy = filteredProxies[Math.floor(Math.random() * filteredProxies.length)];
  return randomProxy;
}
__name(getRandomProxyByMatch, "getRandomProxyByMatch");
async function MD5MD5(text) {
  const encoder = new TextEncoder();
  const firstPass = await crypto.subtle.digest("MD5", encoder.encode(text));
  const firstPassArray = Array.from(new Uint8Array(firstPass));
  const firstHex = firstPassArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  const secondPass = await crypto.subtle.digest("MD5", encoder.encode(firstHex.slice(7, 27)));
  const secondPassArray = Array.from(new Uint8Array(secondPass));
  const secondHex = secondPassArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  return secondHex.toLowerCase();
}
__name(MD5MD5, "MD5MD5");
function revertFakeInfo(content, userID, hostName) {
  content = content.replace(new RegExp(fakeUserID, "g"), userID).replace(new RegExp(fakeHostName, "g"), hostName);
  return content;
}
__name(revertFakeInfo, "revertFakeInfo");
function generateFakeInfo(content, userID, hostName) {
  content = content.replace(new RegExp(userID, "g"), fakeUserID).replace(new RegExp(hostName, "g"), fakeHostName);
  return content;
}
__name(generateFakeInfo, "generateFakeInfo");
function isValidIPv4(address) {
  const ipv4Regex = /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
  return ipv4Regex.test(address);
}
__name(isValidIPv4, "isValidIPv4");
function \u751F\u6210\u52A8\u6001UUID(\u5BC6\u94A5) {
  const \u65F6\u533A\u504F\u79FB = 8;
  const \u8D77\u59CB\u65E5\u671F = new Date(2007, 6, 7, \u66F4\u65B0\u65F6\u95F4, 0, 0);
  const \u4E00\u5468\u7684\u6BEB\u79D2\u6570 = 1e3 * 60 * 60 * 24 * \u6709\u6548\u65F6\u95F4;
  function \u83B7\u53D6\u5F53\u524D\u5468\u6570() {
    const \u73B0\u5728 = /* @__PURE__ */ new Date();
    const \u8C03\u6574\u540E\u7684\u73B0\u5728 = new Date(\u73B0\u5728.getTime() + \u65F6\u533A\u504F\u79FB * 60 * 60 * 1e3);
    const \u65F6\u95F4\u5DEE = Number(\u8C03\u6574\u540E\u7684\u73B0\u5728) - Number(\u8D77\u59CB\u65E5\u671F);
    return Math.ceil(\u65F6\u95F4\u5DEE / \u4E00\u5468\u7684\u6BEB\u79D2\u6570);
  }
  __name(\u83B7\u53D6\u5F53\u524D\u5468\u6570, "\u83B7\u53D6\u5F53\u524D\u5468\u6570");
  function \u751F\u6210UUID(\u57FA\u7840\u5B57\u7B26\u4E32) {
    const \u54C8\u5E0C\u7F13\u51B2\u533A = new TextEncoder().encode(\u57FA\u7840\u5B57\u7B26\u4E32);
    return crypto.subtle.digest("SHA-256", \u54C8\u5E0C\u7F13\u51B2\u533A).then((\u54C8\u5E0C) => {
      const \u54C8\u5E0C\u6570\u7EC4 = Array.from(new Uint8Array(\u54C8\u5E0C));
      const \u5341\u516D\u8FDB\u5236\u54C8\u5E0C = \u54C8\u5E0C\u6570\u7EC4.map((b) => b.toString(16).padStart(2, "0")).join("");
      return `${\u5341\u516D\u8FDB\u5236\u54C8\u5E0C.substr(0, 8)}-${\u5341\u516D\u8FDB\u5236\u54C8\u5E0C.substr(8, 4)}-4${\u5341\u516D\u8FDB\u5236\u54C8\u5E0C.substr(13, 3)}-${(parseInt(\u5341\u516D\u8FDB\u5236\u54C8\u5E0C.substr(16, 2), 16) & 63 | 128).toString(16)}${\u5341\u516D\u8FDB\u5236\u54C8\u5E0C.substr(18, 2)}-${\u5341\u516D\u8FDB\u5236\u54C8\u5E0C.substr(20, 12)}`;
    });
  }
  __name(\u751F\u6210UUID, "\u751F\u6210UUID");
  const \u5F53\u524D\u5468\u6570 = \u83B7\u53D6\u5F53\u524D\u5468\u6570();
  const \u7ED3\u675F\u65F6\u95F4 = new Date(\u8D77\u59CB\u65E5\u671F.getTime() + \u5F53\u524D\u5468\u6570 * \u4E00\u5468\u7684\u6BEB\u79D2\u6570);
  const \u5F53\u524DUUIDPromise = \u751F\u6210UUID(\u5BC6\u94A5 + \u5F53\u524D\u5468\u6570);
  const \u4E0A\u4E00\u4E2AUUIDPromise = \u751F\u6210UUID(\u5BC6\u94A5 + (\u5F53\u524D\u5468\u6570 - 1));
  const \u5230\u671F\u65F6\u95F4UTC = new Date(\u7ED3\u675F\u65F6\u95F4.getTime() - \u65F6\u533A\u504F\u79FB * 60 * 60 * 1e3);
  const \u5230\u671F\u65F6\u95F4\u5B57\u7B26\u4E32 = `\u5230\u671F\u65F6\u95F4(UTC): ${\u5230\u671F\u65F6\u95F4UTC.toISOString().slice(0, 19).replace("T", " ")} (UTC+8): ${\u7ED3\u675F\u65F6\u95F4.toISOString().slice(0, 19).replace("T", " ")}
`;
  return Promise.all([\u5F53\u524DUUIDPromise, \u4E0A\u4E00\u4E2AUUIDPromise, \u5230\u671F\u65F6\u95F4\u5B57\u7B26\u4E32]);
}
__name(\u751F\u6210\u52A8\u6001UUID, "\u751F\u6210\u52A8\u6001UUID");
async function getLink(\u91CD\u65B0\u6C47\u603B\u6240\u6709\u94FE\u63A5) {
  let \u8282\u70B9LINK = [];
  let \u8BA2\u9605\u94FE\u63A5 = [];
  for (let x of \u91CD\u65B0\u6C47\u603B\u6240\u6709\u94FE\u63A5) {
    if (x.toLowerCase().startsWith("http")) {
      \u8BA2\u9605\u94FE\u63A5.push(x);
    } else {
      \u8282\u70B9LINK.push(x);
    }
  }
  if (\u8BA2\u9605\u94FE\u63A5 && \u8BA2\u9605\u94FE\u63A5.length !== 0) {
    let base64Decode = function(str) {
      const bytes = new Uint8Array(atob(str).split("").map((c) => c.charCodeAt(0)));
      const decoder = new TextDecoder("utf-8");
      return decoder.decode(bytes);
    };
    __name(base64Decode, "base64Decode");
    const controller = new AbortController();
    const timeout = setTimeout(() => {
      controller.abort();
    }, 2e3);
    try {
      const responses = await Promise.allSettled(\u8BA2\u9605\u94FE\u63A5.map((apiUrl) => fetch(apiUrl, {
        method: "get",
        headers: {
          "Accept": "text/html,application/xhtml+xml,application/xml;",
          "User-Agent": "v2rayN/" + FileName + " (https://github.com/cmliu/WorkerVless2sub)"
        },
        signal: controller.signal
        // 将AbortController的信号量添加到fetch请求中
      }).then((response) => response.ok ? response.text() : Promise.reject())));
      const modifiedResponses = responses.map((response, index) => {
        return {
          status: response.status,
          value: response.status === "fulfilled" ? response.value : null,
          apiUrl: \u8BA2\u9605\u94FE\u63A5[index]
          // 将原始的apiUrl添加到返回对象中
        };
      });
      console.log(modifiedResponses);
      for (const response of modifiedResponses) {
        if (response.status === "fulfilled") {
          const content = await response.value || "null";
          if (content.includes("://")) {
            const lines = content.includes("\r\n") ? content.split("\r\n") : content.split("\n");
            \u8282\u70B9LINK = \u8282\u70B9LINK.concat(lines);
          } else {
            const \u5C1D\u8BD5base64\u89E3\u7801\u5185\u5BB9 = base64Decode(content);
            if (\u5C1D\u8BD5base64\u89E3\u7801\u5185\u5BB9.includes("://")) {
              const lines = \u5C1D\u8BD5base64\u89E3\u7801\u5185\u5BB9.includes("\r\n") ? \u5C1D\u8BD5base64\u89E3\u7801\u5185\u5BB9.split("\r\n") : \u5C1D\u8BD5base64\u89E3\u7801\u5185\u5BB9.split("\n");
              \u8282\u70B9LINK = \u8282\u70B9LINK.concat(lines);
            }
          }
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      clearTimeout(timeout);
    }
  }
  return \u8282\u70B9LINK;
}
__name(getLink, "getLink");
function utf8ToBase64(str) {
  return btoa(unescape(encodeURIComponent(str)));
}
__name(utf8ToBase64, "utf8ToBase64");
async function subHtml(request) {
  const url = new URL(request.url);
  const HTML = `
			<!DOCTYPE html>
			<html>
			<head>
				<meta charset="UTF-8">
				<meta name="viewport" content="width=device-width, initial-scale=1.0">
				<title>${FileName}</title>
				${\u7F51\u7AD9\u56FE\u6807}
				<style>
					:root {
						--primary-color: #4361ee;
						--hover-color: #3b4fd3;
						--bg-color: #f5f6fa;
						--card-bg: #ffffff;
					}
					
					* {
						box-sizing: border-box;
						margin: 0;
						padding: 0;
					}
					
					body {
						${\u7F51\u7AD9\u80CC\u666F}
						background-size: cover;
						background-position: center;
						background-attachment: fixed;
						background-color: var(--bg-color);
						font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
						line-height: 1.6;
						color: #333;
						min-height: 100vh;
						display: flex;
						justify-content: center;
						align-items: center;
					}
					
					.container {
						position: relative;
						background: rgba(255, 255, 255, 0.7);
						backdrop-filter: blur(10px);
						-webkit-backdrop-filter: blur(10px); 
						max-width: 600px;
						width: 90%;
						padding: 2rem;
						border-radius: 20px;
						box-shadow: 0 10px 20px rgba(0,0,0,0.05),
									inset 0 0 0 1px rgba(255, 255, 255, 0.1);
						transition: transform 0.3s ease;
					}

					.container:hover {
						transform: translateY(-5px);
						box-shadow: 0 15px 30px rgba(0,0,0,0.1),
									inset 0 0 0 1px rgba(255, 255, 255, 0.2);
					}
					
					h1 {
						text-align: center;
						color: var(--primary-color);
						margin-bottom: 2rem;
						font-size: 1.8rem;
					}
					
					.input-group {
						margin-bottom: 1.5rem;
					}
					
					label {
						display: block;
						margin-bottom: 0.5rem;
						color: #555;
						font-weight: 500;
					}
					
					input {
						width: 100%;
						padding: 12px;
						border: 2px solid rgba(0, 0, 0, 0.15);
						border-radius: 10px;
						font-size: 1rem;
						transition: all 0.3s ease;
						box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.03);
					}

					input:focus {
						outline: none;
						border-color: var(--primary-color);
						box-shadow: 0 0 0 3px rgba(67, 97, 238, 0.15),
									inset 0 2px 4px rgba(0, 0, 0, 0.03);
					}
					
					button {
						width: 100%;
						padding: 12px;
						background-color: var(--primary-color);
						color: white;
						border: none;
						border-radius: 10px;
						font-size: 1rem;
						font-weight: 600;
						cursor: pointer;
						transition: all 0.3s ease;
						margin-bottom: 1.5rem;
					}
					
					button:hover {
						background-color: var(--hover-color);
						transform: translateY(-2px);
					}
					
					button:active {
						transform: translateY(0);
					}
					
					#result {
						background-color: #f8f9fa;
						font-family: monospace;
						word-break: break-all;
					}

					.github-corner svg {
						fill: var(--primary-color);
						color: var(--card-bg);
						position: absolute;
						top: 0;
						right: 0;
						border: 0;
						width: 80px;
						height: 80px;
					}

					.github-corner:hover .octo-arm {
						animation: octocat-wave 560ms ease-in-out;
					}

					@keyframes octocat-wave {
						0%, 100% { transform: rotate(0) }
						20%, 60% { transform: rotate(-25deg) }
						40%, 80% { transform: rotate(10deg) }
					}

					@keyframes rotate {
						from { transform: rotate(0deg); }
						to { transform: rotate(360deg); }
					}

					.logo-title {
						position: relative;
						display: flex;
						justify-content: center;
						align-items: center;
						margin-bottom: 2rem;
					}

					.logo-wrapper {
						position: absolute;
						left: 0;
						width: 50px;
						height: 50px;
					}

					.logo-title img {
						width: 100%;
						height: 100%;
						border-radius: 50%;
						position: relative;
						z-index: 1;
						background: var(--card-bg);
						box-shadow: 0 0 15px rgba(67, 97, 238, 0.1);
					}

					.logo-border {
						position: absolute;
						top: -3px;
						left: -3px;
						right: -3px;
						bottom: -3px;
						border-radius: 50%;
						animation: rotate 3s linear infinite;
						background: conic-gradient(
							from 0deg,
							transparent 0%,
							var(--primary-color) 20%,
							rgba(67, 97, 238, 0.8) 40%,
							transparent 60%,
							transparent 100%
						);
						box-shadow: 0 0 10px rgba(67, 97, 238, 0.3);
						filter: blur(0.5px);
					}

					.logo-border::after {
						content: '';
						position: absolute;
						inset: 3px;
						border-radius: 50%;
						background: var(--card-bg);
					}

					@keyframes rotate {
						from { transform: rotate(0deg); }
						to { transform: rotate(360deg); }
					}

					.logo-title h1 {
						margin-bottom: 0;
						text-align: center;
					}

					@media (max-width: 480px) {
						.container {
							padding: 1.5rem;
						}
						
						h1 {
							font-size: 1.5rem;
						}

						.github-corner:hover .octo-arm {
							animation: none;
						}
						.github-corner .octo-arm {
							animation: octocat-wave 560ms ease-in-out;
						}

						.logo-wrapper {
							width: 40px;
							height: 40px;
						}
					}

					.beian-info {
						text-align: center;
						font-size: 13px;
					}

					.beian-info a {
						color: var(--primary-color);
						text-decoration: none;
						border-bottom: 1px dashed var(--primary-color);
						padding-bottom: 2px;
					}

					.beian-info a:hover {
						border-bottom-style: solid;
					}

					#qrcode {
						display: flex;
						justify-content: center;
						align-items: center;
						margin-top: 20px;
					}

					.info-icon {
						display: inline-flex;
						align-items: center;
						justify-content: center;
						width: 18px;
						height: 18px;
						border-radius: 50%;
						background-color: var(--primary-color);
						color: white;
						font-size: 12px;
						margin-left: 8px;
						cursor: pointer;
						font-weight: bold;
						position: relative;
						top: -3px;
					}

					.info-tooltip {
						display: none;
						position: fixed;
						background: white;
						border: 1px solid var(--primary-color);
						border-radius: 8px;
						padding: 15px;
						z-index: 1000;
						box-shadow: 0 2px 10px rgba(0,0,0,0.1);
						min-width: 200px;
						max-width: 90vw;
						width: max-content;
						left: 50%;
						top: 50%;
						transform: translate(-50%, -50%);
						margin: 0;
						line-height: 1.6;
						font-size: 13px;
						white-space: normal;
						word-wrap: break-word;
						overflow-wrap: break-word;
					}

					.info-tooltip::before {
						display: none;
					}
				</style>
				<script src="https://cdn.jsdelivr.net/npm/@keeex/qrcodejs-kx@1.0.2/qrcode.min.js"><\/script>
			</head>
			<body>
				<a href="https://github.com/cmliu/WorkerVless2sub" target="_blank" class="github-corner" aria-label="View source on Github">
					<svg viewBox="0 0 250 250" aria-hidden="true">
						<path d="M0,0 L115,115 L130,115 L142,142 L250,250 L250,0 Z"></path>
						<path d="M128.3,109.0 C113.8,99.7 119.0,89.6 119.0,89.6 C122.0,82.7 120.5,78.6 120.5,78.6 C119.2,72.0 123.4,76.3 123.4,76.3 C127.3,80.9 125.5,87.3 125.5,87.3 C122.9,97.6 130.6,101.9 134.4,103.2" fill="currentColor" style="transform-origin: 130px 106px;" class="octo-arm"></path>
						<path d="M115.0,115.0 C114.9,115.1 118.7,116.5 119.8,115.4 L133.7,101.6 C136.9,99.2 139.9,98.4 142.2,98.6 C133.8,88.0 127.5,74.4 143.8,58.0 C148.5,53.4 154.0,51.2 159.7,51.0 C160.3,49.4 163.2,43.6 171.4,40.1 C171.4,40.1 176.1,42.5 178.8,56.2 C183.1,58.6 187.2,61.8 190.9,65.4 C194.5,69.0 197.7,73.2 200.1,77.6 C213.8,80.2 216.3,84.9 216.3,84.9 C212.7,93.1 206.9,96.0 205.4,96.6 C205.1,102.4 203.0,107.8 198.3,112.5 C181.9,128.9 168.3,122.5 157.7,114.1 C157.9,116.9 156.7,120.9 152.7,124.9 L141.0,136.5 C139.8,137.7 141.6,141.9 141.8,141.8 Z" fill="currentColor" class="octo-body"></path>
					</svg>
				</a>
				<div class="container">
						<div class="logo-title">
							${\u7F51\u7AD9\u5934\u50CF}
							<h1>${FileName}</h1>
						</div>
					<div class="input-group">
						<label for="link">\u8282\u70B9\u94FE\u63A5</label>
						<input type="text" id="link" placeholder="\u8BF7\u8F93\u5165 VMess / VLESS / Trojan \u94FE\u63A5">
					</div>
					
					<button onclick="generateLink()">\u751F\u6210\u4F18\u9009\u8BA2\u9605</button>
					
					<div class="input-group">
						<div style="display: flex; align-items: center;">
							<label for="result">\u4F18\u9009\u8BA2\u9605</label>
							<div style="position: relative;">
								<span class="info-icon" onclick="toggleTooltip(event)">!</span>
								<div class="info-tooltip" id="infoTooltip">
									<strong>\u5B89\u5168\u63D0\u793A</strong>\uFF1A\u4F7F\u7528\u4F18\u9009\u8BA2\u9605\u751F\u6210\u5668\u65F6\uFF0C\u9700\u8981\u60A8\u63D0\u4EA4 <strong>\u8282\u70B9\u914D\u7F6E\u4FE1\u606F</strong> \u7528\u4E8E\u751F\u6210\u4F18\u9009\u8BA2\u9605\u94FE\u63A5\u3002\u8FD9\u610F\u5473\u7740\u8BA2\u9605\u5668\u7684\u7EF4\u62A4\u8005\u53EF\u80FD\u4F1A\u83B7\u53D6\u5230\u8BE5\u8282\u70B9\u4FE1\u606F\u3002<strong>\u8BF7\u81EA\u884C\u659F\u914C\u4F7F\u7528\u98CE\u9669\u3002</strong><br>
									<br>
									\u8BA2\u9605\u8F6C\u6362\u540E\u7AEF\uFF1A<strong><a href='${subProtocol}://${subConverter}/version' target="_blank" rel="noopener noreferrer">${subProtocol}://${subConverter}</a></strong><br>
									\u8BA2\u9605\u8F6C\u6362\u914D\u7F6E\u6587\u4EF6\uFF1A<strong><a href='${subConfig}' target="_blank" rel="noopener noreferrer">${subConfig}</a></strong>
								</div>
							</div>
						</div>
						<input type="text" id="result" readonly onclick="copyToClipboard()">
						<label id="qrcode" style="margin: 15px 10px -15px 10px;"></label>
					</div>
					<div class="beian-info" style="text-align: center; font-size: 13px;">${\u7F51\u7EDC\u5907\u6848}</div>
				</div>
	
				<script>
					function toggleTooltip(event) {
						event.stopPropagation(); // \u963B\u6B62\u4E8B\u4EF6\u5192\u6CE1
						const tooltip = document.getElementById('infoTooltip');
						tooltip.style.display = tooltip.style.display === 'block' ? 'none' : 'block';
					}
					
					// \u70B9\u51FB\u9875\u9762\u5176\u4ED6\u533A\u57DF\u5173\u95ED\u63D0\u793A\u6846
					document.addEventListener('click', function(event) {
						const tooltip = document.getElementById('infoTooltip');
						const infoIcon = document.querySelector('.info-icon');
						
						if (!tooltip.contains(event.target) && !infoIcon.contains(event.target)) {
							tooltip.style.display = 'none';
						}
					});

					function copyToClipboard() {
						const resultInput = document.getElementById('result');
						if (!resultInput.value) {
							return;
						}
						
						resultInput.select();
						navigator.clipboard.writeText(resultInput.value).then(() => {
							const tooltip = document.createElement('div');
							tooltip.style.position = 'fixed';
							tooltip.style.left = '50%';
							tooltip.style.top = '20px';
							tooltip.style.transform = 'translateX(-50%)';
							tooltip.style.padding = '8px 16px';
							tooltip.style.background = '#4361ee';
							tooltip.style.color = 'white';
							tooltip.style.borderRadius = '4px';
							tooltip.style.zIndex = '1000';
							tooltip.textContent = '\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F';
							
							document.body.appendChild(tooltip);
							
							setTimeout(() => {
								document.body.removeChild(tooltip);
							}, 2000);
						}).catch(err => {
							alert('\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u590D\u5236');
						});
					}
	
					function generateLink() {
						const link = document.getElementById('link').value;
						if (!link) {
							alert('\u8BF7\u8F93\u5165\u8282\u70B9\u94FE\u63A5');
							return;
						}
						
						let uuidType = 'uuid';
						const \u662F\u7279\u6D1B\u4F0A = link.startsWith(atob(atob('ZEhKdmFtRnVPaTh2')));
						if (\u662F\u7279\u6D1B\u4F0A) uuidType = 'password';
						let subLink = '';
						try {
							const isVMess = link.startsWith('vmess://');
							if (isVMess){
								const vmessLink = link.split('vmess://')[1];
								const vmessJson = JSON.parse(atob(vmessLink));
								
								const host = vmessJson.host;
								const uuid = vmessJson.id;
								const path = vmessJson.path || '/';
								const sni = vmessJson.sni || host;
								const type = vmessJson.type || 'none';
								const alpn = vmessJson.alpn || '';
								const alterId = vmessJson.aid || 0;
								const security = vmessJson.scy || 'auto';
								const domain = window.location.hostname;
								
								subLink = \`https://\${domain}/sub?host=\${host}&uuid=\${uuid}&path=\${encodeURIComponent(path)}&sni=\${sni}&type=\${type}&alpn=\${encodeURIComponent(alpn)}&alterid=\${alterId}&security=\${security}\`;
							} else {
								const uuid = link.split("//")[1].split("@")[0];
								const search = link.split("?")[1].split("#")[0];
								const domain = window.location.hostname;
								
								subLink = \`https://\${domain}/sub?\${uuidType}=\${uuid}&\${search}\`;
							}
							document.getElementById('result').value = subLink;
	
							// \u66F4\u65B0\u4E8C\u7EF4\u7801
							const qrcodeDiv = document.getElementById('qrcode');
							qrcodeDiv.innerHTML = '';
							new QRCode(qrcodeDiv, {
								text: subLink,
								width: 220, // \u8C03\u6574\u5BBD\u5EA6
								height: 220, // \u8C03\u6574\u9AD8\u5EA6
								colorDark: "#4a60ea", // \u4E8C\u7EF4\u7801\u989C\u8272
								colorLight: "#ffffff", // \u80CC\u666F\u989C\u8272
								correctLevel: QRCode.CorrectLevel.L, // \u8BBE\u7F6E\u7EA0\u9519\u7EA7\u522B
								scale: 1 // \u8C03\u6574\u50CF\u7D20\u9897\u7C92\u5EA6
							});
						} catch (error) {
							alert('\u94FE\u63A5\u683C\u5F0F\u9519\u8BEF\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165');
						}
					}
				<\/script>
			</body>
			</html>
			`;
  return new Response(HTML, {
    headers: {
      "content-type": "text/html;charset=UTF-8"
    }
  });
}
__name(subHtml, "subHtml");
var worker_default = {
  async fetch(request, env) {
    if (env.TOKEN) \u5FEB\u901F\u8BA2\u9605\u8BBF\u95EE\u5165\u53E3 = await \u6574\u7406(env.TOKEN);
    BotToken = env.TGTOKEN || BotToken;
    ChatID = env.TGID || ChatID;
    subConverter = env.SUBAPI || subConverter;
    if (subConverter.includes("http://")) {
      subConverter = subConverter.split("//")[1];
      subProtocol = "http";
    } else {
      subConverter = subConverter.split("//")[1] || subConverter;
    }
    subConfig = env.SUBCONFIG || subConfig;
    FileName = env.SUBNAME || FileName;
    socks5DataURL = env.SOCKS5DATA || socks5DataURL;
    if (env.CMPROXYIPS) \u5339\u914DPROXYIP = await \u6574\u7406(env.CMPROXYIPS);
    ;
    if (env.CFPORTS) httpsPorts = await \u6574\u7406(env.CFPORTS);
    EndPS = env.PS || EndPS;
    \u7F51\u7AD9\u56FE\u6807 = env.ICO ? `<link rel="icon" sizes="32x32" href="${env.ICO}">` : "";
    \u7F51\u7AD9\u5934\u50CF = env.PNG ? `<div class="logo-wrapper"><div class="logo-border"></div><img src="${env.PNG}" alt="Logo"></div>` : "";
    if (env.IMG) {
      const imgs = await \u6574\u7406(env.IMG);
      \u7F51\u7AD9\u80CC\u666F = `background-image: url('${imgs[Math.floor(Math.random() * imgs.length)]}');`;
    } else \u7F51\u7AD9\u80CC\u666F = "";
    \u7F51\u7EDC\u5907\u6848 = env.BEIAN || env.BY || \u7F51\u7EDC\u5907\u6848;
    const userAgentHeader = request.headers.get("User-Agent");
    const userAgent = userAgentHeader ? userAgentHeader.toLowerCase() : "null";
    const url = new URL(request.url);
    const format = url.searchParams.get("format") ? url.searchParams.get("format").toLowerCase() : "null";
    let host = "";
    let uuid = "";
    let path = "";
    let sni = "";
    let type = "ws";
    let scv = env.SCV || "false";
    alpn = env.ALPN || alpn;
    let UD = Math.floor((timestamp - Date.now()) / timestamp * 99 * 1099511627776 / 2);
    if (env.UA) MamaJustKilledAMan = MamaJustKilledAMan.concat(await \u6574\u7406(env.UA));
    const currentDate = /* @__PURE__ */ new Date();
    const fakeUserIDMD5 = await MD5MD5(Math.ceil(currentDate.getTime()));
    fakeUserID = fakeUserIDMD5.slice(0, 8) + "-" + fakeUserIDMD5.slice(8, 12) + "-" + fakeUserIDMD5.slice(12, 16) + "-" + fakeUserIDMD5.slice(16, 20) + "-" + fakeUserIDMD5.slice(20);
    fakeHostName = fakeUserIDMD5.slice(6, 9) + "." + fakeUserIDMD5.slice(13, 19) + ".xyz";
    total = total * 1099511627776;
    let expire = Math.floor(timestamp / 1e3);
    link = env.LINK || link;
    if (env.ADD) addresses = await \u6574\u7406(env.ADD);
    if (env.ADDAPI) addressesapi = await \u6574\u7406(env.ADDAPI);
    if (env.ADDNOTLS) addressesnotls = await \u6574\u7406(env.ADDNOTLS);
    if (env.ADDNOTLSAPI) addressesnotlsapi = await \u6574\u7406(env.ADDNOTLSAPI);
    function moveHttpUrls(sourceArray, targetArray) {
      if (!Array.isArray(sourceArray) || sourceArray.length === 0) return sourceArray || [];
      const httpRegex = /^https?:\/\//i;
      const httpUrls = sourceArray.filter((item) => httpRegex.test(item));
      if (httpUrls.length > 0) {
        targetArray.push(...httpUrls);
        return sourceArray.filter((item) => !httpRegex.test(item));
      }
      return sourceArray;
    }
    __name(moveHttpUrls, "moveHttpUrls");
    addresses = moveHttpUrls(addresses, addressesapi);
    addressesnotls = moveHttpUrls(addressesnotls, addressesnotlsapi);
    if (env.ADDCSV) addressescsv = await \u6574\u7406(env.ADDCSV);
    DLS = Number(env.DLS) || DLS;
    remarkIndex = Number(env.CSVREMARK) || remarkIndex;
    if (socks5DataURL) {
      try {
        const response = await fetch(socks5DataURL);
        const socks5DataText = await response.text();
        if (socks5DataText.includes("\r\n")) {
          socks5Data = socks5DataText.split("\r\n").filter((line) => line.trim() !== "");
        } else {
          socks5Data = socks5DataText.split("\n").filter((line) => line.trim() !== "");
        }
      } catch {
        socks5Data = null;
      }
    }
    let \u4E34\u65F6proxyIPs = [];
    if (env.PROXYIP) \u4E34\u65F6proxyIPs = await \u6574\u7406(env.PROXYIP);
    if (env.PROXYIPAPI) {
      const proxyIPsapi = await \u6574\u7406(env.PROXYIPAPI);
      if (proxyIPsapi.length > 0) {
        const response = await fetch(proxyIPsapi[0]);
        if (response.ok) {
          const \u54CD\u5E94\u5185\u5BB9 = await response.text();
          const \u6574\u7406\u6210\u6570\u7EC4 = await \u6574\u7406(\u54CD\u5E94\u5185\u5BB9);
          if (\u6574\u7406\u6210\u6570\u7EC4.length > 0) {
            \u4E34\u65F6proxyIPs = \u4E34\u65F6proxyIPs.concat(\u6574\u7406\u6210\u6570\u7EC4);
          }
        }
      }
    }
    \u4E34\u65F6proxyIPs = [...new Set(\u4E34\u65F6proxyIPs.filter((item) => item && item.trim() !== ""))];
    if (\u4E34\u65F6proxyIPs.length > 0) proxyIPs = \u4E34\u65F6proxyIPs;
    if (\u5FEB\u901F\u8BA2\u9605\u8BBF\u95EE\u5165\u53E3.length > 0 && \u5FEB\u901F\u8BA2\u9605\u8BBF\u95EE\u5165\u53E3.some((token) => url.pathname === `/${token}`)) {
      host = "null";
      if (env.HOST) {
        const hosts = await \u6574\u7406(env.HOST);
        host = hosts[Math.floor(Math.random() * hosts.length)];
      }
      if (env.PASSWORD) {
        \u534F\u8BAE\u7C7B\u578B = atob("VHJvamFu");
        uuid = env.PASSWORD;
      } else {
        \u534F\u8BAE\u7C7B\u578B = atob(`VkxFU1M=`);
        if (env.KEY) {
          \u6709\u6548\u65F6\u95F4 = Number(env.TIME) || \u6709\u6548\u65F6\u95F4;
          \u66F4\u65B0\u65F6\u95F4 = Number(env.UPTIME) || \u66F4\u65B0\u65F6\u95F4;
          const userIDs = await \u751F\u6210\u52A8\u6001UUID(env.KEY);
          uuid = userIDs[0];
        } else {
          uuid = env.UUID || "null";
        }
      }
      path = env.PATH || "/?ed=2560";
      sni = env.SNI || host;
      type = env.TYPE || type;
      \u96A7\u9053\u7248\u672C\u4F5C\u8005 = env.ED || \u96A7\u9053\u7248\u672C\u4F5C\u8005;
      \u83B7\u53D6\u4EE3\u7406IP = env.RPROXYIP || "false";
      if (host == "null" || uuid == "null") {
        let \u7A7A\u5B57\u6BB5;
        if (host == "null" && uuid == "null") \u7A7A\u5B57\u6BB5 = "HOST/UUID";
        else if (host == "null") \u7A7A\u5B57\u6BB5 = "HOST";
        else if (uuid == "null") \u7A7A\u5B57\u6BB5 = "UUID";
        EndPS += ` \u8BA2\u9605\u5668\u5185\u7F6E\u8282\u70B9 ${\u7A7A\u5B57\u6BB5} \u672A\u8BBE\u7F6E\uFF01\uFF01\uFF01`;
      }
      await sendMessage(`#\u83B7\u53D6\u8BA2\u9605 ${FileName}`, request.headers.get("CF-Connecting-IP"), `UA: ${userAgentHeader}</tg-spoiler>
\u57DF\u540D: ${url.hostname}
<tg-spoiler>\u5165\u53E3: ${url.pathname + url.search}</tg-spoiler>`);
    } else {
      host = url.searchParams.get("host");
      uuid = url.searchParams.get("uuid") || url.searchParams.get("password") || url.searchParams.get("pw");
      path = url.searchParams.get("path");
      sni = url.searchParams.get("sni") || host;
      type = url.searchParams.get("type") || type;
      scv = url.searchParams.get("allowInsecure") == "1" ? "true" : url.searchParams.get("scv") || scv;
      const mode = url.searchParams.get("mode") || null;
      const extra = url.searchParams.get("extra") || null;
      xhttp = (mode ? `&mode=${mode}` : "") + (extra ? `&extra=${encodeURIComponent(extra)}` : "");
      alpn = url.searchParams.get("alpn") || (xhttp ? "h3%2Ch2" : alpn);
      \u96A7\u9053\u7248\u672C\u4F5C\u8005 = url.searchParams.get(atob("ZWRnZXR1bm5lbA==")) || url.searchParams.get(atob("ZXBlaXVz")) || \u96A7\u9053\u7248\u672C\u4F5C\u8005;
      \u83B7\u53D6\u4EE3\u7406IP = url.searchParams.get("proxyip") || "false";
      if (url.searchParams.has("alterid")) {
        \u534F\u8BAE\u7C7B\u578B = "VMess";
        \u989D\u5916ID = url.searchParams.get("alterid") || \u989D\u5916ID;
        \u52A0\u5BC6\u65B9\u5F0F = url.searchParams.get("security") || \u52A0\u5BC6\u65B9\u5F0F;
      } else if (url.searchParams.has(atob("ZWRnZXR1bm5lbA==")) || url.searchParams.has("uuid")) {
        \u534F\u8BAE\u7C7B\u578B = atob("VkxFU1M=");
      } else if (url.searchParams.has(atob("ZXBlaXVz")) || url.searchParams.has("password") || url.searchParams.has("pw")) {
        \u534F\u8BAE\u7C7B\u578B = atob("VHJvamFu");
      }
      if (!url.pathname.includes("/sub")) {
        const envKey = env.URL302 ? "URL302" : env.URL ? "URL" : null;
        if (envKey) {
          const URLs = await \u6574\u7406(env[envKey]);
          if (URLs.includes("nginx")) {
            return new Response(await nginx(), {
              headers: {
                "Content-Type": "text/html; charset=UTF-8"
              }
            });
          }
          const URL2 = URLs[Math.floor(Math.random() * URLs.length)];
          return envKey === "URL302" ? Response.redirect(URL2, 302) : fetch(new Request(URL2, request));
        }
        return await subHtml(request);
      }
      if (!host || !uuid) {
        const responseText = `
			\u7F3A\u5C11\u5FC5\u586B\u53C2\u6570\uFF1Ahost \u548C uuid
			Missing required parameters: host and uuid
			\u067E\u0627\u0631\u0627\u0645\u062A\u0631\u0647\u0627\u06CC \u0636\u0631\u0648\u0631\u06CC \u0648\u0627\u0631\u062F \u0646\u0634\u062F\u0647: \u0647\u0627\u0633\u062A \u0648 \u06CC\u0648\u0622\u06CC\u200C\u062F\u06CC
			
			${url.origin}/sub?host=[your host]&uuid=[your uuid]&path=[your path]
			
			
			
			
			
			
				
				${atob(atob("YUhSMGNITTZMeTluYVhSb2RXSXVZMjl0TDJOdGJHbDFMM2R2Y210bGNsWnNaWE56TW5OMVlnPT0="))}
				`;
        return new Response(responseText, {
          status: 202,
          headers: { "content-type": "text/plain; charset=utf-8" }
        });
      }
      if (!path || path.trim() === "") {
        path = "/?ed=2560";
      } else {
        path = path[0] === "/" ? path : "/" + path;
      }
    }
    const responseHeaders = {
      "content-type": "text/plain; charset=utf-8",
      "Profile-Update-Interval": `${SUBUpdateTime}`,
      "Profile-web-page-url": url.origin
      //"Subscription-Userinfo": `upload=${UD}; download=${UD}; total=${total}; expire=${expire}`,
    };
    if (host.toLowerCase().includes("notls") || host.toLowerCase().includes("worker") || host.toLowerCase().includes("trycloudflare")) noTLS = "true";
    noTLS = env.NOTLS || noTLS;
    let subConverterUrl = generateFakeInfo(url.href, uuid, host);
    const isSubConverterRequest = request.headers.get("subconverter-request") || request.headers.get("subconverter-version") || userAgent.includes("subconverter");
    if (isSubConverterRequest) alpn = "";
    if (!isSubConverterRequest && MamaJustKilledAMan.some((PutAGunAgainstHisHeadPulledMyTriggerNowHesDead) => userAgent.includes(PutAGunAgainstHisHeadPulledMyTriggerNowHesDead)) && MamaJustKilledAMan.length > 0) {
      const envKey = env.URL302 ? "URL302" : env.URL ? "URL" : null;
      if (envKey) {
        const URLs = await \u6574\u7406(env[envKey]);
        if (URLs.includes("nginx")) {
          return new Response(await nginx(), {
            headers: {
              "Content-Type": "text/html; charset=UTF-8"
            }
          });
        }
        const URL2 = URLs[Math.floor(Math.random() * URLs.length)];
        return envKey === "URL302" ? Response.redirect(URL2, 302) : fetch(new Request(URL2, request));
      }
      return await subHtml(request);
    } else if ((userAgent.includes("clash") || userAgent.includes("meta") || userAgent.includes("mihomo") || format === "clash" && !isSubConverterRequest) && !userAgent.includes("nekobox") && !userAgent.includes("cf-workers-sub")) {
      subConverterUrl = `${subProtocol}://${subConverter}/sub?target=clash&url=${encodeURIComponent(subConverterUrl)}&insert=false&config=${encodeURIComponent(subConfig)}&emoji=true&list=false&tfo=false&scv=${scv}&fdn=false&sort=false&new_name=true`;
    } else if ((userAgent.includes("sing-box") || userAgent.includes("singbox") || format === "singbox" && !isSubConverterRequest) && !userAgent.includes("cf-workers-sub")) {
      if (\u534F\u8BAE\u7C7B\u578B == "VMess" && url.href.includes("path=")) {
        const \u8DEF\u5F84\u53C2\u6570\u524D\u90E8\u5206 = url.href.split("path=")[0];
        const parts = url.href.split("path=")[1].split("&");
        const \u8DEF\u5F84\u53C2\u6570\u540E\u90E8\u5206 = parts.slice(1).join("&") || "";
        const \u5F85\u5904\u7406\u8DEF\u5F84\u53C2\u6570 = url.href.split("path=")[1].split("&")[0] || "";
        if (\u5F85\u5904\u7406\u8DEF\u5F84\u53C2\u6570.includes("%3F")) subConverterUrl = generateFakeInfo(\u8DEF\u5F84\u53C2\u6570\u524D\u90E8\u5206 + "path=" + \u5F85\u5904\u7406\u8DEF\u5F84\u53C2\u6570.split("%3F")[0] + "&" + \u8DEF\u5F84\u53C2\u6570\u540E\u90E8\u5206, uuid, host);
      }
      subConverterUrl = `${subProtocol}://${subConverter}/sub?target=singbox&url=${encodeURIComponent(subConverterUrl)}&insert=false&config=${encodeURIComponent(subConfig)}&emoji=true&list=false&tfo=false&scv=${scv}&fdn=false&sort=false&new_name=true`;
    } else {
      if (host.includes("workers.dev")) {
        if (\u4E34\u65F6\u4E2D\u8F6C\u57DF\u540D\u63A5\u53E3) {
          try {
            const response = await fetch(\u4E34\u65F6\u4E2D\u8F6C\u57DF\u540D\u63A5\u53E3);
            if (!response.ok) {
              console.error("\u83B7\u53D6\u5730\u5740\u65F6\u51FA\u9519:", response.status, response.statusText);
              return;
            }
            const text = await response.text();
            const lines = text.split("\n");
            const nonEmptyLines = lines.filter((line) => line.trim() !== "");
            \u4E34\u65F6\u4E2D\u8F6C\u57DF\u540D = \u4E34\u65F6\u4E2D\u8F6C\u57DF\u540D.concat(nonEmptyLines);
          } catch (error) {
            console.error("\u83B7\u53D6\u5730\u5740\u65F6\u51FA\u9519:", error);
          }
        }
        \u4E34\u65F6\u4E2D\u8F6C\u57DF\u540D = [...new Set(\u4E34\u65F6\u4E2D\u8F6C\u57DF\u540D)];
      }
      const newAddressesapi = await \u6574\u7406\u4F18\u9009\u5217\u8868(addressesapi);
      const newAddressescsv = await \u6574\u7406\u6D4B\u901F\u7ED3\u679C("TRUE");
      const uniqueAddresses = Array.from(new Set(addresses.concat(newAddressesapi, newAddressescsv).filter((item) => item && item.trim())));
      let notlsresponseBody;
      if (noTLS == "true" && \u534F\u8BAE\u7C7B\u578B == atob(`VkxFU1M=`) || \u534F\u8BAE\u7C7B\u578B == "VMess") {
        const newAddressesnotlsapi = await \u6574\u7406\u4F18\u9009\u5217\u8868(addressesnotlsapi);
        const newAddressesnotlscsv = await \u6574\u7406\u6D4B\u901F\u7ED3\u679C("FALSE");
        const uniqueAddressesnotls = Array.from(new Set(addressesnotls.concat(newAddressesnotlsapi, newAddressesnotlscsv).filter((item) => item && item.trim())));
        notlsresponseBody = uniqueAddressesnotls.map((address) => {
          let port = "-1";
          let addressid = address;
          const match = addressid.match(regex);
          if (!match) {
            if (address.includes(":") && address.includes("#")) {
              const parts = address.split(":");
              address = parts[0];
              const subParts = parts[1].split("#");
              port = subParts[0];
              addressid = subParts[1];
            } else if (address.includes(":")) {
              const parts = address.split(":");
              address = parts[0];
              port = parts[1];
            } else if (address.includes("#")) {
              const parts = address.split("#");
              address = parts[0];
              addressid = parts[1];
            }
            if (addressid.includes(":")) {
              addressid = addressid.split(":")[0];
            }
          } else {
            address = match[1];
            port = match[2] || port;
            addressid = match[3] || address;
          }
          const httpPorts = ["8080", "8880", "2052", "2082", "2086", "2095"];
          if (!isValidIPv4(address) && port == "-1") {
            for (let httpPort of httpPorts) {
              if (address.includes(httpPort)) {
                port = httpPort;
                break;
              }
            }
          }
          if (port == "-1") port = "80";
          if (\u96A7\u9053\u7248\u672C\u4F5C\u8005.trim() === atob("Y21saXU=") && \u83B7\u53D6\u4EE3\u7406IP.trim() === "true") {
            let lowerAddressid = addressid.toLowerCase();
            let foundProxyIP = null;
            if (socks5Data) {
              const socks5 = getRandomProxyByMatch(lowerAddressid, socks5Data);
              path = `/${socks5}`;
            } else {
              for (let item of \u5339\u914DPROXYIP) {
                if (item.includes("#") && item.split("#")[1] && lowerAddressid.includes(item.split("#")[1].toLowerCase())) {
                  foundProxyIP = item.split("#")[0];
                  break;
                } else if (item.includes(":") && item.split(":")[1] && lowerAddressid.includes(item.split(":")[1].toLowerCase())) {
                  foundProxyIP = item.split(":")[0];
                  break;
                }
              }
              if (foundProxyIP) {
                path = atob("L3Byb3h5aXA9") + foundProxyIP;
              } else {
                const randomProxyIP = proxyIPs[Math.floor(Math.random() * proxyIPs.length)];
                path = atob("L3Byb3h5aXA9") + randomProxyIP;
              }
            }
          }
          if (\u534F\u8BAE\u7C7B\u578B == "VMess") {
            const vmessLink = `vmess://${utf8ToBase64(`{"v":"2","ps":"${addressid + EndPS}","add":"${address}","port":"${port}","id":"${uuid}","aid":"${\u989D\u5916ID}","scy":"${\u52A0\u5BC6\u65B9\u5F0F}","net":"ws","type":"${type}","host":"${host}","path":"${path}","tls":"","sni":"","alpn":"${encodeURIComponent(alpn)}","fp":""}`)}`;
            return vmessLink;
          } else {
            const \u4E3A\u70C8\u58EBLink = `${atob(atob("ZG14bGMzTTZMeTg9")) + uuid}@${address}:${port}?security=&type=${type}&host=${host}&path=${encodeURIComponent(path)}&encryption=none#${encodeURIComponent(addressid + EndPS)}`;
            return \u4E3A\u70C8\u58EBLink;
          }
        }).join("\n");
      }
      const responseBody = uniqueAddresses.map((address) => {
        let port = "-1";
        let addressid = address;
        const match = addressid.match(regex);
        if (!match) {
          if (address.includes(":") && address.includes("#")) {
            const parts = address.split(":");
            address = parts[0];
            const subParts = parts[1].split("#");
            port = subParts[0];
            addressid = subParts[1];
          } else if (address.includes(":")) {
            const parts = address.split(":");
            address = parts[0];
            port = parts[1];
          } else if (address.includes("#")) {
            const parts = address.split("#");
            address = parts[0];
            addressid = parts[1];
          }
          if (addressid.includes(":")) {
            addressid = addressid.split(":")[0];
          }
        } else {
          address = match[1];
          port = match[2] || port;
          addressid = match[3] || address;
        }
        if (!isValidIPv4(address) && port == "-1") {
          for (let httpsPort of httpsPorts) {
            if (address.includes(httpsPort)) {
              port = httpsPort;
              break;
            }
          }
        }
        if (port == "-1") port = "443";
        if (\u96A7\u9053\u7248\u672C\u4F5C\u8005.trim() === atob("Y21saXU=") && \u83B7\u53D6\u4EE3\u7406IP.trim() === "true") {
          let lowerAddressid = addressid.toLowerCase();
          let foundProxyIP = null;
          if (socks5Data) {
            const socks5 = getRandomProxyByMatch(lowerAddressid, socks5Data);
            path = `/${socks5}`;
          } else {
            for (let item of \u5339\u914DPROXYIP) {
              if (item.includes("#") && item.split("#")[1] && lowerAddressid.includes(item.split("#")[1].toLowerCase())) {
                foundProxyIP = item.split("#")[0];
                break;
              } else if (item.includes(":") && item.split(":")[1] && lowerAddressid.includes(item.split(":")[1].toLowerCase())) {
                foundProxyIP = item.split(":")[0];
                break;
              }
            }
            const matchingProxyIP = proxyIPPool.find((proxyIP) => proxyIP.includes(address));
            if (matchingProxyIP) {
              path = atob("L3Byb3h5aXA9") + matchingProxyIP;
            } else if (foundProxyIP) {
              path = atob("L3Byb3h5aXA9") + foundProxyIP;
            } else {
              const randomProxyIP = proxyIPs[Math.floor(Math.random() * proxyIPs.length)];
              path = atob("L3Byb3h5aXA9") + randomProxyIP;
            }
          }
        }
        let \u4F2A\u88C5\u57DF\u540D = host;
        let \u6700\u7EC8\u8DEF\u5F84 = path;
        let \u8282\u70B9\u5907\u6CE8 = EndPS;
        if (\u4E34\u65F6\u4E2D\u8F6C\u57DF\u540D.length > 0 && host.includes(".workers.dev")) {
          \u6700\u7EC8\u8DEF\u5F84 = `/${host}${path}`;
          \u4F2A\u88C5\u57DF\u540D = \u4E34\u65F6\u4E2D\u8F6C\u57DF\u540D[Math.floor(Math.random() * \u4E34\u65F6\u4E2D\u8F6C\u57DF\u540D.length)];
          \u8282\u70B9\u5907\u6CE8 = EndPS + atob("IOW3suWQr+eUqOS4tOaXtuWfn+WQjeS4rei9rOacjeWKoe+8jOivt+WwveW/q+e7keWumuiHquWumuS5ieWfn++8gQ==");
          sni = \u4F2A\u88C5\u57DF\u540D;
        }
        if (\u534F\u8BAE\u7C7B\u578B == "VMess") {
          const vmessLink = `vmess://${utf8ToBase64(`{"v":"2","ps":"${addressid + \u8282\u70B9\u5907\u6CE8}","add":"${address}","port":"${port}","id":"${uuid}","aid":"${\u989D\u5916ID}","scy":"${\u52A0\u5BC6\u65B9\u5F0F}","net":"ws","type":"${type}","host":"${\u4F2A\u88C5\u57DF\u540D}","path":"${\u6700\u7EC8\u8DEF\u5F84}","tls":"tls","sni":"${sni}","alpn":"${encodeURIComponent(alpn)}","fp":"","allowInsecure":"${scv == "true" ? "1" : "0"}","fragment":"1,40-60,30-50,tlshello"}`)}`;
          return vmessLink;
        } else if (\u534F\u8BAE\u7C7B\u578B == atob("VHJvamFu")) {
          const \u7279\u6D1B\u4F0ALink = `${atob(atob("ZEhKdmFtRnVPaTh2")) + uuid}@${address}:${port}?security=tls&sni=${sni}&alpn=${encodeURIComponent(alpn)}&fp=random&type=${type}&host=${\u4F2A\u88C5\u57DF\u540D}&path=${encodeURIComponent(\u6700\u7EC8\u8DEF\u5F84) + (scv == "true" ? "&allowInsecure=1" : "")}&fragment=${encodeURIComponent("1,40-60,30-50,tlshello")}#${encodeURIComponent(addressid + \u8282\u70B9\u5907\u6CE8)}`;
          return \u7279\u6D1B\u4F0ALink;
        } else {
          const \u4E3A\u70C8\u58EBLink = `${atob(atob("ZG14bGMzTTZMeTg9")) + uuid}@${address}:${port}?security=tls&sni=${sni}&alpn=${encodeURIComponent(alpn)}&fp=random&type=${type}&host=${\u4F2A\u88C5\u57DF\u540D}&path=${encodeURIComponent(\u6700\u7EC8\u8DEF\u5F84) + xhttp + (scv == "true" ? "&allowInsecure=1" : "")}&fragment=${encodeURIComponent("1,40-60,30-50,tlshello")}&encryption=none#${encodeURIComponent(addressid + \u8282\u70B9\u5907\u6CE8)}`;
          return \u4E3A\u70C8\u58EBLink;
        }
      }).join("\n");
      let combinedContent = responseBody;
      if (link) {
        const links = await \u6574\u7406(link);
        const \u6574\u7406\u8282\u70B9LINK = (await getLink(links)).join("\n");
        combinedContent += "\n" + \u6574\u7406\u8282\u70B9LINK;
        console.log("link: " + \u6574\u7406\u8282\u70B9LINK);
      }
      if (notlsresponseBody && noTLS == "true") {
        combinedContent += "\n" + notlsresponseBody;
        console.log("notlsresponseBody: " + notlsresponseBody);
      }
      if (\u534F\u8BAE\u7C7B\u578B == atob("VHJvamFu") && (userAgent.includes("surge") || format === "surge" && !isSubConverterRequest) && !userAgent.includes("cf-workers-sub")) {
        const \u7279\u6D1B\u4F0ALinks = combinedContent.split("\n");
        const \u7279\u6D1B\u4F0ALinksJ8 = generateFakeInfo(\u7279\u6D1B\u4F0ALinks.join("|"), uuid, host);
        subConverterUrl = `${subProtocol}://${subConverter}/sub?target=surge&ver=4&url=${encodeURIComponent(\u7279\u6D1B\u4F0ALinksJ8)}&insert=false&config=${encodeURIComponent(subConfig)}&emoji=true&list=false&xudp=false&udp=false&tfo=false&expand=true&scv=${scv}&fdn=false`;
      } else {
        let base64Response;
        try {
          base64Response = btoa(combinedContent);
        } catch (e) {
          let encodeBase64 = function(data) {
            const binary = new TextEncoder().encode(data);
            let base64 = "";
            const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
            for (let i = 0; i < binary.length; i += 3) {
              const byte1 = binary[i];
              const byte2 = binary[i + 1] || 0;
              const byte3 = binary[i + 2] || 0;
              base64 += chars[byte1 >> 2];
              base64 += chars[(byte1 & 3) << 4 | byte2 >> 4];
              base64 += chars[(byte2 & 15) << 2 | byte3 >> 6];
              base64 += chars[byte3 & 63];
            }
            const padding = 3 - (binary.length % 3 || 3);
            return base64.slice(0, base64.length - padding) + "==".slice(0, padding);
          };
          __name(encodeBase64, "encodeBase64");
          base64Response = encodeBase64(combinedContent);
        }
        const response = new Response(base64Response, { headers: responseHeaders });
        return response;
      }
    }
    try {
      const subConverterResponse = await fetch(subConverterUrl, { headers: { "User-Agent": `v2rayN/${FileName + atob("IChodHRwczovL2dpdGh1Yi5jb20vY21saXUvRWRnZU9uZS1QYWdlcy1CZXN0SVAyU1VCKQ==")}` } });
      if (!subConverterResponse.ok) {
        throw new Error(`Error fetching subConverterUrl: ${subConverterResponse.status} ${subConverterResponse.statusText}`);
      }
      let subConverterContent = await subConverterResponse.text();
      if (\u534F\u8BAE\u7C7B\u578B == atob("VHJvamFu") && (userAgent.includes("surge") || format === "surge" && !isSubConverterRequest) && !userAgent.includes("cf-workers-sub")) {
        subConverterContent = surge(subConverterContent, host, path);
      }
      subConverterContent = revertFakeInfo(subConverterContent, uuid, host);
      if (!userAgent.includes("mozilla")) responseHeaders["Content-Disposition"] = `attachment; filename*=utf-8''${encodeURIComponent(FileName)}`;
      return new Response(subConverterContent, { headers: responseHeaders });
    } catch (error) {
      return new Response(`Error: ${error.message}`, {
        status: 500,
        headers: { "content-type": "text/plain; charset=utf-8" }
      });
    }
  }
};
export default worker_default;

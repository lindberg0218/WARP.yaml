var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// _worker.js
var DEFAULT_RAW_BASE = "https://raw.githubusercontent.com/CMToolbox/Warp.yaml/refs/heads/main/admin";
var REG_PROXIES = [
  "https://api-cloudflareclient-com.cmliussss.net",
  "https://api-cloudflareclient-com.cmliussss.com",
  "https://g-api-cloudflareclient-com.090227.xyz",
  "https://f-api-cloudflareclient-com.090227.xyz"
];
var REG_ENDPOINTS = [
  { path: "/v0a4471", ver: "a-6.35-4471", ua: "WARP for Android" },
  { path: "/v0a2158", ver: "a-6.11-2223", ua: "okhttp/3.12.1" },
  { path: "/v0a1922", ver: "a-6.10-1922", ua: "okhttp/3.12.1" },
  { path: "/v0i1909051800", ver: "a-6.5-1909", ua: "okhttp/3.12.1" }
];
var EDGE_URI = "https://cloudflareaccess.com";
var WG_SERVER_PUBLIC_KEY = "bmXOC+F1FxEMF9dyiK2H5/1SUtzH0JuVo51h2wPfgyo=";
var EDGE_PUBLIC_KEY_FALLBACK = "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEIaU7MToJm9NKp8YfGxR6r+/h4mcG7SxI8tsW8OR1A5tv/zCzVbCRRh2t87/kxnP6lAy0lkr7qYwu+ox+k3dr6w==";
var KV_WG = "warp:wg:v1";
var KV_MASQUE = "warp:masque:v1";
var KV_SUB_TOKEN = "auth:subToken";
var KV_VPNGATE = "vpngate:pool:v2";
var KV_CUSTOM_ENDPOINTS = "config:endpoints:v1";
var KV_LANDING_SETTING = "config:landing:v1";
var KV_PINNED_LANDING = "config:landingNodes:v1";
var PINNED_LANDING_MAX = 32;
var PINNED_LANDING_MAX_BYTES = 262144;
var PINNED_LANDING_TLS_KINDS = /* @__PURE__ */ new Set(["tls-crypt-v2", "tls-crypt", "tls-auth"]);
var COOKIE_NAME = "warp_auth";
var COOKIE_MAX_AGE = 2592e3;
var LOGIN_FAIL_LIMIT = 5;
var LOGIN_FAIL_TTL = 600;
var LOGIN_FAIL_STORE_MAX = 4096;
var JSON_HEADERS = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
var TEXT_HEADERS = { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" };
var HTML_HEADERS = { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" };
var LOGIN_REDIRECT_HEADERS = { location: "/admin/", "cache-control": "no-store" };
var te = new TextEncoder();
var MD5_S = [
  7,
  12,
  17,
  22,
  7,
  12,
  17,
  22,
  7,
  12,
  17,
  22,
  7,
  12,
  17,
  22,
  5,
  9,
  14,
  20,
  5,
  9,
  14,
  20,
  5,
  9,
  14,
  20,
  5,
  9,
  14,
  20,
  4,
  11,
  16,
  23,
  4,
  11,
  16,
  23,
  4,
  11,
  16,
  23,
  4,
  11,
  16,
  23,
  6,
  10,
  15,
  21,
  6,
  10,
  15,
  21,
  6,
  10,
  15,
  21,
  6,
  10,
  15,
  21
];
var MD5_K = [
  3614090360,
  3905402710,
  606105819,
  3250441966,
  4118548399,
  1200080426,
  2821735955,
  4249261313,
  1770035416,
  2336552879,
  4294925233,
  2304563134,
  1804603682,
  4254626195,
  2792965006,
  1236535329,
  4129170786,
  3225465664,
  643717713,
  3921069994,
  3593408605,
  38016083,
  3634488961,
  3889429448,
  568446438,
  3275163606,
  4107603335,
  1163531501,
  2850285829,
  4243563512,
  1735328473,
  2368359562,
  4294588738,
  2272392833,
  1839030562,
  4259657740,
  2763975236,
  1272893353,
  4139469664,
  3200236656,
  681279174,
  3936430074,
  3572445317,
  76029189,
  3654602809,
  3873151461,
  530742520,
  3299628645,
  4096336452,
  1126891415,
  2878612391,
  4237533241,
  1700485571,
  2399980690,
  4293915773,
  2240044497,
  1873313359,
  4264355552,
  2734768916,
  1309151649,
  4149444226,
  3174756917,
  718787259,
  3951481745
];
function hexLE(v) {
  let out = "";
  for (let i = 0; i < 4; i++) out += (v >>> i * 8 & 255).toString(16).padStart(2, "0");
  return out;
}
__name(hexLE, "hexLE");
function md5(input) {
  const bytes = te.encode(String(input === null || input === void 0 ? "" : input));
  const len = bytes.length;
  const total = (len + 8 >> 6) * 64 + 64;
  const buf = new Uint8Array(total);
  buf.set(bytes, 0);
  buf[len] = 128;
  const view = new DataView(buf.buffer);
  const bits = len * 8;
  view.setUint32(total - 8, bits >>> 0, true);
  view.setUint32(total - 4, Math.floor(bits / 4294967296), true);
  let a0 = 1732584193, b0 = 4023233417, c0 = 2562383102, d0 = 271733878;
  const M = new Uint32Array(16);
  for (let off = 0; off < total; off += 64) {
    for (let i = 0; i < 16; i++) M[i] = view.getUint32(off + i * 4, true);
    let A = a0, B = b0, C = c0, D = d0;
    for (let i = 0; i < 64; i++) {
      let F, g;
      if (i < 16) {
        F = B & C | ~B & D;
        g = i;
      } else if (i < 32) {
        F = D & B | ~D & C;
        g = (5 * i + 1) % 16;
      } else if (i < 48) {
        F = B ^ C ^ D;
        g = (3 * i + 5) % 16;
      } else {
        F = C ^ (B | ~D);
        g = 7 * i % 16;
      }
      F = F + A + MD5_K[i] + M[g] >>> 0;
      A = D;
      D = C;
      C = B;
      const s = MD5_S[i];
      B = B + ((F << s | F >>> 32 - s) >>> 0) >>> 0;
    }
    a0 = a0 + A >>> 0;
    b0 = b0 + B >>> 0;
    c0 = c0 + C >>> 0;
    d0 = d0 + D >>> 0;
  }
  return hexLE(a0) + hexLE(b0) + hexLE(c0) + hexLE(d0);
}
__name(md5, "md5");
var b64 = /* @__PURE__ */ __name((u8) => {
  const CHUNK = 32768;
  let bin = "";
  for (let i = 0; i < u8.length; i += CHUNK) {
    bin += String.fromCharCode.apply(null, u8.subarray(i, i + CHUNK));
  }
  return btoa(bin);
}, "b64");
var ub64 = /* @__PURE__ */ __name((s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)), "ub64");
var b64url = /* @__PURE__ */ __name((s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)), "b64url");
function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}
__name(json, "json");
function text(body, status = 200) {
  return new Response(body, { status, headers: TEXT_HEADERS });
}
__name(text, "text");
function subNotFound() {
  return new Response("Not Found", { status: 404, headers: TEXT_HEADERS });
}
__name(subNotFound, "subNotFound");
function rawBase(env) {
  const v = env && typeof env.ADMIN_RAW_BASE === "string" ? env.ADMIN_RAW_BASE.trim() : "";
  return (v || DEFAULT_RAW_BASE).replace(/\/+$/, "");
}
__name(rawBase, "rawBase");
function safeEqual(a, b) {
  const x = String(a === null || a === void 0 ? "" : a);
  const y = String(b === null || b === void 0 ? "" : b);
  const n = Math.max(x.length, y.length);
  let diff = x.length ^ y.length;
  for (let i = 0; i < n; i++) {
    diff |= (x.charCodeAt(i) || 0) ^ (y.charCodeAt(i) || 0);
  }
  return diff === 0;
}
__name(safeEqual, "safeEqual");
var KV_CACHE_KEYS = /* @__PURE__ */ new Set([KV_WG, KV_MASQUE]);
var KV_CACHE_TTL_MS = 3e5;
var KV_CACHE_TTL_MAX_MS = 3e5;
var KV_CACHE_STORE = /* @__PURE__ */ new WeakMap();
var KV_CACHE_INFLIGHT = /* @__PURE__ */ new WeakMap();
function isKvCacheHost(v) {
  return !!v && (typeof v === "object" || typeof v === "function");
}
__name(isKvCacheHost, "isKvCacheHost");
function kvCacheTtlMs(env) {
  const raw = env ? env.KV_CACHE_TTL : void 0;
  if (typeof raw === "number") {
    if (!Number.isFinite(raw)) return KV_CACHE_TTL_MS;
    return raw > 0 ? Math.min(raw * 1e3, KV_CACHE_TTL_MAX_MS) : 0;
  }
  if (typeof raw === "string") {
    const s = raw.trim();
    if (!s) return KV_CACHE_TTL_MS;
    const n = Number(s);
    if (!Number.isFinite(n)) return KV_CACHE_TTL_MS;
    return n > 0 ? Math.min(n * 1e3, KV_CACHE_TTL_MAX_MS) : 0;
  }
  return KV_CACHE_TTL_MS;
}
__name(kvCacheTtlMs, "kvCacheTtlMs");
function isKvCacheKey(key) {
  return KV_CACHE_KEYS.has(String(key));
}
__name(isKvCacheKey, "isKvCacheKey");
function kvCacheHolder(kv) {
  let holder = KV_CACHE_STORE.get(kv);
  if (!holder) {
    holder = { map: /* @__PURE__ */ new Map(), version: 0 };
    KV_CACHE_STORE.set(kv, holder);
  }
  return holder;
}
__name(kvCacheHolder, "kvCacheHolder");
function kvInflightOf(kv) {
  let table = KV_CACHE_INFLIGHT.get(kv);
  if (!table) {
    table = /* @__PURE__ */ new Map();
    KV_CACHE_INFLIGHT.set(kv, table);
  }
  return table;
}
__name(kvInflightOf, "kvInflightOf");
function cloneKvCachedValue(value) {
  if (!value || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.slice();
  const copy = { ...value };
  if (Array.isArray(copy.nodes)) copy.nodes = copy.nodes.slice();
  return copy;
}
__name(cloneKvCachedValue, "cloneKvCachedValue");
async function kvReadJsonDirect(env, key) {
  const raw = await env.KV.get(key);
  if (!raw) return null;
  try {
    const obj = JSON.parse(raw);
    return obj && typeof obj === "object" ? obj : null;
  } catch {
    return null;
  }
}
__name(kvReadJsonDirect, "kvReadJsonDirect");
async function kvGetJsonCached(env, key) {
  const kv = env && env.KV;
  const ttlMs = kvCacheTtlMs(env);
  if (ttlMs <= 0 || !isKvCacheKey(key) || !isKvCacheHost(kv)) {
    return cloneKvCachedValue(await kvReadJsonDirect(env, key));
  }
  const holder = kvCacheHolder(kv);
  const hit = holder.map.get(key);
  if (hit && hit.expireAt > Date.now()) return cloneKvCachedValue(hit.value);
  const inflight = kvInflightOf(kv);
  const pending = inflight.get(key);
  if (pending) return cloneKvCachedValue(await pending);
  const versionAtStart = holder.version;
  const task = (async () => {
    const value = await kvReadJsonDirect(env, key);
    if (value !== null && holder.version === versionAtStart) {
      const ttl = kvCacheTtlMs(env);
      if (ttl > 0) holder.map.set(key, { value, expireAt: Date.now() + ttl });
    }
    return value;
  })();
  inflight.set(key, task);
  try {
    return cloneKvCachedValue(await task);
  } finally {
    if (inflight.get(key) === task) inflight.delete(key);
  }
}
__name(kvGetJsonCached, "kvGetJsonCached");
function kvCacheWriteThrough(env, key, value) {
  const kv = env && env.KV;
  const ttlMs = kvCacheTtlMs(env);
  if (ttlMs <= 0 || !isKvCacheKey(key) || !isKvCacheHost(kv)) return;
  if (!value || typeof value !== "object") return;
  const holder = kvCacheHolder(kv);
  holder.map.set(key, { value: cloneKvCachedValue(value), expireAt: Date.now() + ttlMs });
  holder.version += 1;
}
__name(kvCacheWriteThrough, "kvCacheWriteThrough");
function clearKvCache(kv, key) {
  if (!isKvCacheHost(kv)) return;
  const holder = KV_CACHE_STORE.get(kv);
  const inflight = KV_CACHE_INFLIGHT.get(kv);
  const all = key === void 0 || key === null || key === "";
  if (holder) {
    if (all) holder.map.clear();
    else holder.map.delete(String(key));
    holder.version += 1;
  }
  if (inflight) {
    if (all) inflight.clear();
    else inflight.delete(String(key));
  }
}
__name(clearKvCache, "clearKvCache");
async function kvJson(env, key) {
  try {
    return await kvGetJsonCached(env, key);
  } catch {
    return null;
  }
}
__name(kvJson, "kvJson");
async function kvPutJson(env, key, value, options) {
  try {
    await env.KV.put(key, JSON.stringify(value), options);
  } catch {
    return false;
  }
  kvCacheWriteThrough(env, key, value);
  return true;
}
__name(kvPutJson, "kvPutJson");
function errText(e) {
  if (!e) return "\u672A\u77E5\u9519\u8BEF";
  const msg = e && e.message ? e.message : String(e);
  return msg.length > 200 ? msg.slice(0, 200) + "..." : msg;
}
__name(errText, "errText");
function requestHost(request) {
  try {
    return new URL(request.url).hostname;
  } catch {
    return "";
  }
}
__name(requestHost, "requestHost");
function requestUa(request) {
  return request.headers.get("user-agent") || "";
}
__name(requestUa, "requestUa");
function authKey(env, host, ua) {
  return md5(String(env.ADMIN) + host + ua);
}
__name(authKey, "authKey");
function readCookie(request, name) {
  const raw = request.headers.get("cookie") || "";
  if (!raw) return "";
  const parts = raw.split(";");
  for (const part of parts) {
    const item = part.trim();
    if (!item) continue;
    const eq = item.indexOf("=");
    if (eq < 0) continue;
    if (item.slice(0, eq).trim() === name) return item.slice(eq + 1).trim();
  }
  return "";
}
__name(readCookie, "readCookie");
function requireAuth(request, env, host, ua) {
  if (!env || !env.ADMIN) return false;
  const expect = authKey(
    env,
    host === void 0 ? requestHost(request) : host,
    ua === void 0 ? requestUa(request) : ua
  );
  const candidates = [];
  const cookie = readCookie(request, COOKIE_NAME);
  if (cookie) candidates.push(cookie);
  const header = request.headers.get("x-auth-key");
  if (header) candidates.push(header.trim());
  const authz = request.headers.get("authorization") || "";
  const m = authz.match(/^Bearer\s+(.+)$/i);
  if (m) candidates.push(m[1].trim());
  for (const c of candidates) {
    if (safeEqual(c, expect)) return true;
  }
  return false;
}
__name(requireAuth, "requireAuth");
function sessionCookie(value, maxAge) {
  return `${COOKIE_NAME}=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;
}
__name(sessionCookie, "sessionCookie");
function deriveSubToken(env, host, ua, ts) {
  return md5(md5(String(env.ADMIN) + host + ua) + String(ts));
}
__name(deriveSubToken, "deriveSubToken");
function uniqueSubToken(env, host, ua, previous) {
  const prevTs = previous && Number.isFinite(previous.ts) && previous.ts > 0 ? previous.ts : 0;
  const prevToken = previous && typeof previous.token === "string" ? previous.token : "";
  let ts = Math.max(Date.now(), prevTs + 1);
  let token = deriveSubToken(env, host, ua, ts);
  for (let i = 0; i < 5 && prevToken && token === prevToken; i++) {
    ts += 1;
    token = deriveSubToken(env, host, ua, ts);
  }
  return { token, ts };
}
__name(uniqueSubToken, "uniqueSubToken");
async function readSubTokenRecord(env) {
  const obj = await kvReadJsonDirect(env, KV_SUB_TOKEN);
  if (!obj) return { token: "", ts: 0 };
  const token = typeof obj.token === "string" ? obj.token : "";
  const ts = Number.isFinite(obj.ts) ? obj.ts : 0;
  return { token, ts };
}
__name(readSubTokenRecord, "readSubTokenRecord");
async function ensureSubToken(env, host, ua) {
  const previous = await readSubTokenRecord(env);
  if (previous.token) return previous.token;
  const next = uniqueSubToken(env, host, ua, previous);
  await kvPutJson(env, KV_SUB_TOKEN, next);
  return next.token;
}
__name(ensureSubToken, "ensureSubToken");
async function readSubToken(env) {
  const obj = await kvReadJsonDirect(env, KV_SUB_TOKEN);
  if (!obj) return "";
  return typeof obj.token === "string" ? obj.token : "";
}
__name(readSubToken, "readSubToken");
function maskToken(token) {
  const t = String(token || "");
  if (t.length <= 12) return t;
  return `${t.slice(0, 8)}...${t.slice(-4)}`;
}
__name(maskToken, "maskToken");
function maskId(id) {
  const t = String(id || "");
  if (!t) return "";
  return t.length <= 8 ? t : `${t.slice(0, 8)}...`;
}
__name(maskId, "maskId");
var P25519 = 2n ** 255n - 19n;
var A24 = 121665n;
var md = /* @__PURE__ */ __name((a, m = P25519) => {
  const r = a % m;
  return r < 0n ? r + m : r;
}, "md");
var pw = /* @__PURE__ */ __name((b, e, m = P25519) => {
  let r = 1n;
  let base = md(b, m);
  let exp = e;
  while (exp > 0n) {
    if (exp & 1n) r = md(r * base, m);
    base = md(base * base, m);
    exp >>= 1n;
  }
  return r;
}, "pw");
var b2n = /* @__PURE__ */ __name((b) => {
  let r = 0n;
  for (let i = b.length - 1; i >= 0; i--) r = r << 8n | BigInt(b[i]);
  return r;
}, "b2n");
var n2b = /* @__PURE__ */ __name((n, len) => {
  const o = new Uint8Array(len);
  let v = n;
  for (let i = 0; i < len; i++) {
    o[i] = Number(v & 0xffn);
    v >>= 8n;
  }
  return o;
}, "n2b");
function x25519(scalar, base = 9n) {
  const k = Uint8Array.from(scalar);
  k[0] &= 248;
  k[31] &= 127;
  k[31] |= 64;
  const K = b2n(k);
  let x2 = 1n, z2 = 0n, x3 = base, z3 = 1n, swap = 0n;
  for (let t = 254; t >= 0; t--) {
    const kt = K >> BigInt(t) & 1n;
    swap ^= kt;
    if (swap) {
      const tx = x2;
      x2 = x3;
      x3 = tx;
      const tz = z2;
      z2 = z3;
      z3 = tz;
    }
    swap = kt;
    const A = md(x2 + z2);
    const AA = md(A * A);
    const Bv = md(x2 - z2);
    const BB = md(Bv * Bv);
    const E = md(AA - BB);
    const Cv = md(x3 + z3);
    const D = md(x3 - z3);
    const DA = md(D * A);
    const CB = md(Cv * Bv);
    x3 = md((DA + CB) * (DA + CB));
    z3 = md(base * md((DA - CB) * (DA - CB)));
    x2 = md(AA * BB);
    z2 = md(E * md(AA + A24 * E));
  }
  if (swap) {
    const tx = x2;
    x2 = x3;
    x3 = tx;
    const tz = z2;
    z2 = z3;
    z3 = tz;
  }
  return n2b(md(x2 * pw(z2, P25519 - 2n)), 32);
}
__name(x25519, "x25519");
function newWgKeyPair() {
  const seed = new Uint8Array(32);
  crypto.getRandomValues(seed);
  return { privateKey: b64(seed), publicKey: b64(x25519(seed)) };
}
__name(newWgKeyPair, "newWgKeyPair");
function buildSec1(seed32, point65) {
  return new Uint8Array([
    48,
    119,
    2,
    1,
    1,
    4,
    32,
    ...seed32,
    160,
    10,
    6,
    8,
    42,
    134,
    72,
    206,
    61,
    3,
    1,
    7,
    161,
    68,
    3,
    66,
    0,
    ...point65
  ]);
}
__name(buildSec1, "buildSec1");
async function newMasqueKeyPair() {
  const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  const spki = new Uint8Array(await crypto.subtle.exportKey("spki", kp.publicKey));
  const jwk = await crypto.subtle.exportKey("jwk", kp.privateKey);
  const seed = b64url(jwk.d);
  const point65 = spki.slice(spki.length - 65);
  return { sec1B64: b64(buildSec1(seed, point65)), spkiB64: b64(spki) };
}
__name(newMasqueKeyPair, "newMasqueKeyPair");
function assertWgPrivateKey(k) {
  let n = -1;
  try {
    n = ub64(k).length;
  } catch {
  }
  if (n !== 32) {
    throw new Error(`WG private-key \u5FC5\u987B\u662F 32 \u5B57\u8282 base64\uFF0C\u5F53\u524D ${n < 0 ? "\u4E0D\u662F\u5408\u6CD5 base64" : n + " \u5B57\u8282"}` + (n === 121 ? "\uFF08\u8FD9\u662F MASQUE \u7684 P-256 SEC1 \u79C1\u94A5\uFF0C\u4E8C\u8005\u4E0D\u901A\u7528\uFF09" : ""));
  }
}
__name(assertWgPrivateKey, "assertWgPrivateKey");
function pemToB64Der(pem) {
  if (!pem) return "";
  if (!pem.includes("-----")) return pem.replace(/\s+/g, "");
  return pem.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
}
__name(pemToB64Der, "pemToB64Der");
var RegError = class extends Error {
  static {
    __name(this, "RegError");
  }
  constructor(code, message) {
    super(message);
    this.name = "RegError";
    this.code = code;
  }
};
var \u7B2C\u4E00\u6B65\u8BF7\u6C42\u4F53 = /* @__PURE__ */ __name((wgPub) => ({
  key: wgPub,
  install_id: "",
  fcm_token: "",
  tos: (/* @__PURE__ */ new Date()).toISOString(),
  model: "PC",
  serial_number: [...crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(16).padStart(2, "0")).join(""),
  key_type: "curve25519",
  tunnel_type: "wireguard",
  locale: "en_US",
  warp_enabled: true
}), "\u7B2C\u4E00\u6B65\u8BF7\u6C42\u4F53");
function isRateLimited(status, bodyText) {
  return status === 429 || /error code:\s*1015/i.test(bodyText || "");
}
__name(isRateLimited, "isRateLimited");
function regProxyOrder() {
  const out = REG_PROXIES.slice();
  const rand = crypto.getRandomValues(new Uint32Array(out.length));
  for (let i = out.length - 1; i > 0; i--) {
    const j = rand[i] % (i + 1);
    const t = out[i];
    out[i] = out[j];
    out[j] = t;
  }
  return out;
}
__name(regProxyOrder, "regProxyOrder");
async function regCall(path, method, body, token, stats) {
  const entries = regProxyOrder();
  let attempts = 0;
  let rateLimited = false;
  for (const base of entries) {
    for (const ep of REG_ENDPOINTS) {
      const headers = {
        "Content-Type": "application/json",
        "User-Agent": ep.ua,
        "CF-Client-Version": ep.ver
      };
      if (token) headers.Authorization = `Bearer ${token}`;
      if (stats) stats.tries += 1;
      attempts += 1;
      let res = null;
      let bodyText = "";
      try {
        res = await fetch(base + ep.path + path, {
          method,
          headers,
          body: body ? JSON.stringify(body) : void 0
        });
        bodyText = await res.text();
      } catch {
        break;
      }
      if (isRateLimited(res.status, bodyText)) {
        rateLimited = true;
        continue;
      }
      if (!res.ok) {
        continue;
      }
      try {
        const parsed = JSON.parse(bodyText);
        const data = parsed && typeof parsed === "object" && parsed.result && typeof parsed.result === "object" ? parsed.result : parsed;
        if (!data || typeof data !== "object" || !data.id) continue;
        if (!token && !data.token) continue;
        return data;
      } catch {
      }
    }
  }
  throw new RegError(
    rateLimited ? "RATE_LIMITED" : "FAILED",
    rateLimited ? `\u6CE8\u518C\u670D\u52A1\u7E41\u5FD9\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\uFF08\u5DF2\u5C1D\u8BD5 ${attempts} \u6B21\uFF09` : `\u6CE8\u518C\u670D\u52A1\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\uFF08\u5DF2\u5C1D\u8BD5 ${attempts} \u6B21\uFF09`
  );
}
__name(regCall, "regCall");
var WG_RESERVED_FALLBACK = [0, 0, 0];
function parseWgReserved(clientId) {
  if (typeof clientId !== "string") return null;
  const raw = clientId.trim();
  if (!raw) return null;
  try {
    const bytes = ub64(raw);
    if (bytes.length !== 3) return null;
    return [bytes[0], bytes[1], bytes[2]];
  } catch {
    return null;
  }
}
__name(parseWgReserved, "parseWgReserved");
function normalizeWgReserved(value) {
  if (!Array.isArray(value) || value.length !== 3) return null;
  const out = [];
  for (const item of value) {
    const n = typeof item === "number" ? item : Number(item);
    if (!Number.isInteger(n) || n < 0 || n > 255) return null;
    out.push(n);
  }
  return out;
}
__name(normalizeWgReserved, "normalizeWgReserved");
function wgReserved(dev) {
  if (!dev || typeof dev !== "object") return [...WG_RESERVED_FALLBACK];
  return normalizeWgReserved(dev.reserved) || parseWgReserved(dev.clientId) || [...WG_RESERVED_FALLBACK];
}
__name(wgReserved, "wgReserved");
async function registerWireguard(stats) {
  const kp = newWgKeyPair();
  const j = await regCall("/reg", "POST", \u7B2C\u4E00\u6B65\u8BF7\u6C42\u4F53(kp.publicKey), null, stats);
  const clientId = j.config && typeof j.config.client_id === "string" ? j.config.client_id : "";
  const dev = {
    privateKey: kp.privateKey,
    publicKey: kp.publicKey,
    serverPublicKey: j.config && j.config.peers && j.config.peers[0] && j.config.peers[0].public_key || WG_SERVER_PUBLIC_KEY,
    addressV4: j.config && j.config.interface && j.config.interface.addresses && j.config.interface.addresses.v4 || "172.16.0.2",
    addressV6: j.config && j.config.interface && j.config.interface.addresses && j.config.interface.addresses.v6 || "",
    // WireGuard reserved（3 字节）：来自注册响应的 config.client_id，缺失/非法时兜底 0,0,0
    reserved: parseWgReserved(clientId) || [...WG_RESERVED_FALLBACK],
    clientId,
    // 保留原值（Base64），供排查与旧记录同构回退
    deviceId: j.id,
    token: j.token,
    warpEnabled: !!j.warp_enabled,
    source: "registered",
    ts: Date.now()
  };
  if (!dev.warpEnabled && dev.deviceId) {
    try {
      await regCall(`/reg/${dev.deviceId}`, "PATCH", { warp_enabled: true }, dev.token, stats);
      dev.warpEnabled = true;
    } catch {
    }
  }
  return dev;
}
__name(registerWireguard, "registerWireguard");
async function registerMasque(stats) {
  const throwaway = newWgKeyPair();
  const j1 = await regCall("/reg", "POST", \u7B2C\u4E00\u6B65\u8BF7\u6C42\u4F53(throwaway.publicKey), null, stats);
  const kp = await newMasqueKeyPair();
  const j2 = await regCall(`/reg/${j1.id}`, "PATCH", {
    key: kp.spkiB64,
    key_type: "secp256r1",
    tunnel_type: "masque"
  }, j1.token, stats);
  const peer = j2.config && j2.config.peers && j2.config.peers[0] || {};
  const ep = peer.endpoint || {};
  const host = String(ep.v4 || "").split(":")[0] || "162.159.198.2";
  return {
    privateKey: kp.sec1B64,
    publicKey: pemToB64Der(peer.public_key) || EDGE_PUBLIC_KEY_FALLBACK,
    serverV4: host,
    ports: ep.ports || [443],
    addressV4: j2.config && j2.config.interface && j2.config.interface.addresses && j2.config.interface.addresses.v4 || "172.16.0.2",
    addressV6: j2.config && j2.config.interface && j2.config.interface.addresses && j2.config.interface.addresses.v6 || "",
    deviceId: j2.id,
    token: j1.token,
    keyType: j2.key_type,
    tunnelType: j2.tunnel_type,
    source: "registered",
    ts: Date.now()
  };
}
__name(registerMasque, "registerMasque");
var PENDING = /* @__PURE__ */ Object.create(null);
async function dedupe(key, fn) {
  if (PENDING[key]) return PENDING[key];
  const p = (async () => fn())();
  PENDING[key] = p;
  try {
    return await p;
  } finally {
    if (PENDING[key] === p) PENDING[key] = null;
  }
}
__name(dedupe, "dedupe");
function wgSummary(dev) {
  if (!dev) return null;
  return {
    deviceId: maskId(dev.deviceId),
    addressV4: dev.addressV4 || "",
    source: dev.source || "",
    ts: Number(dev.ts) || 0
  };
}
__name(wgSummary, "wgSummary");
function masqueSummary(dev) {
  if (!dev) return null;
  return {
    deviceId: maskId(dev.deviceId),
    serverV4: dev.serverV4 || "",
    addressV4: dev.addressV4 || "",
    ts: Number(dev.ts) || 0
  };
}
__name(masqueSummary, "masqueSummary");
async function handleReg(env, request) {
  let payload = {};
  try {
    payload = await request.json();
  } catch {
    payload = {};
  }
  if (!payload || typeof payload !== "object") payload = {};
  const stage = payload.stage === "wg" || payload.stage === "masque" ? payload.stage : "all";
  const started = Date.now();
  const stats = { tries: 0 };
  const errors = [];
  let wgDev = null;
  let masqueDev = null;
  const runWg = /* @__PURE__ */ __name(async () => {
    try {
      const dev = await dedupe("wg", async () => {
        const d = await registerWireguard(stats);
        await kvPutJson(env, KV_WG, d);
        return d;
      });
      wgDev = dev;
    } catch (e) {
      errors.push({ stage: "wg", code: e && e.code || "ERROR", message: errText(e) });
    }
  }, "runWg");
  const runMasque = /* @__PURE__ */ __name(async () => {
    try {
      const dev = await dedupe("masque", async () => {
        const d = await registerMasque(stats);
        await kvPutJson(env, KV_MASQUE, d);
        return d;
      });
      masqueDev = dev;
    } catch (e) {
      errors.push({ stage: "masque", code: e && e.code || "ERROR", message: errText(e) });
    }
  }, "runMasque");
  if (stage === "wg") await runWg();
  else if (stage === "masque") await runMasque();
  else {
    await runWg();
    await runMasque();
  }
  const elapsed = Date.now() - started;
  const wantWg = stage === "wg" || stage === "all";
  const wantMasque = stage === "masque" || stage === "all";
  const gotWg = !!(wgDev || await kvJson(env, KV_WG));
  const gotMasque = !!(masqueDev || await kvJson(env, KV_MASQUE));
  const anySucceeded = wantWg && wgDev || wantMasque && masqueDev;
  if (!anySucceeded) {
    const rateLimited = errors.some((e) => e.code === "RATE_LIMITED");
    return json({
      ok: false,
      stage,
      error: errors.length ? errors.map((e) => `${e.stage}: ${e.message}`).join(" / ") : "\u6CE8\u518C\u5931\u8D25",
      tried: stats.tries,
      tries: errors.map((e) => `${e.stage}[${e.code}] ${e.message}`)
    }, rateLimited ? 429 : 502);
  }
  const body = {
    ok: true,
    stage,
    wg: wgSummary(wgDev || (wantWg ? await kvJson(env, KV_WG) : null)),
    masque: masqueSummary(masqueDev || (wantMasque ? await kvJson(env, KV_MASQUE) : null)),
    tried: stats.tries,
    elapsed
  };
  if (errors.length) {
    body.partial = true;
    body.errors = errors;
    body.initialized = gotWg && gotMasque;
  }
  return json(body);
}
__name(handleReg, "handleReg");
function \u968F\u673ASNI\u57DF\u540D() {
  const \u57DF\u540D\u5217\u8868 = [
    // 主站与分享（4）
    "www.temu.com",
    "m.temu.com",
    "app.temu.com",
    "share.temu.com",
    // 区域站点（27）
    "us.temu.com",
    "us-ds.temu.com",
    "uk.temu.com",
    "eu.temu.com",
    "de.temu.com",
    "fr.temu.com",
    "it.temu.com",
    "es.temu.com",
    "nl.temu.com",
    "pl.temu.com",
    "pt.temu.com",
    "se.temu.com",
    "at.temu.com",
    "ch.temu.com",
    "be.temu.com",
    "ca.temu.com",
    "mx.temu.com",
    "br.temu.com",
    "au.temu.com",
    "nz.temu.com",
    "jp.temu.com",
    "kr.temu.com",
    "sg.temu.com",
    "za.temu.com",
    "qa.temu.com",
    "global.temu.com",
    "locale.temu.com",
    // 流量网关（23，统一 403）
    "gslb.temu.com",
    "gw-gslb-us.temu.com",
    "gw-us.temu.com",
    "gw-eu.temu.com",
    "gw-euo.temu.com",
    "gw-usg.temu.com",
    "gw-default-us.temu.com",
    "gw-b-us.temu.com",
    "us-gw-b.temu.com",
    "gw-c-us.temu.com",
    "gw-c-us-ds.temu.com",
    "gw-c-us-isp.temu.com",
    "gw-c-eu.temu.com",
    "gw-c-eu-ds.temu.com",
    "gw-c-eu-isp.temu.com",
    "gw-c-euo.temu.com",
    "gw-c-jp.temu.com",
    "gw-c-sg.temu.com",
    "gw-c-br.temu.com",
    "gw-c-qa.temu.com",
    "gw-cp-us-isp.temu.com",
    "gw-cfile-us.temu.com",
    "gw-cfile-eu.temu.com",
    // API 接口（6，403 需鉴权）
    "api.temu.com",
    "api-us.temu.com",
    "api-usg.temu.com",
    "api-eu.temu.com",
    "api-euo.temu.com",
    "openapi.temu.com",
    // 商家与联盟（9）
    "seller.temu.com",
    "seller-eu.temu.com",
    "agentseller.temu.com",
    "agentseller-us.temu.com",
    "agentseller-eu.temu.com",
    "agentpartner.temu.com",
    "supplier.temu.com",
    "partner.temu.com",
    "influencer-program.temu.com",
    // 广告与埋点（13，多为 204）
    "ads.temu.com",
    "us.ads.temu.com",
    "adtk-us.temu.com",
    "adtk-eu.temu.com",
    "matk-us-ds.temu.com",
    "matk-br-ds.temu.com",
    "us.matk.temu.com",
    "ca.matk.temu.com",
    "br.matk.temu.com",
    "pftk-us.temu.com",
    "pftk-eu.temu.com",
    "us.pftk.temu.com",
    "eu.pftk.temu.com",
    "thtk-us.temu.com",
    "thtk-eu.temu.com",
    "thtk-br.temu.com",
    "us.thtk.temu.com",
    "eu.thtk.temu.com",
    "br.thtk.temu.com",
    "gtm.temu.com",
    "gtm-us.temu.com",
    "dbm.temu.com",
    // 邮件系统（10）
    "mxmail.temu.com",
    "mxmail-us.temu.com",
    "mxmail-usg.temu.com",
    "mxmail-eu.temu.com",
    "mxmail-in.temu.com",
    "mxmail-market.temu.com",
    "mxmail-market-us.temu.com",
    "mxmail-market-or.temu.com",
    "mail-252-217.temu.com",
    "mail-78-163.temu.com",
    // 邮件投递 MTA（4，SendGrid 随机主机名）
    "o1.ptr1163.order.temu.com",
    "o1.ptr4103.order.temu.com",
    "o2.ptr1101.order.temu.com",
    "o5.ptr9479.order.temu.com",
    // 文件 / 证书 / 订单（1）
    "logistics.temu.com",
    "pos-u.file.temu.com",
    "pos-eu.file.temu.com",
    // 内部与运维（6）
    "doh.temu.com",
    "docs.temu.com",
    "careers.temu.com",
    "jobs.temu.com",
    "research.temu.com",
    "tax-da.temu.com",
    // Cloudflare 前端（1，当前 530）
    "www-cf.temu.com"
    // ── 以下 35 条当前 NXDOMAIN，仅存于证书日志，需要时取消注释 ──
    // "customer.temu.com", "file.temu.com", "order.temu.com",
    // "orders.temu.com", "user.temu.com",
    // "matk.temu.com", "pftk.temu.com", "thtk.temu.com",
    // "apissl.payssl.temu.com", "devssl.payssl.temu.com", "devsign.payssl.temu.com",
    // "finssl.payssl.temu.com", "finsign.payssl.temu.com",
    // "financessl.payssl.temu.com", "financesign.payssl.temu.com",
    // "prodssl.payssl.temu.com", "prodsign.payssl.temu.com",
    // "product.payssl.temu.com", "productsign.payssl.temu.com",
    // "testssl.payssl.temu.com", "testsign.payssl.temu.com",
    // "www.mxmail.temu.com", "www.mxmail-us.temu.com", "www.mxmail-usg.temu.com",
    // "www.mxmail-eu.temu.com", "www.mxmail-in.temu.com",
    // "www.mxmail-market.temu.com", "www.mxmail-market-us.temu.com",
    // "www.mxmail-market-or.temu.com",
    // "www.doh.temu.com", "www.gtm.temu.com", "www.gtm-us.temu.com",
    // "www.research.temu.com", "www.tax-da.temu.com", "2fwww.temu.com"
  ];
  return \u57DF\u540D\u5217\u8868[Math.floor(Math.random() * \u57DF\u540D\u5217\u8868.length)];
}
__name(\u968F\u673ASNI\u57DF\u540D, "\u968F\u673ASNI\u57DF\u540D");
var CFG = {
  mtu: 1280,
  dns: ["1.1.1.1", "8.8.8.8"],
  masquePort: 443,
  enableIpv6: false,
  // AWG 混淆参数（jc/jmin/jmax/i1）不写死全局值：见 awgObfsOption()，按设备私钥 + 端点派生。
  // 端点配置：**按协议区分 IP 与端口，默认交叉展开（笛卡尔积：IP 外层、端口内层）**。
  // 即 每个 IP × 每个端口 = 一个节点，序号按协议各自从 1 递增。
  // 协议键各自独立：AmneziaWG / MASQUE_H2 / MASQUE_H3；H2 与 H3 仅小部分 IP 与端口重合，
  // 因此新增 MASQUE_H2 单独控制 H2 的 IP 范围与端口，H3 继续沿用老的共享键 MASQUE。
  // 兼容性：老字段 MASQUE 保持原样不动（已部署项目与旧 ips.json 仍按原语义工作）；
  // 某个 MASQUE 协议未写自己的同名键时，才会回落到共享键 MASQUE（见 endpointConfig）。
  // 实际节点数由下方配置展开决定。
  // 写法：ips 是端点条目数组（字符串，或 {ip, port} 对象），ports 是端口数组（数字或字符串均可）。
  // **自带端口的 ips 条目**（如 "engage.cloudflareclient.com:4500"、"211.47.66.131:50044"、
  // "[2001:db8::1]:4500"，或 {ip, port} 对象）**只生成 1 个节点（就用该条目预设的端口）**，
  // 不再与下方 ports 列表交叉展开；不带端口（或端口非法，如 "host:abc"、"host:70000"、"host:"）
  // 的条目仍与 ports 列表交叉展开（端口一律以 ports 为准）。ips 的条目既可以是普通 IP / 域名 /
  // IPv6 字面量，也可以是严格 IPv4 CIDR（如 "162.159.192.0/24"）：CIDR 条目**每次生成订阅时在该网段内随机取
  // 一个主机地址**（prefix ≤ 30 排除网络地址与广播地址；/31、/32 不过滤，/32 即该地址本身），
  // 每个 CIDR 条目仍只算 1 个 IP，展开顺序不变；非法 CIDR（如 "999.1.1.1/24"、"1.2.3.4/33"）
  // 回退该协议缺省 IP，不会把带 "/" 的原始串写进节点。缺配置 / 缺 ips 回退该协议缺省 IP，缺 ports
  // 回退缺省端口（AmneziaWG 2408、MASQUE 443）；非法端口同样回退。改这里即可换 IP / 端口。
  endpoints: {
    AmneziaWG: {
      ips: [
        "8.6.112.0/24",
        "8.34.70.0/24",
        "8.34.146.0/24",
        "8.35.211.0/24",
        "8.39.125.0/24",
        "8.39.204.0/24",
        "8.39.214.0/24",
        "8.47.69.0/24",
        "162.159.192.0/24",
        "162.159.193.0/24",
        "162.159.195.0/24",
        "188.114.96.0/24",
        "188.114.97.0/24",
        "188.114.98.0/24",
        "188.114.99.0/24"
      ],
      // IPv6 补充端点（复用下方 ports）：仅当订阅请求来源是 IPv6 时追加；非 IPv6 请求完全不使用。
      ipv6s: ["2606:4700:d0::/48", "2606:4700:d1::/48"],
      ports: [2408, 500, 1701, 4500]
    },
    // 老的共享字段：保持原值不改，旧部署 / 旧 ips.json 与 H3 缺省继续使用。
    MASQUE: {
      ips: ["162.159.198.1", "162.159.198.2", "162.159.199.1", "162.159.199.2"],
      ipv6s: [
        "2606:4700:103::1",
        "2606:4700:103::2",
        "2606:4700:104::1",
        "2606:4700:104::2"
      ],
      ports: [443, 500, 1701, 4500, 4443, 8443, 8095]
    },
    // 新增字段：单独控制 MASQUE over HTTP/2（实测 198/199 两段除 .1 外均可用的区段）。
    MASQUE_H2: {
      ips: ["162.159.198.0/24", "162.159.199.0/24"],
      ipv6s: ["2606:4700:103::/48", "2606:4700:104::/48"],
      ports: [443, 500, 1701, 4500, 4443, 8443, 8095]
    }
  }
};
var PROTOCOL_AWG = "AmneziaWG";
var PROTOCOL_H2 = "MASQUE_H2";
var PROTOCOL_H3 = "MASQUE_H3";
var PROTOCOL_ORDER = [PROTOCOL_AWG, PROTOCOL_H2, PROTOCOL_H3];
var PORT_MIN = 1;
var PORT_MAX = 65535;
var AWG_DEFAULT_PORT = 2408;
var MASQUE_DEFAULT_PORT = 443;
var AWG_DEFAULT_IP = "162.159.192.1";
var MASQUE_DEFAULT_IP = "162.159.198.2";
var MASQUE_ENDPOINT_KEY = "MASQUE";
var IPV4_OCTET_COUNT = 4;
var IPV4_OCTET_MAX = 255;
var IPV4_PREFIX_MAX = 32;
var UINT32_SPACE = 4294967296;
var IPS_JSON_FILE = "ips.json";
var IPS_JSON_TIMEOUT_MS = 3e3;
var IPS_JSON_KEY_RE = /^[A-Za-z0-9][A-Za-z0-9_-]*$/;
var MIHOMO_TEMPLATE = `
# ============================================================================
# mihomo \u57FA\u7840\u8BA2\u9605\u6A21\u677F\uFF08Warp.yaml \u9879\u76EE\u5185\u7F6E\uFF09
# ----------------------------------------------------------------------------
# \u7528\u9014\uFF1A
#   \u672C\u6587\u4EF6\u662F\u300C\u6A21\u677F\u300D\uFF0C\u4E0D\u662F\u53EF\u76F4\u63A5\u4F7F\u7528\u7684\u6210\u54C1\u914D\u7F6E\u3002\u751F\u6210\u5668\uFF08_worker.js\uFF09\u8BFB\u53D6\u672C\u6587\u4EF6\uFF0C
#   \u5B8C\u6210\u5360\u4F4D\u7B26\u66FF\u6362\u540E\u8F93\u51FA\u6700\u7EC8\u8BA2\u9605 YAML\u3002\u5206\u533A\u987A\u5E8F = \u6700\u7EC8\u8F93\u51FA\u5B57\u6BB5\u987A\u5E8F\uFF0C\u8BF7\u52FF\u968F\u610F\u91CD\u6392\u3002
#
# \u8282\u70B9\u4E0E\u5206\u7EC4\u7EA6\u5B9A\uFF08\u5185\u7F6E\u7AEF\u70B9\u6765\u81EA _worker.js \u7684 CFG.endpoints\uFF1B\u751F\u6210\u8BA2\u9605\u65F6\u53EF\u7531 ADMIN_RAW_BASE \u7684
#   ips.json \u540C\u540D\u534F\u8BAE\u5757\u5B9E\u65F6\u8986\u76D6\uFF0C\u62C9\u53D6\u5931\u8D25 / \u7ED3\u6784\u975E\u6CD5\u4E00\u5F8B\u56DE\u9000\u5185\u7F6E CFG.endpoints\uFF09\uFF1A
#   \u7AEF\u70B9\u6309\u534F\u8BAE\u533A\u5206 IP \u4E0E\u7AEF\u53E3\u5E76\u4EA4\u53C9\u5C55\u5F00\uFF08IP \u5916\u5C42\u3001\u7AEF\u53E3\u5185\u5C42\uFF1Bips \u91CC\u81EA\u5E26\u5408\u6CD5\u7AEF\u53E3\u7684\u6761\u76EE
#   \u53EA\u751F\u6210 1 \u4E2A\u8BE5\u7AEF\u53E3\u8282\u70B9\u3001\u4E0D\u4E0E ports \u4EA4\u53C9\uFF09\uFF0C\u5E8F\u53F7\u6309\u534F\u8BAE\u5404\u81EA\u4ECE 1 \u9012\u589E
#   \u8282\u70B9\u540D\u683C\u5F0F\uFF1A\u534F\u8BAE-\u5E8F\u53F7\uFF08\u4E0D\u542B\u7AEF\u70B9\uFF0C\u7AEF\u70B9\u89C1\u5404\u8282\u70B9 server/port \u5B57\u6BB5\uFF09
#   \u4F8B\uFF1AAmneziaWG-1 / MASQUE_H2-1 / MASQUE_H3-1\uFF08\u540C\u534F\u8BAE\u5185\u5E8F\u53F7\u5404\u81EA\u4ECE 1 \u9012\u589E\uFF09
#   \u534F\u8BAE\u56FA\u5B9A\u4E09\u79CD\uFF1AAmneziaWG\u3001MASQUE_H2\u3001MASQUE_H3\uFF08\u6539\u6807\u7B7E\u89C1 PROTOCOL_* \u5E38\u91CF\uFF09
#   \u5206\u7EC4\u4E3A\u300C\u{1F680} \u8282\u70B9\u9009\u62E9\u300D\uFF08select\uFF09\u3001\u300C\u26A1 \u81EA\u52A8\u9009\u62E9\u300D\uFF08url-test\uFF09\u3001\u300C\u{1F3E0} \u843D\u5730\u9009\u62E9\u300D\uFF08select\uFF09\uFF0C\u5B9A\u4E49\u89C1\u4E0B\u65B9 proxy-groups\u3002
#   \u7EC4\u540D\u4EE5 emoji \u5F00\u5934\u4FBF\u4E8E\u5728\u5BA2\u6237\u7AEF\u91CC\u4E00\u773C\u533A\u5206\u7528\u9014\uFF08\u7EC4\u540D\u542B emoji \u4E0E\u7A7A\u683C\uFF0CYAML \u91CC\u4E00\u5F8B\u53CC\u5F15\u53F7\uFF09\u3002
#   \u8282\u70B9\u540D\u542B\u8FDE\u5B57\u7B26\u4E0E\u4E0B\u5212\u7EBF\uFF08\u5982 MASQUE_H2-1\uFF09\uFF0C\u6D41\u5F0F\u5217\u8868\u91CC\u4E00\u5F8B\u4FDD\u6301\u53CC\u5F15\u53F7\uFF08\u751F\u6210\u5668\u5DF2\u7528 JSON.stringify \u8F93\u51FA\uFF09\u3002
#
# \u5360\u4F4D\u7B26\uFF08\u53EA\u6709\u8FD9\u56DB\u4E2A\uFF0C\u540D\u5B57\u56FA\u5B9A\uFF0C\u8BF7\u52FF\u65B0\u589E\u7B2C\u4E94\u4E2A\uFF1B\u6309\u884C\u66FF\u6362\uFF0C\u6CE8\u91CA\u884C\u4E0D\u53C2\u4E0E\u66FF\u6362\uFF09\uFF1A
#   __PROXIES__     \u4F4D\u4E8E proxies: \u4E4B\u4E0B\uFF0C\u72EC\u5360\u4E00\u884C\uFF08\u4FDD\u7559 2 \u7A7A\u683C\u7F29\u8FDB\uFF09\u3002
#                   \u751F\u6210\u65F6\u88AB\u66FF\u6362\u4E3A\u8282\u70B9\u5217\u8868\u9879\uFF0C\u6BCF\u9879\u4EE5 "- " \u5F00\u5934\u3001\u6574\u4F53\u7F29\u8FDB 2 \u7A7A\u683C\u3002
#   __NODE_NAMES__  \u4F4D\u4E8E proxy-groups \u5404\u5206\u7EC4\u7684 proxies: \u6D41\u5F0F\u5217\u8868\u5185\uFF08\u{1F680} \u8282\u70B9\u9009\u62E9 / \u26A1 \u81EA\u52A8\u9009\u62E9 \u5404\u51FA\u73B0\u4E00\u6B21\uFF09\u3002
#                   \u751F\u6210\u65F6\u88AB\u66FF\u6362\u4E3A "\u8282\u70B9A", "\u8282\u70B9B" \u5F62\u5F0F\u7684\u9017\u53F7\u5206\u9694\u5E26\u5F15\u53F7\u5217\u8868\u3002
#   __VPNGATE_PROXIES__  \u4F4D\u4E8E proxies: \u4E4B\u4E0B\uFF08__PROXIES__ \u884C\u4E4B\u540E\uFF09\uFF0C\u72EC\u5360\u4E00\u884C\uFF08\u4FDD\u7559 2 \u7A7A\u683C\u7F29\u8FDB\uFF09\u3002
#                   \u751F\u6210\u65F6\u88AB\u66FF\u6362\u4E3A VPN Gate OpenVPN \u843D\u5730\u8282\u70B9\u5217\u8868\u9879\uFF1B\u65E0\u53EF\u7528\u8282\u70B9\u65F6\u6574\u884C\u5220\u9664\u3002
#   __LANDING_PROXIES__  \u4F4D\u4E8E\u300C\u{1F3E0} \u843D\u5730\u9009\u62E9\u300D\u5206\u7EC4\u7684 proxies: \u884C\uFF08\u72EC\u5360\u8BE5\u884C\u7684\u503C\u4F4D\u7F6E\uFF09\u3002
#                   \u751F\u6210\u65F6\u88AB\u66FF\u6362\u4E3A ["\u{1F680} \u8282\u70B9\u9009\u62E9"] \u6216 ["\u{1F680} \u8282\u70B9\u9009\u62E9", "\u{1F1E6}\u{1F1FA} \u6FB3\u5927\u5229\u4E9A-\u4F4F\u5B85-1", "\u{1F1EF}\u{1F1F5} \u65E5\u672C-\u4F4F\u5B85-1", ...]\u3002
#                   \u9996\u9879\u56FA\u5B9A\u4E3A\u300C\u{1F680} \u8282\u70B9\u9009\u62E9\u300D= \u4E0D\u5957\u843D\u5730\uFF08\u6CBF\u7528 \u{1F680} \u8282\u70B9\u9009\u62E9 \u7684\u7ED3\u679C\uFF09\u3002
#                   \u5176\u4F59\u6210\u5458\u5148\u6392\u5E8F\u518D\u6DFB\u52A0\uFF1A\u56FD\u5BB6\u4EE3\u7801 ASCII \u5347\u5E8F \u2192 \u4F4F\u5B85\u4F18\u5148\u4E8E\u673A\u623F \u2192 \u5E8F\u53F7\u6570\u503C\u5347\u5E8F
#                   \uFF08\u6545 \u{1F1EF}\u{1F1F5} \u65E5\u672C-\u4F4F\u5B85-2 \u6392\u5728 \u{1F1EF}\u{1F1F5} \u65E5\u672C-\u4F4F\u5B85-10 \u524D\u3001\u{1F1EF}\u{1F1F5} \u65E5\u672C-\u4F4F\u5B85-* \u5168\u90E8\u6392\u5728 \u{1F1EF}\u{1F1F5} \u65E5\u672C-\u673A\u623F-* \u524D\uFF09\u3002
#                   \u6392\u5E8F\u53EA\u4F5C\u7528\u4E8E\u672C\u5206\u7EC4\uFF0Cproxies: \u91CC\u7684\u843D\u5730\u8282\u70B9\u5B9A\u4E49\u987A\u5E8F\uFF08\u5E93\u5B58 + \u4E0A\u6E38\u5408\u5E76\u987A\u5E8F\uFF09\u4E0D\u53D8\u3002
#
# \u6821\u9A8C\uFF08\u751F\u6210\u540E\u5FC5\u505A\uFF0C\u66FF\u6362\u540E\u7684\u6210\u54C1\u6587\u4EF6\uFF09\uFF1A
#   mihomo -t -f ./warp.yaml
#
# \u81EA\u68C0\uFF08\u66FF\u6362\u662F\u5426\u6F0F\u505A\uFF1B\u6CE8\u91CA\u884C\u91CC\u51FA\u73B0\u5360\u4F4D\u7B26\u540D\u5C5E\u6B63\u5E38\uFF0C\u6545\u5148\u5254\u9664\u6CE8\u91CA\u884C\uFF09\uFF1A
#   grep -vE '^[[:space:]]*#' ./warp.yaml | grep -nE '__[A-Z0-9_]+__'   # \u5FC5\u987B\u65E0\u8F93\u51FA
#
# \u517C\u5BB9\u6027\uFF1Amihomo \u5185\u6838 >= v1.19.25\uFF08OpenVPN \u51FA\u7AD9\u81EA\u8BE5\u7248\u672C\u5F15\u5165\uFF0C\u843D\u5730\u8282\u70B9\u9700\u6B64\u7248\u672C\uFF1B\u5EFA\u8BAE >= v1.19.29\uFF0C
#   data-ciphers / ping / handshake-timeout / tls-* \u81EA\u8BE5\u7248\u672C\u8D77\u624D\u88AB\u89E3\u6790\uFF09\uFF1B\u5DF2\u6309 Clash Verge Rev /
#   Clash Party / OpenClash \u7684\u901A\u7528\u5B57\u6BB5\u5199\uFF0C\u672A\u4F7F\u7528\u4EFB\u4F55\u53EA\u6709\u5355\u4E00\u5BA2\u6237\u7AEF\u624D\u8BA4\u7684\u79C1\u6709\u5B57\u6BB5\u3002
#   \u6CE8\uFF1AFlClash 0.9.6+ \u6539\u7528 Concord\uFF08Rust\uFF09\u5185\u6838\uFF0C\u4F1A\u56E0 VPN Gate \u7684 X.509 v1 \u5BA2\u6237\u7AEF\u8BC1\u4E66\u62A5
#   UnsupportedCertVersion \u800C set aside \u5168\u90E8\u843D\u5730\u8282\u70B9\uFF08WARP \u8282\u70B9\u4E0D\u53D7\u5F71\u54CD\uFF09\u3002
#
# \u6CE8\u610F\uFF1A\u672C\u6587\u4EF6\u5355\u72EC\u8FD0\u884C\u4F1A\u56E0 proxies \u4E3A\u7A7A\uFF08\u4ECD\u662F\u5360\u4F4D\u7B26\u5B57\u7B26\u4E32\uFF09\u800C\u62A5\u9519\uFF0C\u5C5E\u9884\u671F\u884C\u4E3A\u3002
# ============================================================================

# ---------------------------------------------------------------------------
# 1. \u8FD0\u884C\u5165\u53E3\uFF08\u5BA2\u6237\u7AEF\u5168\u5C40\u884C\u4E3A\uFF0C\u901A\u5E38\u4E0D\u9700\u8981\u6539\uFF09
# ---------------------------------------------------------------------------
mixed-port: 7890
allow-lan: false
mode: rule
log-level: info
ipv6: false
# \u964D\u4F4E\u5EF6\u8FDF\u6D4B\u91CF\u8BEF\u5DEE\uFF1A\u7EDF\u4E00\u7528\u540C\u4E00\u6B21\u63E1\u624B\u7ED3\u679C\uFF0C\u907F\u514D urltest \u6296\u52A8
unified-delay: true
tcp-concurrent: true
find-process-mode: "off"
# TLS \u6307\u7EB9\uFF1A\u5168\u5C40\u5B57\u6BB5 global-client-fingerprint \u5DF2\u88AB\u5B98\u65B9\u5F03\u7528\uFF0C
# \u9700\u8981\u6307\u7EB9\u4F2A\u88C5\u8BF7\u5728\u8282\u70B9\u5185\u7528 client-fingerprint \u8BBE\u7F6E\uFF08\u672C\u6A21\u677F\u4E0D\u6CE8\u5165\uFF09
# \u4EC5\u76D1\u542C\u672C\u673A\uFF0C\u907F\u514D\u628A\u63A7\u5236\u7AEF\u53E3\u66B4\u9732\u5230\u5C40\u57DF\u7F51
external-controller: 127.0.0.1:9090
# \u9700\u8981\u8FDC\u7A0B\u7BA1\u7406\u9762\u677F\u65F6\u53D6\u6D88\u4E0B\u4E00\u884C\u6CE8\u91CA\uFF0C\u5E76\u6362\u6210\u81EA\u5DF1\u7684\u5F3A\u968F\u673A\u53E3\u4EE4
# secret: "CHANGE_ME_TO_A_LONG_RANDOM_SECRET"

profile:
  # \u4E0D\u8BB0\u4F4F\u624B\u9009\u8282\u70B9\uFF1A\u907F\u514D\u4E0A\u6B21\u8BEF\u9009\u300C\u4F4F\u5B85\u843D\u5730\u300D\u540E\u5237\u65B0\u8BA2\u9605\u4ECD\u5168\u5C40\u8D70 VPN Gate \u4E24\u8DF3\uFF1B\u6BCF\u6B21\u52A0\u8F7D\u56DE\u5230\u9ED8\u8BA4\u9996\u9879
  store-selected: false
  # \u8BB0\u4F4F fake-ip \u6620\u5C04\uFF0C\u51CF\u5C11\u91CD\u542F\u540E DNS \u6296\u52A8
  store-fake-ip: true

# ---------------------------------------------------------------------------
# 2. geodata\uFF08GEOIP \u89C4\u5219\u4E0E geosite: \u7B56\u7565\u4F9D\u8D56\uFF0C\u5FC5\u987B\u6709\uFF09
# ---------------------------------------------------------------------------
geox-url:
  geoip: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@release/geoip.dat"
  geosite: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@release/geosite.dat"
  mmdb: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@release/country.mmdb"
geo-auto-update: true
geo-update-interval: 24

# ---------------------------------------------------------------------------
# 3. DNS\uFF08fake-ip + \u56FD\u5185 DoH \u89E3\u6790\uFF0C\u5E76\u6309 geosite \u5206\u6D41\u56FD\u5185\u5916\u57DF\u540D\uFF09
# ---------------------------------------------------------------------------
dns:
  enable: true
  # DNS \u67E5\u8BE2\u4E5F\u6309\u89C4\u5219\u51FA\u7AD9\uFF1A\u56FD\u5185\u57DF\u540D\u7528\u56FD\u5185 DoH \u76F4\u8FDE\uFF0C\u56FD\u5916 DoH \u7ECF\u4EE3\u7406\u53D1\u51FA\uFF0C\u907F\u514D\u76F4\u8FDE\u8D85\u65F6
  respect-rules: true
  # \u76F4\u8FDE\u57DF\u540D\uFF08\u89C4\u5219\u547D\u4E2D DIRECT\uFF09\u4E13\u7528 DNS\uFF0C\u660E\u786E\u4F7F\u7528\u56FD\u5185 DoH
  direct-nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  ipv6: false
  # \u53EA\u76D1\u542C\u672C\u673A\uFF1B\u9700\u8981\u7ED9\u5C40\u57DF\u7F51\u5176\u5B83\u8BBE\u5907\u63D0\u4F9B DNS\uFF08\u5982\u8DEF\u7531\u5668\u573A\u666F\uFF09\u65F6\u518D\u6539\u4E3A 0.0.0.0:1053
  # \uFF08TUN \u573A\u666F\u7531 dns-hijack \u5728\u8FDB\u7A0B\u5185\u5904\u7406\uFF0C\u4E0D\u4F9D\u8D56\u8BE5\u7AEF\u53E3\u5BF9\u5916\u53EF\u8FBE\uFF09
  listen: 127.0.0.1:1053
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  # \u8FD9\u4E9B\u57DF\u540D\u4E0D\u80FD\u8D70 fake-ip\uFF1A\u5C40\u57DF\u7F51\u3001NTP\u3001STUN\u3001\u817E\u8BAF\u767B\u5F55\u6001\u6821\u9A8C
  fake-ip-filter:
    - "+.lan"
    - "+.local"
    - "+.localhost"
    - "localhost.ptlogin2.qq.com"
    - "+.ntp.org"
    - "time.*.com"
    - "+.stun.*"
  # \u5F15\u5BFC DNS \u53EA\u80FD\u662F\u7EAF IP\uFF0C\u4E0D\u80FD\u586B DoH \u57DF\u540D\uFF08\u9E21\u751F\u86CB\u95EE\u9898\uFF09
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  # \u4E1A\u52A1 DNS\uFF1A\u56FD\u5185 DoH\uFF0C\u65E0\u4EE3\u7406\u65F6\u4E5F\u80FD\u76F4\u8FDE\u89E3\u6790
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  # \u89E3\u6790\u4EE3\u7406\u8282\u70B9\u57DF\u540D\u65F6\u7528\u56FD\u5185 DNS\uFF0C\u907F\u514D\u8282\u70B9\u57DF\u540D\u8D70\u4EE3\u7406\u9020\u6210\u6B7B\u9501
  proxy-server-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  # \u6309 geosite \u5206\u6D41\uFF1A\u56FD\u5185\u57DF\u540D\u7528\u56FD\u5185 DoH\uFF0C\u6D77\u5916\u57DF\u540D\u7528\u6D77\u5916 DoH\uFF08\u907F\u514D\u89E3\u6790\u88AB\u6C61\u67D3\uFF09
  nameserver-policy:
    "geosite:cn":
      - https://dns.alidns.com/dns-query
      - https://doh.pub/dns-query
    "geosite:geolocation-!cn":
      - https://cloudflare-dns.com/dns-query
      - https://dns.google/dns-query

# ---------------------------------------------------------------------------
# 4. TUN\uFF08\u9ED8\u8BA4\u5173\u95ED\uFF1B\u5BA2\u6237\u7AEF\u9700\u8981\u5168\u5C40\u63A5\u7BA1\u6D41\u91CF\u65F6\u6539\u4E3A true\uFF09
# ---------------------------------------------------------------------------
tun:
  enable: false
  stack: mixed
  # \u7F51\u5361\u540D\uFF1A\u4E0D\u586B\u7531\u5185\u6838\u6309\u5E73\u53F0\u81EA\u52A8\u53D6\u540D\uFF08macOS \u53EA\u63A5\u53D7 utun* \u524D\u7F00\uFF0C\u6307\u5B9A\u522B\u7684\u540D\u5B57\u4F1A\u542F\u52A8\u5931\u8D25\uFF09
  # device: mihomo
  auto-route: true
  auto-detect-interface: true
  dns-hijack:
    - "any:53"
    - "tcp://any:53"
  # \u9700\u8981\u5F3A\u5236\u63A5\u7BA1\uFF08\u542B\u7CFB\u7EDF\u7EA7\u5E94\u7528\uFF09\u65F6\u53D6\u6D88\u6CE8\u91CA
  # strict-route: true

# ---------------------------------------------------------------------------
# 5. sniffer\uFF08\u4ECE TLS/HTTP \u63E1\u624B\u8FD8\u539F\u771F\u5B9E\u57DF\u540D\uFF0C\u63D0\u5347\u89C4\u5219\u547D\u4E2D\u7387\uFF09
# ---------------------------------------------------------------------------
sniffer:
  enable: true
  force-dns-mapping: true
  parse-pure-ip: true
  override-destination: false
  sniff:
    HTTP:
      ports: [80, 8080-8880]
    TLS:
      ports: [443, 8443]
    QUIC:
      ports: [443, 8443]
  # \u8FD9\u4E9B\u57DF\u540D\u7684\u6D41\u91CF\u4E0D\u505A\u55C5\u63A2\uFF08\u8BBE\u5907\u4E91\u3001\u82F9\u679C\u63A8\u9001\uFF09
  skip-domain:
    - "Mijia Cloud"
    - "+.push.apple.com"

# ---------------------------------------------------------------------------
# 6. proxies\uFF08\u5360\u4F4D\u7B26\uFF1A\u751F\u6210\u65F6\u6574\u884C\u66FF\u6362\u4E3A\u8282\u70B9\u5217\u8868\uFF0C\u6BCF\u9879 2 \u7A7A\u683C\u7F29\u8FDB + "- " \u5F00\u5934\uFF09
#    __VPNGATE_PROXIES__ \u884C = VPN Gate OpenVPN \u843D\u5730\u8282\u70B9\uFF08\u65E0\u53EF\u7528\u8282\u70B9\u65F6\u6574\u884C\u5220\u9664\uFF09
# ---------------------------------------------------------------------------
proxies:
  __PROXIES__
  __VPNGATE_PROXIES__

# ---------------------------------------------------------------------------
# 7. proxy-groups\uFF08\u5206\u7EC4\u540D\u88AB rules \u4E0E\u751F\u6210\u5668\u5F15\u7528\uFF0C\u6539\u540D\u9700\u540C\u6B65\u6539 rules\uFF09
#    \u{1F680} \u8282\u70B9\u9009\u62E9\uFF08\u624B\u9009\uFF09\u2192 \u26A1 \u81EA\u52A8\u9009\u62E9\uFF08\u6D4B\u901F\uFF09\uFF1B\u4E24\u8005\u5747\u5F15\u7528\u5168\u90E8 WARP \u8282\u70B9\uFF0C\u8282\u70B9\u540D\u81EA\u5E26\u534F\u8BAE / \u5E8F\u53F7\uFF0C\u4FBF\u4E8E\u624B\u9009\u4E0E\u6392\u969C
#    \u{1F3E0} \u843D\u5730\u9009\u62E9\uFF08\u9ED8\u8BA4\u9996\u9879\u300C\u{1F680} \u8282\u70B9\u9009\u62E9\u300D= \u4E0D\u5957\u843D\u5730\uFF09\u2192 \u{1F680} \u8282\u70B9\u9009\u62E9\uFF08\u6CBF\u7528\u5176\u7ED3\u679C\uFF09/ \u67D0\u4E2A\u843D\u5730\u8282\u70B9\uFF08\u94FE\u5F0F\u51FA\u53E3\uFF09
#    \u7EC4\u540D\u4EE5 emoji \u5F00\u5934\u4FBF\u4E8E\u4E00\u773C\u533A\u5206\u7528\u9014\uFF1B\u7EC4\u540D\u542B emoji \u4E0E\u7A7A\u683C\uFF0C\u5FC5\u987B\u53CC\u5F15\u53F7\uFF08JSON.stringify \u98CE\u683C\uFF09\u3002
# ---------------------------------------------------------------------------
proxy-groups:
  # \u4E3B\u9009\u62E9\u5668\uFF1A\u9ED8\u8BA4\u8DDF\u968F\u300C\u26A1 \u81EA\u52A8\u9009\u62E9\u300D\uFF0C\u4E5F\u53EF\u624B\u9009\u5177\u4F53\u8282\u70B9\u6216 DIRECT
  - name: "\u{1F680} \u8282\u70B9\u9009\u62E9"
    type: select
    proxies: ["\u26A1 \u81EA\u52A8\u9009\u62E9", __NODE_NAMES__, DIRECT]
  # \u5EF6\u8FDF\u81EA\u52A8\u6D4B\u901F\uFF1A\u5168\u90E8\u8282\u70B9\u91CC\u6311\u5F53\u524D\u6700\u5FEB\u7684
  - name: "\u26A1 \u81EA\u52A8\u9009\u62E9"
    type: url-test
    url: "https://www.gstatic.com/generate_204"
    interval: 600
    tolerance: 50
    lazy: true
    proxies: [__NODE_NAMES__]
  # \u4F4F\u5B85\u843D\u5730\u51FA\u53E3\uFF1A\u9ED8\u8BA4\u9996\u9879\uFF080 \u53F7\uFF09\u56FA\u5B9A\u300C\u{1F680} \u8282\u70B9\u9009\u62E9\u300D= \u4E0D\u8FFD\u52A0\u843D\u5730\uFF08\u6CBF\u7528 \u{1F680} \u8282\u70B9\u9009\u62E9 \u7684\u7ED3\u679C\uFF0C\u4FDD\u6301\u539F\u884C\u4E3A\uFF09\uFF1B
  # \u5176\u4F59\u6210\u5458\u6309\u300C\u56FD\u5BB6\u4EE3\u7801\u5347\u5E8F \u2192 \u4F4F\u5B85\u4F18\u5148\u4E8E\u673A\u623F \u2192 \u5E8F\u53F7\u6570\u503C\u5347\u5E8F\u300D\u6392\u5E8F\u540E\u518D\u6DFB\u52A0\uFF08\u907F\u514D\u591A\u56FD\u8282\u70B9\u4EA4\u9519\uFF09\uFF1B
  # \u9009\u4E2D\u4EFB\u4E00\u843D\u5730\u8282\u70B9\u5373\u94FE\u5F0F\uFF1A\u{1F680} \u8282\u70B9\u9009\u62E9\uFF08WARP \u8F7D\u4F53\uFF0C\u89C1\u8282\u70B9\u5757\u7684 dialer-proxy\uFF09\u2192 VPN Gate OpenVPN \u51FA\u53E3
  # \u6CE8\u610F\uFF1Amihomo \u7684 openvpn \u51FA\u7AD9\u53EA\u652F\u6301 TCP\uFF0CVPN Gate \u4FA7\u4E5F\u53EA\u53D1 IPv4\uFF08\u8282\u70B9\u5757\u91CC udp: true \u4EC5\u4E3A\u5185\u6838 outbound \u5BA3\u544A\uFF09
  - name: "\u{1F3E0} \u843D\u5730\u9009\u62E9"
    type: select
    proxies: __LANDING_PROXIES__
  # \u5E7F\u544A\u89C4\u5219\u5F00\u5173\uFF1A\u9ED8\u8BA4 REJECT\uFF1B\u82E5\u53D1\u73B0\u67D0\u4E2A\u7AD9\u70B9\u88AB\u5E7F\u544A\u89C4\u5219\u8BEF\u6740\uFF0C\u53EF\u5728\u5BA2\u6237\u7AEF\u5207\u5230 DIRECT \u4E34\u65F6\u653E\u884C
  - name: "\u{1F6D1} \u5E7F\u544A\u62E6\u622A"
    type: select
    proxies: [REJECT, DIRECT]

# ---------------------------------------------------------------------------
# 8. rule-providers\uFF08\u89C4\u5219\u96C6\u5728\u7EBF\u62C9\u53D6 + \u672C\u5730\u7F13\u5B58\uFF0C\u65E0\u9700\u5185\u7F6E\u5927\u6587\u4EF6\uFF09
#    \u955C\u50CF\u5207\u6362\uFF1A\u628A\u4E0B\u65B9 URL \u4E2D\u7684
#      https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/
#    \u6574\u4F53\u66FF\u6362\u4E3A
#      https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/
#    \u5373\u4ECE jsDelivr \u6362\u56DE GitHub \u76F4\u8FDE\uFF08\u4E24\u6761\u94FE\u8DEF\u5747\u5DF2\u5B9E\u6D4B\u53EF\u7528\uFF09\u3002
#    \u89C4\u5219\u96C6\u7EDF\u4E00\u7ECF\u300C\u{1F680} \u8282\u70B9\u9009\u62E9\u300D\u4E0B\u8F7D\uFF1A\u5B9E\u6D4B\u672C\u673A\u76F4\u8FDE jsDelivr \u53EF\u80FD\u88AB\u91CD\u7F6E\uFF08connection reset\uFF09\uFF0C
#    \u8D70\u4EE3\u7406\u53EF\u7A33\u5B9A\u62FF\u5230\uFF1B\u82E5\u5BA2\u6237\u7AEF\u542F\u52A8\u65F6\u6682\u65E0\u53EF\u7528\u8282\u70B9\uFF0C\u89C4\u5219\u96C6\u4F1A\u7B49\u8282\u70B9\u53EF\u7528\u540E\u91CD\u8BD5\u62C9\u53D6\u3002
# ---------------------------------------------------------------------------
rule-providers:
  # \u5185\u7F51 / RFC1918 \u7F51\u6BB5\uFF08CIDR \u5217\u8868\uFF0C\u907F\u514D\u5C40\u57DF\u7F51\u6D41\u91CF\u88AB MATCH \u4E22\u8FDB\u4EE3\u7406\uFF09
  lan-ip:
    type: http
    behavior: ipcidr
    format: yaml
    interval: 86400
    proxy: "\u{1F680} \u8282\u70B9\u9009\u62E9"
    path: ./ruleset/lan-ip.yaml
    url: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geoip/private.yaml"
  private:
    type: http
    behavior: domain
    format: yaml
    interval: 86400
    proxy: "\u{1F680} \u8282\u70B9\u9009\u62E9"
    path: ./ruleset/private.yaml
    url: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/private.yaml"
  ads:
    type: http
    behavior: domain
    format: yaml
    interval: 86400
    proxy: "\u{1F680} \u8282\u70B9\u9009\u62E9"
    path: ./ruleset/ads.yaml
    url: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/category-ads-all.yaml"
  cn-domain:
    type: http
    behavior: domain
    format: yaml
    interval: 86400
    proxy: "\u{1F680} \u8282\u70B9\u9009\u62E9"
    path: ./ruleset/cn-domain.yaml
    url: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/cn.yaml"
  cn-ip:
    type: http
    behavior: ipcidr
    format: yaml
    interval: 86400
    proxy: "\u{1F680} \u8282\u70B9\u9009\u62E9"
    path: ./ruleset/cn-ip.yaml
    url: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geoip/cn.yaml"
  proxy-domain:
    type: http
    behavior: domain
    format: yaml
    interval: 86400
    proxy: "\u{1F680} \u8282\u70B9\u9009\u62E9"
    path: ./ruleset/proxy-domain.yaml
    url: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/geolocation-!cn.yaml"

# ---------------------------------------------------------------------------
# 9. rules\uFF08\u81EA\u4E0A\u800C\u4E0B\u9996\u6B21\u547D\u4E2D\u5373\u751F\u6548\uFF0C\u987A\u5E8F\u4E0D\u53EF\u53D8\uFF09
#    RULE-SET \u91CC\u7684 name \u5FC5\u987B\u4E0E\u4E0A\u65B9 rule-providers \u7684 key \u9010\u5B57\u4E00\u81F4\uFF1B
#    target \u5FC5\u987B\u662F\u5DF2\u5B58\u5728\u7684\u5206\u7EC4\u540D\uFF0C\u6216\u5185\u7F6E\u7B56\u7565 DIRECT / REJECT\u3002
# ---------------------------------------------------------------------------
rules:
  # \u5185\u7F51 / RFC1918 \u7F51\u6BB5\u76F4\u8FDE\uFF0C\u5FC5\u987B\u5728\u6700\u524D
  - RULE-SET,lan-ip,DIRECT,no-resolve
  # \u5C40\u57DF\u7F51 / \u79C1\u6709\u57DF\u540D\u76F4\u8FDE
  - RULE-SET,private,DIRECT
  # \u5E7F\u544A\u62E6\u622A
  - RULE-SET,ads,\u{1F6D1} \u5E7F\u544A\u62E6\u622A
  # \u56FD\u5185\u57DF\u540D\u76F4\u8FDE
  - RULE-SET,cn-domain,DIRECT
  # \u56FD\u5185 IP \u76F4\u8FDE\uFF08no-resolve\uFF1A\u4E0D\u89E6\u53D1\u989D\u5916 DNS \u89E3\u6790\uFF09
  - RULE-SET,cn-ip,DIRECT,no-resolve
  # \u5883\u5916\u57DF\u540D\u8D70\u4EE3\u7406\uFF08\u5148\u7ECF\u300C\u{1F3E0} \u843D\u5730\u9009\u62E9\u300D\uFF1A\u9ED8\u8BA4\u9996\u9879 \u{1F680} \u8282\u70B9\u9009\u62E9 = \u4E0D\u5957\u843D\u5730\uFF09
  - RULE-SET,proxy-domain,\u{1F3E0} \u843D\u5730\u9009\u62E9
  # geodata \u515C\u5E95\uFF1A\u56FD\u5185 IP \u4ECD\u76F4\u8FDE
  - GEOIP,CN,DIRECT,no-resolve
  # \u5176\u4F59\u5168\u90E8\u8D70\u4EE3\u7406\uFF08\u7ECF\u300C\u{1F3E0} \u843D\u5730\u9009\u62E9\u300D\u51FA\u7F51\uFF09
  - MATCH,\u{1F3E0} \u843D\u5730\u9009\u62E9

`;
var withMask = /* @__PURE__ */ __name((addr, mask) => !addr ? "" : addr.includes("/") ? addr : addr + mask, "withMask");
function yamlEndpointHost(ip) {
  const host = normalizeEndpointHost(ip);
  if (!host.includes(":")) return host;
  if (host.startsWith(":") || host.endsWith(":") || /^\d+(?::\d+)+$/.test(host)) {
    return JSON.stringify(host);
  }
  return host;
}
__name(yamlEndpointHost, "yamlEndpointHost");
function normalizePort(value) {
  if (typeof value !== "number" && typeof value !== "string") return 0;
  const text2 = String(value).trim();
  if (!/^\d{1,5}$/.test(text2)) return 0;
  const port = Number(text2);
  if (port < PORT_MIN || port > PORT_MAX) return 0;
  return port;
}
__name(normalizePort, "normalizePort");
function parseEndpoint(endpoint, defaultPort, fallback) {
  let ip = "";
  let portRaw;
  if (typeof endpoint === "string") {
    const text2 = endpoint.trim();
    if (text2) {
      const bracketed = /^\[([^\]]+)\](?::([^:]*))?$/.exec(text2);
      if (bracketed) {
        ip = bracketed[1].trim();
        portRaw = bracketed[2];
      } else {
        const first = text2.indexOf(":");
        const last = text2.lastIndexOf(":");
        if (first === -1) {
          ip = text2;
        } else if (first === last) {
          ip = text2.slice(0, first).trim();
          portRaw = text2.slice(first + 1).trim();
        } else {
          ip = text2;
        }
      }
    }
  } else if (endpoint && typeof endpoint === "object") {
    ip = typeof endpoint.ip === "string" ? endpoint.ip.trim() : "";
    portRaw = endpoint.port;
  }
  const port = normalizePort(portRaw) || normalizePort(defaultPort) || fallback.port;
  if (!ip || /\s/.test(ip)) return { ip: fallback.ip, port };
  return { ip, port };
}
__name(parseEndpoint, "parseEndpoint");
function explicitPortOf(entry) {
  if (typeof entry === "string") {
    const text2 = entry.trim();
    if (!text2) return 0;
    const bracketed = /^\[([^\]]+)\](?::([^:]*))?$/.exec(text2);
    if (bracketed) return normalizePort(bracketed[2]);
    const first = text2.indexOf(":");
    const last = text2.lastIndexOf(":");
    if (first === -1 || first !== last || first <= 0) return 0;
    return normalizePort(text2.slice(first + 1));
  }
  if (entry && typeof entry === "object") return normalizePort(entry.port);
  return 0;
}
__name(explicitPortOf, "explicitPortOf");
function defaultEndpoint(protocol, masque) {
  if (protocol === PROTOCOL_AWG) return { ip: AWG_DEFAULT_IP, port: AWG_DEFAULT_PORT };
  return {
    ip: masque && masque.serverV4 || MASQUE_DEFAULT_IP,
    port: normalizePort(CFG.masquePort) || MASQUE_DEFAULT_PORT
  };
}
__name(defaultEndpoint, "defaultEndpoint");
function isPlainObject(value) {
  return !!value && typeof value === "object" && !Array.isArray(value);
}
__name(isPlainObject, "isPlainObject");
function normalizeIpv6s(value) {
  return Array.isArray(value) && value.length > 0 ? value.slice() : null;
}
__name(normalizeIpv6s, "normalizeIpv6s");
function pickRemoteEndpoints(data) {
  if (!isPlainObject(data)) return null;
  const picked = {};
  let count = 0;
  for (const key of Object.keys(data)) {
    if (!IPS_JSON_KEY_RE.test(key)) continue;
    const block = data[key];
    if (!isPlainObject(block)) continue;
    if (!Array.isArray(block.ips) || block.ips.length === 0) continue;
    if (!Array.isArray(block.ports) || block.ports.length === 0) continue;
    const item = { ips: block.ips.slice() };
    const ipv6s = normalizeIpv6s(block.ipv6s);
    if (ipv6s) item.ipv6s = ipv6s;
    item.ports = block.ports.slice();
    picked[key] = item;
    count += 1;
  }
  return count ? picked : null;
}
__name(pickRemoteEndpoints, "pickRemoteEndpoints");
async function fetchRemoteEndpoints(env, ua = "") {
  const headers = {};
  if (typeof ua === "string" && ua) headers["User-Agent"] = ua;
  const controller = new AbortController();
  const timer = setTimeout(() => {
    try {
      controller.abort();
    } catch {
    }
  }, IPS_JSON_TIMEOUT_MS);
  try {
    const res = await fetch(`${rawBase(env)}/${IPS_JSON_FILE}`, {
      method: "GET",
      headers,
      signal: controller.signal
    });
    if (!res || !res.ok) return null;
    const data = await res.json();
    return pickRemoteEndpoints(data);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
__name(fetchRemoteEndpoints, "fetchRemoteEndpoints");
async function readCustomEndpoints(env) {
  if (!env || !env.KV) return null;
  const raw = await kvJson(env, KV_CUSTOM_ENDPOINTS);
  if (!raw) return null;
  return pickRemoteEndpoints(raw);
}
__name(readCustomEndpoints, "readCustomEndpoints");
async function isVpnGateLandingEnabled(env) {
  if (!env || !env.KV) return true;
  const raw = await kvJson(env, KV_LANDING_SETTING);
  if (raw && typeof raw === "object" && raw.enabled === false) return false;
  return true;
}
__name(isVpnGateLandingEnabled, "isVpnGateLandingEnabled");
function sanitizePinnedLandingNodes(input) {
  if (!Array.isArray(input) || input.length === 0 || input.length > PINNED_LANDING_MAX) return null;
  const out = [];
  const seenName = /* @__PURE__ */ new Set();
  const seenHost = /* @__PURE__ */ new Set();
  for (const raw of input) {
    if (!isPlainObject(raw)) return null;
    const name = typeof raw.name === "string" ? raw.name.trim() : "";
    const host = typeof raw.host === "string" ? raw.host.trim() : "";
    const port = Number(raw.port);
    if (!name || name.length > 80 || /[\u0000-\u001f\u007f]/.test(name)) return null;
    if (!host || host.length > 253 || /[\s\u0000-\u001f]/.test(host)) return null;
    if (!Number.isInteger(port) || port < 1 || port > 65535) return null;
    const key = `${host.toLowerCase()}|${port}`;
    if (seenName.has(name) || seenHost.has(key)) return null;
    seenName.add(name);
    seenHost.add(key);
    const ca = typeof raw.ca === "string" ? raw.ca : "";
    const cert = typeof raw.cert === "string" ? raw.cert : "";
    const keyPem = typeof raw.key === "string" ? raw.key : "";
    if (!ca.trim() || !cert.trim() || !keyPem.trim()) return null;
    if (ca.length > 16384 || cert.length > 16384 || keyPem.length > 16384) return null;
    const node = {
      name,
      host,
      port,
      proto: "tcp",
      dev: typeof raw.dev === "string" && raw.dev ? raw.dev.slice(0, 16) : "tun",
      ca,
      cert,
      key: keyPem,
      classRank: raw.classRank === 1 ? 1 : 0,
      countryShort: typeof raw.countryShort === "string" ? raw.countryShort.slice(0, 8) : "",
      countryLong: typeof raw.countryLong === "string" ? raw.countryLong.slice(0, 80) : "",
      hostName: typeof raw.hostName === "string" ? raw.hostName.slice(0, 80) : ""
    };
    for (const field of ["cipher", "auth", "keyDirection", "compLzo"]) {
      if (typeof raw[field] === "string" && raw[field]) node[field] = raw[field].slice(0, 64);
    }
    const tlsKind = typeof raw.tlsKind === "string" ? raw.tlsKind : "";
    if (tlsKind && PINNED_LANDING_TLS_KINDS.has(tlsKind) && typeof raw.tlsValue === "string" && raw.tlsValue) {
      node.tlsKind = tlsKind;
      node.tlsValue = raw.tlsValue;
    }
    if (Array.isArray(raw.dataCiphers)) {
      node.dataCiphers = raw.dataCiphers.filter((c) => typeof c === "string" && c).map((c) => c.slice(0, 64)).slice(0, 8);
    }
    for (const field of ["ping", "pingRestart"]) {
      if (Number.isInteger(raw[field]) && raw[field] > 0) node[field] = raw[field];
    }
    for (const field of ["score", "speed", "pingMs"]) {
      if (Number.isFinite(raw[field])) node[field] = raw[field];
    }
    out.push(node);
  }
  if (JSON.stringify(out).length > PINNED_LANDING_MAX_BYTES) return null;
  return out;
}
__name(sanitizePinnedLandingNodes, "sanitizePinnedLandingNodes");
async function readPinnedLandingNodes(env) {
  if (!env || !env.KV) return null;
  const raw = await kvJson(env, KV_PINNED_LANDING);
  if (!raw) return null;
  return sanitizePinnedLandingNodes(raw);
}
__name(readPinnedLandingNodes, "readPinnedLandingNodes");
async function resolveEndpoints(env, ua = "") {
  const base = isPlainObject(CFG.endpoints) ? CFG.endpoints : {};
  const custom = await readCustomEndpoints(env);
  if (custom) {
    const merged2 = { ...base, ...custom };
    const hasOwn2 = /* @__PURE__ */ __name((obj, key) => Object.prototype.hasOwnProperty.call(obj, key), "hasOwn");
    if (hasOwn2(custom, MASQUE_ENDPOINT_KEY)) {
      for (const protocol of [PROTOCOL_H2, PROTOCOL_H3]) {
        if (!hasOwn2(custom, protocol)) delete merged2[protocol];
      }
    }
    return merged2;
  }
  const remote = await fetchRemoteEndpoints(env, ua);
  const merged = { ...base, ...remote || {} };
  const hasOwn = /* @__PURE__ */ __name((obj, key) => Object.prototype.hasOwnProperty.call(obj, key), "hasOwn");
  if (remote && hasOwn(remote, MASQUE_ENDPOINT_KEY)) {
    for (const protocol of [PROTOCOL_H2, PROTOCOL_H3]) {
      if (!hasOwn(remote, protocol)) delete merged[protocol];
    }
  }
  return merged;
}
__name(resolveEndpoints, "resolveEndpoints");
function endpointConfig(protocol, endpoints = CFG.endpoints) {
  const all = isPlainObject(endpoints) ? endpoints : {};
  const own = all[protocol];
  if (isPlainObject(own)) return own;
  if (protocol === PROTOCOL_AWG) return null;
  const shared = all[MASQUE_ENDPOINT_KEY];
  return isPlainObject(shared) ? shared : null;
}
__name(endpointConfig, "endpointConfig");
function parseIpv4(text2) {
  if (typeof text2 !== "string") return null;
  const parts = text2.split(".");
  if (parts.length !== IPV4_OCTET_COUNT) return null;
  let value = 0;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    const octet = Number(part);
    if (octet > IPV4_OCTET_MAX) return null;
    value = value * 256 + octet;
  }
  return value >>> 0;
}
__name(parseIpv4, "parseIpv4");
function formatIpv4(value) {
  const n = value >>> 0;
  return [n >>> 24, n >>> 16 & 255, n >>> 8 & 255, n & 255].join(".");
}
__name(formatIpv4, "formatIpv4");
function randomUint32Below(size) {
  const span = Math.floor(Number(size));
  if (!(span > 1)) return 0;
  const limit = Math.floor(UINT32_SPACE / span) * span;
  const buf = new Uint32Array(1);
  for (; ; ) {
    crypto.getRandomValues(buf);
    const r = buf[0];
    if (r < limit) return r % span;
  }
}
__name(randomUint32Below, "randomUint32Below");
function randomIpFromCidr(text2) {
  if (typeof text2 !== "string") return null;
  const match = /^([^/\s]+)\/(\d{1,2})$/.exec(text2.trim());
  if (!match) return null;
  const base = parseIpv4(match[1]);
  if (base === null) return null;
  const prefix = Number(match[2]);
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > IPV4_PREFIX_MAX) return null;
  const hostBits = IPV4_PREFIX_MAX - prefix;
  const size = Math.pow(2, hostBits);
  const hostMask = size - 1;
  const network = (base & ~hostMask) >>> 0;
  const usableStart = prefix <= 30 ? 1 : 0;
  const usableCount = prefix <= 30 ? size - 2 : size;
  if (usableCount <= 0) return null;
  const offset = usableStart + randomUint32Below(usableCount);
  return formatIpv4(network + offset >>> 0);
}
__name(randomIpFromCidr, "randomIpFromCidr");
function parseIpv6BigInt(text2) {
  if (typeof text2 !== "string") return null;
  let s = text2.trim().toLowerCase();
  if (s.startsWith("[") && s.endsWith("]")) s = s.slice(1, -1);
  if (!s || /\s/.test(s) || s.includes("%")) return null;
  if (s.includes(".")) {
    const lastColon = s.lastIndexOf(":");
    if (lastColon < 0) return null;
    if (s.slice(0, lastColon).includes(".")) return null;
    if (!s.slice(lastColon + 1).includes(".")) return null;
  }
  const parsePart = /* @__PURE__ */ __name((part) => {
    if (part === "") return [];
    const segs = part.split(":");
    const out = [];
    for (let i = 0; i < segs.length; i += 1) {
      const seg = segs[i];
      if (!seg) return null;
      if (seg.includes(".")) {
        if (i !== segs.length - 1) return null;
        const v4 = parseIpv4(seg);
        if (v4 === null) return null;
        if (seg.split(".").some((p) => p.length > 1 && p.startsWith("0"))) return null;
        out.push(v4 >>> 16 & 65535, v4 & 65535);
      } else {
        if (!/^[0-9a-f]{1,4}$/.test(seg)) return null;
        out.push(parseInt(seg, 16));
      }
    }
    return out;
  }, "parsePart");
  const halves = s.split("::");
  let groups;
  if (halves.length > 2) return null;
  if (halves.length === 2) {
    const left = parsePart(halves[0]);
    const right = parsePart(halves[1]);
    if (!left || !right) return null;
    const missing = 8 - (left.length + right.length);
    if (missing < 1) return null;
    groups = [...left, ...new Array(missing).fill(0), ...right];
  } else {
    const all = parsePart(s);
    if (!all || all.length !== 8) return null;
    groups = all;
  }
  let value = 0n;
  for (const g of groups) value = value << 16n | BigInt(g);
  return value;
}
__name(parseIpv6BigInt, "parseIpv6BigInt");
function formatIpv6(value) {
  let n = BigInt(value) & (1n << 128n) - 1n;
  const groups = new Array(8);
  for (let i = 7; i >= 0; i -= 1) {
    groups[i] = Number(n & 0xffffn);
    n >>= 16n;
  }
  let bestStart = -1;
  let bestLen = 0;
  for (let i = 0; i < 8; ) {
    if (groups[i] !== 0) {
      i += 1;
      continue;
    }
    let j = i;
    while (j < 8 && groups[j] === 0) j += 1;
    if (j - i > bestLen) {
      bestStart = i;
      bestLen = j - i;
    }
    i = j;
  }
  if (bestLen < 2) return groups.map((g) => g.toString(16)).join(":");
  const left = groups.slice(0, bestStart).map((g) => g.toString(16)).join(":");
  const right = groups.slice(bestStart + bestLen).map((g) => g.toString(16)).join(":");
  return `${left}::${right}`;
}
__name(formatIpv6, "formatIpv6");
function isIpv6Address(text2) {
  if (typeof text2 !== "string") return false;
  const s = text2.trim();
  if (!s || !s.includes(":")) return false;
  return parseIpv6BigInt(s) !== null;
}
__name(isIpv6Address, "isIpv6Address");
function normalizeEndpointHost(ip) {
  const value = isIpv6Address(ip) ? parseIpv6BigInt(ip) : null;
  return value === null ? String(ip) : formatIpv6(value);
}
__name(normalizeEndpointHost, "normalizeEndpointHost");
function randomIpv6FromCidr(text2) {
  if (typeof text2 !== "string") return null;
  const match = /^([^/\s]+)\/(\d{1,3})$/.exec(text2.trim());
  if (!match) return null;
  const base = parseIpv6BigInt(match[1]);
  if (base === null) return null;
  const prefix = Number(match[2]);
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 128) return null;
  const hostBits = 128 - prefix;
  if (hostBits === 0) return formatIpv6(base);
  const allOnes = (1n << 128n) - 1n;
  const hostMask = (1n << BigInt(hostBits)) - 1n;
  const network = base & (allOnes ^ hostMask);
  const byteLen = Math.ceil(hostBits / 8);
  const bytes = new Uint8Array(byteLen);
  crypto.getRandomValues(bytes);
  let rand = 0n;
  for (const b of bytes) rand = rand << 8n | BigInt(b);
  rand &= hostMask;
  if (rand === 0n) rand = 1n;
  return formatIpv6(network | rand);
}
__name(randomIpv6FromCidr, "randomIpv6FromCidr");
function expandEndpoints(protocol, masque, endpoints = CFG.endpoints, includeIpv6 = false) {
  const fallback = defaultEndpoint(protocol, masque);
  const config = endpointConfig(protocol, endpoints);
  const rawIps = config && Array.isArray(config.ips) ? config.ips : [];
  const rawPorts = config && Array.isArray(config.ports) ? config.ports : [];
  const list = expandEndpointEntries(rawIps, rawPorts, fallback);
  if (!includeIpv6) return list;
  const ipv6s = config ? normalizeIpv6s(config.ipv6s) : null;
  if (!ipv6s) return list;
  return list.concat(expandEndpointEntries(ipv6s, rawPorts, fallback, { ipv6: true }));
}
__name(expandEndpoints, "expandEndpoints");
function expandEndpointEntries(rawIps, rawPorts, fallback, { ipv6 = false } = {}) {
  const ips = rawIps.length ? rawIps : [fallback.ip];
  const ports = rawPorts.length ? rawPorts : [fallback.port];
  const list = [];
  for (const ip of ips) {
    const presetPort = explicitPortOf(ip);
    const ipOnly = parseEndpoint(ip, fallback.port, fallback).ip;
    let resolvedIp;
    if (ipOnly.includes("/")) {
      resolvedIp = ipv6 ? randomIpv6FromCidr(ipOnly) : randomIpFromCidr(ipOnly);
      if (!resolvedIp) {
        if (ipv6) continue;
        resolvedIp = fallback.ip;
      }
    } else {
      resolvedIp = ipOnly;
      if (ipv6 && !isIpv6Address(resolvedIp)) continue;
    }
    resolvedIp = normalizeEndpointHost(resolvedIp);
    if (presetPort > 0) {
      list.push(parseEndpoint({ ip: resolvedIp, port: presetPort }, fallback.port, fallback));
      continue;
    }
    for (const port of ports) {
      list.push(parseEndpoint({ ip: resolvedIp, port }, fallback.port, fallback));
    }
  }
  return list;
}
__name(expandEndpointEntries, "expandEndpointEntries");
function endpointNodeCount(entry, portCount) {
  return explicitPortOf(entry) > 0 ? 1 : portCount;
}
__name(endpointNodeCount, "endpointNodeCount");
function \u7EDF\u8BA1\u8282\u70B9\u6570(endpoints = CFG.endpoints) {
  const counts = {};
  let total = 0;
  for (const protocol of PROTOCOL_ORDER) {
    const config = endpointConfig(protocol, endpoints);
    const rawIps = config && Array.isArray(config.ips) ? config.ips : [];
    const rawPorts = config && Array.isArray(config.ports) ? config.ports : [];
    const entries = rawIps.length ? rawIps : [null];
    const portCount = rawPorts.length ? rawPorts.length : 1;
    let count = 0;
    for (const entry of entries) count += endpointNodeCount(entry, portCount);
    counts[protocol] = count;
    total += count;
  }
  return { ok: true, ...counts, total };
}
__name(\u7EDF\u8BA1\u8282\u70B9\u6570, "\u7EDF\u8BA1\u8282\u70B9\u6570");
function uniqueNodeName(used, base) {
  if (!used.has(base)) {
    used.add(base);
    return base;
  }
  for (let i = 2; i <= 99; i += 1) {
    const candidate = `${base}-${i}`;
    if (!used.has(candidate)) {
      used.add(candidate);
      return candidate;
    }
  }
  throw new Error(`\u8282\u70B9\u540D\u51B2\u7A81\u8FC7\u591A\uFF0C\u65E0\u6CD5\u4E3A ${base} \u5206\u914D\u552F\u4E00\u540D\u79F0`);
}
__name(uniqueNodeName, "uniqueNodeName");
var AWG_I1_PROFILES = [
  { host: "www.cloudflare.com", ips: ["104.16.123.96", "104.16.124.96"] },
  { host: "www.ifanr.com", ips: ["172.66.132.166", "172.66.140.72"] },
  { host: "www.made-in-china.com", ips: ["104.18.15.186", "104.18.14.186"] },
  { host: "www.shopify.com", ips: ["104.18.42.163", "172.64.145.93"] },
  { host: "www.canva.com", ips: ["104.16.102.112", "104.16.103.112"] },
  { host: "www.udemy.com", ips: ["104.16.142.237", "104.16.143.237"] },
  { host: "www.paypal.com", ips: ["104.18.6.168", "104.18.7.168"] },
  { host: "www.digitalocean.com", ips: ["104.19.174.68", "104.19.173.68"] },
  { host: "www.namecheap.com", ips: ["104.19.251.10", "104.19.250.10"] },
  { host: "www.gitlab.com", ips: ["172.65.251.78"] },
  { host: "www.shein.com", ips: ["104.18.0.237", "104.18.1.237"] }
];
var AWG_I1_TTL = [60, 120, 300, 600, 900, 1800, 3600];
function awgObfsFields(dev, endpoint) {
  const seed = md5(`${dev.privateKey}|${endpoint.ip}|${endpoint.port}|awg-obfs`);
  const pick = /* @__PURE__ */ __name((start, span) => parseInt(seed.slice(start, start + 4), 16) % span, "pick");
  const jc = 4 + pick(0, 3);
  const jmin = 10 + pick(4, 41);
  const jmax = jmin + 20 + pick(8, 81 - jmin);
  const profile = AWG_I1_PROFILES[pick(12, AWG_I1_PROFILES.length)];
  const ip = profile.ips[pick(16, profile.ips.length)].split(".").map(Number);
  const ttl = AWG_I1_TTL[pick(20, AWG_I1_TTL.length)];
  const pkt = [129, 128, 0, 1, 0, 1, 0, 0, 0, 0];
  for (const label of profile.host.split(".")) {
    pkt.push(label.length);
    for (let i = 0; i < label.length; i++) pkt.push(label.charCodeAt(i));
  }
  pkt.push(0, 0, 1, 0, 1);
  pkt.push(192, 12, 0, 1, 0, 1);
  pkt.push(ttl >>> 24 & 255, ttl >>> 16 & 255, ttl >>> 8 & 255, ttl & 255, 0, 4);
  pkt.push(ip[0], ip[1], ip[2], ip[3]);
  const hex = pkt.map((b) => (b & 255).toString(16).padStart(2, "0")).join("");
  return {
    jc,
    jmin,
    jmax,
    s1: 0,
    s2: 0,
    h1: 1,
    h2: 2,
    h3: 3,
    h4: 4,
    i1: `<r 2><b 0x${hex}>`
  };
}
__name(awgObfsFields, "awgObfsFields");
function awgObfsOption(dev, endpoint) {
  const f = awgObfsFields(dev, endpoint);
  return `{jc: ${f.jc}, jmin: ${f.jmin}, jmax: ${f.jmax}, s1: ${f.s1}, s2: ${f.s2}, h1: ${f.h1}, h2: ${f.h2}, h3: ${f.h3}, h4: ${f.h4}, i1: "${f.i1}"}`;
}
__name(awgObfsOption, "awgObfsOption");
function GetAmneziaWG(dev, endpoint, name = PROTOCOL_AWG) {
  assertWgPrivateKey(dev.privateKey);
  const fallback = defaultEndpoint(PROTOCOL_AWG, void 0);
  const target = parseEndpoint(endpoint, fallback.port, fallback);
  const v6 = CFG.enableIpv6 && dev.addressV6 ? `
    ipv6: ${withMask(dev.addressV6, "/128")}` : "";
  const allowed = v6 ? "['0.0.0.0/0', '::/0']" : "['0.0.0.0/0']";
  const reserved = wgReserved(dev).join(", ");
  return `
  - name: ${JSON.stringify(String(name))}
    type: wireguard
    private-key: "${dev.privateKey}"${v6}
    ip: 172.16.0.2
    peers:
      - server: ${yamlEndpointHost(target.ip)}
        port: ${target.port}
        public-key: "${dev.serverPublicKey || WG_SERVER_PUBLIC_KEY}"
        reserved: [${reserved}]
        allowed-ips: ${allowed}
        persistent-keepalive: 25
    amnezia-wg-option: ${awgObfsOption(dev, target)}
    mtu: ${CFG.mtu}
    udp: true
    remote-dns-resolve: true
    dns: [ ${CFG.dns.join(", ")} ]
`;
}
__name(GetAmneziaWG, "GetAmneziaWG");
function masqueNode(dev, endpoint, name, network) {
  if (!dev || !dev.publicKey) throw new Error("MASQUE \u8BBE\u5907\u7F3A\u5C11\u8FB9\u7F18\u516C\u94A5\uFF0C\u65E0\u6CD5 pinning");
  const protocol = network === "h2" ? PROTOCOL_H2 : PROTOCOL_H3;
  const fallback = defaultEndpoint(protocol, dev);
  const target = parseEndpoint(endpoint, fallback.port, fallback);
  const v6 = CFG.enableIpv6 && dev.addressV6 ? `
    ipv6: ${withMask(dev.addressV6, "/128")}` : "";
  return `
  - name: ${JSON.stringify(String(name))}
    type: masque
    server: ${yamlEndpointHost(target.ip)}
    port: ${target.port}${network === "h2" ? "\n    network: h2" : ""}
    uri: ${EDGE_URI}
    sni: ${\u968F\u673ASNI\u57DF\u540D()}
    private-key: "${dev.privateKey}"
    public-key: "${dev.publicKey}"${v6}
    ip: ${withMask(dev.addressV4, "/32")}
    congestion-controller: bbr
    ip-stack:
      mode: auto
    handshake-timeout: 5
    mtu: ${CFG.mtu}
    udp: true
    remote-dns-resolve: true
    dns: [ ${CFG.dns.join(", ")} ]
`;
}
__name(masqueNode, "masqueNode");
function GetMASQUEH3(dev, endpoint, name = PROTOCOL_H3) {
  return masqueNode(dev, endpoint, name, "quic");
}
__name(GetMASQUEH3, "GetMASQUEH3");
function GetMASQUEH2(dev, endpoint, name = PROTOCOL_H2) {
  return masqueNode(dev, endpoint, name, "h2");
}
__name(GetMASQUEH2, "GetMASQUEH2");
function renderProxy(protocol, wg, masque, endpoint, name) {
  if (protocol === PROTOCOL_AWG) return GetAmneziaWG(wg, endpoint, name);
  if (protocol === PROTOCOL_H2) return GetMASQUEH2(masque, endpoint, name);
  return GetMASQUEH3(masque, endpoint, name);
}
__name(renderProxy, "renderProxy");
function \u751F\u6210proxies(wg, masque, endpoints = CFG.endpoints, includeIpv6 = false) {
  const used = /* @__PURE__ */ new Set();
  const nodeNames = [];
  const blocks = [];
  for (const protocol of PROTOCOL_ORDER) {
    expandEndpoints(protocol, masque, endpoints, includeIpv6).forEach((endpoint, index) => {
      const baseName = `${protocol}-${index + 1}`;
      const name = uniqueNodeName(used, baseName);
      nodeNames.push(name);
      blocks.push(renderProxy(protocol, wg, masque, endpoint, name));
    });
  }
  return { proxies: blocks.join(""), nodeNames };
}
__name(\u751F\u6210proxies, "\u751F\u6210proxies");
function renderNodeNames(nodeNames) {
  const names = Array.isArray(nodeNames) ? nodeNames : [];
  return names.map((n) => JSON.stringify(String(n))).join(", ");
}
__name(renderNodeNames, "renderNodeNames");
function vpnGateCountryCodeFromFlag(name) {
  const chars = Array.from(String(name === null || name === void 0 ? "" : name));
  if (chars.length < 2) return "";
  const a = chars[0].codePointAt(0);
  const b = chars[1].codePointAt(0);
  if (a < 127462 || a > 127487 || b < 127462 || b > 127487) return "";
  return String.fromCharCode(65 + (a - 127462), 65 + (b - 127462));
}
__name(vpnGateCountryCodeFromFlag, "vpnGateCountryCodeFromFlag");
var VPNGATE_SORT_RANK_HOME = 0;
var VPNGATE_SORT_RANK_IDC = 1;
function normalizeVpnGateName(name) {
  return name === null || name === void 0 ? "" : String(name);
}
__name(normalizeVpnGateName, "normalizeVpnGateName");
function vpnGateSortKey(name) {
  const text2 = normalizeVpnGateName(name);
  if (!VPNGATE_NAME_RE.test(text2)) return null;
  const suffix = /-(住宅|机房)-([1-9]\d*)$/.exec(text2);
  if (suffix === null) return null;
  let cc = vpnGateCountryCodeFromFlag(text2);
  if (!cc) {
    if (!text2.startsWith("\u{1F3F3}\uFE0F")) return null;
    cc = "ZZZ";
  }
  return {
    cc,
    rank: suffix[1] === VPNGATE_LABEL_HOME ? VPNGATE_SORT_RANK_HOME : VPNGATE_SORT_RANK_IDC,
    index: Number(suffix[2])
  };
}
__name(vpnGateSortKey, "vpnGateSortKey");
function compareVpnGateNames(a, b) {
  const sa = normalizeVpnGateName(a);
  const sb = normalizeVpnGateName(b);
  const ka = vpnGateSortKey(sa);
  const kb = vpnGateSortKey(sb);
  if (ka === null || kb === null) {
    if (ka === null && kb === null) return sa < sb ? -1 : sa > sb ? 1 : 0;
    return ka === null ? 1 : -1;
  }
  if (ka.cc !== kb.cc) return ka.cc < kb.cc ? -1 : 1;
  if (ka.rank !== kb.rank) return ka.rank < kb.rank ? -1 : 1;
  if (ka.index !== kb.index) return ka.index < kb.index ? -1 : 1;
  return sa < sb ? -1 : sa > sb ? 1 : 0;
}
__name(compareVpnGateNames, "compareVpnGateNames");
function renderLandingProxies(vpnGateNames) {
  const names = Array.isArray(vpnGateNames) ? vpnGateNames : [];
  const sorted = names.map(normalizeVpnGateName).filter((text2) => text2 !== "").sort(compareVpnGateNames);
  const items = [JSON.stringify("\u{1F680} \u8282\u70B9\u9009\u62E9")];
  for (const text2 of sorted) {
    items.push(JSON.stringify(text2));
  }
  return `[${items.join(", ")}]`;
}
__name(renderLandingProxies, "renderLandingProxies");
function renderMihomoConfig(template, { proxies, nodeNames, vpnGateProxies = "", vpnGateNames = [] }) {
  if (!proxies || !proxies.trim()) throw new Error("proxies block is empty");
  const names = renderNodeNames(nodeNames);
  const landing = renderLandingProxies(vpnGateNames);
  const gateBlock = (vpnGateProxies === null || vpnGateProxies === void 0 ? "" : String(vpnGateProxies)).trimEnd().replace(/^\n/, "");
  const lines = [];
  for (const line of String(template).split("\n")) {
    if (/^\s*#/.test(line)) {
      lines.push(line);
      continue;
    }
    if (line.trim() === "__PROXIES__") {
      lines.push(proxies.trimEnd().replace(/^\n/, ""));
      continue;
    }
    if (line.trim() === "__VPNGATE_PROXIES__") {
      if (gateBlock) {
        lines.push("");
        lines.push(gateBlock);
      }
      continue;
    }
    lines.push(line.split("__NODE_NAMES__").join(names).split("__LANDING_PROXIES__").join(landing));
  }
  const out = lines.join("\n");
  const dataLines = out.split("\n").filter((l) => !/^\s*#/.test(l)).join("\n");
  if (/__[A-Z0-9_]+__/.test(dataLines)) throw new Error("subscription template not fully rendered");
  return out;
}
__name(renderMihomoConfig, "renderMihomoConfig");
function \u751F\u6210\u5B8C\u6574\u914D\u7F6E(wg, masque, vpnGateNodes = [], endpoints = CFG.endpoints, includeIpv6 = false) {
  const { proxies, nodeNames } = \u751F\u6210proxies(wg, masque, endpoints, includeIpv6);
  const gate = Array.isArray(vpnGateNodes) ? vpnGateNodes : [];
  const vpnGateProxies = gate.map(renderVpnGateProxy).join("\n");
  const vpnGateNames = gate.map((node) => String(node.name));
  return renderMihomoConfig(MIHOMO_TEMPLATE, { proxies, nodeNames, vpnGateProxies, vpnGateNames });
}
__name(\u751F\u6210\u5B8C\u6574\u914D\u7F6E, "\u751F\u6210\u5B8C\u6574\u914D\u7F6E");
var SR_TUNNEL_IP = "172.16.0.2";
var SR_KEEPALIVE = 25;
var SR_CONGESTION = "bbr";
var SR_FLAG = "CDN";
var SR_AWG_RANDOM_TRAILERS = "false";
var SR_AWG_DISABLE_COOKIES = "false";
function encodeSrValue(value) {
  return encodeURIComponent(String(value === null || value === void 0 ? "" : value)).replace(/%2F/g, "/").replace(/%2C/g, ",").replace(/%3A/g, ":");
}
__name(encodeSrValue, "encodeSrValue");
function srHostPort(endpoint) {
  const host = normalizeEndpointHost(endpoint.ip);
  return `${host.includes(":") ? `[${host}]` : host}:${endpoint.port}`;
}
__name(srHostPort, "srHostPort");
function shadowrocketWgLink(dev, endpoint, name) {
  assertWgPrivateKey(dev.privateKey);
  const fallback = defaultEndpoint(PROTOCOL_AWG, void 0);
  const target = parseEndpoint(endpoint, fallback.port, fallback);
  const fields = awgObfsFields(dev, target);
  const obfsParam = encodeSrValue(JSON.stringify({
    jc: String(fields.jc),
    jmin: String(fields.jmin),
    jmax: String(fields.jmax),
    s1: String(fields.s1),
    s2: String(fields.s2),
    h1: String(fields.h1),
    h2: String(fields.h2),
    h3: String(fields.h3),
    h4: String(fields.h4),
    i1: String(fields.i1),
    random_trailers: SR_AWG_RANDOM_TRAILERS,
    disable_cookies: SR_AWG_DISABLE_COOKIES
  }));
  const query = [
    `publicKey=${encodeSrValue(dev.serverPublicKey || WG_SERVER_PUBLIC_KEY)}`,
    `privateKey=${encodeSrValue(dev.privateKey)}`,
    `ip=${SR_TUNNEL_IP}`,
    `mtu=${CFG.mtu}`,
    `dns=${encodeSrValue(CFG.dns.join(","))}`,
    `keepalive=${SR_KEEPALIVE}`,
    "udp=1",
    `reserved=${wgReserved(dev).join(",")}`,
    "obfs=amneziawg",
    `obfsParam=${obfsParam}`,
    `flag=${SR_FLAG}`
  ];
  return `wg://${srHostPort(target)}?${query.join("&")}#${encodeURIComponent(String(name))}`;
}
__name(shadowrocketWgLink, "shadowrocketWgLink");
function shadowrocketMasqueLink(dev, endpoint, name, network) {
  if (!dev || !dev.publicKey) throw new Error("MASQUE \u8BBE\u5907\u7F3A\u5C11\u8FB9\u7F18\u516C\u94A5\uFF0C\u65E0\u6CD5 pinning");
  const protocol = network === "h2" ? PROTOCOL_H2 : PROTOCOL_H3;
  const fallback = defaultEndpoint(protocol, dev);
  const target = parseEndpoint(endpoint, fallback.port, fallback);
  const ipText = String(dev.addressV4 || "").split("/")[0].trim();
  const ip = ipText || SR_TUNNEL_IP;
  const query = [
    `publicKey=${encodeSrValue(pemToB64Der(dev.publicKey))}`,
    `privateKey=${encodeSrValue(pemToB64Der(dev.privateKey))}`,
    `ip=${ip}`,
    `mtu=${CFG.mtu}`,
    `dns=${encodeSrValue(CFG.dns.join(","))}`,
    "udp=1",
    `cc=${SR_CONGESTION}`,
    `sni=${encodeSrValue(\u968F\u673ASNI\u57DF\u540D())}`,
    `uri=${encodeSrValue(EDGE_URI)}`
  ];
  if (network === "h2") query.push("h2=1");
  query.push(`flag=${SR_FLAG}`);
  return `masque://${srHostPort(target)}?${query.join("&")}#${encodeURIComponent(String(name))}`;
}
__name(shadowrocketMasqueLink, "shadowrocketMasqueLink");
function \u751F\u6210Shadowrocket\u94FE\u63A5(wg, masque, endpoints = CFG.endpoints, includeIpv6 = false) {
  const used = /* @__PURE__ */ new Set();
  const links = [];
  for (const protocol of PROTOCOL_ORDER) {
    expandEndpoints(protocol, masque, endpoints, includeIpv6).forEach((endpoint, index) => {
      const name = uniqueNodeName(used, `${protocol}-${index + 1}`);
      if (protocol === PROTOCOL_AWG) {
        links.push(shadowrocketWgLink(wg, endpoint, name));
      } else {
        links.push(shadowrocketMasqueLink(
          masque,
          endpoint,
          name,
          protocol === PROTOCOL_H2 ? "h2" : "quic"
        ));
      }
    });
  }
  return links;
}
__name(\u751F\u6210Shadowrocket\u94FE\u63A5, "\u751F\u6210Shadowrocket\u94FE\u63A5");
function \u751F\u6210Shadowrocket\u8BA2\u9605(wg, masque, endpoints = CFG.endpoints, includeIpv6 = false) {
  const links = \u751F\u6210Shadowrocket\u94FE\u63A5(wg, masque, endpoints, includeIpv6);
  if (!links.length) throw new Error("shadowrocket subscription is empty");
  return b64(te.encode(links.join("\n")));
}
__name(\u751F\u6210Shadowrocket\u8BA2\u9605, "\u751F\u6210Shadowrocket\u8BA2\u9605");
var VPNGATE_API_URL = "https://www.vpngate.net/api/iphone/";
var VPNGATE_MAX_NODES = 24;
var VPNGATE_TIMEOUT_MS = 6e3;
var VPNGATE_DIALER_PROXY = "\u{1F680} \u8282\u70B9\u9009\u62E9";
var VPNGATE_LABEL_HOME = "\u4F4F\u5B85";
var VPNGATE_LABEL_IDC = "\u673A\u623F";
var VPNGATE_NAME_RE = /^(?:[\u{1F1E6}-\u{1F1FF}]{2}|🏳️) .+-(?:住宅|机房)-[1-9]\d*$/u;
var VPNGATE_LEGACY_NAME_RE = /^[A-Z0-9]+(?:住宅|机房)-[1-9]\d*$/;
var VPNGATE_COUNTRY_CODE_ALIASES = Object.freeze({ UK: "GB" });
var VPNGATE_PARSE_CAP = 600;
var VPNGATE_USER_AGENT = "Warp.yaml";
var VPNGATE_DEFAULT_PORT = 1194;
var VPNGATE_DEFAULT_DEV = "tun";
var VPNGATE_DEFAULT_PING = 10;
var VPNGATE_PING_RESTART_FACTOR = 6;
var VPNGATE_HANDSHAKE_TIMEOUT = 30;
var VPNGATE_TLS_KIND_ORDER = ["tls-crypt-v2", "tls-crypt", "tls-auth"];
var VPNGATE_INLINE_TAGS = ["ca", "cert", "key", "tls-auth", "tls-crypt", "tls-crypt-v2"];
function splitVpnGateCsvLine(line) {
  const fields = [];
  let cur = "";
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"') {
        if (line[i + 1] === '"') {
          cur += '"';
          i += 1;
        } else {
          quoted = false;
        }
      } else {
        cur += ch;
      }
      continue;
    }
    if (ch === '"' && cur === "") {
      quoted = true;
      continue;
    }
    if (ch === ",") {
      fields.push(cur);
      cur = "";
      continue;
    }
    cur += ch;
  }
  fields.push(cur);
  return fields;
}
__name(splitVpnGateCsvLine, "splitVpnGateCsvLine");
function decodeVpnGateProfile(field) {
  const raw = String(field === null || field === void 0 ? "" : field).replace(/\s+/g, "");
  if (!raw) return "";
  try {
    const bytes = Uint8Array.from(atob(raw), (c) => c.charCodeAt(0));
    return new TextDecoder("utf-8").decode(bytes);
  } catch {
    return "";
  }
}
__name(decodeVpnGateProfile, "decodeVpnGateProfile");
function parseVpnGateCsv(text2) {
  const rows = [];
  const lines = String(text2 === null || text2 === void 0 ? "" : text2).replace(/\r/g, "").split("\n");
  for (const line of lines) {
    if (rows.length >= VPNGATE_PARSE_CAP) break;
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith("*")) continue;
    if (trimmed.startsWith("#")) continue;
    const fields = splitVpnGateCsvLine(line);
    if (fields.length < 15) continue;
    const second = fields[1] === null || fields[1] === void 0 ? "" : String(fields[1]).trim();
    if (second === "IP") continue;
    rows.push(fields);
  }
  return rows;
}
__name(parseVpnGateCsv, "parseVpnGateCsv");
function normalizeOpenVpnProto(raw) {
  const v = String(raw === null || raw === void 0 ? "" : raw).trim().toLowerCase();
  if (v === "udp" || v === "udp4" || v === "udp6") return "udp";
  return "tcp";
}
__name(normalizeOpenVpnProto, "normalizeOpenVpnProto");
function normalizeCompLzo(value) {
  const v = String(value === null || value === void 0 ? "" : value).trim().toLowerCase();
  if (!v) return "yes";
  if (v === "no") return "";
  return v;
}
__name(normalizeCompLzo, "normalizeCompLzo");
function parsePositiveInt(value) {
  const text2 = String(value === null || value === void 0 ? "" : value).trim();
  if (!/^\d{1,6}$/.test(text2)) return 0;
  const n = Number(text2);
  return n > 0 ? n : 0;
}
__name(parsePositiveInt, "parsePositiveInt");
function pickVpnGateTlsBlock(blocks) {
  for (const kind of VPNGATE_TLS_KIND_ORDER) {
    const value = (blocks[kind] || []).join("\n").trim();
    if (value) return { kind, value };
  }
  return { kind: "", value: "" };
}
__name(pickVpnGateTlsBlock, "pickVpnGateTlsBlock");
function parseOpenVpnProfile(text2) {
  const lines = String(text2 === null || text2 === void 0 ? "" : text2).replace(/\r/g, "").split("\n");
  const blocks = {};
  for (const tag of VPNGATE_INLINE_TAGS) blocks[tag] = [];
  let openTag = "";
  let seenRemote = false;
  let remoteHost = "";
  let remotePort = VPNGATE_DEFAULT_PORT;
  let portBad = false;
  let remoteProto = "";
  let protoDirective = "";
  let dev = "";
  let cipher = "";
  let dataCiphers = [];
  let auth = "";
  let compLzo = "";
  let keyDirection = "";
  let ping = 0;
  let pingRestart = 0;
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (openTag) {
      if (line.toLowerCase() === `</${openTag}>`) openTag = "";
      else blocks[openTag].push(rawLine);
      continue;
    }
    if (!line) continue;
    if (line.startsWith("#") || line.startsWith(";")) continue;
    const tagMatch = /^<([A-Za-z0-9-]+)>$/.exec(line);
    if (tagMatch) {
      const tag = tagMatch[1].toLowerCase();
      if (VPNGATE_INLINE_TAGS.includes(tag)) {
        openTag = tag;
        blocks[tag] = [];
      }
      continue;
    }
    const parts = line.split(/\s+/);
    const directive = parts[0].toLowerCase();
    if (directive === "remote") {
      if (!seenRemote) {
        seenRemote = true;
        remoteHost = (parts[1] || "").trim();
        if (parts.length > 2) {
          const port = normalizePort(parts[2]);
          if (port) remotePort = port;
          else portBad = true;
        }
        if (parts.length > 3) remoteProto = parts[3];
      }
      continue;
    }
    if (directive === "proto") {
      protoDirective = parts[1] || "";
      continue;
    }
    if (directive === "dev") {
      dev = (parts[1] || "").trim();
      continue;
    }
    if (directive === "cipher") {
      cipher = (parts[1] || "").trim();
      continue;
    }
    if (directive === "data-ciphers") {
      dataCiphers = line.slice(directive.length).split(/[\s:]+/).map((s) => s.trim()).filter(Boolean);
      continue;
    }
    if (directive === "auth") {
      auth = (parts[1] || "").trim();
      continue;
    }
    if (directive === "comp-lzo") {
      compLzo = normalizeCompLzo(parts.slice(1).join(" "));
      continue;
    }
    if (directive === "key-direction") {
      keyDirection = (parts[1] || "").trim();
      continue;
    }
    if (directive === "ping") {
      const n = parsePositiveInt(parts[1]);
      if (n) ping = n;
      continue;
    }
    if (directive === "ping-restart") {
      const n = parsePositiveInt(parts[1]);
      if (n) pingRestart = n;
      continue;
    }
  }
  if (!seenRemote || !remoteHost || portBad) return null;
  if (normalizeOpenVpnProto(remoteProto || protoDirective) !== "tcp") return null;
  const ca = blocks.ca.join("\n").trim();
  const cert = blocks.cert.join("\n").trim();
  const key = blocks.key.join("\n").trim();
  if (!ca || !cert || !key) return null;
  const tls = pickVpnGateTlsBlock(blocks);
  const pingSec = ping > 0 ? ping : VPNGATE_DEFAULT_PING;
  let restartSec = pingRestart > 0 ? pingRestart : pingSec * VPNGATE_PING_RESTART_FACTOR;
  if (restartSec <= pingSec) restartSec = pingSec * VPNGATE_PING_RESTART_FACTOR;
  return {
    host: remoteHost,
    port: remotePort,
    proto: "tcp",
    dev: dev || VPNGATE_DEFAULT_DEV,
    cipher,
    dataCiphers,
    auth,
    ca,
    cert,
    key,
    tlsKind: tls.kind,
    tlsValue: tls.value,
    keyDirection,
    compLzo,
    ping: pingSec,
    pingRestart: restartSec
  };
}
__name(parseOpenVpnProfile, "parseOpenVpnProfile");
function toFiniteNumber(value) {
  const n = Number(String(value === null || value === void 0 ? "" : value).trim());
  return Number.isFinite(n) ? n : 0;
}
__name(toFiniteNumber, "toFiniteNumber");
function sanitizeCountryCode(raw) {
  const cleaned = String(raw === null || raw === void 0 ? "" : raw).trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  return cleaned || "XX";
}
__name(sanitizeCountryCode, "sanitizeCountryCode");
function compareVpnGateNodes(a, b) {
  if (a.classRank !== b.classRank) return a.classRank - b.classRank;
  if (a.score !== b.score) return b.score - a.score;
  if (a.speed !== b.speed) return b.speed - a.speed;
  const pa = a.pingMs > 0 ? a.pingMs : Infinity;
  const pb = b.pingMs > 0 ? b.pingMs : Infinity;
  if (pa < pb) return -1;
  if (pa > pb) return 1;
  if (a.host !== b.host) return a.host < b.host ? -1 : 1;
  return a.port - b.port;
}
__name(compareVpnGateNodes, "compareVpnGateNodes");
function selectVpnGateNodes(nodes, max) {
  const limit = max > 0 ? max : 0;
  if (!limit) return [];
  const picked = [];
  const pickedNodes = /* @__PURE__ */ new Set();
  const covered = /* @__PURE__ */ new Set();
  for (const node of nodes) {
    if (picked.length >= limit) break;
    const cc = normalizeVpnGateCountryCode(node.countryShort);
    if (covered.has(cc)) continue;
    covered.add(cc);
    picked.push(node);
    pickedNodes.add(node);
  }
  for (const node of nodes) {
    if (picked.length >= limit) break;
    if (pickedNodes.has(node)) continue;
    picked.push(node);
    pickedNodes.add(node);
  }
  return picked;
}
__name(selectVpnGateNodes, "selectVpnGateNodes");
function vpnGateFlagEmoji(countryCode) {
  const cc = String(countryCode === null || countryCode === void 0 ? "" : countryCode).toUpperCase();
  if (!/^[A-Z]{2}$/.test(cc)) return "\u{1F3F3}\uFE0F";
  return String.fromCodePoint(
    127462 + cc.charCodeAt(0) - 65,
    127462 + cc.charCodeAt(1) - 65
  );
}
__name(vpnGateFlagEmoji, "vpnGateFlagEmoji");
var vpnGateRegionDisplayNames;
function vpnGateRegionNames() {
  if (vpnGateRegionDisplayNames !== void 0) return vpnGateRegionDisplayNames;
  try {
    vpnGateRegionDisplayNames = new Intl.DisplayNames(["zh-Hans"], { type: "region" });
  } catch {
    vpnGateRegionDisplayNames = null;
  }
  return vpnGateRegionDisplayNames;
}
__name(vpnGateRegionNames, "vpnGateRegionNames");
function normalizeVpnGateCountryCode(raw) {
  const cc = sanitizeCountryCode(raw);
  return VPNGATE_COUNTRY_CODE_ALIASES[cc] || cc;
}
__name(normalizeVpnGateCountryCode, "normalizeVpnGateCountryCode");
function resolveVpnGateCountry(cc, countryLong) {
  const longName = String(countryLong === null || countryLong === void 0 ? "" : countryLong).replace(/[\r\n\u2028\u2029]+/g, " ").trim();
  if (/^[A-Z]{2}$/.test(cc)) {
    let localized = "";
    const display = vpnGateRegionNames();
    if (display) {
      try {
        localized = String(display.of(cc) || "").trim();
      } catch {
        localized = "";
      }
    }
    if (localized && localized !== cc && localized !== "\u672A\u77E5\u5730\u533A") {
      return { cc, flag: vpnGateFlagEmoji(cc), name: localized };
    }
  }
  return { cc, flag: "\u{1F3F3}\uFE0F", name: longName || cc };
}
__name(resolveVpnGateCountry, "resolveVpnGateCountry");
function vpnGateNodeCountryCode(node) {
  const rawShort = node && node.countryShort;
  if (rawShort !== null && rawShort !== void 0 && String(rawShort).trim() !== "") {
    return normalizeVpnGateCountryCode(rawShort);
  }
  const name = node && typeof node.name === "string" ? node.name : "";
  const legacy = /^([A-Z0-9]+)(?:住宅|机房)-[1-9]\d*$/.exec(name);
  if (legacy) return normalizeVpnGateCountryCode(legacy[1]);
  const fromFlag = vpnGateCountryCodeFromFlag(name);
  if (fromFlag) return normalizeVpnGateCountryCode(fromFlag);
  return "XX";
}
__name(vpnGateNodeCountryCode, "vpnGateNodeCountryCode");
function vpnGateNodeLabel(node) {
  if (node && node.classRank === 1) return VPNGATE_LABEL_IDC;
  if (node && node.classRank === 0) return VPNGATE_LABEL_HOME;
  const name = node && typeof node.name === "string" ? node.name : "";
  const suffix = /-(住宅|机房)-[1-9]\d*$/.exec(name) || /(住宅|机房)-[1-9]\d*$/.exec(name);
  return suffix && suffix[1] === VPNGATE_LABEL_IDC ? VPNGATE_LABEL_IDC : VPNGATE_LABEL_HOME;
}
__name(vpnGateNodeLabel, "vpnGateNodeLabel");
function nameVpnGateNodes(nodes) {
  const counters = /* @__PURE__ */ new Map();
  return (Array.isArray(nodes) ? nodes : []).map((node) => {
    const cc = vpnGateNodeCountryCode(node);
    const country = resolveVpnGateCountry(cc, node && node.countryLong);
    const label = vpnGateNodeLabel(node);
    const prefix = `${country.flag} ${country.name}`;
    const key = `${prefix}|${label}`;
    const index = (counters.get(key) || 0) + 1;
    counters.set(key, index);
    return { ...node, name: `${prefix}-${label}-${index}` };
  });
}
__name(nameVpnGateNodes, "nameVpnGateNodes");
function buildVpnGatePool(csvText) {
  const rows = parseVpnGateCsv(csvText);
  const seen = /* @__PURE__ */ new Set();
  const nodes = [];
  for (const fields of rows) {
    const profileText = decodeVpnGateProfile(fields[14]);
    if (!profileText) continue;
    const parsed = parseOpenVpnProfile(profileText);
    if (!parsed) continue;
    const key = `${parsed.host}|${parsed.port}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const hostName = String(fields[0] === null || fields[0] === void 0 ? "" : fields[0]).trim();
    nodes.push({
      ...parsed,
      hostName,
      countryShort: String(fields[6] === null || fields[6] === void 0 ? "" : fields[6]).trim(),
      // CountryLong（上游英文国名，如 "Japan"）：中文名兜底时使用，仅在 Intl 不认识该代码时生效
      countryLong: String(fields[5] === null || fields[5] === void 0 ? "" : fields[5]).trim(),
      // 离线先验：public-vpn 前缀是机房（排后），其余视为家宽（排前）
      classRank: /^public-vpn/i.test(hostName) ? 1 : 0,
      score: toFiniteNumber(fields[2]),
      speed: toFiniteNumber(fields[4]),
      pingMs: toFiniteNumber(fields[3])
    });
  }
  nodes.sort(compareVpnGateNodes);
  return nameVpnGateNodes(selectVpnGateNodes(nodes, VPNGATE_MAX_NODES));
}
__name(buildVpnGatePool, "buildVpnGatePool");
function isValidVpnGateNode(node) {
  if (!node || typeof node !== "object") return false;
  if (typeof node.name !== "string" || !node.name) return false;
  if (!VPNGATE_NAME_RE.test(node.name) && !VPNGATE_LEGACY_NAME_RE.test(node.name)) return false;
  if (typeof node.host !== "string" || !node.host) return false;
  if (!Number.isInteger(node.port) || node.port < PORT_MIN || node.port > PORT_MAX) return false;
  for (const field of ["ca", "cert", "key"]) {
    if (typeof node[field] !== "string" || !node[field]) return false;
  }
  return true;
}
__name(isValidVpnGateNode, "isValidVpnGateNode");
function renderVpnGateProxy(node) {
  const data = node && typeof node === "object" ? node : {};
  const asText = /* @__PURE__ */ __name((v) => typeof v === "string" ? v : "", "asText");
  const name = asText(data.name);
  const host = asText(data.host);
  const port = Number.isInteger(data.port) && data.port > 0 ? data.port : VPNGATE_DEFAULT_PORT;
  const dev = asText(data.dev) || VPNGATE_DEFAULT_DEV;
  const ping = Number.isInteger(data.ping) && data.ping > 0 ? data.ping : VPNGATE_DEFAULT_PING;
  const pingRestart = Number.isInteger(data.pingRestart) && data.pingRestart > ping ? data.pingRestart : ping * VPNGATE_PING_RESTART_FACTOR;
  const ciphers = Array.isArray(data.dataCiphers) ? data.dataCiphers.filter((c) => typeof c === "string" && c) : [];
  const devLine = /^[A-Za-z0-9_-]+$/.test(dev) ? dev : JSON.stringify(dev);
  const lines = [
    `  - name: ${JSON.stringify(name)}`,
    "    type: openvpn",
    `    server: ${JSON.stringify(host)}`,
    `    port: ${port}`,
    "    proto: tcp",
    `    dev: ${devLine}`
  ];
  if (asText(data.cipher)) lines.push(`    cipher: ${JSON.stringify(asText(data.cipher))}`);
  if (ciphers.length) {
    lines.push(`    data-ciphers: [${ciphers.map((c) => JSON.stringify(c)).join(", ")}]`);
  }
  if (asText(data.auth)) lines.push(`    auth: ${JSON.stringify(asText(data.auth))}`);
  lines.push(`    ca: ${JSON.stringify(asText(data.ca))}`);
  lines.push(`    cert: ${JSON.stringify(asText(data.cert))}`);
  lines.push(`    key: ${JSON.stringify(asText(data.key))}`);
  const tlsKind = asText(data.tlsKind);
  const tlsValue = asText(data.tlsValue);
  if (VPNGATE_TLS_KIND_ORDER.includes(tlsKind) && tlsValue) {
    lines.push(`    ${tlsKind}: ${JSON.stringify(tlsValue)}`);
  }
  if (asText(data.keyDirection)) lines.push(`    key-direction: ${JSON.stringify(asText(data.keyDirection))}`);
  if (asText(data.compLzo)) lines.push(`    comp-lzo: ${JSON.stringify(asText(data.compLzo))}`);
  lines.push(`    ping: ${ping}`);
  lines.push(`    ping-restart: ${pingRestart}`);
  lines.push(`    handshake-timeout: ${VPNGATE_HANDSHAKE_TIMEOUT}`);
  lines.push("    udp: true");
  lines.push("    remote-dns-resolve: true");
  lines.push(`    dns: [ ${CFG.dns.join(", ")} ]`);
  lines.push(`    dialer-proxy: ${JSON.stringify(VPNGATE_DIALER_PROXY)}`);
  return `
${lines.join("\n")}`;
}
__name(renderVpnGateProxy, "renderVpnGateProxy");
async function fetchVpnGateCsv() {
  const controller = new AbortController();
  const timer = setTimeout(() => {
    try {
      controller.abort();
    } catch {
    }
  }, VPNGATE_TIMEOUT_MS);
  try {
    const res = await fetch(VPNGATE_API_URL, {
      method: "GET",
      headers: { "User-Agent": VPNGATE_USER_AGENT },
      signal: controller.signal
    });
    if (!res || !res.ok) return "";
    const reader = res.body && typeof res.body.getReader === "function" ? res.body.getReader() : null;
    if (!reader) return await res.text();
    const decoder = new TextDecoder();
    let text2 = "";
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) text2 += decoder.decode(value, { stream: true });
      }
      text2 += decoder.decode();
      return text2;
    } catch {
      try {
        Promise.resolve(reader.cancel()).catch(() => {
        });
      } catch {
      }
      const cut = text2.lastIndexOf("\n");
      return cut >= 0 ? text2.slice(0, cut) : "";
    }
  } catch {
    return "";
  } finally {
    clearTimeout(timer);
  }
}
__name(fetchVpnGateCsv, "fetchVpnGateCsv");
function normalizeVpnGateNodes(nodes) {
  if (!Array.isArray(nodes)) return [];
  const seenEndpoint = /* @__PURE__ */ new Set();
  const seenName = /* @__PURE__ */ new Set();
  const out = [];
  for (const node of nodes) {
    if (!isValidVpnGateNode(node)) continue;
    const endpoint = `${node.host}|${node.port}`;
    if (seenEndpoint.has(endpoint) || seenName.has(node.name)) continue;
    seenEndpoint.add(endpoint);
    seenName.add(node.name);
    out.push(node);
  }
  return out;
}
__name(normalizeVpnGateNodes, "normalizeVpnGateNodes");
function vpnGateStockNodes(cached) {
  if (!cached || !Array.isArray(cached.nodes)) return [];
  const stock = normalizeVpnGateNodes(cached.nodes).slice(0, VPNGATE_MAX_NODES);
  return nameVpnGateNodes(stock);
}
__name(vpnGateStockNodes, "vpnGateStockNodes");
function mergeVpnGatePools(stock, fresh) {
  const merged = [];
  const indexOf = /* @__PURE__ */ new Map();
  for (const node of normalizeVpnGateNodes(stock)) {
    const key = `${node.host}|${node.port}`;
    if (indexOf.has(key)) continue;
    indexOf.set(key, merged.length);
    merged.push(node);
  }
  for (const node of normalizeVpnGateNodes(fresh)) {
    const key = `${node.host}|${node.port}`;
    const at = indexOf.get(key);
    if (at !== void 0) {
      merged[at] = node;
      continue;
    }
    indexOf.set(key, merged.length);
    merged.push(node);
  }
  return nameVpnGateNodes(merged);
}
__name(mergeVpnGatePools, "mergeVpnGatePools");
var VPNGATE_STATS_UNKNOWN_GROUP = "\u672A\u77E5";
function summarizeVpnGateNodeStats(nodes) {
  const list = Array.isArray(nodes) ? nodes : [];
  const counts = /* @__PURE__ */ new Map();
  const meta = /* @__PURE__ */ new Map();
  for (const node of list) {
    const group = node && typeof node === "object" && !Array.isArray(node) ? `${vpnGateNodeCountryCode(node)}${vpnGateNodeLabel(node)}` : VPNGATE_STATS_UNKNOWN_GROUP;
    const parts = /^([A-Z0-9]+)(住宅|机房)$/.exec(group);
    const key = parts ? group : VPNGATE_STATS_UNKNOWN_GROUP;
    if (!meta.has(key)) {
      meta.set(key, parts ? {
        unknown: false,
        cc: parts[1],
        rank: parts[2] === VPNGATE_LABEL_HOME ? VPNGATE_SORT_RANK_HOME : VPNGATE_SORT_RANK_IDC
      } : { unknown: true, cc: "", rank: VPNGATE_SORT_RANK_HOME });
    }
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  const ordered = [...counts.keys()].sort((a, b) => {
    const ma = meta.get(a);
    const mb = meta.get(b);
    if (ma.unknown || mb.unknown) {
      if (ma.unknown && mb.unknown) return a < b ? -1 : a > b ? 1 : 0;
      return ma.unknown ? 1 : -1;
    }
    if (ma.cc !== mb.cc) return ma.cc < mb.cc ? -1 : 1;
    if (ma.rank !== mb.rank) return ma.rank < mb.rank ? -1 : 1;
    return a < b ? -1 : a > b ? 1 : 0;
  });
  const stats = {};
  for (const group of ordered) {
    stats[group] = counts.get(group);
  }
  return stats;
}
__name(summarizeVpnGateNodeStats, "summarizeVpnGateNodeStats");
function logVpnGatePoolStats(kvCount, upstreamCount, mergedNodes) {
  try {
    const nodes = Array.isArray(mergedNodes) ? mergedNodes : [];
    const payload = {
      kv: Number.isFinite(kvCount) ? kvCount : 0,
      upstream: Number.isFinite(upstreamCount) ? upstreamCount : 0,
      merged: nodes.length,
      stats: summarizeVpnGateNodeStats(nodes)
    };
    console.log(`[vpngate] ${JSON.stringify(payload)}`);
  } catch {
  }
}
__name(logVpnGatePoolStats, "logVpnGatePoolStats");
async function loadVPNGatePool(env) {
  const [cached, csv] = await Promise.all([
    kvJson(env, KV_VPNGATE),
    // 直读 KV（不在缓存白名单），失败返回 null
    fetchVpnGateCsv()
    // 流式拉取，永远返回字符串
  ]);
  const stock = vpnGateStockNodes(cached);
  let fresh = [];
  if (csv) {
    try {
      fresh = normalizeVpnGateNodes(buildVpnGatePool(csv));
    } catch {
      fresh = [];
    }
  }
  if (!fresh.length) {
    logVpnGatePoolStats(stock.length, 0, stock);
    return stock;
  }
  try {
    await kvPutJson(env, KV_VPNGATE, { at: Date.now(), nodes: fresh });
  } catch {
  }
  let merged;
  try {
    merged = mergeVpnGatePools(stock, fresh);
  } catch {
    merged = stock;
  }
  logVpnGatePoolStats(stock.length, fresh.length, merged);
  return merged;
}
__name(loadVPNGatePool, "loadVPNGatePool");
var MIME = {
  html: "text/html; charset=utf-8",
  css: "text/css; charset=utf-8",
  js: "application/javascript; charset=utf-8",
  mjs: "application/javascript; charset=utf-8",
  json: "application/json; charset=utf-8",
  svg: "image/svg+xml",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  ico: "image/x-icon",
  woff: "font/woff",
  woff2: "font/woff2",
  txt: "text/plain; charset=utf-8",
  map: "application/json; charset=utf-8"
};
async function serveAdminAsset(env, url) {
  const base = rawBase(env);
  let file = url.pathname.slice("/admin/".length);
  if (file === "" || file.endsWith("/")) file += "index.html";
  if (file.includes("..")) return text("\u8DEF\u5F84\u975E\u6CD5", 403);
  let upstream;
  try {
    upstream = await fetch(`${base}/${file}`, { cf: { cacheEverything: true, cacheTtl: 300 } });
  } catch (e) {
    return text(`\u4E0A\u6E38\u8BF7\u6C42\u5931\u8D25\uFF1A${errText(e)}`, 502);
  }
  if (!upstream.ok) return text(`\u4E0A\u6E38\u8FD4\u56DE ${upstream.status}`, upstream.status);
  const ext = file.split(".").pop().toLowerCase();
  const headers = new Headers();
  headers.set("content-type", MIME[ext] || "application/octet-stream");
  headers.set("cache-control", "public, max-age=300, must-revalidate");
  return new Response(upstream.body, { status: 200, headers });
}
__name(serveAdminAsset, "serveAdminAsset");
function fallbackLoginHtml() {
  return `<!doctype html>
<html lang="zh-CN" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>\u7BA1\u7406\u5458\u767B\u5F55 \xB7 WARP.yaml</title>
<script>
/* \u4E3B\u9898\u5728\u7ED8\u5236\u524D\u786E\u5B9A\uFF0C\u907F\u514D\u95EA\u70C1\uFF1A\u7F13\u5B58\u4F18\u5148\uFF0C\u9996\u6B21\u52A0\u8F7D\u8DDF\u968F\u7CFB\u7EDF\u5E76\u7ACB\u5373\u5199\u5165\u7F13\u5B58\u3002 */
(function () {
    "use strict";
    var KEY = "warp.theme";
    var root = document.documentElement;
    var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

    function isTheme(v) { return v === "light" || v === "dark"; }
    function readStored() {
        try { var v = window.localStorage.getItem(KEY); return isTheme(v) ? v : null; } catch (e) { return null; }
    }
    function writeStored(t) {
        try { window.localStorage.setItem(KEY, t); } catch (e) { /* \u7F13\u5B58\u4E0D\u53EF\u5199 */ }
    }
    function systemTheme() { return media && media.matches ? "dark" : "light"; }

    function syncControls(theme) {
        var next = theme === "dark" ? "light" : "dark";
        var nextLabel = next === "dark" ? "\u591C\u95F4\u6A21\u5F0F" : "\u65E5\u95F4\u6A21\u5F0F";
        var buttons = document.querySelectorAll("[data-theme-toggle]");
        for (var i = 0; i < buttons.length; i++) {
            var btn = buttons[i];
            btn.setAttribute("aria-label", "\u5207\u6362\u5230" + nextLabel);
            btn.setAttribute("title", "\u5207\u6362\u5230" + nextLabel);
            var label = btn.querySelector("[data-theme-label]");
            if (label) label.textContent = nextLabel;
        }
    }
    function applyTheme(theme, persist) {
        if (!isTheme(theme)) return;
        root.setAttribute("data-theme", theme);
        root.style.colorScheme = theme;
        if (persist) writeStored(theme);
        syncControls(theme);
    }
    function toggleTheme() {
        applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
    }

    var initial = readStored();
    if (!initial) { initial = systemTheme(); writeStored(initial); }
    applyTheme(initial, false);

    function initTheme() {
        applyTheme(readStored() || systemTheme(), false);
        var buttons = document.querySelectorAll("[data-theme-toggle]");
        for (var i = 0; i < buttons.length; i++) buttons[i].addEventListener("click", toggleTheme);
        window.addEventListener("storage", function (ev) {
            if (ev.key !== KEY) return;
            if (isTheme(ev.newValue)) applyTheme(ev.newValue, false);
        });
        if (media) {
            var onChange = function (ev) {
                if (readStored()) return;
                applyTheme(ev.matches ? "dark" : "light", false);
            };
            if (media.addEventListener) media.addEventListener("change", onChange);
            else if (media.addListener) media.addListener(onChange);
        }
    }

    function initLogin() {
        var form = document.getElementById("login-form");
        var input = document.getElementById("password");
        var shell = document.getElementById("password-shell");
        var toggle = document.getElementById("toggle-password");
        var errBox = document.getElementById("login-error");
        var errText = document.getElementById("login-error-text");
        var btn = document.getElementById("login-btn");
        var btnText = document.getElementById("login-btn-text");
        if (!form || !input || !btn) return;

        var loading = false;

        function showError(msg) {
            errText.textContent = msg;
            errBox.hidden = false;
            if (shell) shell.classList.add("is-invalid");
            input.setAttribute("aria-invalid", "true");
        }
        function clearError() {
            errBox.hidden = true;
            errText.textContent = "";
            if (shell) shell.classList.remove("is-invalid");
            input.removeAttribute("aria-invalid");
        }
        function setLoading(on) {
            loading = !!on;
            btn.disabled = !!on;
            btn.classList.toggle("is-loading", !!on);
            btnText.textContent = on ? "\u6B63\u5728\u9A8C\u8BC1\u2026" : "\u767B\u5F55\u5E76\u8FDB\u5165\u9762\u677F";
            input.readOnly = !!on;
            if (toggle) toggle.disabled = !!on;
        }

        if (toggle) {
            toggle.addEventListener("click", function () {
                var show = input.type === "password";
                input.type = show ? "text" : "password";
                toggle.classList.toggle("is-visible", show);
                toggle.setAttribute("aria-pressed", show ? "true" : "false");
                var label = show ? "\u9690\u85CF\u5BC6\u7801" : "\u663E\u793A\u5BC6\u7801";
                toggle.setAttribute("aria-label", label);
                toggle.title = label;
                try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); }
                var len = input.value.length;
                try { input.setSelectionRange(len, len); } catch (e) { /* \u5FFD\u7565 */ }
            });
        }

        input.addEventListener("input", function () {
            if (!errBox.hidden) clearError();
        });

        form.addEventListener("submit", function (ev) {
            ev.preventDefault();
            if (loading) return;
            var password = input.value;
            if (!password) {
                showError("\u8BF7\u8F93\u5165\u7BA1\u7406\u5458\u5BC6\u7801");
                input.focus();
                return;
            }
            clearError();
            setLoading(true);

            fetch("/api/login", {
                method: "POST",
                credentials: "same-origin",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ password: password })
            })
                .then(function (res) {
                    return res.json().catch(function () {
                        return { ok: false, error: "\u54CD\u5E94\u89E3\u6790\u5931\u8D25\uFF08HTTP " + res.status + "\uFF09" };
                    }).then(function (body) {
                        return { status: res.status, body: body };
                    });
                })
                .then(function (r) {
                    if (r.status === 200 && r.body && r.body.ok) {
                        location.replace("/admin/");
                        return;
                    }
                    if (r.status === 401) showError("\u5BC6\u7801\u9519\u8BEF");
                    else if (r.status === 429) showError((r.body && r.body.error) || "\u5C1D\u8BD5\u6B21\u6570\u8FC7\u591A\uFF0C\u8BF7 10 \u5206\u949F\u540E\u518D\u8BD5");
                    else showError((r.body && r.body.error) || ("\u767B\u5F55\u5931\u8D25\uFF08HTTP " + r.status + "\uFF09"));
                    setLoading(false);
                    input.select();
                })
                .catch(function (e) {
                    showError("\u7F51\u7EDC\u9519\u8BEF\uFF1A" + (e && e.message ? e.message : e));
                    setLoading(false);
                });
        });

        if (window.matchMedia && window.matchMedia("(min-width: 721px)").matches) {
            try { input.focus({ preventScroll: true }); } catch (e) { /* \u5FFD\u7565 */ }
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function () { initTheme(); initLogin(); });
    } else {
        initTheme();
        initLogin();
    }
})();
<\/script>
<style>
:root,html[data-theme="light"]{color-scheme:light;--bg:#f1ede4;--surface:#fffdf8;--surface-2:#f8f3e9;--surface-3:#eee8dc;--ink:#151a20;--ink-2:#3a454f;--muted:#535e68;--faint:#5f6a74;--line:#e4dccd;--line-strong:#cdc3b1;--accent:#bf4515;--accent-strong:#9f350c;--accent-soft:rgba(191,69,21,.10);--accent-glow:rgba(191,69,21,.28);--on-accent:#fffaf5;--danger:#b3261e;--danger-text:#9e1c15;--danger-soft:rgba(179,38,30,.09);--grid:rgba(21,26,32,.045);--glow:rgba(255,166,104,.20);--shadow:0 28px 70px -40px rgba(52,34,12,.42);--brand-bg:#151a20;--brand-fg:#fffaf5;--font:"Inter","SF Pro Text",-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;--mono:"JetBrains Mono",ui-monospace,"Cascadia Mono",Consolas,monospace}
html[data-theme="dark"]{color-scheme:dark;--bg:#0b0f14;--surface:#11171e;--surface-2:#161e27;--surface-3:#1d2732;--ink:#eef3f6;--ink-2:#c9d3db;--muted:#9aa8b5;--faint:#7f8fa0;--line:rgba(255,255,255,.085);--line-strong:rgba(255,255,255,.16);--accent:#ff7f4d;--accent-strong:#ff9a70;--accent-soft:rgba(255,127,77,.13);--accent-glow:rgba(255,127,77,.30);--on-accent:#1d0c05;--danger:#ff7b72;--danger-text:#ff9b94;--danger-soft:rgba(255,123,114,.12);--grid:rgba(255,255,255,.032);--glow:rgba(255,127,77,.10);--shadow:0 34px 80px -40px rgba(0,0,0,.82);--brand-bg:#f4efe5;--brand-fg:#151a20}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
html,body{margin:0;padding:0}
body{min-height:100vh;color:var(--ink);font-family:var(--font);font-size:14px;line-height:1.6;-webkit-font-smoothing:antialiased;background-color:var(--bg);background-image:radial-gradient(1000px 520px at 82% -12%,var(--glow),transparent 64%),linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:auto,48px 48px,48px 48px;background-attachment:fixed}
button,input{font-family:inherit}
button{-webkit-tap-highlight-color:transparent}
:where(a,button,[tabindex]):focus-visible{outline:2px solid var(--accent);outline-offset:2px}
::selection{background:var(--accent);color:var(--on-accent)}
a{color:var(--accent)}
[hidden]{display:none!important}
.icon{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle}
.icon-fill{fill:currentColor;stroke:none}
.skip-link{position:fixed;left:16px;top:-80px;z-index:300;padding:10px 14px;border-radius:10px;background:var(--ink);color:var(--bg);font-size:13px;font-weight:600;text-decoration:none;transition:top .16s ease}
.skip-link:focus{top:12px}
.page{display:flex;flex-direction:column;justify-content:center;gap:16px;width:100%;max-width:1120px;min-height:100vh;margin:0 auto;padding:16px 20px 26px}
.top{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;max-width:460px;min-height:44px;margin:0 auto}
.brand{display:inline-flex;align-items:center;gap:10px;color:var(--ink);text-decoration:none;min-width:0}
.brand-mark{position:relative;display:grid;place-items:center;width:34px;height:34px;flex:none;border-radius:10px;background:var(--brand-bg);color:var(--brand-fg);overflow:hidden}
.brand-mark::after{content:"";position:absolute;right:-7px;top:-7px;width:16px;height:16px;border-radius:50%;background:var(--accent);opacity:.9}
.brand-mark svg{position:relative;z-index:1;width:21px;height:21px;display:block}
.brand-word{font-family:var(--mono);font-size:16.5px;font-weight:700;letter-spacing:-.03em;line-height:1;white-space:nowrap}
.brand-word em{font-style:normal;font-weight:600;color:var(--accent)}
.top-actions{display:flex;align-items:center;gap:8px}
.icon-link{display:grid;place-items:center;width:40px;height:40px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--muted);text-decoration:none;transition:background .15s ease,color .15s ease,border-color .15s ease}
.icon-link:hover{border-color:var(--line-strong);background:var(--surface-2);color:var(--ink)}
.icon-link .icon{width:17px;height:17px}
.theme-toggle{display:inline-flex;align-items:center;gap:7px;height:40px;padding:0 13px 0 11px;border:1px solid var(--line);border-radius:999px;background:var(--surface);color:var(--ink-2);font-size:12.5px;font-weight:600;line-height:1;white-space:nowrap;cursor:pointer;transition:background .15s ease,border-color .15s ease,color .15s ease}
.theme-toggle:hover{border-color:var(--line-strong);background:var(--surface-2);color:var(--ink)}
.theme-toggle .icon{width:17px;height:17px}
.theme-toggle .icon-sun{display:none}
html[data-theme="dark"] .theme-toggle .icon-sun{display:block}
html[data-theme="dark"] .theme-toggle .icon-moon{display:none}
.card{width:100%;max-width:460px;margin:0 auto;padding:34px 32px 24px;border:1px solid var(--line);border-radius:24px;background:var(--surface);box-shadow:var(--shadow)}
.eyebrow{display:flex;align-items:center;gap:8px;margin-bottom:14px;color:var(--accent);font-family:var(--mono);font-size:10.5px;font-weight:650;letter-spacing:.16em;line-height:1;text-transform:uppercase}
.eyebrow::before{content:"";width:18px;height:1.5px;border-radius:2px;background:currentColor}
.card h1{margin:0 0 8px;font-size:29px;font-weight:750;line-height:1.22;letter-spacing:-.03em;color:var(--ink)}
.lede{margin:0 0 24px;color:var(--muted);font-size:14px;line-height:1.65}
.field-label{display:block;margin-bottom:8px;color:var(--ink-2);font-size:13px;font-weight:650}
.input-shell{position:relative}
.input-shell .field-icon{position:absolute;left:15px;top:50%;width:18px;height:18px;color:var(--faint);transform:translateY(-50%);pointer-events:none;transition:color .15s ease}
.input-shell input{display:block;width:100%;height:52px;padding:0 52px 0 44px;border:1px solid var(--line-strong);border-radius:13px;background:var(--surface-2);color:var(--ink);font-size:15px;outline:none;transition:border-color .15s ease,background .15s ease,box-shadow .15s ease}
.input-shell input::placeholder{color:var(--faint)}
.input-shell input:hover{border-color:var(--muted)}
.input-shell input:focus{border-color:var(--accent);background:var(--surface);box-shadow:0 0 0 4px var(--accent-soft)}
.input-shell:focus-within .field-icon{color:var(--accent)}
.input-shell.is-invalid input{border-color:var(--danger);box-shadow:0 0 0 4px var(--danger-soft)}
.input-shell.is-invalid .field-icon{color:var(--danger-text)}
.input-action{position:absolute;right:6px;top:50%;display:grid;place-items:center;width:40px;height:40px;padding:0;border:0;border-radius:10px;background:transparent;color:var(--muted);cursor:pointer;transform:translateY(-50%);transition:background .15s ease,color .15s ease}
.input-action:hover{background:var(--surface-3);color:var(--ink)}
.input-action .icon{width:18px;height:18px}
.input-action .icon-eye-off{display:none}
.input-action.is-visible .icon-eye{display:none}
.input-action.is-visible .icon-eye-off{display:block}
.form-error{display:flex;align-items:flex-start;gap:7px;margin-top:10px;color:var(--danger-text);font-size:12.5px;line-height:1.5}
.form-error .icon{width:15px;height:15px;margin-top:1.5px}
.btn-auth{display:inline-flex;align-items:center;justify-content:center;gap:9px;width:100%;height:52px;margin-top:18px;padding:0 18px;border:0;border-radius:13px;background:var(--accent);color:var(--on-accent);font-size:15px;font-weight:650;line-height:1;cursor:pointer;box-shadow:0 12px 26px -14px var(--accent-glow);transition:background .15s ease,transform .15s ease,box-shadow .15s ease,opacity .15s ease}
.btn-auth:hover:not(:disabled){background:var(--accent-strong);transform:translateY(-1px)}
.btn-auth:active:not(:disabled){transform:translateY(0)}
.btn-auth:disabled{opacity:.78;cursor:progress}
.btn-auth .arrow{width:18px;height:18px;transition:transform .15s ease}
.btn-auth:hover:not(:disabled) .arrow{transform:translateX(3px)}
.btn-auth .spinner,.btn-auth.is-loading .arrow{display:none}
.btn-auth.is-loading .spinner{display:inline-block}
.spinner{display:inline-block;width:16px;height:16px;flex:none;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:spin .75s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.foot{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px 12px;margin:22px 0 0;color:var(--faint);font-size:11.5px;line-height:1.5}
.foot-lock{display:inline-flex;align-items:center;gap:5px}
.foot-lock .icon{width:13px;height:13px}
.foot-link{display:inline-flex;align-items:center;gap:5px;color:var(--muted);font-weight:600;text-decoration:none}
.foot-link:hover{color:var(--ink);text-decoration:underline;text-underline-offset:3px}
.foot-link .icon{width:14px;height:14px}
@media (max-width:560px){
.page{padding:12px 14px 20px;gap:12px}
.card{padding:26px 20px 20px;border-radius:20px}
.card h1{font-size:25px}
.input-shell input{height:50px;padding-left:42px;font-size:16px}
.btn-auth{height:50px;margin-top:16px}
}
@media (prefers-reduced-motion:reduce){
*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
}
</style>
</head>
<body>

<a class="skip-link" href="#login-form">\u8DF3\u5230\u767B\u5F55\u8868\u5355</a>

<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">
    <symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></symbol>
    <symbol id="i-moon" viewBox="0 0 24 24"><path d="M20.5 13.2A8.6 8.6 0 1 1 10.8 3.5a7 7 0 0 0 9.7 9.7z"/></symbol>
    <symbol id="i-lock" viewBox="0 0 24 24"><rect x="4" y="10.5" width="16" height="10.5" rx="2.2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><path d="M12 14.8v2.4"/></symbol>
    <symbol id="i-eye" viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></symbol>
    <symbol id="i-eye-off" viewBox="0 0 24 24"><path d="m3.5 3.5 17 17"/><path d="M10.6 5.7A10.9 10.9 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17.3 17.3 0 0 1-3.2 4.1"/><path d="M6.7 6.8C4 8.8 2.5 12 2.5 12s3.5 6.5 9.5 6.5c1.8 0 3.4-.5 4.8-1.3"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></symbol>
    <symbol id="i-arrow-right" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></symbol>
    <symbol id="i-github" viewBox="0 0 24 24"><path d="M12 .8C5.7.8.6 5.9.6 12.2c0 5 3.3 9.3 7.8 10.8.6.1.8-.2.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.7 1.2 3.3.9.1-.7.4-1.2.7-1.5-2.5-.3-5.2-1.3-5.2-5.6 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.4.1-3 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.7.1 3 .7.8 1.1 1.8 1.1 3 0 4.3-2.7 5.3-5.2 5.6.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6a11.4 11.4 0 0 0 7.8-10.8C23.4 5.9 18.3.8 12 .8z"/></symbol>
    <symbol id="i-arrow-up-right" viewBox="0 0 24 24"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></symbol>
    <symbol id="i-alert-circle" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.2"/><path d="M12 16.3h.01"/></symbol>
    <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 21.5s7.8-3.6 7.8-9.8V5.2L12 2.2 4.2 5.2v6.5c0 6.2 7.8 9.8 7.8 9.8z"/><path d="m8.7 11.9 2.3 2.3 4.4-4.6"/></symbol>
</svg>

<div class="page">
    <header class="top">
        <a class="brand" href="/" aria-label="WARP.yaml \u767B\u5F55\u9875">
            <span class="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M4.5 8.5 8 16l4-7 4 7 3.5-7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
            <span class="brand-word">WARP<em>.yaml</em></span>
        </a>
        <div class="top-actions">
            <a class="icon-link" href="https://github.com/CMToolbox/Warp.yaml" target="_blank" rel="noopener noreferrer" aria-label="\u9879\u76EE\u6E90\u7801\uFF08GitHub\uFF0C\u65B0\u7A97\u53E3\u6253\u5F00\uFF09" title="\u9879\u76EE\u6E90\u7801\uFF08GitHub\uFF09">
                <svg class="icon icon-fill" aria-hidden="true"><use href="#i-github"></use></svg>
            </a>
            <button class="theme-toggle" type="button" data-theme-toggle aria-label="\u5207\u6362\u5230\u591C\u95F4\u6A21\u5F0F" title="\u5207\u6362\u5230\u591C\u95F4\u6A21\u5F0F">
                <svg class="icon icon-moon" aria-hidden="true"><use href="#i-moon"></use></svg>
                <svg class="icon icon-sun" aria-hidden="true"><use href="#i-sun"></use></svg>
                <span class="theme-label" data-theme-label>\u591C\u95F4\u6A21\u5F0F</span>
            </button>
        </div>
    </header>

    <main class="card">
        <div class="eyebrow">Admin Access</div>
        <h1>\u7BA1\u7406\u5458\u767B\u5F55</h1>
        <p class="lede">\u8F93\u5165\u7BA1\u7406\u5458\u5BC6\u7801\uFF0C\u8FDB\u5165\u8BA2\u9605\u63A7\u5236\u53F0\u3002</p>

        <form id="login-form" novalidate>
            <label class="field-label" for="password">\u7BA1\u7406\u5458\u5BC6\u7801</label>
            <div class="input-shell" id="password-shell">
                <svg class="icon field-icon" aria-hidden="true"><use href="#i-lock"></use></svg>
                <input id="password" name="password" type="password" autocomplete="current-password"
                       placeholder="\u8BF7\u8F93\u5165\u7BA1\u7406\u5458\u5BC6\u7801" required aria-describedby="login-error">
                <button class="input-action" id="toggle-password" type="button"
                        aria-label="\u663E\u793A\u5BC6\u7801" aria-pressed="false" title="\u663E\u793A\u5BC6\u7801">
                    <svg class="icon icon-eye" aria-hidden="true"><use href="#i-eye"></use></svg>
                    <svg class="icon icon-eye-off" aria-hidden="true"><use href="#i-eye-off"></use></svg>
                </button>
            </div>

            <div class="form-error" id="login-error" role="alert" hidden>
                <svg class="icon" aria-hidden="true"><use href="#i-alert-circle"></use></svg>
                <span id="login-error-text"></span>
            </div>

            <button class="btn-auth" id="login-btn" type="submit">
                <span class="spinner" aria-hidden="true"></span>
                <span id="login-btn-text">\u767B\u5F55\u5E76\u8FDB\u5165\u9762\u677F</span>
                <svg class="icon arrow" aria-hidden="true"><use href="#i-arrow-right"></use></svg>
            </button>
        </form>

        <p class="foot">
            <span class="foot-lock">
                <svg class="icon" aria-hidden="true"><use href="#i-shield"></use></svg>
                \u4EC5\u9650\u7BA1\u7406\u5458\u8BBF\u95EE
            </span>
            <a class="foot-link" href="https://github.com/CMToolbox/Warp.yaml" target="_blank" rel="noopener noreferrer">
                <svg class="icon icon-fill" aria-hidden="true"><use href="#i-github"></use></svg>
                <span>\u9879\u76EE\u6E90\u7801</span>
                <svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg>
            </a>
        </p>
    </main>
</div>

</body>
</html>`;
}
__name(fallbackLoginHtml, "fallbackLoginHtml");
var LOGIN_FAIL_STORE = /* @__PURE__ */ new Map();
function sweepLoginFailures(now = Date.now()) {
  let removed = 0;
  for (const [ip, entry] of LOGIN_FAIL_STORE) {
    if (!entry || now >= entry.expireAt) {
      LOGIN_FAIL_STORE.delete(ip);
      removed += 1;
    }
  }
  return removed;
}
__name(sweepLoginFailures, "sweepLoginFailures");
function readLoginFailures(ip, now = Date.now()) {
  const entry = LOGIN_FAIL_STORE.get(ip);
  if (!entry) return 0;
  if (now >= entry.expireAt) {
    LOGIN_FAIL_STORE.delete(ip);
    return 0;
  }
  return entry.fails;
}
__name(readLoginFailures, "readLoginFailures");
function enforceLoginFailStoreLimit(ip) {
  if (LOGIN_FAIL_STORE.size <= LOGIN_FAIL_STORE_MAX) return;
  sweepLoginFailures();
  while (LOGIN_FAIL_STORE.size > LOGIN_FAIL_STORE_MAX) {
    const oldest = LOGIN_FAIL_STORE.keys().next().value;
    if (oldest === void 0 || oldest === ip) break;
    LOGIN_FAIL_STORE.delete(oldest);
  }
}
__name(enforceLoginFailStoreLimit, "enforceLoginFailStoreLimit");
function recordLoginFailure(ip) {
  const now = Date.now();
  const expireAt = now + LOGIN_FAIL_TTL * 1e3;
  const entry = LOGIN_FAIL_STORE.get(ip);
  if (entry && now < entry.expireAt) {
    entry.fails += 1;
    entry.expireAt = expireAt;
    return entry.fails;
  }
  if (entry) LOGIN_FAIL_STORE.delete(ip);
  LOGIN_FAIL_STORE.set(ip, { fails: 1, expireAt });
  enforceLoginFailStoreLimit(ip);
  return 1;
}
__name(recordLoginFailure, "recordLoginFailure");
function clearLoginFailures() {
  LOGIN_FAIL_STORE.clear();
}
__name(clearLoginFailures, "clearLoginFailures");
async function handleGetEndpoints(env) {
  const custom = await readCustomEndpoints(env);
  return json({ ok: true, custom: custom || null });
}
__name(handleGetEndpoints, "handleGetEndpoints");
async function handleSetEndpoints(env, request) {
  let payload = {};
  try {
    payload = await request.json();
  } catch {
    payload = {};
  }
  if (payload && payload.reset === true) {
    try {
      await env.KV.delete(KV_CUSTOM_ENDPOINTS);
    } catch {
      return json({ ok: false, error: "\u6E05\u9664\u7AEF\u70B9\u8986\u76D6\u5931\u8D25" }, 500);
    }
    return json({ ok: true, reset: true });
  }
  const candidate = payload && typeof payload === "object" && payload.endpoints && typeof payload.endpoints === "object" ? payload.endpoints : payload;
  const all = isPlainObject(candidate) ? candidate : {};
  const scoped = {};
  for (const key of [PROTOCOL_AWG, MASQUE_ENDPOINT_KEY, PROTOCOL_H2, PROTOCOL_H3]) {
    if (Object.prototype.hasOwnProperty.call(all, key)) scoped[key] = all[key];
  }
  const picked = pickRemoteEndpoints(scoped);
  if (!picked) {
    return json({ ok: false, error: "\u7AEF\u70B9\u914D\u7F6E\u65E0\u6548\uFF1A\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u542B\u975E\u7A7A ips \u4E0E ports \u7684\u5408\u6CD5\u534F\u8BAE\u5757" }, 400);
  }
  const serialized = JSON.stringify(picked);
  if (serialized.length > 65536) {
    return json({ ok: false, error: "\u7AEF\u70B9\u914D\u7F6E\u8FC7\u5927\uFF08\u4E0A\u9650 64KiB\uFF09" }, 413);
  }
  const ok = await kvPutJson(env, KV_CUSTOM_ENDPOINTS, picked);
  if (!ok) return json({ ok: false, error: "\u5199\u5165 KV \u5931\u8D25" }, 500);
  return json({ ok: true, endpoints: picked, bytes: serialized.length });
}
__name(handleSetEndpoints, "handleSetEndpoints");
async function handleGetSettings(env) {
  return json({ ok: true, vpngateLanding: await isVpnGateLandingEnabled(env) });
}
__name(handleGetSettings, "handleGetSettings");
async function handleSetSettings(env, request) {
  let payload = {};
  try {
    payload = await request.json();
  } catch {
    payload = {};
  }
  const val = payload && typeof payload.vpngateLanding === "boolean" ? payload.vpngateLanding : void 0;
  if (val === void 0) {
    return json({ ok: false, error: "\u9700\u8981\u5E03\u5C14\u5B57\u6BB5 vpngateLanding" }, 400);
  }
  const ok = await kvPutJson(env, KV_LANDING_SETTING, { enabled: val });
  if (!ok) return json({ ok: false, error: "\u5199\u5165 KV \u5931\u8D25" }, 500);
  return json({ ok: true, vpngateLanding: val });
}
__name(handleSetSettings, "handleSetSettings");
async function handleGetLanding(env) {
  const pinned = await readPinnedLandingNodes(env);
  return json({
    ok: true,
    customized: !!(pinned && pinned.length),
    count: pinned ? pinned.length : 0,
    names: pinned ? pinned.map((n) => n.name) : [],
    vpngateLanding: await isVpnGateLandingEnabled(env)
  });
}
__name(handleGetLanding, "handleGetLanding");
async function handleSetLanding(env, request) {
  let payload = {};
  try {
    payload = await request.json();
  } catch {
    payload = {};
  }
  if (payload && payload.reset === true) {
    try {
      await env.KV.delete(KV_PINNED_LANDING);
    } catch {
      return json({ ok: false, error: "\u6E05\u9664\u7CBE\u9009\u843D\u5730\u8282\u70B9\u5931\u8D25" }, 500);
    }
    return json({ ok: true, reset: true });
  }
  const candidate = Array.isArray(payload) ? payload : payload && typeof payload === "object" && payload.nodes !== void 0 ? payload.nodes : payload;
  const nodes = sanitizePinnedLandingNodes(candidate);
  if (!nodes) {
    return json({ ok: false, error: "\u843D\u5730\u8282\u70B9\u65E0\u6548\uFF1A\u9700\u8981 1-32 \u4E2A\u542B name/host/port \u4E0E ca/cert/key \u7684\u8282\u70B9" }, 400);
  }
  const ok = await kvPutJson(env, KV_PINNED_LANDING, nodes);
  if (!ok) return json({ ok: false, error: "\u5199\u5165 KV \u5931\u8D25" }, 500);
  return json({ ok: true, count: nodes.length, names: nodes.map((n) => n.name), bytes: JSON.stringify(nodes).length });
}
__name(handleSetLanding, "handleSetLanding");
async function handleLogin(request, env, host, ua) {
  if (request.method !== "POST") return json({ ok: false, error: "\u8BF7\u7528 POST" }, 405);
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  if (readLoginFailures(ip) >= LOGIN_FAIL_LIMIT) {
    return json({ ok: false, error: "\u5C1D\u8BD5\u6B21\u6570\u8FC7\u591A\uFF0C\u8BF7 10 \u5206\u949F\u540E\u518D\u8BD5" }, 429);
  }
  let payload = {};
  try {
    payload = await request.json();
  } catch {
    payload = {};
  }
  const password = payload && typeof payload.password === "string" ? payload.password : "";
  const expect = authKey(env, host, ua);
  const candidate = md5(password + host + ua);
  if (!password || !safeEqual(candidate, expect)) {
    if (readLoginFailures(ip) >= LOGIN_FAIL_LIMIT) {
      return json({ ok: false, error: "\u5C1D\u8BD5\u6B21\u6570\u8FC7\u591A\uFF0C\u8BF7 10 \u5206\u949F\u540E\u518D\u8BD5" }, 429);
    }
    recordLoginFailure(ip);
    return json({ ok: false, error: "\u5BC6\u7801\u9519\u8BEF" }, 401);
  }
  LOGIN_FAIL_STORE.delete(ip);
  const headers = new Headers(JSON_HEADERS);
  headers.set("set-cookie", sessionCookie(expect, COOKIE_MAX_AGE));
  return new Response(JSON.stringify({ ok: true, key: expect }), { status: 200, headers });
}
__name(handleLogin, "handleLogin");
function handleLogout() {
  const headers = new Headers(JSON_HEADERS);
  headers.set("set-cookie", sessionCookie("", 0));
  return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
}
__name(handleLogout, "handleLogout");
async function handleStatus(env, url, host, ua) {
  const token = await ensureSubToken(env, host, ua);
  const wg = await kvJson(env, KV_WG);
  const masque = await kvJson(env, KV_MASQUE);
  const masked = maskToken(token);
  return json({
    ok: true,
    initialized: !!(wg && masque),
    kv: !!(env && env.KV),
    admin: !!(env && env.ADMIN),
    rawBase: rawBase(env),
    subTokenMasked: masked,
    subUrlMasked: `${url.origin}/sub?token=${masked}`,
    wg: wgSummary(wg),
    masque: masqueSummary(masque)
  });
}
__name(handleStatus, "handleStatus");
async function handleSubToken(env, url, host, ua) {
  const token = await ensureSubToken(env, host, ua);
  return json({ ok: true, token, subUrl: `${url.origin}/sub?token=${token}` });
}
__name(handleSubToken, "handleSubToken");
async function handleSubTokenReset(env, url, host, ua) {
  const previous = await readSubTokenRecord(env);
  const next = uniqueSubToken(env, host, ua, previous);
  await kvPutJson(env, KV_SUB_TOKEN, next);
  const token = next.token;
  return json({ ok: true, token, subUrl: `${url.origin}/sub?token=${token}` });
}
__name(handleSubTokenReset, "handleSubTokenReset");
async function handleKeys(env) {
  const wg = await kvJson(env, KV_WG);
  const masque = await kvJson(env, KV_MASQUE);
  return json({ ok: true, wg: wg || null, masque: masque || null });
}
__name(handleKeys, "handleKeys");
function isShadowrocketUa(ua) {
  return String(ua === null || ua === void 0 ? "" : ua).toLowerCase().includes("shadowrocket");
}
__name(isShadowrocketUa, "isShadowrocketUa");
function requestClientIp(request) {
  const headers = request && request.headers;
  if (!headers) return "";
  const cf = headers.get("CF-Connecting-IP");
  if (cf && cf.trim()) return cf.trim();
  const xff = headers.get("X-Forwarded-For");
  if (xff && xff.trim()) return xff.split(",")[0].trim();
  const real = headers.get("X-Real-IP");
  return real && real.trim() ? real.trim() : "";
}
__name(requestClientIp, "requestClientIp");
function isIpv6Request(request) {
  return isIpv6Address(requestClientIp(request));
}
__name(isIpv6Request, "isIpv6Request");
async function handleSub(env, url, ua, includeIpv6 = false) {
  if (!env || !env.KV) return subNotFound();
  if (!url.searchParams.has("token")) return subNotFound();
  const token = url.searchParams.get("token") || "";
  if (!token) return subNotFound();
  const stored = await readSubToken(env);
  if (!stored || !safeEqual(token, stored)) return subNotFound();
  const wg = await kvJson(env, KV_WG);
  const masque = await kvJson(env, KV_MASQUE);
  if (!wg || !masque) return subNotFound();
  const shadowrocket = isShadowrocketUa(ua);
  let body = "";
  try {
    if (shadowrocket) {
      const endpoints = await resolveEndpoints(env, ua);
      body = \u751F\u6210Shadowrocket\u8BA2\u9605(wg, masque, endpoints, includeIpv6);
    } else {
      const [landingEnabled, endpoints] = await Promise.all([
        isVpnGateLandingEnabled(env),
        resolveEndpoints(env, ua)
      ]);
      let vpnGateNodes = [];
      if (landingEnabled) {
        const pinned = await readPinnedLandingNodes(env);
        vpnGateNodes = pinned || await loadVPNGatePool(env);
      }
      body = \u751F\u6210\u5B8C\u6574\u914D\u7F6E(wg, masque, vpnGateNodes, endpoints, includeIpv6);
    }
  } catch {
    return subNotFound();
  }
  if (shadowrocket) {
    return new Response(body, { status: 200, headers: TEXT_HEADERS });
  }
  return new Response(body, {
    status: 200,
    headers: {
      "content-type": "application/x-yaml; charset=utf-8",
      "content-disposition": 'attachment; filename="Warp.yaml"',
      "Profile-web-page-url": url.protocol + "//" + url.host,
      "Cache-Control": "no-store",
      "profile-update-interval": "24"
    }
  });
}
__name(handleSub, "handleSub");
async function handleStats(env, method = "GET", ua = "") {
  const endpoints = await resolveEndpoints(env, ua);
  const stats = \u7EDF\u8BA1\u8282\u70B9\u6570(endpoints);
  if (method === "HEAD") return new Response(null, { status: 200, headers: JSON_HEADERS });
  return json(stats);
}
__name(handleStats, "handleStats");
var worker_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;
    const host = url.hostname;
    const ua = requestUa(request);
    const method = request.method.toUpperCase();
    try {
      if (pathname === "/sub") {
        if (method !== "GET" && method !== "HEAD") return subNotFound();
        return await handleSub(env, url, ua, isIpv6Request(request));
      }
      if (pathname === "/stats" || pathname === "/api/stats") {
        if (method !== "GET" && method !== "HEAD") return text("\u8BF7\u7528 GET", 405);
        return await handleStats(env, method, ua);
      }
      if (pathname === "/" || pathname === "/index.html") {
        if (method !== "GET" && method !== "HEAD") return text("\u8BF7\u7528 GET", 405);
        if (env && env.ADMIN && requireAuth(request, env, host, ua)) {
          return new Response(null, { status: 302, headers: LOGIN_REDIRECT_HEADERS });
        }
        const base = rawBase(env);
        try {
          const r = await fetch(`${base}/login.html`, { cf: { cacheEverything: true, cacheTtl: 300 } });
          if (r.ok) {
            const body = await r.text();
            return new Response(method === "HEAD" ? null : body, {
              status: 200,
              headers: HTML_HEADERS
            });
          }
        } catch {
        }
        const fallback = fallbackLoginHtml();
        return new Response(method === "HEAD" ? null : fallback, { status: 200, headers: HTML_HEADERS });
      }
      if (pathname === "/admin" || pathname.startsWith("/admin/")) {
        if (!env || !env.ADMIN) return text("\u672A\u914D\u7F6E ADMIN", 503);
        if (!requireAuth(request, env, host, ua)) {
          const accept = request.headers.get("accept") || "";
          if (accept.includes("text/html")) {
            return new Response(null, { status: 302, headers: { location: "/" } });
          }
          return text("\u672A\u6388\u6743", 401);
        }
        if (pathname === "/admin") {
          return new Response(null, { status: 301, headers: { location: "/admin/" } });
        }
        return await serveAdminAsset(env, url);
      }
      if (pathname === "/api" || pathname.startsWith("/api/")) {
        if (!env || !env.ADMIN) return json({ ok: false, error: "\u672A\u914D\u7F6E ADMIN" }, 503);
        if (!env.KV) return json({ ok: false, error: "\u672A\u7ED1\u5B9A KV \u547D\u540D\u7A7A\u95F4" }, 500);
        if (pathname === "/api/login") {
          return await handleLogin(request, env, host, ua);
        }
        if (!requireAuth(request, env, host, ua)) {
          return json({ ok: false, error: "\u672A\u6388\u6743" }, 401);
        }
        if (pathname === "/api/endpoints") {
          if (method === "GET") return await handleGetEndpoints(env);
          if (method === "POST" || method === "PUT") return await handleSetEndpoints(env, request);
          return json({ ok: false, error: "\u8BF7\u7528 GET / POST" }, 405);
        }
        if (pathname === "/api/settings") {
          if (method === "GET") return await handleGetSettings(env);
          if (method === "POST" || method === "PUT") return await handleSetSettings(env, request);
          return json({ ok: false, error: "\u8BF7\u7528 GET / POST" }, 405);
        }
        if (pathname === "/api/landing") {
          if (method === "GET") return await handleGetLanding(env);
          if (method === "POST" || method === "PUT") return await handleSetLanding(env, request);
          return json({ ok: false, error: "\u8BF7\u7528 GET / POST" }, 405);
        }
        if (pathname === "/api/logout") {
          if (method !== "POST") return json({ ok: false, error: "\u8BF7\u7528 POST" }, 405);
          return handleLogout();
        }
        if (pathname === "/api/status") {
          if (method !== "GET") return json({ ok: false, error: "\u8BF7\u7528 GET" }, 405);
          return await handleStatus(env, url, host, ua);
        }
        if (pathname === "/api/subtoken") {
          if (method !== "GET") return json({ ok: false, error: "\u8BF7\u7528 GET" }, 405);
          return await handleSubToken(env, url, host, ua);
        }
        if (pathname === "/api/subtoken/reset") {
          if (method !== "POST") return json({ ok: false, error: "\u8BF7\u7528 POST" }, 405);
          return await handleSubTokenReset(env, url, host, ua);
        }
        if (pathname === "/api/reg") {
          if (method !== "POST") return json({ ok: false, error: "\u8BF7\u7528 POST" }, 405);
          return await handleReg(env, request);
        }
        if (pathname === "/api/keys") {
          if (method !== "GET") return json({ ok: false, error: "\u8BF7\u7528 GET" }, 405);
          return await handleKeys(env);
        }
        return json({ ok: false, error: "\u672A\u77E5\u63A5\u53E3" }, 404);
      }
      return text("Not Found", 404);
    } catch (e) {
      if (e && e.code === "RATE_LIMITED") {
        return json({ ok: false, error: errText(e) }, 429);
      }
      return json({ ok: false, error: `\u5185\u90E8\u9519\u8BEF\uFF1A${errText(e)}` }, 500);
    }
  }
};
export {
  GetAmneziaWG,
  GetMASQUEH2,
  GetMASQUEH3,
  clearKvCache,
  clearLoginFailures,
  worker_default as default,
  md5,
  parseEndpoint,
  renderMihomoConfig,
  safeEqual,
  \u751F\u6210Shadowrocket\u8BA2\u9605,
  \u751F\u6210Shadowrocket\u94FE\u63A5,
  \u751F\u6210\u5B8C\u6574\u914D\u7F6E
};
//# sourceMappingURL=_worker.js.map


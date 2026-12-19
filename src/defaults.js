var lH = {};
tN(lH, {
  T3_CODE_VIEW_TYPE: () => id,
  T3_ICON_ID: () => Zh,
  default: () => em,
});
module.exports = nN(lH);
var KM = require("node:child_process"),
  GM = se(vt()),
  XM = se(tw()),
  nt = require("obsidian");
var vw = se(require("node:fs")),
  xw = se(require("node:path"));
var nw = ["image/gif", "image/jpeg", "image/png", "image/webp"],
  Ey = {
    serverUrlOverride: "",
    bearerToken: "",
    t3HomeDir: "",
    t3CliPath: "",
    autoStartServer: !0,
    autoRegisterVaultProject: !1,
    autoAttachActiveNote: !1,
    defaultRuntimeMode: "approval-required",
    defaultInteractionMode: "default",
    selectedThreadId: "",
    selectedProjectId: "",
    sidebarOpen: !0,
    favoriteModels: [],
  };
var xO = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".avif": "image/avif",
    ".heic": "image/heic",
    ".heif": "image/heif",
    ".bmp": "image/bmp",
    ".ico": "image/x-icon",
    ".pdf": "application/pdf",
    ".md": "text/markdown",
    ".markdown": "text/markdown",
    ".txt": "text/plain",
    ".log": "text/plain",
    ".csv": "text/csv",
    ".tsv": "text/tab-separated-values",
    ".json": "application/json",
    ".ipynb": "application/json",
    ".jsonl": "application/x-ndjson",
    ".yaml": "application/yaml",
    ".yml": "application/yaml",
    ".toml": "application/toml",
    ".xml": "application/xml",
    ".html": "text/html",
    ".htm": "text/html",
    ".css": "text/css",
    ".scss": "text/plain",
    ".js": "text/javascript",
    ".mjs": "text/javascript",
    ".cjs": "text/javascript",
    ".ts": "text/plain",
    ".tsx": "text/plain",
    ".jsx": "text/plain",
    ".py": "text/plain",
    ".rb": "text/plain",
    ".go": "text/plain",
    ".rs": "text/plain",
    ".java": "text/plain",
    ".kt": "text/plain",
    ".swift": "text/plain",
    ".c": "text/plain",
    ".cpp": "text/plain",
    ".h": "text/plain",
    ".hpp": "text/plain",
    ".cs": "text/plain",
    ".php": "text/plain",
    ".sh": "text/plain",
    ".zsh": "text/plain",
    ".bash": "text/plain",
    ".sql": "text/plain",
    ".tex": "text/plain",
    ".ini": "text/plain",
    ".conf": "text/plain",
    ".env": "text/plain",
    ".diff": "text/plain",
    ".patch": "text/plain",
  },
  kO = new Set([
    ".md",
    ".markdown",
    ".txt",
    ".log",
    ".csv",
    ".tsv",
    ".json",
    ".jsonl",
    ".ipynb",
    ".yaml",
    ".yml",
    ".toml",
    ".xml",
    ".html",
    ".htm",
    ".css",
    ".scss",
    ".less",
    ".js",
    ".mjs",
    ".cjs",
    ".ts",
    ".tsx",
    ".jsx",
    ".py",
    ".rb",
    ".go",
    ".rs",
    ".java",
    ".kt",
    ".swift",
    ".c",
    ".cc",
    ".cpp",
    ".h",
    ".hpp",
    ".cs",
    ".php",
    ".sh",
    ".zsh",
    ".bash",
    ".sql",
    ".tex",
    ".ini",
    ".conf",
    ".cfg",
    ".env",
    ".gitignore",
    ".diff",
    ".patch",
    ".svg",
  ]),
  SO = new Set([
    "application/json",
    "application/ld+json",
    "application/x-ndjson",
    "application/yaml",
    "application/x-yaml",
    "application/toml",
    "application/xml",
    "application/javascript",
    "application/x-javascript",
    "application/typescript",
    "application/x-sh",
    "application/sql",
    "image/svg+xml",
  ]),
  iw = new Set([
    "image/png",
    "image/jpeg",
    "image/gif",
    "image/webp",
    "image/avif",
    "image/bmp",
    "image/x-icon",
    "image/vnd.microsoft.icon",
    "image/svg+xml",
  ]);
function Ly(t) {
  let e = t.trim().toLowerCase(),
    n = e.split(/[\\/]/).pop() || e;
  if (n === ".gitignore" || n === ".env") return n;
  let r = n.lastIndexOf(".");
  return r > 0 ? n.slice(r) : "";
}
function sw(t) {
  return t ? t.split(";")[0].trim().toLowerCase() : "";
}
function Ff(t, e) {
  let n = sw(e);
  if (n && n !== "application/octet-stream") return n;
  let r = Ly(t);
  return xO[r] || n || "application/octet-stream";
}
function lw(t) {
  let e = sw(t);
  return nw.includes(e);
}
function wO(t) {
  let e = Ff(t.name, t.mimeType);
  return { type: lw(e) ? "image" : "file", mimeType: e };
}
function CO(t) {
  return t.type === "image" ? !0 : lw(t.mimeType || "");
}
function zf(t, e) {
  if (e.length >= 100)
    return {
      ok: !1,
      error: `Puoi allegare al massimo ${100} file per messaggio.`,
    };
  if (!Number.isFinite(t.sizeBytes) || t.sizeBytes < 1)
    return {
      ok: !1,
      error: "Il file \xE8 vuoto e non pu\xF2 essere allegato.",
    };
  let n = wO(t);
  if (n.type === "image") {
    if (t.sizeBytes > 10485760)
      return {
        ok: !1,
        error: `L'immagine supera il limite di ${Hn(10485760)} (${Hn(t.sizeBytes)}).`,
      };
    if (
      e.reduce((o, a) => o + (CO(a) ? Math.max(0, a.sizeBytes || 0) : 0), 0) +
        t.sizeBytes >
      83886080
    )
      return {
        ok: !1,
        error: `Le immagini per messaggio possono pesare al massimo ${Hn(83886080)} in totale.`,
      };
  } else if (t.sizeBytes > 52428800)
    return {
      ok: !1,
      error: `Il file supera il limite di ${Hn(52428800)} (${Hn(t.sizeBytes)}).`,
    };
  return { ok: !0, ...n };
}
function Hn(t) {
  if (!Number.isFinite(t) || t < 0) return "0 B";
  if (t < 1024) return `${Math.round(t)} B`;
  let e = t / 1024;
  if (e < 1024) return `${e < 10 ? e.toFixed(1) : Math.round(e)} KB`;
  let n = e / 1024;
  return n < 1024
    ? `${n < 10 ? n.toFixed(1) : Math.round(n)} MB`
    : `${(n / 1024).toFixed(1)} GB`;
}
function Os(t) {
  let e = Ly(t);
  return e ? e.replace(/^\./, "").toUpperCase().slice(0, 6) : "FILE";
}
function Ty(t) {
  return t.source && t.source._tag === "pasted-text"
    ? "Pasted text"
    : t.name || "Allegato";
}
function Ac(t) {
  let e = Ff(t.name || "", t.mimeType);
  return t.type === "image" ? !0 : iw.has(e);
}
function Uf(t) {
  let e = Ff(t.name, t.mimeType),
    n = Ly(t.name);
  return t.type === "image" || (iw.has(e) && e !== "image/svg+xml")
    ? "image"
    : e === "application/pdf" || n === ".pdf"
      ? "pdf"
      : e === "image/svg+xml" || n === ".svg"
        ? "image"
        : e === "text/html" || n === ".html" || n === ".htm"
          ? "html"
          : e.startsWith("text/") || SO.has(e) || kO.has(n)
            ? "text"
            : "unsupported";
}
function cw(t) {
  let e = Math.min(t.byteLength, 8192);
  for (let n = 0; n < e; n += 1) if (t[n] === 0) return !0;
  return !1;
}
function uw(t) {
  if (!Array.isArray(t)) return [];
  let e = [];
  for (let n of t) {
    if (!n || typeof n != "object") continue;
    let r = n;
    if (typeof r.id != "string" || !r.id) continue;
    let o = typeof r.name == "string" && r.name ? r.name : r.id,
      a = Ff(o, typeof r.mimeType == "string" ? r.mimeType : void 0),
      i =
        typeof r.sizeBytes == "number" && Number.isFinite(r.sizeBytes)
          ? r.sizeBytes
          : 0,
      s = typeof r.type == "string" && r.type ? r.type : "file",
      l = r.source && typeof r.source == "object" ? r.source : void 0;
    e.push({
      type: s,
      id: r.id,
      name: o,
      mimeType: a,
      sizeBytes: i,
      ...(l ? { source: l } : {}),
    });
  }
  return e;
}
var Oc = se(require("node:fs")),
  Ay = se(require("node:os")),
  si = se(require("node:path")),
  mw = se(require("node:http")),
  gw = se(require("node:https")),
  yw = require("node:child_process"),
  bw = require("node:util");
var da = se(require("node:fs")),
  $f = se(require("node:os")),
  dn = se(require("node:path")),
  dw = require("node:child_process"),
  fw = require("node:util"),
  Mc = (0, fw.promisify)(dw.execFile);

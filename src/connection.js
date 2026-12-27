async function Nc(t, e, n, r) {
  let o = { ...process.env, T3CODE_HOME: n };
  if (process.platform !== "win32") return Mc(t, e, { env: o, timeout: r });
  if (!/\.(?:cmd|bat)$/i.test(t))
    return Mc(t, e, { env: o, timeout: r, windowsHide: !0 });
  let a = da.readFileSync(t, "utf8"),
    i = /^@echo off\r?\n"([^"\r\n]+\\t3\.exe)" %\*\s*$/i.exec(a)?.[1];
  if (i && dn.isAbsolute(i))
    return Mc(i, e, { env: o, timeout: r, windowsHide: !0 });
  if (
    /^rem Written by T3 Code: runs the desktop app's bundled t3 CLI\.\r?$/m.test(
      a,
    )
  ) {
    let c =
      /^:run\r?\n"([^"\r\n]+\.exe)" "([^"\r\n]+\\apps\\server\\dist\\bin\.mjs)" %\*\r?$/im.exec(
        a,
      );
    if (c) {
      let d = c[1].replace(/%%/g, "%"),
        f = c[2].replace(/%%/g, "%");
      if (dn.isAbsolute(d) && dn.isAbsolute(f))
        return Mc(d, [f, ...e], {
          env: {
            ...o,
            ELECTRON_RUN_AS_NODE: "1",
            T3CODE_CLI_PATH: dn.resolve(t),
          },
          timeout: r,
          windowsHide: !0,
        });
    }
  }
  let l = [dn.resolve(t), ...e].map((c, d) => {
      if (/["\x00-\x1f]/.test(c))
        throw new Error("Argomento non valido per il launcher T3 su Windows.");
      let f = `T3_OBSIDIAN_CLI_${d}`;
      return (
        (o[f] = d === 0 ? c : c.replace(/\\+$/, (p) => p + p)),
        `"%${f}%"`
      );
    }),
    u = dn.join(process.env.SystemRoot || "C:\\Windows", "System32", "cmd.exe");
  return Mc(u, ["/d", "/v:off", "/s", "/c", `"${l.join(" ")}"`], {
    env: o,
    timeout: r,
    windowsHide: !0,
    windowsVerbatimArguments: !0,
  });
}
var My = (0, bw.promisify)(yw.execFile);
function Ny(t) {
  let e = si.join(t, "userdata", "server-runtime.json");
  try {
    if (!Oc.existsSync(e)) return null;
    let n = Oc.readFileSync(e, "utf8"),
      r = JSON.parse(n);
    if (!r.origin && (!r.host || !r.port)) return null;
    let o = r.origin || `http://${r.host}:${r.port}`;
    return {
      version: r.version ?? 1,
      pid: r.pid,
      host: r.host || "127.0.0.1",
      port: r.port || 3773,
      origin: o.replace(/\/+$/, ""),
      serverVersion: r.serverVersion,
    };
  } catch {
    return null;
  }
}
function Ps(t, e = {}) {
  return new Promise((n, r) => {
    let o = new URL(t),
      i = (o.protocol === "https:" ? gw : mw).request(
        o,
        {
          method: e.method || "GET",
          headers: e.headers || {},
          timeout: e.timeoutMs ?? 5e3,
        },
        (s) => {
          let l = [];
          (s.on("data", (u) => l.push(Buffer.isBuffer(u) ? u : Buffer.from(u))),
            s.on("end", () => {
              let u = Buffer.concat(l).toString("utf8"),
                c = u;
              try {
                c = u ? JSON.parse(u) : {};
              } catch {}
              n({ status: s.statusCode ?? 0, data: c });
            }));
        },
      );
    (i.on("timeout", () => i.destroy(new Error(`Request timeout: ${t}`))),
      i.on("error", r),
      e.body && i.write(e.body),
      i.end());
  });
}
function Wf(t, e = {}) {
  return new Promise((n, r) => {
    if (e.signal?.aborted) {
      r(new Error("Richiesta annullata"));
      return;
    }
    let o = new URL(t),
      a = o.protocol === "https:" ? gw : mw,
      i = e.maxBytes ?? 50 * 1024 * 1024,
      s = !1,
      l = (f) => {
        s || ((s = !0), c(), r(f));
      },
      u = () => {
        (l(new Error("Richiesta annullata")), d.destroy());
      },
      c = () => {
        e.signal && e.signal.removeEventListener("abort", u);
      };
    e.signal && e.signal.addEventListener("abort", u, { once: !0 });
    let d = a.request(
      o,
      {
        method: e.method || "GET",
        headers: e.headers || {},
        timeout: e.timeoutMs ?? 6e4,
      },
      (f) => {
        let p = f.headers["content-length"],
          h = typeof p == "string" ? Number.parseInt(p, 10) : NaN;
        if (Number.isFinite(h) && h > i) {
          (l(new Error(`File troppo grande (${h} byte, limite ${i} byte).`)),
            d.destroy());
          return;
        }
        let m = [],
          b = 0;
        (f.on("data", (g) => {
          if (s) return;
          let v = Buffer.isBuffer(g) ? g : Buffer.from(g);
          if (((b += v.byteLength), b > i)) {
            (l(
              new Error(
                `File supera il limite massimo consentito (${i} byte).`,
              ),
            ),
              d.destroy());
            return;
          }
          m.push(v);
        }),
          f.on("end", () => {
            if (s) return;
            ((s = !0), c());
            let g = Buffer.concat(m, b),
              v = f.headers["content-type"],
              x = f.headers["content-disposition"];
            n({
              status: f.statusCode ?? 0,
              contentType:
                typeof v == "string" ? v : (Array.isArray(v) && v[0]) || "",
              contentDisposition:
                typeof x == "string" ? x : (Array.isArray(x) && x[0]) || "",
              bytes: new Uint8Array(g.buffer, g.byteOffset, g.byteLength),
            });
          }),
          f.on("error", (g) => {
            l(g instanceof Error ? g : new Error(String(g)));
          }));
      },
    );
    (d.on("timeout", () => {
      (l(new Error(`Request timeout: ${t}`)), d.destroy());
    }),
      d.on("error", (f) => l(f instanceof Error ? f : new Error(String(f)))),
      d.end());
  });
}
var Rc = class extends Error {
  constructor(n, r) {
    super(n);
    this.service = r;
    this.name = "EngineOfflineError";
  }
};
function IO(t) {
  if (!t || !Number.isInteger(t) || t <= 0) return !1;
  try {
    return (process.kill(t, 0), !0);
  } catch (e) {
    return !!(e && typeof e == "object" && "code" in e && e.code === "EPERM");
  }
}
function EO() {
  return process.platform === "darwin"
    ? si.join(
        Ay.homedir(),
        "Library",
        "LaunchAgents",
        "com.t3tools.t3code.service.plist",
      )
    : process.platform === "linux"
      ? si.join(Ay.homedir(), ".config", "systemd", "user", "t3code.service")
      : process.platform === "win32" && process.env.LOCALAPPDATA
        ? si.join(process.env.LOCALAPPDATA, "t3code", "t3code-task.xml")
        : "";
}
async function pw() {
  if (
    process.platform === "win32" &&
    process.env.USERDOMAIN &&
    process.env.USERNAME
  ) {
    let e = `t3code-${process.env.USERDOMAIN}-${process.env.USERNAME}`,
      n = si.join(
        process.env.SystemRoot || "C:\\Windows",
        "System32",
        "schtasks.exe",
      );
    try {
      return (
        await My(n, ["/Query", "/TN", e, "/HRESULT"], {
          timeout: 3e3,
          windowsHide: !0,
        }),
        "installed"
      );
    } catch (r) {
      let o = r.code;
      if (typeof o == "number" && o >>> 0 === 2147942402)
        return "not-installed";
    }
  }
  let t = EO();
  return t ? (Oc.existsSync(t) ? "installed" : "not-installed") : "unknown";
}
async function hw() {
  try {
    if (process.platform === "win32") {
      let t = si.join(
          process.env.SystemRoot || "C:\\Windows",
          "System32",
          "tasklist.exe",
        ),
        { stdout: e } = await My(t, ["/fo", "csv", "/nh"], {
          timeout: 3e3,
          windowsHide: !0,
        });
      return /^"T3 Code(?: \((?:Beta|Nightly|Alpha)\))?\.exe",/im.test(e);
    }
    return process.platform !== "darwin"
      ? !1
      : (await My(
          "pgrep",
          ["-f", "MacOS/T3 Code( \\((Beta|Nightly|Alpha)\\))?$"],
          { timeout: 2e3 },
        ),
        !0);
  } catch {
    return !1;
  }
}
// With its local environment off, an open desktop app is only a client of the service.
async function t3DesktopHostsEngine(home) {
  if (!(await hw())) return false;
  try {
    const file = si.join(home, "userdata", "desktop-settings.json");
    return JSON.parse(Oc.readFileSync(file, "utf8")).localEnvironmentEnabled !== false;
  } catch {
    return true;
  }
}
// Desktop 0.1.18 is the first version that opens while the service owns the T3 home.
function t3OpensBesideService(output) {
  const version = /(\d+)\.(\d+)\.(\d+)/.exec(output)?.slice(1).map(Number);
  if (!version) return false;
  const [major, minor, patch] = version;
  return major > 0 || minor > 1 || (minor === 1 && patch >= 18);
}
var qf = class {
  lastServiceStartAt = 0;
  serviceStartInflight = null;
  async probeLiveRuntime(e) {
    let n = Ny(e);
    return !n || (n.pid && !IO(n.pid))
      ? null
      : (await this.checkSession(n.origin))
        ? n
        : null;
  }
  async startService(e) {
    if (this.serviceStartInflight) return this.serviceStartInflight;
    let n = fa(e),
      r = ii(e, n);
    return (
      (this.serviceStartInflight = (async () => {
        if (await t3DesktopHostsEngine(n)) {
          if (await this.probeLiveRuntime(n)) return;
          throw new Error(
            "T3 Code Desktop \xE8 aperto: attendi che finisca l'avvio oppure chiudilo prima di avviare il servizio.",
          );
        }
        let o = (await pw()) === "installed" ? "restart" : "install";
        if (!r)
          throw new Error(
            "CLI `t3` non trovata: impossibile avviare il servizio T3.",
          );
        if (
          o === "install" &&
          t3Desktop() &&
          !t3OpensBesideService((await Nc(r, ["--version"], n, 1e4)).stdout)
        )
          throw new Error(
            t3Label(
              "Update T3 Code Desktop to 0.1.18 or newer first. Older versions cannot open while the service runs.",
              "Aggiorna prima T3 Code Desktop alla 0.1.18 o successiva. Le versioni precedenti non si aprono mentre il servizio \xE8 attivo.",
            ),
          );
        this.lastServiceStartAt = Date.now();
        try {
          await Nc(r, ["service", o, "--base-dir", n], n, 6e4);
        } catch (a) {
          let i = a;
          throw new Error(
            `\`t3 service ${o}\` fallito: ${(i.stderr || i.message || String(a)).trim()}`,
          );
        }
      })().finally(() => {
        this.serviceStartInflight = null;
      })),
      this.serviceStartInflight
    );
  }
  async waitForRuntime(e, n) {
    let r = Date.now() + n;
    for (; Date.now() < r;) {
      let o = await this.probeLiveRuntime(e);
      if (o) return o;
      await new Promise((a) => setTimeout(a, 400));
    }
    return null;
  }
  async checkSession(e, n) {
    try {
      let r = {};
      n && (r.Authorization = `Bearer ${n}`);
      let o = await Ps(`${e}/api/auth/session`, {
        method: "GET",
        headers: r,
        timeoutMs: 2500,
      });
      return o.status >= 200 &&
        o.status < 300 &&
        typeof o.data == "object" &&
        o.data !== null
        ? o.data
        : null;
    } catch {
      return null;
    }
  }
  async issueTokenViaCli(e, n) {
    if (!e)
      throw new Error(
        "CLI `t3` non trovata. Specifica il percorso di `t3` nelle impostazioni o inserisci un token manuale.",
      );
    let r = [
        "auth",
        "session",
        "issue",
        "--base-dir",
        n,
        "--label",
        "Obsidian T3 Code",
        "--ttl",
        "24h",
        "--token-only",
      ],
      { stdout: o, stderr: a } = await Nc(e, r, n, 1e4),
      i = o.trim().split(/\r?\n/).pop()?.trim() || "";
    if (!i)
      throw new Error(
        `Impossibile emettere il token T3: ${a || "output vuoto"}`,
      );
    return i;
  }
  async ensureServerRunning(e, n) {
    let r = e.serverUrlOverride.trim().replace(/\/+$/, "");
    if (r) {
      if (!(await this.checkSession(r, e.bearerToken.trim())))
        throw new Error(`Server T3 non raggiungibile su ${r}`);
      return { httpBaseUrl: r };
    }
    let o = await this.probeLiveRuntime(n);
    if (o) return { httpBaseUrl: o.origin, serverVersion: o.serverVersion };
    let [a, i] = await Promise.all([pw(), t3DesktopHostsEngine(n)]);
    if (i) {
      let s = await this.waitForRuntime(n, 15e3);
      if (s) return { httpBaseUrl: s.origin, serverVersion: s.serverVersion };
    } else if (
      e.autoStartServer &&
      a === "installed" &&
      Date.now() - this.lastServiceStartAt > 6e4
    )
      try {
        await this.startService(e);
        let s = await this.waitForRuntime(n, 2e4);
        if (s) return { httpBaseUrl: s.origin, serverVersion: s.serverVersion };
      } catch {}
    else {
      let s = await this.waitForRuntime(n, 1500);
      if (s) return { httpBaseUrl: s.origin, serverVersion: s.serverVersion };
    }
    throw new Rc(
      i
        ? "Engine T3 non raggiungibile. Verifica che T3 Code Desktop abbia completato l'avvio."
        : a === "installed"
          ? "Engine T3 non attivo: il servizio in background \xE8 installato ma non risponde."
          : "Engine T3 non attivo. Apri T3 Code Desktop o avvia il servizio in background.",
      a,
    );
  }
  async resolveEndpoint(e, n) {
    let r = fa(e),
      o = ii(e, r),
      { httpBaseUrl: a, serverVersion: i } = await this.ensureServerRunning(
        e,
        r,
      ),
      s = e.bearerToken.trim();
    if (
      !e.serverUrlOverride.trim() &&
      !/^https?:\/\/(127\.0\.0\.1|localhost|\[::1\])(:\d+)?$/i.test(a)
    )
      throw new Error(
        "Per un server remoto configura esplicitamente il suo URL.",
      );
    if (s && (await this.checkSession(a, s))?.authenticated)
      return {
        httpBaseUrl: a,
        wsBaseUrl: a.replace(/^http/i, "ws"),
        bearerToken: s,
        serverVersion: i,
      };
    if (/^https?:\/\/(127\.0\.0\.1|localhost|\[::1\])(:\d+)?$/i.test(a) && o) {
      if (
        ((s = await this.issueTokenViaCli(o, r)),
        !(await this.checkSession(a, s))?.authenticated)
      )
        throw new Error(
          "Token emesso da `t3 auth session issue`, ma l'autenticazione locale \xE8 fallita.",
        );
      return (
        await n(s),
        {
          httpBaseUrl: a,
          wsBaseUrl: a.replace(/^http/i, "ws"),
          bearerToken: s,
          serverVersion: i,
        }
      );
    }
    throw new Error(
      "Autenticazione richiesta. Esegui `t3 auth session issue --token-only` o `t3 pair` e inserisci il token nelle impostazioni.",
    );
  }
  async getWebSocketUrl(e) {
    let n = await Ps(`${e.httpBaseUrl}/api/auth/websocket-ticket`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${e.bearerToken}`,
        "Content-Type": "application/json",
      },
      body: "{}",
    });
    if (n.status < 200 || n.status >= 300 || !n.data?.ticket)
      throw new Error(
        `Impossibile ottenere il websocket-ticket (${n.status}): ${n.data?.message || JSON.stringify(n.data)}`,
      );
    let r = new URL("/ws", e.wsBaseUrl);
    return (
      r.searchParams.set("orchestrationProtocol", "2"),
      r.searchParams.set("wsTicket", n.data.ticket),
      r.toString()
    );
  }
};
function li(t) {
  if (!t || typeof t != "object") return String(t ?? "Errore RPC sconosciuto");
  let e = t;
  if (typeof e.message == "string" && e.message) return e.message;
  if (e.error && typeof e.error == "object") return li(e.error);
  if (e.defect && typeof e.defect == "object") return li(e.defect);
  if (Array.isArray(e.failures) && e.failures.length > 0)
    return li(e.failures[0]);
  if (e.left) return li(e.left);
  try {
    return JSON.stringify(t);
  } catch {
    return "Errore RPC";
  }
}
var Vf = class {
  constructor(e, n, r) {
    this.serverManager = e;
    this.getSettings = n;
    this.saveToken = r;
  }
  ws = null;
  nextId = 1;
  unaryPending = new Map();
  streamHandlers = new Map();
  pingTimer = null;
  reconnectTimer = null;
  retryAttempt = 0;
  offlineService = null;
  runtimeWatcher = null;
  runtimeDebounce = null;
  disposed = !1;
  connecting = null;
  state = "disconnected";
  lastError = null;
  endpoint = null;
  stateListeners = new Set();
  assetUrlCache = new Map();
  assetUrlInflight = new Map();
  onStateChange(e) {
    return (
      this.stateListeners.add(e),
      e(this.state, this.lastError),
      () => {
        this.stateListeners.delete(e);
      }
    );
  }
  getConnectionState() {
    return {
      state: this.state,
      error: this.lastError,
      endpoint: this.endpoint,
    };
  }
  setState(e, n = null) {
    ((this.state = e), (this.lastError = n));
    for (let r of this.stateListeners) r(e, n);
  }
  async connect(e = {}) {
    if (this.connecting) return this.connecting;
    (e.background || (this.retryAttempt = 0),
      (this.connecting = this.openConnection(!!e.background)));
    try {
      await this.connecting;
    } finally {
      this.connecting = null;
    }
  }
  isEngineOffline() {
    return this.offlineService !== null;
  }
  getOfflineServiceState() {
    return this.offlineService;
  }
  async openConnection(e) {
    if (
      !this.disposed &&
      !(
        this.ws &&
        (this.ws.readyState === WebSocket.OPEN ||
          this.ws.readyState === WebSocket.CONNECTING)
      )
    ) {
      (e && this.state === "error") || this.setState("connecting", null);
      try {
        let n = this.getSettings(),
          r = await this.serverManager.resolveEndpoint(n, (token) => {
            if (t3SecretId(n) !== t3SecretId(this.getSettings()))
              throw new Error("Server cambiato. Riconnetti T3 Code.");
            return this.saveToken(token);
          });
        if (this.disposed) return;
        (this.endpoint &&
          (this.endpoint.httpBaseUrl !== r.httpBaseUrl ||
            this.endpoint.bearerToken !== r.bearerToken) &&
          (this.assetUrlCache.clear(), this.assetUrlInflight.clear()),
          (this.endpoint = r));
        let o = await this.serverManager.getWebSocketUrl(r);
        if (this.disposed) return;
        await new Promise((a, i) => {
          let s = new WebSocket(o);
          this.ws = s;
          let l = !1;
          ((s.onopen = () => {
            if (this.disposed) {
              s.close();
              return;
            }
            ((l = !0),
              (this.retryAttempt = 0),
              (this.offlineService = null),
              this.setState("connected", null),
              this.startHeartbeat());
            for (let [u, c] of this.streamHandlers.entries())
              this.sendFrame({
                _tag: "Request",
                id: u,
                tag: c.tag,
                payload: c.payload,
                headers: [],
              });
            a();
          }),
            (s.onmessage = (u) => {
              this.handleRawMessage(u.data);
            }),
            (s.onerror = () => {
              l ||
                ((l = !0),
                i(
                  new Error(
                    "Errore di connessione WebSocket al server T3 Code.",
                  ),
                ));
            }),
            (s.onclose = (u) => {
              (this.stopHeartbeat(), this.ws === s && (this.ws = null));
              for (let c of this.unaryPending.values())
                c.reject(new Error(`Connessione T3 Code chiusa (${u.code})`));
              (this.unaryPending.clear(),
                l ||
                  ((l = !0),
                  i(
                    new Error(
                      `WebSocket chiuso prima dell'apertura (${u.code})`,
                    ),
                  )),
                this.disposed ||
                  (this.setState("disconnected", u.reason || null),
                  this.scheduleReconnect()));
            }));
        });
      } catch (n) {
        let r = n instanceof Error ? n.message : String(n);
        throw (
          (this.offlineService = n instanceof Rc ? n.service : null),
          this.setState("error", r),
          this.scheduleReconnect(),
          n
        );
      }
    }
  }
  scheduleReconnect() {
    if (this.disposed || this.reconnectTimer !== null) return;
    let e = Math.min(3e4, 2e3 * 2 ** this.retryAttempt);
    ((this.retryAttempt = Math.min(this.retryAttempt + 1, 6)),
      (this.reconnectTimer = window.setTimeout(() => {
        ((this.reconnectTimer = null),
          this.disposed || this.connect({ background: !0 }).catch(() => {}));
      }, e)));
  }
  watchRuntime(e) {
    (this.runtimeWatcher?.close(), (this.runtimeWatcher = null));
    let n = xw.join(e, "userdata");
    try {
      this.runtimeWatcher = vw.watch(n, (r, o) => {
        o !== "server-runtime.json" ||
          this.disposed ||
          this.state === "connected" ||
          (this.runtimeDebounce !== null &&
            window.clearTimeout(this.runtimeDebounce),
          (this.runtimeDebounce = window.setTimeout(() => {
            ((this.runtimeDebounce = null),
              this.reconnectTimer !== null &&
                (window.clearTimeout(this.reconnectTimer),
                (this.reconnectTimer = null)),
              (this.retryAttempt = 0),
              this.connect({ background: !0 }).catch(() => {}));
          }, 800)));
      });
    } catch {}
  }
  startHeartbeat() {
    (this.stopHeartbeat(),
      (this.pingTimer = window.setInterval(() => {
        this.ws?.readyState === WebSocket.OPEN &&
          this.sendFrame({ _tag: "Ping" });
      }, 2e4)));
  }
  stopHeartbeat() {
    this.pingTimer !== null &&
      (window.clearInterval(this.pingTimer), (this.pingTimer = null));
  }
  sendFrame(e) {
    !this.ws ||
      this.ws.readyState !== WebSocket.OPEN ||
      this.ws.send(JSON.stringify(e));
  }
  handleRawMessage(e) {
    let n = typeof e == "string" ? e : String(e ?? ""),
      r;
    try {
      r = JSON.parse(n);
    } catch {
      return;
    }
    let o = Array.isArray(r) ? r : [r];
    for (let a of o)
      if (!(!a || typeof a != "object") && a._tag !== "Pong") {
        if (a._tag === "Defect") {
          let i = new Error(li(a.defect));
          for (let s of this.unaryPending.values()) s.reject(i);
          (this.unaryPending.clear(),
            this.setState("error", i.message),
            this.ws?.close());
          continue;
        }
        if (a._tag === "Chunk") {
          let i = String(a.requestId),
            s = this.streamHandlers.get(i);
          if (s) {
            for (let l of a.values) s.onItem(l);
            this.sendFrame({ _tag: "Ack", requestId: a.requestId });
          }
          continue;
        }
        if (a._tag === "Exit") {
          let i = String(a.requestId),
            s = this.unaryPending.get(i);
          if (s) {
            (this.unaryPending.delete(i),
              a.exit._tag === "Success"
                ? s.resolve(a.exit.value)
                : s.reject(new Error(li(a.exit.cause))));
            continue;
          }
          let l = this.streamHandlers.get(i);
          l &&
            (this.streamHandlers.delete(i),
            a.exit._tag === "Failure" &&
              l.onError &&
              l.onError(new Error(li(a.exit.cause))));
        }
      }
  }
  async call(e, n = {}) {
    if (
      (this.state !== "connected" && (await this.connect()),
      !this.ws || this.ws.readyState !== WebSocket.OPEN)
    )
      throw new Error("Non connesso all'engine T3 Code.");
    let r = String(this.nextId++);
    return new Promise((o, a) => {
      let i = window.setTimeout(() => {
        this.unaryPending.has(r) &&
          (this.unaryPending.delete(r), a(new Error(`Timeout RPC su ${e}`)));
      }, 2e4);
      (this.unaryPending.set(r, {
        resolve: (s) => {
          (window.clearTimeout(i), o(s));
        },
        reject: (s) => {
          (window.clearTimeout(i), a(s));
        },
      }),
        this.sendFrame({
          _tag: "Request",
          id: r,
          tag: e,
          payload: n,
          headers: [],
        }));
    });
  }
  subscribe(e, n, r, o) {
    let a = String(this.nextId++);
    return (
      this.streamHandlers.set(a, {
        tag: e,
        payload: n,
        onItem: (i) => r(i),
        onError: o,
      }),
      this.ws?.readyState === WebSocket.OPEN &&
        this.sendFrame({
          _tag: "Request",
          id: a,
          tag: e,
          payload: n,
          headers: [],
        }),
      () => {
        this.streamHandlers.has(a) &&
          (this.streamHandlers.delete(a),
          this.ws?.readyState === WebSocket.OPEN &&
            this.sendFrame({
              _tag: "Interrupt",
              requestId: a,
              interruptors: [],
            }));
      }
    );
  }
  getConfig() {
    return this.call("server.getConfig", {});
  }
  subscribeServerConfig(e, n) {
    return this.subscribe(
      "subscribeServerConfig",
      { usageLimitsCommand: !0 },
      e,
      n,
    );
  }
  subscribeShell(e, n) {
    return this.subscribe(
      "orchestration.subscribeShell",
      {
        requestCompletionMarker: !0,
        omitIdleSubagents: !0,
        omitOlderSettled: !1,
      },
      e,
      n,
    );
  }
  subscribeThread(e, n, r) {
    return this.subscribe(
      "orchestration.subscribeThread",
      { threadId: e, requestCompletionMarker: !0, httpSnapshotFallback: !0 },
      n,
      r,
    );
  }
  dispatchCommand(e) {
    return this.call("orchestration.dispatchCommand", e);
  }
  async createProject(e) {
    let n = crypto.randomUUID();
    return (
      await this.dispatchCommand({
        type: "project.create",
        commandId: crypto.randomUUID(),
        projectId: n,
        title: e.title,
        workspaceRoot: e.workspaceRoot,
        defaultModelSelection: e.defaultModelSelection ?? null,
      }),
      n
    );
  }
  async createThread(e) {
    let n = crypto.randomUUID();
    return (
      await this.dispatchCommand({
        type: "thread.create",
        createdBy: "user",
        creationSource: "web",
        commandId: crypto.randomUUID(),
        threadId: n,
        projectId: e.projectId,
        title: e.title,
        modelSelection: e.modelSelection,
        runtimeMode: e.runtimeMode,
        interactionMode: e.interactionMode,
        branch: e.branch ?? null,
        worktreePath: e.worktreePath ?? null,
      }),
      n
    );
  }
  async dispatchMessage(e) {
    let n = crypto.randomUUID();
    return (
      await this.dispatchCommand({
        type: "message.dispatch",
        createdBy: "user",
        creationSource: "web",
        commandId: crypto.randomUUID(),
        threadId: e.threadId,
        messageId: n,
        text: e.text,
        attachments: e.attachments ?? [],
        modelSelection: e.modelSelection,
        ...(e.context && e.context.records.length > 0
          ? { context: e.context }
          : {}),
        ...(e.titleSeed ? { titleSeed: e.titleSeed } : {}),
        dispatchMode: {
          type: e.isThreadActive ? "queue_after_active" : "start_immediately",
        },
      }),
      n
    );
  }
  respondRuntimeRequest(e) {
    return this.dispatchCommand({
      type: "runtime-request.respond",
      commandId: crypto.randomUUID(),
      threadId: e.threadId,
      requestId: e.requestId,
      ...(e.decision ? { decision: e.decision } : {}),
      ...(e.answers ? { answers: e.answers } : {}),
      ...(e.feedback ? { feedback: e.feedback } : {}),
    });
  }
  forceStopThread(e) {
    return this.call("orchestration.forceStopThread", { threadId: e });
  }
  archiveThread(e) {
    return this.dispatchCommand({
      type: "thread.archive",
      commandId: crypto.randomUUID(),
      threadId: e,
    });
  }
  unarchiveThread(e) {
    return this.dispatchCommand({
      type: "thread.unarchive",
      commandId: crypto.randomUUID(),
      threadId: e,
    });
  }
  renameThread(e, n) {
    return this.dispatchCommand({
      type: "thread.metadata.update",
      commandId: crypto.randomUUID(),
      threadId: e,
      title: n.trim(),
    });
  }
  regenerateThreadTitle(e) {
    return this.dispatchCommand({
      type: "thread.metadata.update",
      commandId: crypto.randomUUID(),
      threadId: e,
      regenerateTitle: !0,
    });
  }
  async forkThread(e, n) {
    let r = crypto.randomUUID();
    return (
      await this.dispatchCommand({
        type: "thread.fork",
        createdBy: "user",
        creationSource: "web",
        commandId: crypto.randomUUID(),
        sourceThreadId: e,
        targetThreadId: r,
        sourcePoint: { type: "latest_stable" },
        ...(n?.trim() ? { title: n.trim() } : {}),
      }),
      r
    );
  }
  cancelQueuedRun(e, n) {
    return this.dispatchCommand({
      type: "queued-run.cancel",
      commandId: crypto.randomUUID(),
      threadId: e,
      runId: n,
    });
  }
  startQueuedRun(e, n) {
    return this.dispatchCommand({
      type: "queued-run.start",
      commandId: crypto.randomUUID(),
      threadId: e,
      runId: n,
    });
  }
  promoteQueuedToSteer(e, n, r) {
    return this.dispatchCommand({
      type: "queued-message.promote-to-steer",
      commandId: crypto.randomUUID(),
      threadId: e,
      queuedRunId: n,
      targetRunId: r,
    });
  }
  deleteThread(e) {
    return this.dispatchCommand({
      type: "thread.delete",
      commandId: crypto.randomUUID(),
      threadId: e,
    });
  }
  settleThread(e, n) {
    return this.dispatchCommand({
      type: "thread.settle",
      commandId: crypto.randomUUID(),
      threadId: e,
      ...(n !== void 0 ? { expectedLatestRunId: n } : {}),
      settledAt: new Date().toISOString(),
    });
  }
  unsettleThread(e) {
    return this.dispatchCommand({
      type: "thread.unsettle",
      commandId: crypto.randomUUID(),
      threadId: e,
      reason: "user",
    });
  }
  snoozeThread(e, n) {
    return this.dispatchCommand({
      type: "thread.snooze",
      commandId: crypto.randomUUID(),
      threadId: e,
      snoozedUntil: n,
    });
  }
  unsnoozeThread(e) {
    return this.dispatchCommand({
      type: "thread.unsnooze",
      commandId: crypto.randomUUID(),
      threadId: e,
      reason: "user",
    });
  }
  pinThread(e) {
    return this.dispatchCommand({
      type: "thread.pin",
      commandId: crypto.randomUUID(),
      threadId: e,
    });
  }
  unpinThread(e) {
    return this.dispatchCommand({
      type: "thread.unpin",
      commandId: crypto.randomUUID(),
      threadId: e,
    });
  }
  updateThreadModel(e, n) {
    return this.dispatchCommand({
      type: "thread.model-selection.set",
      commandId: crypto.randomUUID(),
      threadId: e,
      modelSelection: n,
    });
  }
  updateThreadRuntimeMode(e, n) {
    return this.dispatchCommand({
      type: "thread.runtime-mode.set",
      commandId: crypto.randomUUID(),
      threadId: e,
      runtimeMode: n,
    });
  }
  updateThreadInteractionMode(e, n) {
    return this.dispatchCommand({
      type: "thread.interaction-mode.set",
      commandId: crypto.randomUUID(),
      threadId: e,
      interactionMode: n,
    });
  }
  searchProjectEntries(e, n, r = 25) {
    return this.call("projects.searchEntries", { cwd: e, query: n, limit: r });
  }
  getFullThreadDiff(e) {
    return this.call("orchestration.getFullThreadDiff", { threadId: e });
  }
  async uploadAttachment(e) {
    if ((this.endpoint || (await this.connect()), !this.endpoint))
      throw new Error("Non connesso all'engine T3 Code.");
    let n = zf({ name: e.name, mimeType: e.type, sizeBytes: e.size }, []);
    if (!n.ok) throw new Error(n.error);
    let { type: r, mimeType: o } = n,
      a = { type: r, name: e.name, mimeType: o, sizeBytes: e.size },
      i = await this.call("attachments.createUploadUrl", a),
      s = new URL(i.relativeUrl, this.endpoint.httpBaseUrl).toString(),
      l = new Uint8Array(await e.arrayBuffer()),
      u = await Ps(s, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.endpoint.bearerToken}`,
          "Content-Type": o,
        },
        body: l,
        timeoutMs: 12e4,
      });
    if (u.status < 200 || u.status >= 300) {
      let c =
        typeof u.data == "object" && u.data && "message" in u.data
          ? String(u.data.message)
          : `Upload rifiutato (${u.status})`;
      throw new Error(c);
    }
    return {
      type: r,
      id: i.attachmentId,
      name: e.name,
      mimeType: o,
      sizeBytes: e.size,
    };
  }
  async deleteAttachment(e) {
    if (e) {
      for (let n of this.assetUrlCache.keys())
        n.startsWith(`${e}::`) && this.assetUrlCache.delete(n);
      await this.call("attachments.delete", { attachmentId: e });
    }
  }
  async createAttachmentAssetUrl(e) {
    if ((this.endpoint || (await this.connect()), !this.endpoint))
      throw new Error("Non connesso all'engine T3 Code.");
    let n = `${e.attachmentId}::${e.disposition ?? "default"}::${e.fileName ?? ""}::${e.mimeType ?? ""}`;
    if (e.forceRefresh) this.assetUrlCache.delete(n);
    else {
      let a = this.assetUrlCache.get(n);
      if (a && a.expiresAt > Date.now() + 6e4) return a;
    }
    let r = e.forceRefresh ? void 0 : this.assetUrlInflight.get(n);
    if (r) return r;
    let o = (async () => {
      let a = { _tag: "attachment", attachmentId: e.attachmentId };
      (e.fileName && (a.fileName = e.fileName),
        e.mimeType && (a.mimeType = e.mimeType),
        e.disposition && (a.disposition = e.disposition));
      let i = await this.call("assets.createUrl", { resource: a });
      if (!this.endpoint) throw new Error("Non connesso all'engine T3 Code.");
      let s = new URL(i.relativeUrl, this.endpoint.httpBaseUrl);
      if (s.origin !== new URL(this.endpoint.httpBaseUrl).origin)
        throw new Error(
          "URL allegato esterno all\u2019engine T3: download rifiutato.",
        );
      let u = {
        url: s.toString(),
        relativeUrl: i.relativeUrl,
        expiresAt:
          typeof i.expiresAt == "number" ? i.expiresAt : Date.now() + 3e6,
        ...(i.imageDimensions ? { imageDimensions: i.imageDimensions } : {}),
      };
      return (this.assetUrlCache.set(n, u), u);
    })();
    this.assetUrlInflight.set(n, o);
    try {
      return await o;
    } finally {
      this.assetUrlInflight.get(n) === o && this.assetUrlInflight.delete(n);
    }
  }
  async fetchChatMedia(e, n, r, o = 52428800) {
    let a = await this.call("assets.createUrl", {
      resource: { _tag: "media-file", threadId: e, path: n },
    });
    if (!this.endpoint) throw new Error("Engine non connesso");
    let i = new URL(a.relativeUrl, this.endpoint.httpBaseUrl);
    if (i.origin !== new URL(this.endpoint.httpBaseUrl).origin)
      throw new Error("Origine anteprima non valida");
    let s = await Wf(i.toString(), {
      headers: { Authorization: `Bearer ${this.endpoint.bearerToken}` },
      signal: r,
      maxBytes: o,
      timeoutMs: 3e4,
    });
    if (s.status !== 200)
      throw new Error(`Anteprima non disponibile (${s.status})`);
    return s.bytes;
  }
  async fetchAttachmentContent(e) {
    if ((this.endpoint || (await this.connect()), !this.endpoint))
      throw new Error("Non connesso all'engine T3 Code.");
    let n = await this.createAttachmentAssetUrl({
        attachmentId: e.attachmentId,
        fileName: e.fileName,
        mimeType: e.mimeType,
        disposition: e.disposition,
      }),
      r = await Wf(n.url, {
        method: "GET",
        headers: { Authorization: `Bearer ${this.endpoint.bearerToken}` },
        maxBytes: e.maxBytes ?? 52428800,
        timeoutMs: 6e4,
        signal: e.signal,
      });
    if (
      ((r.status === 401 || r.status === 403 || r.status === 410) &&
        !e.signal?.aborted &&
        ((n = await this.createAttachmentAssetUrl({
          attachmentId: e.attachmentId,
          fileName: e.fileName,
          mimeType: e.mimeType,
          disposition: e.disposition,
          forceRefresh: !0,
        })),
        (r = await Wf(n.url, {
          method: "GET",
          headers: { Authorization: `Bearer ${this.endpoint.bearerToken}` },
          maxBytes: e.maxBytes ?? 52428800,
          timeoutMs: 6e4,
          signal: e.signal,
        }))),
      r.status < 200 || r.status >= 300)
    ) {
      let o = "";
      if (r.bytes.byteLength > 0 && r.bytes.byteLength <= 4096)
        try {
          let a = new TextDecoder().decode(r.bytes),
            i = JSON.parse(a);
          typeof i?.message == "string" && i.message && (o = i.message);
        } catch {}
      throw r.status === 404
        ? new Error(o || "Allegato non pi\xF9 disponibile sul server.")
        : r.status === 401 || r.status === 403
          ? new Error(
              o || `Accesso all'allegato non autorizzato (${r.status}).`,
            )
          : new Error(o || `Errore caricamento allegato (${r.status}).`);
    }
    return {
      bytes: r.bytes,
      contentType: r.contentType,
      contentDisposition: r.contentDisposition,
      assetUrl: n.url,
      imageDimensions: n.imageDimensions,
    };
  }
  async getVoiceStatus() {
    if ((this.endpoint || (await this.connect()), !this.endpoint))
      throw new Error("Non connesso all'engine T3 Code.");
    let e = await Ps(`${this.endpoint.httpBaseUrl}/api/voice/status`, {
      method: "GET",
      headers: { Authorization: `Bearer ${this.endpoint.bearerToken}` },
      timeoutMs: 5e3,
    });
    if (e.status < 200 || e.status >= 300)
      throw new Error(`Voice status error (${e.status})`);
    return e.data;
  }
  async transcribeVoice(e, n = {}) {
    if ((this.endpoint || (await this.connect()), !this.endpoint))
      throw new Error("Non connesso all'engine T3 Code.");
    let r = {
        speechLanguage: n.speechLanguage || "auto",
        speechTranslateToEnglish: n.speechTranslateToEnglish ?? !1,
        speechCustomWords: n.speechCustomWords ?? [],
        speechRemoveFillerWords: n.speechRemoveFillerWords ?? !1,
        speechCorrectionWord: n.speechCorrectionWord ?? null,
        speechSilenceFiltering: n.speechSilenceFiltering ?? !0,
      },
      o = new TextEncoder().encode(JSON.stringify(r)),
      a = new Uint8Array(4 + o.byteLength + e.byteLength);
    (new DataView(a.buffer).setUint32(0, o.byteLength, !0),
      a.set(o, 4),
      a.set(e, 4 + o.byteLength));
    let i = await Ps(`${this.endpoint.httpBaseUrl}/api/voice/transcribe`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.endpoint.bearerToken}`,
        "Content-Type": "application/octet-stream",
      },
      body: a,
      timeoutMs: 12e4,
    });
    if (i.status < 200 || i.status >= 300) {
      let s =
        typeof i.data == "object" &&
        i.data &&
        "message" in i.data &&
        i.data.message
          ? String(i.data.message)
          : `Trascrizione vocale fallita (${i.status})`;
      throw new Error(s);
    }
    return typeof i.data?.text == "string" ? i.data.text : "";
  }
  async startBackgroundService() {
    (await this.serverManager.startService(this.getSettings()),
      (this.retryAttempt = 0),
      await this.connect());
  }
  dispose() {
    ((this.disposed = !0),
      this.stopHeartbeat(),
      this.reconnectTimer !== null &&
        (window.clearTimeout(this.reconnectTimer),
        (this.reconnectTimer = null)),
      this.runtimeDebounce !== null &&
        (window.clearTimeout(this.runtimeDebounce),
        (this.runtimeDebounce = null)),
      this.runtimeWatcher?.close(),
      (this.runtimeWatcher = null));
    for (let e of this.unaryPending.values())
      e.reject(new Error("Client disconnesso"));
    if (
      (this.unaryPending.clear(),
      this.streamHandlers.clear(),
      this.assetUrlCache.clear(),
      this.assetUrlInflight.clear(),
      this.ws)
    ) {
      try {
        this.ws.close();
      } catch {}
      this.ws = null;
    }
  }
};
// Join T3's per-thread records with shell rows. Idle children may be omitted
// from shell snapshots, and provider-native tasks may have no child thread.
function agentRows(parentId, shells, projection) {
  if (!parentId) return [];
  const rows = new Map();
  for (const child of shells) {
    if ((child.lineage?.parentThreadId ?? child.parentThreadId) !== parentId ||
        child.lineage?.sideChat || child.archivedAt) continue;
    rows.set(child.id, child);
  }
  if (projection?.thread?.id === parentId) {
    for (const task of projection.subagents ?? []) {
      if (!task.id || (task.threadId && task.threadId !== parentId)) continue;
      const id = task.childThreadId || "task:" + task.id;
      const child = rows.get(id);
      if (child?.task && Date.parse(child.task.updatedAt) > Date.parse(task.updatedAt)) continue;
      rows.set(id, {
        ...child, id, task,
        title: task.title || child?.title || task.prompt?.trim().split("\n")[0]?.slice(0,120),
        modelSelection: {model:task.executedModel || task.modelSelection?.model || task.model || child?.modelSelection?.model},
        providerInstanceId: task.providerInstanceId || child?.providerInstanceId,
        transcriptOnly: !task.childThreadId || !!task.remoteChild,
      });
    }
  }
  return [...rows.values()];
}
function agentState(row) {
  if (!row) return "idle";
  const status = row.task?.status || row.activityRunStatus || row.latestRunStatus || row.status;
  if (status === "failed" || (!row.task && row.lastError)) return "error";
  if (row.task?.parked || status === "waiting" || row.pendingRuntimeRequest) return "waiting";
  if (["completed","cancelled","interrupted","pending"].includes(status)) return status;
  return status === "running" || status === "preparing" || status === "starting" ||
    (!row.task && row.activeRunId) ? "running" : "idle";
}
function agentMessages(task) {
  return [
    {id:"prompt",role:"user",text:task.prompt,createdAt:task.startedAt},
    {id:"result",role:"assistant",text:task.result || task.progress,createdAt:task.completedAt || task.updatedAt},
  ].filter(message => message.text);
}

function jf(t, e) {
  if (e.kind === "snapshot") return e.projection;
  if (!t || e.kind !== "event") return t;
  let { type: n, payload: r } = e.event,
    o = r;
  if (n === "subagent.updated" && typeof o?.id === "string") {
    if (o.threadId && o.threadId !== t.thread.id) return t;
    const subagents = [...(t.subagents ?? [])];
    const index = subagents.findIndex(task => task.id === o.id);
    if (index < 0) subagents.push(o);
    else subagents[index] = o;
    return { ...t, subagents };
  }
  if (n === "message.updated" && o && typeof o.id == "string") {
    let a = o,
      i = t.messages.findIndex((l) => l.id === a.id),
      s = [...t.messages];
    return (
      i >= 0 ? (s[i] = a) : s.push(a),
      { ...t, messages: s, updatedAt: new Date().toISOString() }
    );
  }
  if (n === "turn-item.updated" && o && typeof o.id == "string") {
    let a = o,
      i = t.turnItems.findIndex((c) => c.id === a.id),
      s = [...t.turnItems];
    i >= 0 ? (s[i] = a) : s.push(a);
    let l = t.visibleTurnItems.findIndex(
        (c) => c.item.id === a.id || c.sourceItemId === a.id,
      ),
      u = [...t.visibleTurnItems];
    return (
      l >= 0
        ? (u[l] = { ...u[l], item: a })
        : u.push({
            position: u.length,
            visibility: "local",
            sourceThreadId: t.thread.id,
            sourceItemId: a.id,
            item: a,
          }),
      {
        ...t,
        turnItems: s,
        visibleTurnItems: u,
        updatedAt: new Date().toISOString(),
      }
    );
  }
  if (n === "runtime-request.updated" && o && typeof o.id == "string") {
    let a = o,
      i = t.runtimeRequests.findIndex((l) => l.id === a.id),
      s = [...t.runtimeRequests];
    return (
      i >= 0 ? (s[i] = a) : s.push(a),
      { ...t, runtimeRequests: s, updatedAt: new Date().toISOString() }
    );
  }
  if (
    (n === "run.created" || n === "run.updated") &&
    o &&
    typeof o.id == "string"
  ) {
    let a = o,
      i = t.runs.findIndex((u) => u.id === a.id),
      s = [...t.runs];
    i >= 0 ? (s[i] = a) : s.push(a);
    let l =
      a.status === "running" ||
      a.status === "preparing" ||
      a.status === "starting";
    return {
      ...t,
      runs: s,
      thread: { ...t.thread, latestRunId: a.id, activeRunId: l ? a.id : null },
      updatedAt: new Date().toISOString(),
    };
  }
  if (n.startsWith("thread.") && o && typeof o.id == "string") {
    let a = o;
    return {
      ...t,
      thread: { ...t.thread, ...a },
      updatedAt: new Date().toISOString(),
    };
  }
  return t;
}
var Gr = se(require("node:fs")),
  Ht = se(require("node:path"));
var ci = require("node:path"),
  kw = require("node:url");
function Kr(t) {
  return /^(?:[a-z]:[/\\]|\\\\|\/\/[^/])/i.test(t);
}
function Rr(t) {
  if (Kr(t)) {
    let e = ci.win32.normalize(t),
      n = ci.win32.parse(e).root;
    return (e.length > n.length ? e.replace(/\\+$/, "") : n).toLowerCase();
  }
  return t.replace(/\/+$/, "") || (t ? "/" : "");
}
function Sw(t, e) {
  return !t || Kr(e) || ci.posix.isAbsolute(e)
    ? e
    : (Kr(t) ? ci.win32 : ci.posix).join(t, e);
}
function Pc(t) {
  if (!/^file:/i.test(t)) return decodeURIComponent(t);
  let e = new URL(t);
  return (0, kw.fileURLToPath)(e, {
    windows: /^\/[a-z]:\//i.test(e.pathname) || !!e.hostname,
  });
}

function t3Label(english, italian) {
  const language = nt.getLanguage?.() || document.documentElement.lang || "en";
  return /^it(?:-|$)/i.test(language) ? italian : english;
}
function Hf(t) {
  let e = t.trim().replace(/^"([^"]*)"$/, "$1");
  return (
    process.platform === "win32"
      ? e.replace(/%([^%]+)%/g, (r, o) => process.env[o] ?? r)
      : e
  ).replace(/^~(?=$|[/\\])/, () => $f.homedir());
}
function fa(t) {
  let e = t.t3HomeDir.trim() || process.env.T3CODE_HOME;
  return e ? Hf(e) : dn.join($f.homedir(), ".t3");
}
// T3 desktop discovery and credential storage
function t3DisplayPath(file) {
  const home = $f.homedir();
  return file.startsWith(home + dn.sep) ? "~" + file.slice(home.length) : file;
}
function t3Desktop(
  platform = process.platform,
  env = process.env,
  home = $f.homedir(),
  fs = da,
) {
  const win = platform === "win32",
    path = win ? dn.win32 : dn.posix;
  const names = [
    "T3 Code",
    "T3 Code (Beta)",
    "T3 Code (Nightly)",
    "T3 Code (Alpha)",
  ];
  const roots = win
    ? [
        path.join(
          env.LOCALAPPDATA || path.join(home, "AppData", "Local"),
          "Programs",
        ),
        env.ProgramFiles,
        env["ProgramFiles(x86)"],
        env.ProgramW6432,
      ]
        .filter(Boolean)
        .flatMap((root) =>
          ["t3code", "t3code-beta", "t3code-nightly", ...names].map((dir) =>
            path.join(root, dir),
          ),
        )
    : platform === "darwin"
      ? ["/Applications", path.join(home, "Applications")]
      : [];
  for (const root of new Set(roots))
    for (const name of names) {
      const file = win
        ? path.join(root, name + ".exe")
        : path.join(root, name + ".app", "Contents", "MacOS", name);
      try {
        if (!fs.statSync(file).isFile()) continue;
        if (!win) fs.accessSync(file, fs.constants.X_OK);
        return win ? file : path.join(root, name + ".app");
      } catch {}
    }
  return "";
}
function t3Launch(file) {
  const win = process.platform === "win32";
  const child = dw.spawn(win ? file : "/usr/bin/open", win ? [] : [file], {
    detached: true,
    stdio: "ignore",
    windowsHide: true,
  });
  child.once("error", () => new nt.Notice("Avvio di T3 Code non riuscito."));
  child.unref();
}
function t3Setup(container, plugin, refresh) {
  const desktop = t3Desktop(),
    home = fa(plugin.settings),
    cli = ii(plugin.settings, home);
  const remote = plugin.settings.serverUrlOverride.trim();
  const row = new nt.Setting(container).setName("T3 Code Desktop");
  if (desktop)
    row
      .setDesc(t3DisplayPath(desktop))
      .addButton((b) =>
        b.setButtonText(t3Label("Open", "Apri")).onClick(() => t3Launch(desktop)),
      );
  else if (
    remote ||
    cli ||
    plugin.rpc.getConnectionState().state === "connected"
  )
    row.setDesc(
      t3Label("Desktop not found. Use the CLI or a configured server.", "Desktop non individuato. Puoi usare la CLI o un server già configurato."),
    );
  else
    row
      .setDesc(t3Label("Install and start T3 Code, then scan again.", "Installa e avvia T3 Code, poi ripeti la ricerca."))
      .addButton((b) =>
        b
          .setButtonText(t3Label("Download T3 Code", "Scarica T3 Code"))
          .setCta()
          .onClick(() =>
            window.open(
              "https://t3.codes/download",
              "_blank",
              "noopener,noreferrer",
            ),
          ),
      );
  row.addButton((b) => b.setButtonText(t3Label("Scan again", "Cerca di nuovo")).onClick(refresh));
  if (!remote && !cli)
    container.createEl("p", {
      text: t3Label("Enable the t3 command in T3 Code Desktop or enter the CLI path below.", "Per l'accesso automatico abilita il comando t3 in T3 Code Desktop oppure indica il percorso della CLI qui sotto."),
    });
}
function t3SecretId(settings) {
  const scope =
    settings.serverUrlOverride.trim().replace(/\/+$/, "") ||
    "local:" + fa(settings);
  return (
    "t3-code-" +
    require("node:crypto")
      .createHash("sha256")
      .update(scope)
      .digest("hex")
      .slice(0, 24)
  );
}
function t3ReadSecret(plugin) {
  try {
    return (
      plugin.app.secretStorage?.getSecret(t3SecretId(plugin.settings)) || ""
    );
  } catch {
    return "";
  }
}
async function t3Save(plugin, patch) {
  const old = t3SecretId(plugin.settings);
  plugin.settings = { ...plugin.settings, ...patch };
  const key = t3SecretId(plugin.settings);
  if (Object.hasOwn(patch, "bearerToken")) {
    try {
      const storage = plugin.app.secretStorage;
      if (!storage) throw Error();
      storage.setSecret(key, patch.bearerToken);
      if (t3ReadSecret(plugin) !== patch.bearerToken) throw Error();
    } catch {
      new nt.Notice(
        "Archivio segreti non disponibile. Token solo in memoria per questa sessione.",
      );
    }
  } else if (old !== key) plugin.settings.bearerToken = t3ReadSecret(plugin);
  const { bearerToken, ...preferences } = plugin.settings;
  await plugin.saveData(preferences);
}
async function t3Load(plugin) {
  const data = (await plugin.loadData()) || {};
  plugin.settings = { ...Ey, ...data };
  if (!data.supervisedDefaultApplied) {
    plugin.settings.defaultRuntimeMode = "approval-required";
    plugin.settings.supervisedDefaultApplied = true;
  }
  const saved = t3ReadSecret(plugin);
  plugin.settings.bearerToken = saved;
  if (!data.supervisedDefaultApplied || Object.hasOwn(data, "bearerToken"))
    await t3Save(
      plugin,
      !saved && data.bearerToken ? { bearerToken: data.bearerToken } : {},
    );
  if (
    !data.supervisedDefaultApplied &&
    !plugin.settings.serverUrlOverride &&
    !ii(plugin.settings, fa(plugin.settings)) &&
    !plugin.settings.bearerToken
  )
    plugin.app.workspace.onLayoutReady(() => plugin.openSettingsTab());
}
// End T3 desktop discovery and credential storage

function ii(t, e) {
  let n = process.platform === "win32",
    r = n ? ["t3.exe", "t3.cmd", "t3.bat"] : ["t3"],
    o = [
      dn.join(e, "bin"),
      dn.join($f.homedir(), ".t3", "bin"),
      ...(n && process.env.APPDATA
        ? [dn.join(process.env.APPDATA, "npm")]
        : []),
      dn.join($f.homedir(), ".local", "bin"),
      ...(n ? [] : ["/opt/homebrew/bin", "/usr/local/bin"]),
      ...(process.env.PATH || "")
        .split(dn.delimiter)
        .map(Hf)
        .filter((i) => dn.isAbsolute(i)),
    ];
  return (
    [
      Hf(t.t3CliPath),
      Hf(process.env.T3CODE_CLI_PATH || ""),
      ...o.flatMap((i) => r.map((s) => dn.join(i, s))),
    ].find((i) => {
      if (!i || (n && !/\.(?:exe|cmd|bat)$/i.test(i))) return !1;
      try {
        return (
          n || da.accessSync(i, da.constants.X_OK),
          da.statSync(i).isFile()
        );
      } catch {
        return !1;
      }
    }) || ""
  );
}

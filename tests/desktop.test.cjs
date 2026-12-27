const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const code = fs.readFileSync("main.js", "utf8");
const body = code.slice(
  code.indexOf("function Hf("),
  code.indexOf("async function Nc("),
);
const defaults = Function(
  "return " +
    code
      .slice(code.indexOf("Ey = {") + 5, code.indexOf("var xO ="))
      .trim()
      .slice(0, -1),
)();
assert.equal(defaults.autoRegisterVaultProject, false);
assert.equal(defaults.autoAttachActiveNote, false);
assert.equal(defaults.defaultRuntimeMode, "approval-required");
function harness(platform, home, files, env = {}) {
  const mock = files
    ? {
        statSync: (f) => ({ isFile: () => files.includes(f) }),
        accessSync() {},
        constants: { X_OK: 1 },
      }
    : fs;
  return Function(
    "require",
    "process",
    "dn",
    "da",
    "$f",
    "nt",
    "Ey",
    body + "\nreturn {t3Desktop,ii,fa,t3Load,t3Save,t3Setup}",
  )(
    require,
    { platform, env },
    platform === "win32" ? path.win32 : path.posix,
    mock,
    { homedir: () => home },
    { Notice: class {} },
    defaults,
  );
}
(async () => {
  const real = harness(
    process.platform,
    require("os").homedir(),
    null,
    process.env,
  );
  console.log(
    "Desktop:",
    real.t3Desktop(),
    "CLI:",
    real.ii(defaults, real.fa(defaults)),
  );
  for (const [platform, home, app, cli] of [
    [
      "win32",
      "D:\\Test User",
      "D:\\Test User\\AppData\\Local\\Programs\\t3code\\T3 Code (Beta).exe",
      "D:\\Test User\\.t3\\bin\\t3.cmd",
    ],
    [
      "darwin",
      "/Users/test",
      "/Applications/T3 Code.app/Contents/MacOS/T3 Code",
      "/opt/homebrew/bin/t3",
    ],
    [
      "darwin",
      "/Users/test",
      "/Users/test/Applications/T3 Code (Nightly).app/Contents/MacOS/T3 Code (Nightly)",
      "/Users/test/.t3/bin/t3",
    ],
  ]) {
    const api = harness(platform, home, [app, cli]);
    assert.equal(api.t3Desktop(), app.split("/Contents/")[0]);
    assert.equal(api.ii(defaults, api.fa(defaults)), cli);
  }
  const api = harness("darwin", "/Users/test", []);
  assert.equal(api.t3Desktop(), "");
  let data = null,
    setup = 0;
  const secrets = new Map();
  const plugin = {
    app: {
      workspace: { onLayoutReady: (f) => f() },
      secretStorage: {
        getSecret: (k) => secrets.get(k),
        setSecret: (k, v) => secrets.set(k, v),
      },
    },
    openSettingsTab: () => setup++,
    loadData: async () => data,
    saveData: async (d) => {
      assert(!("bearerToken" in d));
      data = d;
    },
  };
  await api.t3Load(plugin);
  assert.equal(setup, 1);
  assert.equal(data.defaultRuntimeMode, "approval-required");
  data = { bearerToken: "sample", defaultRuntimeMode: "auto-accept-edits" };
  await api.t3Load(plugin);
  assert.equal(data.defaultRuntimeMode, "approval-required");
  assert.equal([...secrets.values()][0], "sample");
  await api.t3Save(plugin, { defaultRuntimeMode: "full-access" });
  await api.t3Load(plugin);
  assert.equal(plugin.settings.bearerToken, "sample");
  assert.equal(plugin.settings.defaultRuntimeMode, "full-access");
  await api.t3Save(plugin, { serverUrlOverride: "https://test.invalid" });
  assert.equal(plugin.settings.bearerToken, "");
  await api.t3Save(plugin, { serverUrlOverride: "" });
  assert.equal(plugin.settings.bearerToken, "sample");
  await api.t3Save(plugin, { bearerToken: "" });
  await api.t3Load(plugin);
  assert.equal(plugin.settings.bearerToken, "");
  delete plugin.app.secretStorage;
  await api.t3Save(plugin, { bearerToken: "temporary" });
  assert.equal(plugin.settings.bearerToken, "temporary");
  await api.t3Load(plugin);
  assert.equal(plugin.settings.bearerToken, "");
  // The service must work beside the desktop app, whichever one is open.
  const start = async ({
    service = "not-installed",
    desktop = "T3 Code.exe",
    version = "0.1.18",
    cli = "t3",
    open = false,
    settings = "{}",
  }) => {
    const calls = [];
    const Manager = Function(
      "fa", "ii", "hw", "pw", "Nc", "t3Desktop", "t3Label", "si", "Oc",
      code.slice(
        code.indexOf("async function t3DesktopHostsEngine("),
        code.indexOf("function li("),
      ) + "\nreturn qf",
    )(
      () => "home",
      () => cli,
      async () => open,
      async () => service,
      async (_, args) => {
        if (args[0] === "--version") return { stdout: "t3 v" + version };
        calls.push(args[1]);
      },
      () => desktop,
      (english) => english,
      path,
      { readFileSync: () => settings },
    );
    const manager = new Manager();
    manager.probeLiveRuntime = async () => null;
    await manager.startService({});
    return calls;
  };
  const client = '{"localEnvironmentEnabled":false}';
  assert.deepEqual(await start({}), ["install"]);
  assert.deepEqual(await start({ version: "0.2.0" }), ["install"]);
  assert.deepEqual(await start({ desktop: "", version: "0.1.17" }), ["install"]);
  await assert.rejects(start({ version: "0.1.17" }), /0\.1\.18/);
  await assert.rejects(start({ cli: "" }), /CLI/);
  assert.deepEqual(
    await start({ service: "installed", open: true, settings: client }),
    ["restart"],
  );
  await assert.rejects(start({ service: "installed", open: true }), /Desktop/);
  console.log("All checks passed");
})();

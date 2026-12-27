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
  // Starting the engine must never install a login service next to the desktop app.
  const start = async (service, desktop, cli = "t3") => {
    const calls = [];
    const Manager = Function(
      "fa", "ii", "hw", "pw", "Nc", "t3Desktop", "t3Launch", "t3Label",
      code.slice(code.indexOf("var qf = class"), code.indexOf("function li(")) +
        "\nreturn qf",
    )(
      () => "home",
      () => cli,
      async () => false,
      async () => service,
      async (_, args) => calls.push(args[1]),
      () => desktop,
      () => calls.push("desktop"),
      (english) => english,
    );
    const manager = new Manager();
    manager.waitForRuntime = async () => ({});
    await manager.startService({});
    return calls;
  };
  assert.deepEqual(await start("not-installed", "T3 Code.exe"), ["desktop"]);
  assert.deepEqual(await start("not-installed", "T3 Code.exe", ""), ["desktop"]);
  assert.deepEqual(await start("unknown", "T3 Code.exe"), ["desktop"]);
  assert.deepEqual(await start("installed", "T3 Code.exe"), ["restart"]);
  assert.deepEqual(await start("not-installed", ""), ["install"]);
  await assert.rejects(start("not-installed", "", ""), /CLI/);
  console.log("All checks passed");
})();

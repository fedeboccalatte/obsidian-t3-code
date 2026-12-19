const { test } = require("node:test");
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os"),
  cp = require("node:child_process");
const m = require("../manifest.json");
test("release metadata", () => {
  assert.match(m.id, /^[a-z-]+$/);
  assert.ok(m.isDesktopOnly && m.description.length <= 250);
  assert.equal(m.version, require("../package.json").version);
  assert.equal(require("../versions.json")[m.version], m.minAppVersion);
  for (const file of [
    "main.js",
    "styles.css",
    "manifest.json",
    "LICENSE",
    "README.md",
  ])
    assert.ok(fs.statSync(file).size);
});
test("annotated PNGs", () => {
  const images = [
    ...fs.readFileSync("README.md", "utf8").matchAll(/!\[.+?\]\((.+?\.png)\)/g),
  ];
  assert.equal(images.length, 3);
  for (const [, file] of images)
    assert.equal(fs.readFileSync(file).subarray(1, 4).toString(), "PNG");
});
test("version bump preserves compatibility and rejects invalid input", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "vault-threads-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  for (const file of [
    "manifest.json",
    "versions.json",
    "package.json",
    "package-lock.json",
  ])
    fs.copyFileSync(file, path.join(dir, file));
  const run = (v) =>
    cp.spawnSync(process.execPath, [path.resolve("version.mjs"), v], {
      cwd: dir,
    }).status;
  for (const v of ["v2.0.0", "0.0.1", m.version, "1.2.3;exit"])
    assert.notEqual(run(v), 0);
  const next = m.version
    .split(".")
    .map((x, i) => (i === 2 ? Number(x) + 1 : x))
    .join(".");
  assert.equal(run(next), 0);
  const versions = require(path.join(dir, "versions.json"));
  assert.equal(versions[next], m.minAppVersion);
  assert.equal(versions[m.version], m.minAppVersion);
  assert.equal(
    require(path.join(dir, "package-lock.json")).packages[""].version,
    next,
  );
});

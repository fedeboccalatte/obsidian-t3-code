import { readFileSync, writeFileSync } from "node:fs";
const version = process.argv[2];
const read = (file) => JSON.parse(readFileSync(file, "utf8"));
const save = (file, data) =>
  writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
const manifest = read("manifest.json"),
  pkg = read("package.json"),
  lock = read("package-lock.json"),
  history = read("versions.json");
if (!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version))
  throw Error("Use a numeric version such as 0.1.3");
const old = manifest.version.split(".").map(BigInt),
  next = version.split(".").map(BigInt);
const index = next.findIndex((v, i) => v !== old[i]);
if (index < 0 || next[index] < old[index] || Object.hasOwn(history, version))
  throw Error("Version must increase");
manifest.version =
  pkg.version =
  lock.version =
  lock.packages[""].version =
    version;
history[version] = manifest.minAppVersion;
save("manifest.json", manifest);
save("package.json", pkg);
save("package-lock.json", lock);
save("versions.json", history);

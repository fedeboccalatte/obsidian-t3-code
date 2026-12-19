import { readFileSync, writeFileSync } from "node:fs";
const parts = [
  "runtime",
  "defaults",
  "desktop",
  "connection",
  "vault",
  "editor",
  "composer",
  "ui",
  "notices",
];
const source = parts
  .map((name) =>
    readFileSync("src/" + name + ".js", "utf8").replace(/\r\n/g, "\n"),
  )
  .join("");
writeFileSync("main.js", source);

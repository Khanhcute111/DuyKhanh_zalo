const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const ignored = new Set(["node_modules", ".git", "data", "logs"]);
const files = [];

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignored.has(entry.name)) walk(path.join(directory, entry.name));
    } else if (entry.isFile() && entry.name.endsWith(".js")) {
      files.push(path.join(directory, entry.name));
    }
  }
}

walk(root);
let failed = 0;

for (const file of files) {
  const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (result.status === 0) {
    console.log("OK  " + path.relative(root, file));
  } else {
    failed++;
    console.error("FAIL " + path.relative(root, file));
    if (result.stderr) console.error(result.stderr.trim());
  }
}

console.log("\\nĐã kiểm tra " + files.length + " file JavaScript; lỗi: " + failed + ".");
process.exitCode = failed ? 1 : 0;

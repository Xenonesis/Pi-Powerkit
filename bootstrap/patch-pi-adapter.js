#!/usr/bin/env node
// DeepSeek/TokenRouter reject replayed thinking tool-call history when the
// OpenAI adapter sends an empty reasoning_content. Pi ships `""`; replace it
// with a non-empty placeholder. Safe to run repeatedly, and after every
// `pi update` (which restores the original compiled file).
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");

const OLD = 'assistantMsg.reasoning_content = "";';
const NEW = 'assistantMsg.reasoning_content = " ";';

const roots = [
  path.join(os.homedir(), ".bun", "install", "global", "node_modules", "@earendil-works"),
  path.join(os.homedir(), "AppData", "Local", "pi-node", "current", "node_modules", "@earendil-works"),
  path.join(os.homedir(), ".pi", "agent", "npm", "node_modules", "@earendil-works"),
];

function findAdapters(dir, depth, out) {
  if (depth > 6 || !fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) findAdapters(p, depth + 1, out);
    else if (entry.name === "openai-completions.js") out.push(p);
  }
}

const files = [];
for (const root of roots) findAdapters(root, 0, files);

let patched = 0;
for (const file of [...new Set(files)]) {
  try {
    const src = fs.readFileSync(file, "utf8");
    if (!src.includes(OLD)) continue;
    fs.writeFileSync(file, src.split(OLD).join(NEW));
    patched++;
    console.log(`  patched ${file}`);
  } catch {}
}
console.log(`  reasoning_content placeholder applied to ${patched} adapter(s)`);

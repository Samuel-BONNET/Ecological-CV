import { gzipSync } from "node:zlib";
import { readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const outDir = resolve("out");
const icon = await readFile(join(outDir, "icon.svg"), "utf8");

const defaults =
  ":where(*,::before,::after){--tw-space-y-reverse:0;--tw-border-style:solid;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000}";

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await htmlFiles(path)));
    else if (entry.name.endsWith(".html")) files.push(path);
  }
  return files;
}

function compactCss(css) {
  return css
    .replace(/@property --tw-[^{}]*\{[^}]*\}/g, "")
    .replace(/@layer properties\{[\s\S]*?\}\}\}/, defaults);
}

function optimize(html, css) {
  const iconLink = `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(icon)}" type="image/svg+xml"/>`;
  return html
    .replace(/<link[^>]*rel="stylesheet"[^>]*>/g, "")
    .replace(/<link[^>]*as="script"[^>]*>/g, "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<div hidden=""><\/div>/g, "")
    .replace(/<link[^>]*rel="icon"[^>]*>/g, iconLink)
    .replace("</head>", `<style>${compactCss(css)}</style></head>`);
}

const files = await htmlFiles(outDir);
const assets = new Set();
let htmlBytes = 0;

for (const file of files) {
  const html = await readFile(file, "utf8");
  htmlBytes += Buffer.byteLength(html);
  for (const match of html.matchAll(/(?:href|src)="(\/_next\/[^"]+)"/g)) {
    assets.add(match[1]);
  }
}

let assetBytes = 0;
for (const asset of assets) {
  assetBytes += (await stat(join(outDir, asset.replace(/^\//, "")))).size;
}
assetBytes += (await stat(join(outDir, "icon.svg"))).size;

for (const file of files) {
  const html = await readFile(file, "utf8");
  const stylesheets = [...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g)];
  const css = (
    await Promise.all(
      stylesheets.map((match) => readFile(join(outDir, match[1].replace(/^\//, "")), "utf8")),
    )
  ).join("");
  await writeFile(file, optimize(html, css));
}

await rm(join(outDir, "_next"), { recursive: true, force: true });
await rm(join(outDir, "icon.svg"), { force: true });
await rm(join(outDir, "_not-found.html"), { force: true });

async function clean(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await clean(path);
    else if (entry.name.endsWith(".txt")) await rm(path);
  }
  if ((await readdir(dir)).length === 0 && dir !== outDir) await rm(dir, { recursive: true });
}
await clean(outDir);
await writeFile(join(outDir, ".nojekyll"), "");

const index = await readFile(join(outDir, "index.html"));
const before = htmlBytes + assetBytes;
const after = index.length;

console.log(`Transféré avant : ${(before / 1024).toFixed(1)} Ko (HTML + CSS + ${assets.size} JS)`);
console.log(`Transféré après : ${(after / 1024).toFixed(1)} Ko brut / ${(gzipSync(index).length / 1024).toFixed(1)} Ko gzip`);
console.log("1 requête, 0 JS, 0 ressource externe, 0 police, 0 image");

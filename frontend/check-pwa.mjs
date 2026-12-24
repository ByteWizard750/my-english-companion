import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
const read = (name) => readFileSync("dist/" + name, "utf8");
const manifest = JSON.parse(read("manifest.webmanifest"));
assert.equal(manifest.display, "standalone");
assert.equal(manifest.start_url, "/");
assert.equal(manifest.scope, "/");
assert.match(read("index.html"), /manifest.webmanifest/);
const worker = read("sw.js");
const urls = [...worker.matchAll(/url:"([^"]+)"/g)].map((match) => match[1]);
const expected = ["index.html", "manifest.webmanifest", "registerSW.js"];
for (const size of [192, 512]) {
  const icon = manifest.icons.find((i) => i.sizes === size + "x" + size);
  assert.equal(icon.type, "image/png");
  const filename = icon.src.slice(1);
  const data = readFileSync("dist/" + filename);
  for (const offset of [16, 20]) assert.equal(data.readUInt32BE(offset), size);
  expected.push(filename);
}
for (const name of readdirSync("dist/studio")) expected.push("studio/" + name);
const assets = readdirSync("dist/assets").filter((name) =>
  /\.(js|css|woff2|svg)$/.test(name),
);
for (const ext of ["js", "css", "woff2"])
  assert(assets.some((name) => name.endsWith("." + ext)));
assert.deepEqual(
  urls.sort(),
  expected.concat(assets.map((name) => "assets/" + name)).sort(),
);
assert.equal(worker.match(/\.registerRoute\(/g)?.length, 1);
assert.match(worker, /NavigationRoute.*allowlist/);

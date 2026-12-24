import { chromium } from "playwright";
import { preview } from "vite";
import { mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4197, strictPort: true },
});
const dir = "../docs/academy-v4";
mkdirSync(dir, { recursive: true });
const b = await chromium.launch({ channel: "chrome" });
try {
  const size = { width: 390, height: 844 };
  const p = await b.newPage({
    viewport: size,
    recordVideo: { size, dir: tmpdir() },
  });
  const start = Date.now();
  p.setDefaultTimeout(12000);
  p.on("pageerror", (e) => console.log(e.message));
  await p.addInitScript(() => {
    sessionStorage.setItem("companion.previewOnly", "yes");
    const orig = AudioContext.prototype.createMediaElementSource;
    AudioContext.prototype.createMediaElementSource = function (a) {
      const n = orig.call(this, a);
      if (!window.rec) {
        const bus = this.createMediaStreamDestination();
        const r = new MediaRecorder(bus.stream);
        const parts = [];
        r.ondataavailable = (e) => parts.push(e.data);
        window.bus = bus;
        window.rec = r;
        window.stamp = Date.now();
        window.done = new Promise(
          (res) =>
            (r.onstop = async () =>
              res(
                Array.from(new Uint8Array(await new Blob(parts).arrayBuffer())),
              )),
        );
        r.start();
      }
      n.connect(window.bus);
      return n;
    };
  });
  await p.goto("http://127.0.0.1:4197/class?id=1.1.1");
  const el = p.locator("canvas");
  await p.screenshot({ path: dir + "/load.png" });
  await el.waitFor();
  console.log(
    "First render",
    await p.evaluate(() => ({
      ms: performance.now(),
      memory: performance.memory?.usedJSHeapSize,
    })),
  );
  const click = (name) => p.getByRole("button", { name, exact: true }).click();
  const shot = (name) => p.screenshot({ path: dir + "/" + name + ".png" });
  await shot("avatar");
  await click("Greeting");
  await p.waitForTimeout(1500);
  await click("Pause audio");
  await p.waitForTimeout(250);
  const stopped = await el.getAttribute("data-draw");
  await p.waitForTimeout(720);
  assert.equal(await el.getAttribute("data-draw"), stopped);
  console.log("Pause held the same frame");
  console.log("Paused jaw", await el.getAttribute("data-jaw"));
  await shot("paused");
  await click("Resume audio");
  await p.getByRole("button", { name: "Greeting" }).waitFor();
  await click("Hear introduction");
  const values = await p.evaluate(async () => {
    const points = [];
    for (let i = 0; i < 50; i++) {
      await new Promise((r) => setTimeout(r, 60));
      points.push(Number(document.querySelector("canvas").dataset.jaw));
    }
    return points;
  });
  console.log("Jaw", Math.min(...values), Math.max(...values));
  assert(Math.max(...values) > 0.1);
  await shot("speaking");
  await p.getByRole("button", { name: "Hear introduction" }).waitFor();
  await p.waitForTimeout(650);
  const { bytes, stamp } = await p.evaluate(async () => {
    window.rec.stop();
    return { bytes: await window.done, stamp: window.stamp };
  });
  const video = p.video();
  await p.close();
  const path = await video.path();
  writeFileSync(path + ".audio", Buffer.from(bytes));
  execFileSync("ffmpeg", [
    "-y",
    "-loglevel",
    "error",
    "-i",
    path,
    "-itsoffset",
    String((stamp - start) / 1000),
    "-i",
    path + ".audio",
    "-c:v",
    "libx264",
    "-pix_fmt",
    "yuv420p",
    "-c:a",
    "aac",
    "-movflags",
    "+faststart",
    dir + "/Maya.mp4",
  ]);
  await video.delete();
} finally {
  await b.close();
  server.httpServer.close();
}

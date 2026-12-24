import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4198, strictPort: true },
});
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage({
    viewport: { width: 390, height: 844 },
    serviceWorkers: "block",
  });
  await p.addInitScript(() =>
    sessionStorage.setItem("companion.previewOnly", "yes"),
  );
  const c = await p.context().newCDPSession(p);
  await c.send("Performance.enable");
  const url = "http://127.0.0.1:4198/class?id=1.1.1";
  await p.goto(url);
  await p.locator("canvas").waitFor();
  const metric = async () =>
    Object.fromEntries(
      (await c.send("Performance.getMetrics")).metrics.map((x) => [
        x.name,
        x.value,
      ]),
    );
  const a = await metric();
  const result = await p.evaluate(async () => {
    const canvas = document.querySelector("canvas");
    const first = +canvas.dataset.draw;
    const times = [first];
    const start = performance.now();
    let frames = 0;
    while (performance.now() - start < 4500) {
      await new Promise((r) => requestAnimationFrame(r));
      frames++;
      if (+canvas.dataset.draw !== times.at(-1))
        times.push(+canvas.dataset.draw);
    }
    const ms = performance.now() - start;
    return {
      first,
      ms,
      fps: (1000 * frames) / ms,
      meshHz: (1000 * (times.length - 1)) / ms,
      paint: performance
        .getEntriesByType("paint")
        .map((x) => [x.name, x.startTime]),
    };
  });
  const z = await metric();
  console.log({
    ...result,
    heapBefore: a.JSHeapUsedSize,
    heapAfter: z.JSHeapUsedSize,
    mainThreadTaskPct:
      (100 * (z.TaskDuration - a.TaskDuration)) / (z.Timestamp - a.Timestamp),
  });
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.getByText(/Still portrait/).waitFor();
  assert(!(await p.locator("canvas").isVisible()));
  console.log("Reduced motion fallback verified");
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await c.send("Network.enable");
  await c.send("Network.setCacheDisabled", { cacheDisabled: true });
  await c.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 120,
    downloadThroughput: 200000,
    uploadThroughput: 100000,
  });
  await p.goto(url, { waitUntil: "domcontentloaded" });
  await p.locator("canvas").waitFor();
  console.log(
    "Throttled render ms",
    await p.evaluate(() => +document.querySelector("canvas").dataset.draw),
  );
} finally {
  await b.close();
  server.httpServer.close();
}

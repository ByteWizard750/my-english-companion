import { chromium } from "@playwright/test";
import { preview } from "vite";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4184, strictPort: true },
});
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await p.addInitScript(() =>
    sessionStorage.setItem("companion.previewOnly", "yes"),
  );
  await p.goto("http://127.0.0.1:4184/");
  await p.locator("h1").waitFor();
  await p.waitForTimeout(550);
  console.log(
    await p.evaluate(() =>
      performance
        .getEntriesByType("paint")
        .map((e) => [e.name, Math.round(e.startTime)]),
    ),
  );
  console.log(
    "Maya",
    await p.locator(".maya img").evaluate(async (img) => {
      await img.decode();
      const request = performance.getEntriesByName(img.src)[0];
      return {
        width: img.naturalWidth,
        loaded: img.complete,
        resourceMs: request?.duration,
        bytes: request?.encodedBodySize,
      };
    }),
  );
  await p.getByText("Continue learning").click();
  await p.getByText("Begin class").click();
  console.log(
    await p.evaluate(async () => {
      const frames = [];
      let last = performance.now();
      for (let i = 0; i < 120; i++) {
        const t = await new Promise((resolve) =>
          requestAnimationFrame(resolve),
        );
        frames.push(t - last);
        last = t;
      }
      return {
        fps: 120000 / frames.reduce((a, b) => a + b),
        p95: frames.sort((a, b) => a - b)[113],
        animations: document.getAnimations().length,
      };
    }),
  );
  await p.emulateMedia({ reducedMotion: "reduce" });
  console.log(
    "reduced",
    await p.evaluate(() => document.getAnimations().length),
  );
} finally {
  await browser.close();
  server.httpServer.close();
}

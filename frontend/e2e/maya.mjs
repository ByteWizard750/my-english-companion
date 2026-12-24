import { chromium } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
import { createInterface } from "node:readline";
import { preview } from "vite";
import { tmpdir } from "node:os";
import { mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
const input = createInterface({ input: process.stdin });
const read = () => new Promise((resolve) => input.once("line", resolve));
const secret = await read();
const server = await preview({
  ...(process.env.MAYA_DIST
    ? { build: { outDir: process.env.MAYA_DIST } }
    : {}),
  preview: {
    host: "127.0.0.1",
    port: 4206,
    strictPort: true,
    proxy: { "/api": { target: process.argv[2], changeOrigin: false } },
  },
});
const browser = await chromium.launch({
  channel: "chrome",
  args: [
    "--use-fake-device-for-media-stream",
    "--use-fake-ui-for-media-stream",
    "--use-file-for-fake-audio-capture=" + process.env.MAYA_FIXTURE,
  ],
});
const viewport = { width: 390, height: 844 };
const dir = process.env.MAYA_EVIDENCE ?? "../docs/phase3";
mkdirSync(dir, { recursive: true });
const ctx = await browser.newContext({
  baseURL: "http://127.0.0.1:4206",
  viewport,
  recordVideo: { dir: tmpdir(), size: viewport },
});
const p = await ctx.newPage();
p.setDefaultTimeout(30000);
const errors = [],
  issues = [];
let scans = 0;
p.on("pageerror", (e) => errors.push(e.message));
p.on("response", (res) => {
  if (
    res.url().includes("/api/") &&
    !res.headers()["cache-control"]?.includes("no-store")
  )
    errors.push("cacheable API");
});
const txt = (s) => p.getByText(s, { exact: true }).first().waitFor();
const ready = async () => {
  await p.locator(".saving").waitFor({ state: "hidden" });
  await p.waitForTimeout(100);
  if (await p.locator(".noticebox").count())
    throw Error(await p.locator(".noticebox").innerText());
};
async function snap(name, axe = true) {
  await ready();
  await p.waitForTimeout(500);
  assert(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    name,
  );
  await p.screenshot({ path: dir + "/" + name + ".png", fullPage: true });
  if (axe) {
    const a = await new AxeBuilder({ page: p }).analyze();
    scans++;
    for (const v of a.violations) {
      issues.push(v.id);
      console.log(name, v.id, v.nodes[0].target, v.nodes[0].failureSummary);
    }
  }
}
async function btn(name) {
  await p.getByRole("button", { name, exact: true }).click();
  await ready();
}
async function link(name) {
  await p.getByRole("link", { name, exact: true }).click();
  await ready();
}
async function login(username) {
  await p.getByLabel("Username").fill(username);
  await p.getByLabel("Password").fill(secret);
  await btn("Sign in");
}
async function onboard(name, first) {
  await p.getByLabel("Preferred name").fill(name);
  if (first) await snap("welcome");
  await btn("Continue");
  if (first) {
    await p.reload();
    await txt("Your English");
  }
  await btn("Grammar");
  if (first) await snap("goals");
  await btn("Continue");
  await btn("Cooking");
  if (first) await snap("daily");
  await btn("Continue");
  for (const [i, a] of [
    "I drink tea",
    first ? "walk" : "walks",
    "an",
    "at",
    "went",
    "Does she like tea?",
    "is",
    "fridge",
    "one",
  ].entries()) {
    await p.getByLabel("Placement answer").fill(a);
    if (!i && first) await snap("placement");
    await btn("Check and continue");
  }
  await btn("Skip question");
  if (first) {
    await txt("Recommended · Simple present");
    await snap("recommended");
  } else await p.getByLabel("Start with").selectOption("G10");
  await btn("Open my classroom");
  await txt("Hello, " + name);
}
async function go(path) {
  await p.goto(path);
  await p.locator("h1").first().waitFor();
  await ready();
}
assert(process.env.MAYA_FIXTURE);
const start = Date.now();
await p.addInitScript(() => {
  const original = AudioContext.prototype.createMediaElementSource;
  AudioContext.prototype.createMediaElementSource = function (el) {
    const node = original.call(this, el);
    if (!window.bus) {
      const bus = this.createMediaStreamDestination(),
        r = new MediaRecorder(bus.stream),
        chunks = [];
      window.bus = bus;
      window.capture = r;
      window.stamp = Date.now();
      window.saved = new Promise((resolve) => {
        r.ondataavailable = (e) => chunks.push(e.data);
        r.onstop = async () =>
          resolve(
            Array.from(new Uint8Array(await new Blob(chunks).arrayBuffer())),
          );
      });
      r.start();
    }
    node.connect(window.bus);
    return node;
  };
});
const region = p.locator(".liveMaya");
const click = async (name) =>
  region.getByRole("button", { name, exact: true }).click();
const result = async (name, op) => {
  const start = Date.now();
  const pending = p.waitForResponse((r) => r.url().endsWith("/maya"));
  await click(name);
  const response = await pending;
  console.log(op, response.status(), Date.now() - start);
  assert.equal(response.status(), 200);
  const data = await response.json();
  console.log("server", data.ms, data.model);
  return data.result;
};
async function send(line) {
  await region.locator("textarea").fill(line);
  const r = await result("Ask Maya", "tutor");
  console.log("board", r.kind, "telugu", !!r.telugu);
  await txt("Ready");
}
let capture, studio;
try {
  p.on("request", (r) => {
    if (r.url().endsWith("/maya") && r.postDataJSON().operation === "hear")
      console.log("audio submitted", Date.now() - start);
  });
  await go("/");
  await login("learner-one");
  await onboard("Anu", true);
  await go("/studio");
  await snap("studio");
  await btn("Hear think");
  await p.waitForTimeout(1300);
  await btn("Show sink");
  await btn("Hear sink");
  await p.waitForTimeout(1300);
  await btn("Practise with Maya →");
  await p.evaluate(async () => {
    const ctx = new AudioContext();
    const samples = await Promise.all(
      [2, 3].map(async (n) =>
        ctx.decodeAudioData(
          await (await fetch("/voice/1.2.2-" + n + ".mp3")).arrayBuffer(),
        ),
      ),
    );
    navigator.mediaDevices.getUserMedia = async () => {
      await ctx.resume();
      const dest = ctx.createMediaStreamDestination();
      samples.forEach((buffer, i) => {
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.connect(dest);
        src.start(ctx.currentTime + 0.25 + i * 1.15);
      });
      return dest.stream;
    };
  });
  await btn("Record locally");
  await btn("Cancel");
  await btn("Record locally");
  await p.waitForTimeout(2900);
  await btn("Stop recording");
  await p.getByText(/seconds · Replay/).waitFor();
  await snap("take");
  await btn("Play my take");
  await p.waitForTimeout(3600);
  await btn("Record again");
  await p.waitForTimeout(2750);
  await btn("Stop recording");
  await p.getByText(/Take 2/).waitFor();
  await btn("I practised aloud · Check myself");
  await btn("Play mystery word");
  const word = await p.locator(".lab4 audio").getAttribute("src");
  await btn(word.endsWith("-2.mp3") ? "sink" : "think");
  await p.getByText(/Speaking remains/).waitFor();
  await snap("feedback");
  await btn("Return to coaching");
  await btn("Skip to check");
  await btn("Play mystery word");
  const second = await p.locator(".lab4 audio").getAttribute("src");
  await btn(second.endsWith("-2.mp3") ? "think" : "sink");
  await p.getByText(/Speaking remains/).waitFor();
  await snap("revision");
  await p.setViewportSize({ width: 320, height: 740 });
  await btn("Return to coaching");
  await snap("narrow");
  await p.setViewportSize({ width: 1280, height: 900 });
  await snap("desktop");
  await p.setViewportSize(viewport);
  await link("My progress");
  await p
    .getByText(/self-rehearsals/)
    .first()
    .waitFor();
  await snap("progress");
  studio = await p.evaluate(async () => {
    window.capture.stop();
    return { bytes: await window.saved, stamp: window.stamp };
  });
  await go("/class?id=1.1.1");
  await btn("Begin lesson");
  await btn("Ask Maya about this lesson");
  await click("Voice mode · Off");
  await snap("ready");
  await region.getByLabel(/Allow synthetic/).check();
  await click("Speak · 19s");
  await txt("Listening");
  await p.waitForTimeout(3400);
  const clock = Date.now();
  console.log("stopped", clock - start);
  const heard = await result("Stop recording", "recognition");
  assert(heard.transcript);
  const reviewTime = Date.now();
  await snap("confirm");
  await region
    .locator("textarea")
    .fill("Why do we say I went instead of I goed? Show all three forms.");
  const speech = p
    .waitForResponse(
      (r) =>
        r.url().endsWith("/maya") &&
        r.request().postDataJSON().operation === "speak",
    )
    .catch(() => null);
  const confirmed = Date.now();
  console.log("review ms", confirmed - reviewTime);
  const r = await result("Confirm and send", "tutor");
  assert.match(r.say + " " + r.example, /went/i);
  console.log("synthesis ms", (await (await speech).json()).ms);
  const playStart = confirmed;
  await txt("Speaking");
  console.log("confirmation to playing", Date.now() - playStart);
  console.log("elapsed with simulated review", Date.now() - clock);
  await region.scrollIntoViewIfNeeded();
  await p.evaluate(() => document.querySelector(".liveMaya").scrollIntoView());
  await p.waitForTimeout(130);
  const movement = await region.locator("canvas").evaluate(async (el) => {
    const values = [];
    for (let i = 0; i < 15; i++) {
      values.push(Number(el.dataset.jaw));
      await new Promise((r) => setTimeout(r, 50));
    }
    return Math.max(...values) - Math.min(...values);
  });
  console.log("speech jaw range", movement);
  assert(movement > 0.05);
  console.log(
    "audio seconds",
    await region
      .locator("audio")
      .evaluate((el) => el.duration / el.playbackRate),
  );
  await click("Pause audio");
  const draw = await region.locator("canvas").getAttribute("data-draw");
  await snap("paused", false);
  assert.equal(draw, await region.locator("canvas").getAttribute("data-draw"));
  await snap("grammar", false);
  await click("Resume audio");
  await txt("Ready");
  if (await region.getByRole("button", { name: "Question form" }).count())
    await click("Question form");
  await snap("question");
  await click("Voice mode · On");
  await send("తెలుగులో వివరించండి. Why did you use go after did?");
  await region.locator("summary").filter({ hasText: "తెలుగు" }).click();
  await snap("telugu");
  await result("Hear Telugu", "synthesis");
  await txt("Speaking");
  await p.waitForTimeout(1900);
  await click("Stop audio");
  await click("Return to lesson");
  await txt("Practise with Maya");
  await snap("returned");
  await p.evaluate(() => {
    navigator.mediaDevices.getUserMedia = () =>
      Promise.reject(new DOMException("Denied", "NotAllowedError"));
  });
  await btn("Ask Maya about this lesson");
  await region.getByLabel(/Allow synthetic/).check();
  await click("Speak · 19s");
  await region.getByText(/Microphone access failed/).waitFor();
  await snap("denied");
  await click("Return to lesson");
  capture = await p.evaluate(async () => {
    window.capture.stop();
    return { bytes: await window.saved, stamp: window.stamp };
  });
  await go("/tutor");
  await btn("Start AI conversation");
  await region.locator("select").first().selectOption("Shopping");
  await click("Voice mode · On");
  await send("I need a jacket for a rainy walk. Can you help?");
  await send("The blue one looks nice. Is it waterproof?");
  await snap("shop");
  const summary = await result("Review recent turns", "review");
  assert.match(summary.quote, /jacket|blue|waterproof|rainy/i);
  await snap("review");
  await p.setViewportSize({ width: 360, height: 760 });
  await snap("small");
  await p.setViewportSize({ width: 820, height: 940 });
  await snap("wide");
  console.log({ scans, issues, errors });
  assert.deepEqual(errors, []);
  assert.deepEqual(issues, []);
} finally {
  const video = p.video();
  await p.close();
  if (capture) {
    const file = await video.path();
    writeFileSync(file + ".audio", Buffer.from(capture.bytes));
    writeFileSync(file + ".studio", Buffer.from(studio.bytes));
    execFileSync("ffmpeg", [
      "-y",
      "-loglevel",
      "error",
      "-i",
      file,
      "-itsoffset",
      String((capture.stamp - start) / 1000),
      "-i",
      file + ".audio",
      "-itsoffset",
      String((studio.stamp - start) / 1000),
      "-i",
      file + ".studio",
      "-filter_complex",
      "[1:a]aresample=async=1:first_pts=0[a];[2:a]aresample=async=1:first_pts=0[b];[a][b]amix=inputs=2:normalize=0[out]",
      "-map",
      "0:v",
      "-map",
      "[out]",
      "-c:v",
      "libx264",
      "-pix_fmt",
      "yuv420p",
      "-c:a",
      "aac",
      "-movflags",
      "+faststart",
      dir + "/lesson.mp4",
    ]);
  } else await video.saveAs(dir + "/partial.webm");
  await video.delete();
  input.close();
  await browser.close();
  server.httpServer.close();
}

import { chromium } from "@playwright/test";
import { preview } from "vite";
import { tmpdir } from "node:os";
import { mkdirSync } from "node:fs";
import assert from "node:assert/strict";
import { AxeBuilder } from "@axe-core/playwright";
import { lessons, repairItems } from "../src/course.ts";
const video = process.argv.includes("--record");
const port = video ? 4183 : Number(process.env.MEC_REVIEW_PORT || 4181);
const server = await preview({
  preview: { host: "127.0.0.1", port, strictPort: true },
});
const browser = await chromium.launch({ channel: "chrome" });
const viewport = { width: 390, height: 844 };
const dir = process.env.MEC_CAPTURES ?? "../docs/studio-preview";
mkdirSync(dir, { recursive: true });
try {
  const context = await browser.newContext({
    baseURL: "http://127.0.0.1:" + port,
    viewport,
    reducedMotion: video ? "no-preference" : "reduce",
    recordVideo: video ? { dir: tmpdir(), size: viewport } : undefined,
  });
  const p = await context.newPage();
  await p.addInitScript(() =>
    sessionStorage.setItem("companion.previewOnly", "yes"),
  );
  p.setDefaultTimeout(6000);
  const errors = [],
    issues = [];
  let scans = 0;
  p.on("pageerror", (e) => errors.push(e.message));
  const wait = async (ms = 600) => {
    if (video) await p.waitForTimeout(ms);
  };
  const btn = async (name, ms) => {
    await p.getByRole("button", { name, exact: true }).click();
    await wait(ms);
  };
  const link = async (name) => {
    await p.getByRole("link", { name, exact: true }).click();
    await wait(1100);
  };
  async function snap(name, axe = false, fullPage = false) {
    if (video) return;
    await p.evaluate(() => document.fonts.ready);
    const width = p.viewportSize().width;
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      name + " overflow " + width,
    );
    await p.screenshot({
      path: dir + "/" + name + "-" + width + ".png",
      fullPage,
    });
    if (axe) {
      const result = await new AxeBuilder({ page: p }).analyze();
      scans++;
      for (const v of result.violations) {
        console.log(name, v.id, v.nodes[0].target, v.nodes[0].failureSummary);
        issues.push(v.id);
      }
    }
  }
  async function go(url) {
    await p.goto(url);
    await p.locator("h1").first().waitFor();
  }
  async function answer(a) {
    if (a.kind === "Arrange") {
      for (const w of a.accept[0].split(" ")) {
        await p
          .locator(".bank")
          .getByRole("button", { name: w, exact: true })
          .click();
        await wait(340);
      }
    } else if (a.choices) {
      if (a.audio) await p.locator("summary").first().click();
      await btn(a.accept[0]);
    } else {
      const field = p.getByLabel("Your answer");
      await field.fill("");
      if (video) await field.pressSequentially(a.accept[0], { delay: 65 });
      else await field.fill(a.accept[0]);
    }
    await wait(400);
    await btn("Check answer", 800);
    await p.locator(".good").waitFor();
    await btn("Continue", 750);
  }
  if (!video) {
    for (const width of [390, 360, 412, 820, 1366]) {
      await p.setViewportSize({
        width,
        height: width === 820 ? 1080 : width > 1000 ? 950 : 844,
      });
      for (const [name, url] of Object.entries({
        home: "/",
        journey: "/journey",
        tutor: "/tutor",
        conversation: "/tutor?lesson=G5",
        studio: "/studio",
        profile: "/profile",
        progress: "/progress",
        welcome: "/welcome",
        pantry: "/activity",
        classroom: "/lesson?id=G5",
      })) {
        await go(url);
        await snap(name, width === 390);
      }
      console.log("width", width);
    }
    await p.setViewportSize(viewport);
    await go("/journey");
    await btn("List view");
    await snap("all-units", true, true);
    for (const n of [2, 3, 4]) {
      await btn("Level " + n);
      await snap("level-" + n, false, true);
    }
  }
  await go("/");
  await wait(1800);
  await link("Continue learning");
  for (const [i, l] of lessons.entries()) {
    console.log(l.id);
    if (i) {
      await go("/journey");
      await btn("Level " + l.unit[0]);
      await p
        .locator('a[href="/lesson?id=' + l.id + '"]')
        .first()
        .click();
    }
    await btn("Begin class", 2000);
    if (!i) {
      await snap("explanation", true);
      await btn("Past", 1150);
      await snap("timeline");
      await btn("Present", 800);
      await p.locator(".morning summary").click();
      await btn("Breakfast", 950);
      await btn("Switch to she", 1250);
      await p.locator(".storyBeat").scrollIntoViewIfNeeded();
      assert(
        await p
          .locator(".storyBeat p")
          .evaluate(
            (el) => el.clientWidth > 160 && el.textContent.includes("drinks"),
          ),
      );
      await snap("story", true, true);
      await btn("Commute", 950);
      await p.locator(".morning summary").click();
      await btn("తెలుగు · Telugu", 1800);
      await snap("telugu", true, true);
      await btn("Hide Telugu");
      await btn("Another example", 1000);
    } else await snap(l.id, false, true);
    await btn("Start practice", 1300);
    if (!i) {
      await snap("translation", true);
      await p.getByLabel("Your answer").fill("She go to school every day");
      await wait();
      await btn("Check answer", 1500);
      await snap("feedback", true, true);
      await btn("Get a hint", 1100);
      await btn("Try again");
      if (!video) {
        await btn("Check answer");
        await btn("Try targeted practice");
        await snap("targeted");
        await answer(repairItems[l.id]);
      }
    }
    for (const [j, a] of l.drills.entries()) {
      if (!i && j === 1) await snap("arrange", true);
      if (!i && j === 2 && !video) {
        await p.reload();
        await p.getByText(a.prompt, { exact: true }).waitFor();
        await btn("Pause");
        await p.reload();
        await btn("Resume");
        await snap("resumed");
      }
      await answer(a);
    }
    for (const j of [0, 1, 2]) {
      if (!i) await snap(["guided", "follow-up", "free"][j], true);
      await btn("Rehearse aloud", 2000);
      await btn("Finish speaking", 1000);
      await btn("I practised aloud", 900);
    }
    if (!i) await snap("assessment", true);
    for (const a of l.check) await answer(a);
    await p.getByText("Class complete").waitFor();
    if (!i) {
      await snap("complete", true);
      await wait(2150);
    }
    await link("See journey");
    if (!i) await snap("updated", false, true);
    if (video) break;
  }
  await go("/progress");
  await snap("evidence", true, true);
  await wait(2000);
  if (video) {
    const recording = p.video();
    await p.close();
    await recording.saveAs("../docs/studio-lesson.webm");
    await recording.delete();
  } else {
    await p.clock.setFixedTime(new Date(Date.now() + 86400000));
    await go("/");
    await snap("due");
    await p.locator('a.row[href="/lesson?id=G5"]').click();
    await btn("Start revision");
    await snap("revision", true);
    await answer(lessons[0].returns[0]);
    await snap("rescheduled");
    assert.equal(
      await p.evaluate(
        () =>
          JSON.parse(localStorage.getItem("companion.demo.3")).runs.G5.review,
      ),
      1,
    );
    await go("/tutor?lesson=G10");
    await btn("Start turn");
    await snap("listening");
    await btn("Finish turn");
    await p.locator(".speaking").waitFor();
    await snap("speaking");
    await btn("Pause");
    await btn("Resume");
    await go("/studio");
    await btn("Sounds");
    await btn("Start rehearsal");
    await btn("Finish rehearsal");
    await go("/profile");
    await btn("Reset preview progress");
    await btn("Clear progress");
    await p.getByText("Larger text").click();
    await btn("Telugu-supported");
    await p.setViewportSize({ width: 360, height: 780 });
    for (const path of [
      "/",
      "/journey",
      "/studio",
      "/lesson?id=G5",
      "/tutor?lesson=G10",
    ]) {
      await go(path);
      if (path.includes("lesson?id")) await btn("Begin class");
      await snap("large-" + path.split(/[/?]/)[1]);
    }
    await go("/");
    await p.locator(".skip").focus();
    await p.keyboard.press("Enter");
    await p.waitForFunction(() => document.activeElement?.id === "content");
    await p.evaluate(() => navigator.serviceWorker.ready);
    await p.context().setOffline(true);
    await go("/journey");
    await go("/lesson?id=G5");
    assert(
      await p.evaluate(async () => !(await caches.match("/api/v1/healthz"))),
    );
  }
  console.log({ scans, issues, errors });
  assert.deepEqual(errors, []);
  assert.deepEqual(issues, []);
} finally {
  await browser.close();
  server.httpServer.close();
}

import { chromium } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
import { createInterface } from "node:readline";
import { preview } from "vite";
import { tmpdir } from "node:os";
import { mkdirSync } from "node:fs";
import { lessons } from "../src/course.ts";
const input = createInterface({ input: process.stdin });
const read = () => new Promise((resolve) => input.once("line", resolve));
const secret = await read();
const server = await preview({
  preview: {
    host: "127.0.0.1",
    port: 4191,
    strictPort: true,
    proxy: { "/api": { target: process.argv[2], changeOrigin: false } },
  },
});
const browser = await chromium.launch({ channel: "chrome" });
const viewport = { width: 390, height: 844 };
const dir = process.env.MEC_CAPTURES ?? "../docs/studio";
mkdirSync(dir, { recursive: true });
const ctx = await browser.newContext({
  baseURL: "http://127.0.0.1:4191",
  viewport,
  recordVideo: { dir: tmpdir(), size: viewport },
});
const p = await ctx.newPage();
p.setDefaultTimeout(6000);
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
async function answer(a) {
  if (a.kind === "Arrange") {
    for (const x of a.accept[0].split(" "))
      await p
        .locator(".bank")
        .getByRole("button", { name: x, exact: true })
        .click();
  } else if (a.choices) await btn(a.accept[0]);
  else await p.getByLabel("Your answer").fill(a.accept[0]);
  await btn("Check answer");
  await txt("Correct");
  await btn("Continue");
}
try {
  await p.goto("/");
  await txt("Sign in");
  await snap("signin");
  await login("learner-one");
  await onboard("Anu", true);
  console.log("Onboarded");
  await snap("home");
  await link("Continue learning");
  await btn("Begin class");
  await snap("classroom");
  await btn("Start practice");
  const l = lessons[0];
  await answer(l.drills[0]);
  await answer(l.drills[1]);
  await p.reload();
  await txt(l.drills[2].prompt);
  await snap("resume");
  const other = await browser.newContext({ baseURL: "http://127.0.0.1:4191" });
  const tab = await other.newPage();
  tab.setDefaultTimeout(9000);
  await tab.goto("/");
  await tab.getByLabel("Username").fill("learner-one");
  await tab.getByLabel("Password").fill(secret);
  await tab.getByRole("button", { name: "Sign in", exact: true }).click();
  await tab
    .getByRole("link", { name: "Continue learning", exact: true })
    .click();
  await tab.getByText(l.drills[2].prompt, { exact: true }).first().waitFor();
  await other.close();
  console.log("Second session restored");
  await link("← Journey");
  await link("Profile");
  await btn("Sign out");
  await txt("Sign in");
  assert.equal(new URL(p.url()).pathname, "/");
  await login("learner-two");
  await onboard("Tara", false);
  assert.equal(await p.getByText(/Anu/).count(), 0);
  assert(await p.getByText("0 of 8 classes complete").count());
  await link("Continue learning");
  await btn("Begin class");
  await snap("second");
  await link("← Journey");
  await link("Profile");
  await btn("Sign out");
  await txt("Sign in");
  assert.equal(new URL(p.url()).pathname, "/");
  await login("learner-one");
  await txt("Hello, Anu");
  await link("Continue learning");
  await txt(l.drills[2].prompt);
  console.log("Isolation and sign-in restoration passed");
  for (const a of l.drills.slice(2)) await answer(a);
  for (let j = 0; j < 3; j++) {
    await btn("Rehearse aloud");
    await btn("Finish speaking");
    await btn("I practised aloud");
  }
  for (const a of l.check) await answer(a);
  await snap("completion");
  await link("See journey");
  await snap("path");
  await link("Progress");
  await snap("progress");
  console.log("DUE");
  await read();
  await p.goto("/");
  await txt("Hello, Anu");
  await snap("due");
  await p.locator('a.row[href="/lesson?id=G5"]').click();
  await btn("Start revision");
  await snap("recall");
  await answer(l.returns[0]);
  await snap("reviewed");
  for (const width of [360, 412, 820, 1366]) {
    await p.setViewportSize({ width, height: 900 });
    await p.goto("/");
    await txt("Hello, Anu");
    await snap("home-" + width, false);
    await link("Profile");
    await snap("profile-" + width, false);
    if (width === 360) {
      await p.locator(".identity summary").first().click();
      await snap("profile-edit");
    }
  }
  assert(
    await p.evaluate(
      async () =>
        !Object.keys(localStorage).some((k) => k.startsWith("companion.")) &&
        !(await caches.match("/api/v1/session")),
    ),
  );
  console.log("EXPIRE");
  await read();
  await p.reload();
  await txt("Sign in");
  assert.equal(await p.getByText(/Anu/).count(), 0);
  console.log("Cache and expiration passed", scans, issues, errors);
  assert.deepEqual(errors, []);
  assert.deepEqual(issues, []);
  const video = p.video();
  await p.close();
  await video.saveAs(dir + "/session.webm");
  await video.delete();
} catch (e) {
  await p.screenshot({ path: tmpdir() + "/mec-browser-error.png" });
  throw e;
} finally {
  input.close();
  await browser.close();
  server.httpServer.close();
}

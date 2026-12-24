import { chromium } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
import { createInterface } from "node:readline";
import { preview } from "vite";
import { tmpdir } from "node:os";
import { mkdirSync } from "node:fs";
import book from "../src/v4.json" with { type: "json" };
const input = createInterface({ input: process.stdin });
const read = () => new Promise((resolve) => input.once("line", resolve));
const secret = await read();
const server = await preview({
  preview: {
    host: "127.0.0.1",
    port: 4196,
    strictPort: true,
    proxy: { "/api": { target: process.argv[2], changeOrigin: false } },
  },
});
const browser = await chromium.launch({ channel: "chrome" });
const viewport = { width: 390, height: 844 };
const dir = process.env.MEC_ACADEMY ?? "../docs/academy-v4";
mkdirSync(dir, { recursive: true });
const ctx = await browser.newContext({
  baseURL: "http://127.0.0.1:4196",
  viewport,
  recordVideo: { dir: tmpdir(), size: viewport },
});
const p = await ctx.newPage();
p.setDefaultTimeout(18000);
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
async function submit(text) {
  await p.getByLabel("Your response").fill(text);
  await p.getByLabel("Your response").press("Enter");
  await ready();
}
async function begin() {
  await btn("Begin lesson");
}
async function practise() {
  await btn("Practise with Maya");
}
async function answer(x) {
  await submit(x);
  await btn("Continue");
}
try {
  await go("/");
  await login("learner-one");
  await onboard("Anu", true);
  await snap("home");
  await link("Course map");
  await snap("journey");
  await p.locator('a[href="/unit?id=1.1"]').first().click();
  await snap("unit");
  await link("Continue · I am, you are");
  await snap("class");
  await begin();
  await btn("Negative");
  await snap("explain");
  await btn("Question");
  await p.getByText("Build a sentence", { exact: true }).click();
  for (const w of ["I", "am", "a", "nurse."]) await btn(w);
  await snap("construct");
  await practise();
  await submit("is");
  await snap("retry");
  await btn("Give me a hint");
  await snap("help");
  await answer("am");
  await p.reload();
  await txt("You ___ my neighbour.");
  await link("Notebook");
  await btn("Save");
  await btn("Hear Maya");
  await p.waitForTimeout(750);
  await btn("Stop audio");
  await p.getByText("Telugu explanation · unreviewed").click();
  await snap("note");
  await link("← Notebook");
  await p.getByLabel("Search notes").fill("nurse");
  await snap("notebook");
  await link("Profile");
  await snap("profile");
  await btn("Sign out");
  await txt("Sign in");
  await login("learner-two");
  await onboard("Tara", false);
  await go("/notebook");
  await btn("Saved");
  assert.equal(await p.locator(".leaf").count(), 0);
  await snap("isolation", false);
  await go("/profile");
  await btn("Sign out");
  await txt("Sign in");
  const second = await browser.newContext({ baseURL: "http://127.0.0.1:4196" });
  const tab = await second.newPage();
  await tab.goto("/");
  await tab.getByLabel("Username").fill("learner-one");
  await tab.getByLabel("Password").fill(secret);
  await tab.getByRole("button", { name: "Sign in", exact: true }).click();
  await tab.getByText("Resume course").waitFor();
  await tab.goto("/notebook?id=1.1.1");
  await tab.getByRole("button", { name: "Saved", exact: true }).waitFor();
  await tab.getByText("Open related lesson").click();
  await tab.getByText("You ___ my neighbour.").waitFor();
  await tab.screenshot({ path: dir + "/restored.png" });
  await second.close();
  console.log("Fresh context restored bookmark and lesson");
  await login("learner-one");
  await link("Resume course");
  for (const uid of book.units[0].sequence) {
    const id = uid.id,
      x = book.lessons[id];
    console.log(id);
    if (id !== "1.1.1") {
      await begin();
      if (id === "1.1.5" || id === "1.1.6") {
        await btn("Play example");
        await p
          .getByRole("button", { name: "Play example", exact: true })
          .waitFor({ timeout: 30000 });
        await snap(id === "1.1.5" ? "listen" : "unit-check");
      }
      if (id === "1.1.3") {
        await btn("uncle");
        await snap("vocabulary");
      }
      await practise();
      await answer(x.items[0].a[0]);
    }
    await answer(x.items[1].a[0]);
    if (id === "1.1.1") await snap("speak");
    await btn("I rehearsed aloud");
    for (const item of x.items.slice(2, 8)) await answer(item.a[0]);
    if (id === "1.1.1") await snap("lesson-complete");
    const following = book.units[0].sequence[Number(id.at(-1))];
    if (following) await link("Next · " + following.title);
  }
  await snap("passed");
  await link("See unit results");
  await snap("completed");
  await go("/progress");
  await snap("progress");
  console.log("RECALL");
  await read();
  await go("/class?id=1.1.1");
  await btn("Start recall");
  await snap("recall");
  await answer("am");
  await snap("rescheduled");
  await go("/class?id=1.2.1");
  await begin();
  await snap("sounds");
  await practise();
  await btn("Play sound");
  await btn("ship");
  await snap("perception");
  await go("/class?id=1.3.6");
  await begin();
  await snap("conversation");
  await go("/notebook?id=1.4.3");
  await p.getByRole("button", { name: "3 clock", exact: true }).click();
  await snap("room");
  await p.getByRole("button", { name: "drawer", exact: true }).click();
  await p
    .locator(".paper")
    .last()
    .getByRole("button", { name: "Save", exact: true })
    .click();
  await ready();
  await go("/notebook");
  await btn("Saved");
  await txt("My words · drawer");
  await snap("words");
  for (const width of [360, 390, 412, 820, 1366]) {
    await p.setViewportSize({ width, height: 844 });
    await go("/course");
    await snap("map-" + width, false);
    await go("/notebook?id=1.3.3");
    await snap("grammar-" + width, false);
  }
  console.log({ scans, issues, errors });
  assert.deepEqual(errors, []);
  assert.deepEqual(issues, []);
} finally {
  const video = p.video();
  await p.close();
  await video.saveAs(dir + "/unit.webm");
  await video.delete();
  input.close();
  await browser.close();
  server.httpServer.close();
}

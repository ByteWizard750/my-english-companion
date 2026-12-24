import { chromium } from "@playwright/test";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4185, strictPort: true },
});
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage({
    baseURL: "http://127.0.0.1:4185",
    viewport: { width: 390, height: 844 },
  });
  await p.addInitScript(() =>
    sessionStorage.setItem("companion.previewOnly", "yes"),
  );
  p.setDefaultTimeout(5000);
  const key = async (name) => {
    const el = p.getByRole("button", { name, exact: true });
    await p.waitForFunction(
      (label) =>
        [...document.querySelectorAll("button")].some(
          (b) =>
            !b.disabled &&
            (b.getAttribute("aria-label") || b.innerText).trim() === label,
        ),
      name,
    );
    await el.focus();
    await p.keyboard.press("Enter");
  };
  const snap = async (name) =>
    p.screenshot({
      path:
        (process.env.MEC_CAPTURES ?? "../docs/studio-preview") +
        "/" +
        name +
        "-390.png",
    });
  await p.goto("/lesson?id=G10");
  await key("Begin class");
  await p.waitForTimeout(400);
  await snap("motion");
  await key("Future");
  await p.getByText("will cook", { exact: true }).waitFor();
  await key("Past");
  await key("Start practice");
  await p.getByLabel("Your answer").fill("Yesterday, I went to the market.");
  await p.keyboard.press("Enter");
  await key("Continue");
  for (const word of ["We", "bought", "fresh", "fruit"]) {
    await p
      .locator(".bank")
      .getByRole("button", { name: word, exact: true })
      .focus();
    await p.keyboard.press("Space");
  }
  await key("Check answer");
  await key("Continue");
  await p.getByLabel("Your answer").fill("visited");
  await key("Check answer");
  await key("Continue");
  await p.getByLabel("Your answer").fill("I ate rice.");
  await key("Check answer");
  await key("Continue");
  await key("Skip optional practice");
  await key("Rehearse aloud");
  await key("Finish speaking");
  await key("I practised aloud");
  await p.goto("/lesson?id=G7");
  await key("Begin class");
  await key("On");
  await p.waitForTimeout(650);
  await snap("prepositions");
  await p.goto("/lesson?id=VW");
  await key("Begin class");
  await key("Start practice");
  await key("/w/");
  await key("Check answer");
  await key("Continue");
  assert(await p.getByRole("button", { name: "Check answer" }).isDisabled());
  await key("vine");
  assert(await p.getByRole("button", { name: "Check answer" }).isDisabled());
  await p.locator("summary").first().click();
  await key("Check answer");
  await key("Continue");
  assert.equal(
    await p.evaluate(
      () =>
        JSON.parse(localStorage.getItem("companion.demo.3")).runs.VW
          .independent,
    ),
    1,
  );
  console.log(
    "Motion, timeline, keyboard construction, skip, speaking and audio fallback passed",
  );
} finally {
  await browser.close();
  server.httpServer.close();
}

// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { App } from "./App";

function openAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}
beforeEach(() => {
  vi.stubGlobal("scrollTo", vi.fn());
});
afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllGlobals();
});
import { lessons, levels, units, topics } from "./course";
import { key, readDemo } from "./preview";
import {
  initial,
  direct,
  judge,
  standing,
  overdue,
  itemFor,
  policy,
  type Run,
  type Event,
} from "./director";
const l = lessons[0];
it("validates the four-level map and prerequisite graph", () => {
  expect([levels.length, units.length, topics.length, lessons.length]).toEqual([
    4, 24, 33, 8,
  ]);
  expect(new Set(units.flatMap((u) => u.grammar))).toEqual(
    new Set(topics.map((t) => t.id)),
  );
  for (const t of topics)
    for (const prior of t.requires)
      expect(
        topics.slice(0, topics.indexOf(t)).some((p) => p.id === prior),
      ).toBe(true);
  for (const x of lessons) {
    expect(units.some((u) => u.id === x.unit)).toBe(true);
    expect(x.check.length).toBeGreaterThanOrEqual(8);
    expect(x.returns.length).toBeGreaterThanOrEqual(6);
  }
});
it("validates alternatives and partial answers", () => {
  expect(judge(l.drills[4], " HE works IN a bank. ")).toBe("correct");
  expect(judge(l.drills[4], "He works at a bank!")).toBe("correct");
  expect(judge(l.drills[4], "He work at a bank")).toBe("partial");
});
it("sanitises local state", () => {
  localStorage.setItem(
    key,
    JSON.stringify({
      current: "invalid",
      runs: {
        G5: { stage: "Build", index: 99 },
        G4: { stage: "Understand", private: "secret" },
      },
    }),
  );
  expect(readDemo().runs.G5).toBeUndefined();
  expect(JSON.stringify(readDemo())).not.toContain("secret");
  localStorage.setItem(key, "oops");
  expect(readDemo().runs).toEqual({});
});
it("only valid transitions progress, with pause, hints, and remediation", () => {
  let r: Run = initial;
  function send(e: Event) {
    r = direct(l, r, e, 100);
  }
  send({ type: "next" });
  expect(r).toBe(initial);
  send({ type: "begin" });
  send({ type: "pause" });
  send({ type: "next" });
  expect(r.stage).toBe("Understand");
  send({ type: "resume" });
  send({ type: "next" });
  send({ type: "hint" });
  send({ type: "answer", value: "wrong" });
  send({ type: "retry" });
  send({ type: "answer", value: "wrong" });
  send({ type: "practice" });
  expect(r.repair).toBe(true);
  send({ type: "answer", value: itemFor(l, r)!.accept[0] });
  send({ type: "next" });
  expect(r.index).toBe(0);
  expect(r.repair).toBe(false);
  expect(r.independent).toBe(0);
  send({ type: "answer", value: l.drills[0].accept[0] });
  send({ type: "next" });
  expect(r.independent).toBe(0);
});
it.each(lessons)(
  "finishes $id and schedules deterministic reviews",
  (lesson) => {
    let r: Run = initial;
    for (let i = 0; i < 65 && r.stage !== "Complete"; i++) {
      const a = itemFor(lesson, r);
      r = direct(
        lesson,
        r,
        a && !r.feedback
          ? { type: "answer", value: a.accept[0], heard: true }
          : { type: r.stage === "Introduction" ? "begin" : "next" },
        100,
      );
    }
    expect(r.stage).toBe("Complete");
    expect(r.check).toBe(lesson.check.length);
    expect(r.due).toBe(101);
    expect(overdue(r, 100)).toBe(false);
    expect(overdue(r, 103)).toBe(true);
    for (const delta of policy.days) {
      const day = 100 + delta;
      expect(r.due).toBe(day);
      r = direct(lesson, r, { type: "review" }, day);
      for (let i = 0; i < 10 && r.stage === "Revision"; i++) {
        r = direct(
          lesson,
          r,
          { type: "answer", value: itemFor(lesson, r)!.accept[0] },
          day,
        );
        r = direct(lesson, r, { type: "next" }, day);
      }
    }
    expect(r.review).toBe(6);
    expect(r.due).toBe(0);
    if (lesson.id.startsWith("G"))
      expect(standing(lesson, r)).toBe("Provisional mastery");
  },
);
it("reschedules late reviews without double credit", () => {
  const r: Run = { ...initial, origin: 100, stage: "Complete", due: 101 };
  const started = direct(l, r, { type: "review" }, 109);
  const result = direct(
    l,
    direct(l, started, { type: "answer", value: "lives" }, 109),
    { type: "next" },
    109,
  );
  expect(result.due).toBe(110);
  expect(direct(l, result, { type: "review" }, 109)).toBe(result);
});
it("supports Telugu hints", async () => {
  openAt("/profile");
  fireEvent.click(screen.getByText("Telugu-supported"));
  fireEvent.click(screen.getByText("Meet Maya"));
  fireEvent.click(await screen.findByText("Hide Telugu"));
  expect(screen.getByText("Show Telugu")).toBeTruthy();
});
it("handles unavailable device audio", async () => {
  openAt("/studio");
  fireEvent.click(await screen.findByText("Play model"));
  expect(screen.getByText(/Local voice unavailable/)).toBeTruthy();
});
it("does not retain answers", async () => {
  localStorage.setItem(
    key,
    JSON.stringify({
      current: "G5",
      runs: { G5: { ...initial, stage: "Build" } },
    }),
  );
  openAt("/lesson?id=G5");
  fireEvent.change(await screen.findByLabelText("Your answer"), {
    target: { value: "example-input" },
  });
  fireEvent.click(screen.getByText("Check answer"));
  expect(screen.getByText("Try again")).toBeTruthy();
  expect(localStorage.getItem(key)).not.toContain("example-input");
});
it("separates visual fallback from genuine listening evidence", () => {
  const sound = lessons.find((x) => x.id === "VW")!;
  const r: Run = { ...initial, stage: "Assessment" };
  const value = sound.check[0].accept[0];
  expect(direct(sound, r, { type: "answer", value }, 100).check).toBe(0);
  expect(
    direct(sound, r, { type: "answer", value, heard: true }, 100).check,
  ).toBe(1);
  expect(
    direct(
      sound,
      { ...r, assisted: true },
      { type: "answer", value, heard: true },
      100,
    ).check,
  ).toBe(0);
});

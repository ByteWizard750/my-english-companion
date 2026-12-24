// @vitest-environment jsdom
import { cleanup, render, fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, it, expect } from "vitest";
import Academy from "./Academy";
import { energy } from "./Voice";
afterEach(cleanup);
function open(url: string) {
  render(
    <MemoryRouter initialEntries={[url]}>
      <Academy />
    </MemoryRouter>,
  );
}
it("finds a lesson by its grammar and narrows by unit", () => {
  open("/notebook");
  fireEvent.change(screen.getByLabelText("Search notes"), {
    target: { value: "present simple" },
  });
  expect(screen.getByText("He gets up at six")).toBeTruthy();
  fireEvent.change(screen.getByLabelText("Unit"), { target: { value: "1.4" } });
  expect(screen.queryByText("He gets up at six")).toBeNull();
});
it("changes forms without claiming lesson credit", () => {
  open("/notebook?id=1.3.3");
  fireEvent.click(screen.getByText("Question"));
  expect(screen.getByText("Does")).toBeTruthy();
  expect(screen.getByText("Sign in to save")).toBeTruthy();
  expect(energy()).toBe(0);
});
it("lets keyboard users choose an illustrated object by name", () => {
  open("/notebook?id=1.4.1");
  fireEvent.click(screen.getByRole("button", { name: "clock" }));
  expect(screen.getByText("The clock is above the sofa.")).toBeTruthy();
});
it("keeps planned content out of the player", () => {
  open("/unit?id=3.8");
  expect(screen.queryByText("Open lesson")).toBeNull();
  expect(screen.getByText(/3.8 · Planned/)).toBeTruthy();
});

import { continuation } from "./continuation";
it("keeps the learner in the placed unit until the unit ends", () => {
  const lessons = ["1.1.1", "1.3.1", "1.3.2"].map((id) => ({ id }));
  const done = { completed: true };
  expect(continuation(lessons, {}, null, "1.3.1")).toBe("1.3.1");
  expect(continuation(lessons, { "1.3.1": done }, "1.3.1", "1.3.1")).toBe(
    "1.3.2",
  );
  expect(
    continuation(lessons, { "1.3.1": done, "1.3.2": done }, "1.3.2", "1.3.1"),
  ).toBe("1.1.1");
});

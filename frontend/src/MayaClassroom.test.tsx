// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { MayaClassroom } from "./MayaClassroom";

vi.mock("./account", () => ({
  useAccount: () => ({
    student: {
      profile: { mode: "Bilingual", minutes: 15, name: "Lakshmi" },
      maya: null,
    },
    csrf: "",
  }),
}));

afterEach(cleanup);

it("walks through rule card and tile drill with gentle hint ladder", () => {
  render(
    <MemoryRouter>
      <MayaClassroom />
    </MemoryRouter>,
  );
  expect(screen.getByText(/Simple Past · 1 \/ 5/)).toBeTruthy();
  fireEvent.click(screen.getByText("I went to the market."));
  expect(screen.getByText(/went tells us it happened yesterday/)).toBeTruthy();

  fireEvent.click(screen.getByText("Start fast drills"));
  expect(screen.getByText(/Drill 1 of 4/)).toBeTruthy();

  // First miss triggers hint 1
  fireEvent.click(screen.getByText("go"));
  fireEvent.click(screen.getByText("Check"));
  expect(screen.getByText(/Look at yesterday/)).toBeTruthy();

  // Reset and build exact sentence
  fireEvent.click(screen.getByText("Reset"));
  for (const w of ["I", "went", "to", "the market", "yesterday"]) {
    fireEvent.click(screen.getByText(w));
  }
  fireEvent.click(screen.getByText("Check"));
  expect(screen.getByText("Next drill")).toBeTruthy();
});

// @vitest-environment jsdom
import { afterEach, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { DailyQuiz, DailyQuizCard } from "./DailyQuiz";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

it("renders the daily quiz card on Home", () => {
  render(
    <MemoryRouter>
      <DailyQuizCard />
    </MemoryRouter>,
  );
  expect(screen.getByText("5-question daily quiz")).toBeTruthy();
  expect(screen.getByText("Start daily quiz")).toBeTruthy();
});

it("walks through 5 daily questions and shows the summary", () => {
  render(
    <MemoryRouter>
      <DailyQuiz />
    </MemoryRouter>,
  );
  for (let i = 1; i <= 5; i++) {
    expect(screen.getByText(`Question ${i} of 5`)).toBeTruthy();
    const buttons = screen
      .getAllByRole("button")
      .filter((b) => !b.textContent?.includes("Next"));
    fireEvent.click(buttons[0]);
    fireEvent.click(
      screen.getByText(i === 5 ? /See summary/ : /Next question/),
    );
  }
  expect(screen.getByText(/You got \d+ \/ 5 today/)).toBeTruthy();
});

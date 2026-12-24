// @vitest-environment jsdom
import { afterEach, it, expect } from "vitest";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { Morning } from "./Board";
import { Maya } from "./Maya";
import { direct } from "./teacher";
afterEach(cleanup);
it("changes the verb with the speaker", () => {
  render(<Morning past={false} />);
  fireEvent.click(screen.getByText(/Mini story/));
  fireEvent.click(screen.getByLabelText("Breakfast"));
  expect(screen.getByText("drink")).toBeTruthy();
  fireEvent.click(screen.getByText("Switch to she"));
  expect(screen.getByText("drinks")).toBeTruthy();
});
it("contrasts an irregular past with a habit", () => {
  render(<Morning past />);
  fireEvent.click(screen.getByText(/Mini story/));
  fireEvent.click(screen.getByLabelText("Commute"));
  expect(screen.getByText("took")).toBeTruthy();
  fireEvent.click(screen.getByText("Make it a habit"));
  expect(screen.getByText("takes")).toBeTruthy();
});
it("restores the teacher state after playback and honours pause", () => {
  const { rerender } = render(<Maya state="listening" />);
  act(() => direct({ kind: "playback", playing: true }));
  expect(screen.getByLabelText("Maya · speaking")).toBeTruthy();
  rerender(<Maya state="paused" />);
  expect(screen.getByLabelText("Maya · paused")).toBeTruthy();
  act(() => direct({ kind: "playback", playing: false }));
  rerender(<Maya state="listening" />);
  expect(screen.getByLabelText("Maya · listening")).toBeTruthy();
});

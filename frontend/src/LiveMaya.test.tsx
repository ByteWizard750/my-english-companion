// @vitest-environment jsdom
import { afterEach, it, expect, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { LiveMaya } from "./LiveMaya";
import { useAccount } from "./account";
vi.mock("./account", () => ({ useAccount: vi.fn() }));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});
function open(active = true) {
  vi.mocked(useAccount).mockReturnValue({
    student: active ? { maya: { tutor: "gemini", voice: true } } : null,
  } as ReturnType<typeof useAccount>);
  render(
    <MemoryRouter>
      <LiveMaya lesson="1.1.1" />
    </MemoryRouter>,
  );
  if (active) fireEvent.click(screen.getByText("Ask Maya about this lesson"));
}
it("keeps ordinary lessons private", () => {
  open(false);
  expect(screen.queryByRole("button")).toBeNull();
});
it("offers typing after permission denial", async () => {
  const deny = vi.fn().mockRejectedValue(new DOMException("denied"));
  vi.stubGlobal("MediaRecorder", class {});
  vi.stubGlobal("navigator", { mediaDevices: { getUserMedia: deny } });
  open();
  fireEvent.click(screen.getByText(/Speak ·/));
  expect(deny).not.toHaveBeenCalled();
  fireEvent.click(screen.getByLabelText(/Allow synthetic/));
  fireEvent.click(screen.getByText(/Speak ·/));
  expect((await screen.findByRole("alert")).textContent).toMatch(
    /access failed/,
  );
  expect(screen.getByRole("textbox")).toBeTruthy();
});
it("aborts on return and never awards evidence", () => {
  const post = vi.fn().mockReturnValue(new Promise(() => {}));
  vi.stubGlobal("fetch", post);
  open();
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "Why did?" },
  });
  fireEvent.click(screen.getByText("Ask Maya"));
  expect(post.mock.calls[0][0]).toEqual("/api/v1/maya");
  fireEvent.click(screen.getByText("Return to lesson"));
  expect(post.mock.calls[0][1].signal.aborted).toBe(true);
});

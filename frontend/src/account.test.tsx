// @vitest-environment jsdom
import { afterEach, it, expect, vi } from "vitest";
import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import { Gate, api, Setup, AccountContext, type Student } from "./account";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  localStorage.clear();
  sessionStorage.clear();
});
it("handles a failed bootstrap without exposing private children", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("private")));
  render(<Gate>private classroom</Gate>);
  expect(await screen.findByText(/Connection interrupted/)).toBeTruthy();
  expect(screen.queryByText("private classroom")).toBeNull();
  fireEvent.click(screen.getByText("Use local preview"));
  expect(sessionStorage.getItem("companion.previewOnly")).toBe("yes");
});
it.each([
  [401, /didn’t match/],
  [429, /Too many attempts/],
  [403, /session changed/],
] as const)("handles auth error %i", async (status, pattern) => {
  const fn = vi
    .fn()
    .mockResolvedValueOnce(Response.json({ csrf: "mock", learner: null }))
    .mockResolvedValueOnce(new Response("", { status }));
  vi.stubGlobal("fetch", fn);
  render(<Gate>private classroom</Gate>);
  fireEvent.change(await screen.findByLabelText("Username"), {
    target: { value: "sample" },
  });
  fireEvent.change(screen.getByLabelText("Password"), {
    target: { value: "test-input" },
  });
  fireEvent.click(screen.getByText("Sign in"));
  expect(await screen.findByText(pattern)).toBeTruthy();
  expect(screen.queryByText("private classroom")).toBeNull();
  expect(fn.mock.calls[1][1].headers["X-CSRFToken"]).toBe("mock");
  expect(localStorage.length + sessionStorage.length).toBe(0);
});
it("does not cache or follow redirects for session data", async () => {
  const fn = vi.fn().mockResolvedValue(Response.json({}));
  vi.stubGlobal("fetch", fn);
  await api("session");
  expect(fn).toHaveBeenCalledWith(
    "/api/v1/session",
    expect.objectContaining({
      cache: "no-store",
      credentials: "same-origin",
      redirect: "error",
    }),
  );
});

it("preserves the latest language assistance when saving a profile draft", async () => {
  const write = vi.fn().mockResolvedValue(true);
  function form(mode: Student["profile"]["mode"]) {
    const student = {
      step: 4,
      plan: { recommended: "G5" },
      profile: {
        name: "Anu",
        native: "Telugu",
        zone: "Asia/Kolkata",
        experience: "Starting",
        confidence: "Building",
        goals: ["Grammar"],
        topics: ["Cooking"],
        interests: "",
        teaching: "English",
        minutes: 10,
        mode,
        speed: "1",
        large: false,
        reduced: false,
      },
    } as Student;
    return (
      <AccountContext.Provider
        value={{ student, write, exit: vi.fn(), busy: false }}
      >
        <Setup learner={student} />
      </AccountContext.Provider>
    );
  }
  const { rerender } = render(form("Bilingual"));
  fireEvent.change(screen.getByLabelText("Preferred name"), {
    target: { value: "Tara" },
  });
  rerender(form("English-focused"));
  fireEvent.click(screen.getByText("Save profile"));
  await screen.findByText("Profile saved");
  expect(write).toHaveBeenCalledWith(
    "profile",
    expect.objectContaining({ mode: "English-focused", name: "Tara" }),
  );
});

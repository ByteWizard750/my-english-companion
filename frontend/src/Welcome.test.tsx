// @vitest-environment jsdom
import { it, expect, vi, afterEach } from "vitest";
import { render, fireEvent, cleanup } from "@testing-library/react";
import { Connection } from "./Welcome";
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
it.each([200, 503])("shows connection result for %i", async (status) => {
  vi.stubGlobal("fetch", async () =>
    Response.json({ status: "ready" }, { status }),
  );
  const page = render(<Connection />);
  fireEvent.click(page.getByRole("button"));
  expect(
    await page.findByText(status === 200 ? /Connected/ : /try again/),
  ).toBeTruthy();
});

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import OfflineSyncBanner from "./OfflineSyncBanner";
import store from "../../utils/store";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  store.setRotationCode(null);
  localStorage.clear();
});

it("distinguishes tab-only work from a queue that survived a retry", async () => {
  vi.spyOn(window.navigator, "onLine", "get").mockReturnValue(false);
  store.setRotationCode("DEMO");
  const original = Storage.prototype.setItem;
  const blocked = vi.spyOn(Storage.prototype, "setItem").mockImplementation(function (this: Storage, key, value) {
    if (key === "neph_pendingSyncQueue") throw new DOMException("Quota", "QuotaExceededError");
    original.call(this, key, value);
  });
  await store.setStudentData("demo", { name: "Example" });
  blocked.mockRestore();
  render(<OfflineSyncBanner online={false} pendingSyncCount={1} />);
  expect(screen.getByRole("alert").textContent).toContain("Keep this tab open");
  fireEvent.click(screen.getByRole("button", { name: "Retry save" }));
  expect(screen.queryByRole("alert")).toBeNull();
  expect(screen.getByRole("status").textContent).toContain("1 queued update");
});

import { describe, expect, test, vi } from "vitest";
import { startAnalytics, tracks } from "../../src/analytics";

describe("Vercel Web Analytics", () => {
  test("counts visits on the production build only", () => {
    expect(tracks({ PROD: true, MODE: "production" })).toBe(true);
    expect(tracks({ PROD: false, MODE: "development" })).toBe(false);
    expect(tracks({ PROD: true, MODE: "e2e" })).toBe(false);
  });

  test("starts the same-origin script on production and nothing elsewhere", () => {
    const inject = vi.fn();
    expect(startAnalytics({ PROD: true, MODE: "production" }, inject)).toBe(true);
    expect(inject).toHaveBeenCalledWith({ mode: "production", framework: "vite" });
    inject.mockClear();
    expect(startAnalytics({ PROD: true, MODE: "e2e" }, inject)).toBe(false);
    expect(startAnalytics({ PROD: false, MODE: "development" }, inject)).toBe(false);
    expect(inject).not.toHaveBeenCalled();
  });
});

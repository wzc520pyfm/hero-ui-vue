import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchVueStars, formatStars, readCachedStars, writeCachedStars } from "./github-stars";

describe("GitHub stars", () => {
  afterEach(() => {
    localStorage.clear();
    vi.unstubAllGlobals();
  });

  it("formats thousands and does not invent a count when the repo is unreadable", async () => {
    expect(formatStars(27700)).toBe("27.7k");
    expect(formatStars(12)).toBe("12");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 404 }));
    await expect(fetchVueStars()).resolves.toBeNull();
  });

  it("uses a fresh cache and stores a successful count", async () => {
    writeCachedStars(4, 1_000);
    expect(readCachedStars(1_000 + 1000)).toBe(4);
    expect(readCachedStars(1_000 + 90_000_000)).toBeNull();
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ stargazers_count: 8 }),
      }),
    );
    await expect(fetchVueStars()).resolves.toBe(8);
    expect(readCachedStars()).toBe(8);
  });
});

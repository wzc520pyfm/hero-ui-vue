import { describe, expect, it, vi } from "vitest";
import { cachedCollator } from "./use-collator";

describe("cachedCollator", () => {
  it("reuses one collator for the same locale and options, including key order", () => {
    const RealCollator = Intl.Collator;
    const created: unknown[] = [];
    const spy = vi.spyOn(Intl, "Collator").mockImplementation(((
      locales?: Intl.LocalesArgument,
      options?: Intl.CollatorOptions,
    ) => {
      created.push(locales);
      return new RealCollator(locales, options);
    }) as unknown as typeof Intl.Collator);
    const locale = "en-US-x-col-a";
    try {
      const first = cachedCollator(locale, { usage: "search", sensitivity: "base" });
      const reordered = cachedCollator(locale, { sensitivity: "base", usage: "search" });
      const again = cachedCollator(locale, { usage: "search", sensitivity: "base" });
      expect(reordered).toBe(first);
      expect(again).toBe(first);
      expect(created.filter((entry) => entry === locale)).toHaveLength(1);

      const accent = cachedCollator(locale, { usage: "search", sensitivity: "accent" });
      const otherLocale = cachedCollator("en-US-x-col-b", { usage: "search", sensitivity: "base" });
      expect(accent).not.toBe(first);
      expect(otherLocale).not.toBe(first);
      expect(cachedCollator(locale, { usage: "search", sensitivity: "accent" })).toBe(accent);
      expect(created.filter((entry) => entry === locale)).toHaveLength(2);
      expect(created.filter((entry) => entry === "en-US-x-col-b")).toHaveLength(1);
    } finally {
      spy.mockRestore();
    }
  });
});

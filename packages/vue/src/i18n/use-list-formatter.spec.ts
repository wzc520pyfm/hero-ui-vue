import { describe, expect, it, vi } from "vitest";
import { cachedListFormatter } from "./use-list-formatter";

describe("cachedListFormatter", () => {
  it("reuses one formatter for the same locale and options, including key order", () => {
    const RealListFormat = Intl.ListFormat;
    const created: unknown[] = [];
    const spy = vi.spyOn(Intl, "ListFormat").mockImplementation(((
      locales?: Intl.LocalesArgument,
      options?: Intl.ListFormatOptions,
    ) => {
      created.push(locales);
      return new RealListFormat(locales, options);
    }) as unknown as typeof Intl.ListFormat);
    const locale = "en-US-x-list-a";
    try {
      const first = cachedListFormatter(locale, { type: "conjunction", style: "long" });
      const reordered = cachedListFormatter(locale, { style: "long", type: "conjunction" });
      const again = cachedListFormatter(locale, { type: "conjunction", style: "long" });
      expect(reordered).toBe(first);
      expect(again).toBe(first);
      expect(created.filter((entry) => entry === locale)).toHaveLength(1);

      const disjunction = cachedListFormatter(locale, { type: "disjunction", style: "long" });
      const otherLocale = cachedListFormatter("en-US-x-list-b", { type: "conjunction", style: "long" });
      expect(disjunction).not.toBe(first);
      expect(otherLocale).not.toBe(first);
      expect(cachedListFormatter(locale, { type: "disjunction", style: "long" })).toBe(disjunction);
      expect(created.filter((entry) => entry === locale)).toHaveLength(2);
      expect(created.filter((entry) => entry === "en-US-x-list-b")).toHaveLength(1);
    } finally {
      spy.mockRestore();
    }
  });
});

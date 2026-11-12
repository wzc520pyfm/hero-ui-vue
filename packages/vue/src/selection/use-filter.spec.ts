import { describe, expect, it } from "vitest";
import { useFilter } from "./use-filter";

describe("useFilter", () => {
  it("treats base sensitivity as accent-insensitive and accent as accent-sensitive", () => {
    const base = useFilter({ sensitivity: "base", locale: "en-US" });
    const accent = useFilter({ sensitivity: "accent", locale: "en-US" });
    expect(base.contains("Café", "cafe")).toBe(true);
    expect(accent.contains("Café", "cafe")).toBe(false);
    expect(accent.contains("Café", "Café")).toBe(true);
    expect(base.startsWith("Café au lait", "cafe")).toBe(true);
    expect(accent.startsWith("Café au lait", "cafe")).toBe(false);
    expect(base.endsWith("the Café", "cafe")).toBe(true);
    expect(accent.endsWith("the Café", "cafe")).toBe(false);
  });
});

import { describe, expect, it } from "vitest";
import { computeTableWindow, resolveTableLayoutOptions } from "./virtual-window";

describe("computeTableWindow", () => {
  it("uses rowHeight to size the visible window", () => {
    const short = computeTableWindow({
      scrollTop: 0,
      viewportHeight: 200,
      itemCount: 100,
      options: { rowHeight: 40, headingHeight: 0, padding: 0, gap: 0 },
      overscan: 0,
    });
    const tall = computeTableWindow({
      scrollTop: 0,
      viewportHeight: 200,
      itemCount: 100,
      options: { rowHeight: 80, headingHeight: 0, padding: 0, gap: 0 },
      overscan: 0,
    });
    expect(short.end - short.start).toBe(5);
    expect(tall.end - tall.start).toBe(3);
    expect(short.rowHeight).toBe(40);
    expect(tall.rowHeight).toBe(80);
  });

  it("offsets the first visible row by headingHeight and padding", () => {
    const windowed = computeTableWindow({
      scrollTop: 42 + 8 + 40 * 3,
      viewportHeight: 200,
      itemCount: 100,
      options: { rowHeight: 40, headingHeight: 42, padding: 8, gap: 0 },
      overscan: 0,
    });
    expect(windowed.start).toBe(3);
    expect(windowed.headingHeight).toBe(42);
    expect(windowed.padding).toBe(8);
    expect(windowed.top).toBe(120);
  });

  it("includes gap in the row stride", () => {
    const windowed = computeTableWindow({
      scrollTop: 0 + 48 + 50 * 2,
      viewportHeight: 200,
      itemCount: 100,
      options: { rowHeight: 40, headingHeight: 48, gap: 10, padding: 0 },
      overscan: 0,
    });
    expect(windowed.stride).toBe(50);
    expect(windowed.start).toBe(2);
  });

  it("adds dropIndicatorThickness to the spacer when the indicator sits outside the window", () => {
    const above = computeTableWindow({
      scrollTop: 40 * 3,
      viewportHeight: 200,
      itemCount: 100,
      options: { rowHeight: 40, headingHeight: 0, padding: 0, gap: 0, dropIndicatorThickness: 8 },
      overscan: 0,
      dropIndicator: { gap: 1, thickness: 8 },
    });
    expect(above.start).toBe(3);
    expect(above.top).toBe(40 * 3 + 8);

    const below = computeTableWindow({
      scrollTop: 0,
      viewportHeight: 200,
      itemCount: 100,
      options: { rowHeight: 40, headingHeight: 0, padding: 0, gap: 0 },
      overscan: 0,
      dropIndicator: { gap: 20, thickness: 5 },
    });
    expect(below.end).toBe(5);
    expect(below.bottom).toBe((100 - 5) * 40 + 5);

    const inside = computeTableWindow({
      scrollTop: 0,
      viewportHeight: 200,
      itemCount: 100,
      options: { rowHeight: 40, headingHeight: 0, padding: 0, gap: 0 },
      overscan: 0,
      dropIndicator: { gap: 2, thickness: 5 },
    });
    expect(inside.top).toBe(0);
    expect(inside.bottom).toBe((100 - 5) * 40);
  });

  it("falls back to estimated heights when fixed sizes are omitted", () => {
    const resolved = resolveTableLayoutOptions({
      estimatedRowHeight: 30,
      estimatedHeadingHeight: 20,
    });
    expect(resolved.rowHeight).toBe(30);
    expect(resolved.headingHeight).toBe(20);
  });
});

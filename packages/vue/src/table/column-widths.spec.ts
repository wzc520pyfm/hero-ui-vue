import { describe, expect, it } from "vitest";
import { distributeFlexColumnWidths } from "./column-widths";

describe("distributeFlexColumnWidths", () => {
  it("freezes a min-violating column and shares the rest evenly", () => {
    expect(distributeFlexColumnWidths(700, [160, 220, 240])).toEqual([230, 230, 240]);
  });

  it("splits the width evenly when every minimum fits", () => {
    const widths = distributeFlexColumnWidths(740, [160, 220, 240]);
    expect(widths).toHaveLength(3);
    for (const width of widths) {
      expect(width).toBeCloseTo(740 / 3, 10);
    }
    expect(widths.reduce((sum, width) => sum + width, 0)).toBeCloseTo(740, 10);
  });

  it("keeps equal minimums that all fit", () => {
    expect(distributeFlexColumnWidths(600, [100, 100, 100])).toEqual([200, 200, 200]);
  });

  it("returns the minimum when a single huge minimum freezes its column", () => {
    const widths = distributeFlexColumnWidths(600, [50, 500, 50]);
    expect(widths).toHaveLength(3);
    expect(widths[1]).toBe(500);
    expect(widths[0]).toBeCloseTo(50, 10);
    expect(widths[2]).toBeCloseTo(50, 10);
    expect(widths.reduce((sum, width) => sum + width, 0)).toBeCloseTo(600, 10);
  });

  it("returns every minimum when the minimums overflow the container", () => {
    expect(distributeFlexColumnWidths(300, [160, 220, 240])).toEqual([160, 220, 240]);
  });

  it("handles zero columns", () => {
    expect(distributeFlexColumnWidths(700, [])).toEqual([]);
  });
});

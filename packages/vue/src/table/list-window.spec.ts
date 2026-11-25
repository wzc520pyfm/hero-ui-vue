import { describe, expect, it } from "vitest";
import { computeListWindow, placeListEntries, resolveListLayoutOptions } from "./list-window";

describe("computeListWindow", () => {
  it("uses rowHeight to size the visible window", () => {
    const short = computeListWindow({
      scrollTop: 0,
      viewportHeight: 200,
      itemCount: 100,
      options: { rowHeight: 40 },
      overscan: 0,
    });
    const tall = computeListWindow({
      scrollTop: 0,
      viewportHeight: 200,
      itemCount: 100,
      options: { rowHeight: 80 },
      overscan: 0,
    });
    expect(short.end - short.start).toBe(5);
    expect(tall.end - tall.start).toBe(3);
    expect(short.rowHeight).toBe(40);
  });

  it("offsets the window by padding and includes gap in the stride", () => {
    const windowed = computeListWindow({
      scrollTop: 8 + 50 * 4,
      viewportHeight: 150,
      itemCount: 40,
      options: { rowHeight: 40, gap: 10, padding: 8 },
      overscan: 0,
    });
    expect(windowed.stride).toBe(50);
    expect(windowed.start).toBe(4);
    expect(windowed.top).toBe(8 + 4 * 50);
  });

  it("keeps the last rows mounted when scrollTop runs past the list", () => {
    const windowed = computeListWindow({
      scrollTop: 50_000,
      viewportHeight: 100,
      itemCount: 20,
      options: { rowHeight: 50 },
      overscan: 0,
    });
    expect(windowed.end).toBe(20);
    expect(windowed.start).toBeLessThan(20);
  });

  it("falls back to estimatedRowHeight", () => {
    expect(resolveListLayoutOptions({ estimatedRowHeight: 32 }).rowHeight).toBe(32);
    expect(resolveListLayoutOptions({}).rowHeight).toBe(48);
  });

  it("resolves heading and loader heights the way ListLayout does", () => {
    expect(resolveListLayoutOptions({ rowHeight: 40 }).headingHeight).toBe(48);
    expect(resolveListLayoutOptions({ rowHeight: 40 }).loaderHeight).toBe(40);
    expect(resolveListLayoutOptions({}).headingHeight).toBe(48);
    expect(resolveListLayoutOptions({}).loaderHeight).toBe(48);
    expect(resolveListLayoutOptions({ headingHeight: 28, loaderHeight: 36 }).headingHeight).toBe(28);
    expect(
      resolveListLayoutOptions({ estimatedHeadingHeight: 22, rowHeight: 40 }).headingHeight,
    ).toBe(22);
    expect(resolveListLayoutOptions({ loaderHeight: 18 }).loaderHeight).toBe(18);
  });

  it("places gap between rows and not after the last row", () => {
    expect(placeListEntries([40, 40, 40], 8, 10)).toEqual({
      y: [8, 58, 108],
      contentHeight: 156,
    });
    expect(
      computeListWindow({
        scrollTop: 0,
        viewportHeight: 40,
        itemCount: 3,
        options: { rowHeight: 40, gap: 10, padding: 8 },
        overscan: 0,
      }).contentHeight,
    ).toBe(156);
  });
});

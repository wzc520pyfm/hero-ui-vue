import { describe, expect, it } from "vitest";
import { DEFAULT_RADIUS, RADIUS_VALUES, generateTheme } from "./theme";

describe("generateTheme (official heroui.com generator port)", () => {
  const baseInput = {
    hue: 253.83,
    chroma: 0.195,
    lightness: 0.6204,
    base: 0,
    radius: "0.5rem",
    dark: false,
  };

  it("matches the official default inline style (light, M, accent 253.83)", () => {
    const vars = generateTheme(baseInput);
    expect(vars["--background"]).toBe("oklch(97.02% 0.0000 253.83)");
    expect(vars["--border"]).toBe("oklch(90.00% 0.0000 253.83)");
    expect(vars["--default"]).toBe("oklch(94.00% 0.0000 253.83)");
    expect(vars["--foreground"]).toBe("oklch(21.03% 0.0000 253.83)");
    expect(vars["--muted"]).toBe("oklch(55.17% 0.0000 253.83)");
    expect(vars["--surface"]).toBe("oklch(100.00% 0.0000 253.83)");
    expect(vars["--surface-secondary"]).toBe("oklch(95.24% 0.0000 253.83)");
    expect(vars["--surface-tertiary"]).toBe("oklch(93.73% 0.0000 253.83)");
    expect(vars["--accent"]).toBe("oklch(62.04% 0.1950 253.83)");
    expect(vars["--accent-foreground"]).toBe("oklch(99.11% 0 0)");
    expect(vars["--default-foreground"]).toBe("oklch(21.03% 0.0059 253.83)");
    expect(vars["--field-background"]).toBe(vars["--surface"]);
    expect(vars["--field-border"]).toBe("transparent");
    expect(vars["--field-foreground"]).toBe(vars["--foreground"]);
    expect(vars["--focus"]).toBe(vars["--accent"]);
    expect(vars["--radius"]).toBe("0.5rem");
    expect(vars["--radius-3xl"]).toBe("calc(var(--radius) * 3)");
    expect(vars["--radius-md"]).toBe("calc(var(--radius) * 0.75)");
  });

  it("picks the dark table when the document is dark", () => {
    const light = generateTheme({ ...baseInput, dark: false });
    const dark = generateTheme({ ...baseInput, dark: true });
    expect(dark["--background"]).toBe("oklch(12.00% 0.0000 253.83)");
    expect(dark["--surface"]).toBe("oklch(21.03% 0.0000 253.83)");
    expect(dark["--foreground"]).toBe("oklch(99.11% 0.0000 253.83)");
    expect(dark["--default-foreground"]).toBe("oklch(99.11% 0 0)");
    expect(dark["--accent-foreground"]).toBe("oklch(99.11% 0 0)");
    expect(dark["--background"]).not.toBe(light["--background"]);
  });

  it("scales neutral chroma with Base (light, accent 30, base 100)", () => {
    const vars = generateTheme({
      ...baseInput,
      hue: 30,
      base: 0.02,
    });
    expect(vars["--background"]).toBe("oklch(97.02% 0.0200 30.00)");
    expect(vars["--muted"]).toBe("oklch(55.17% 0.0400 30.00)");
    expect(vars["--surface"]).toBe("oklch(100.00% 0.0100 30.00)");
    expect(vars["--surface-secondary"]).toBe("oklch(95.24% 0.0160 30.00)");
    expect(vars["--surface-tertiary"]).toBe("oklch(93.73% 0.0160 30.00)");
    expect(vars["--danger"]).toBe("oklch(65.32% 0.2421 358.88)");
    expect(vars["--danger-foreground"]).toBe("oklch(99.11% 0 0)");
    expect(vars["--success"]).toBe("oklch(73.29% 0.2012 123.95)");
    expect(vars["--success-foreground"]).toBe("oklch(21.03% 0.0059 123.95)");
    expect(vars["--warning"]).toBe("oklch(78.19% 0.1648 45.47)");
    expect(vars["--accent-soft"]).toBe("color-mix(in oklab, var(--accent) 15%, transparent)");
    expect(vars["--accent-soft-hover"]).toBe("color-mix(in oklab, var(--accent) 20%, transparent)");
    expect(vars["--default-hover"]).toBe("color-mix(in oklab, var(--default) 96%, var(--default-foreground) 4%)");
  });

  it("exposes the official radius steps", () => {
    expect(RADIUS_VALUES["–"]).toBe("0");
    expect(RADIUS_VALUES.XS).toBe("0.125rem");
    expect(RADIUS_VALUES.S).toBe("0.25rem");
    expect(RADIUS_VALUES.M).toBe("0.5rem");
    expect(RADIUS_VALUES.L).toBe("0.75rem");
    expect(DEFAULT_RADIUS).toBe("0.5rem");
  });
});

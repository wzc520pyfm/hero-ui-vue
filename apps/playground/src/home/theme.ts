// Theme variable generation for the Open Source preview.
// Mirrors the official heroui.com theme generator (ref/official-js/8.js):
// neutrals tables, base multipliers, accent / status colors, derived
// color-mix vars and the radius scale. Verified against the official bundle
// and the official page's default inline style.
export const ACCENT_LIGHTNESS = 0.6204;
export const ACCENT_CHROMA = 0.195;

// Official radius option values: none, extra-small, small, medium, large.
export const RADIUS_VALUES: Record<string, string> = {
  "–": "0",
  XS: "0.125rem",
  S: "0.25rem",
  M: "0.5rem",
  L: "0.75rem",
};

export const DEFAULT_RADIUS = "0.5rem";

interface Neutral {
  c: number;
  h: number;
  l: number;
}

const neutralsLight: Record<string, Neutral> = {
  background: { c: 0, h: 0, l: 0.9702 },
  border: { c: 0.004, h: 286.32, l: 0.9 },
  default: { c: 0.001, h: 286.375, l: 0.94 },
  foreground: { c: 0.0059, h: 285.89, l: 0.2103 },
  muted: { c: 0.0138, h: 285.94, l: 0.5517 },
  overlay: { c: 0, h: 0, l: 1 },
  separator: { c: 0.004, h: 286.32, l: 0.92 },
  surface: { c: 0, h: 0, l: 1 },
  surfaceSecondary: { c: 0.0013, h: 286.37, l: 0.9524 },
  surfaceTertiary: { c: 0.0013, h: 286.37, l: 0.9373 },
};

const neutralsDark: Record<string, Neutral> = {
  background: { c: 0.005, h: 285.823, l: 0.12 },
  border: { c: 0.006, h: 286.033, l: 0.28 },
  default: { c: 0.006, h: 286.033, l: 0.274 },
  foreground: { c: 0, h: 0, l: 0.9911 },
  muted: { c: 0.015, h: 286.067, l: 0.705 },
  overlay: { c: 0.0059, h: 285.89, l: 0.2103 },
  separator: { c: 0.006, h: 286.033, l: 0.25 },
  surface: { c: 0.0059, h: 285.89, l: 0.2103 },
  surfaceSecondary: { c: 0.0037, h: 286.14, l: 0.257 },
  surfaceTertiary: { c: 0.0024, h: 247.91, l: 0.2721 },
};

const baseMultipliersLight: Record<keyof typeof neutralsLight, number> = {
  background: 1,
  border: 1,
  default: 1,
  foreground: 1,
  muted: 2,
  overlay: 0.3,
  separator: 1,
  surface: 0.5,
  surfaceSecondary: 0.8,
  surfaceTertiary: 0.8,
};

const baseMultipliersDark: Record<keyof typeof neutralsDark, number> = {
  background: 1,
  border: 1,
  default: 1,
  foreground: 1,
  muted: 2,
  overlay: 2,
  separator: 1,
  surface: 2,
  surfaceSecondary: 1.5,
  surfaceTertiary: 1.5,
};

// surfaceSecondary / surfaceTertiary are emitted kebab-cased like the official
// generator (--surface-secondary, --surface-tertiary).
const neutralVarName: Record<string, string> = {
  surfaceSecondary: "surface-secondary",
  surfaceTertiary: "surface-tertiary",
};

const statusColors = {
  danger: { c: [0.2328, 0.1967], h: [25.74, 24.63], l: [0.6532, 0.594] },
  success: { c: [0.1935, 0.1935], h: [150.81, 150.81], l: [0.7329, 0.7329] },
  warning: { c: [0.1585, 0.1388], h: [72.33, 76.34], l: [0.7819, 0.8203] },
};

const WHITE = "oklch(99.11% 0 0)";

export interface ThemeInput {
  hue: number;
  chroma: number;
  lightness: number;
  base: number; // 0 .. 0.02
  radius: string; // e.g. "0.5rem"
  dark: boolean;
}

function oklch({ c, h, l }: { c: number; h: number; l: number }): string {
  return `oklch(${(100 * l).toFixed(2)}% ${Math.max(0, c).toFixed(4)} ${h.toFixed(2)})`;
}

export function generateTheme(input: ThemeInput): Record<string, string> {
  const { hue, chroma, lightness, base, radius, dark } = input;
  const isLight = !dark;
  const table = dark ? neutralsDark : neutralsLight;
  const multipliers = dark ? baseMultipliersDark : baseMultipliersLight;
  const vars: Record<string, string> = {};

  for (const [key, n] of Object.entries(table)) {
    const name = neutralVarName[key] ?? key;
    // Chroma scales with base; hue follows the accent; lightness stays neutral.
    vars[`--${name}`] = oklch({ c: base * multipliers[key], h: hue, l: n.l });
  }

  const accent = oklch({ c: chroma, h: hue, l: lightness });
  const darkForeground = oklch({ c: 0.0059, h: hue, l: 0.2103 });

  vars["--accent"] = accent;
  vars["--accent-foreground"] =
    lightness > 0.65
      ? oklch({ c: Math.min(0.2 * chroma, 0.03), h: hue, l: 0.15 })
      : WHITE;
  vars["--default-foreground"] = isLight ? darkForeground : WHITE;
  vars["--field-background"] = vars["--surface"];
  vars["--field-border"] = "transparent";
  vars["--field-foreground"] = vars["--foreground"];
  vars["--field-placeholder"] = vars["--muted"];
  vars["--focus"] = accent;
  vars["--overlay-foreground"] = vars["--foreground"];
  vars["--segment"] = isLight ? vars["--surface"] : vars["--default"];
  vars["--segment-foreground"] = vars["--foreground"];
  vars["--surface-foreground"] = vars["--foreground"];
  vars["--surface-secondary-foreground"] = vars["--foreground"];
  vars["--surface-tertiary-foreground"] = vars["--foreground"];

  const j = (hue - 253.83) * 0.12;
  const k = 1 + 2 * base;
  const li = dark ? 1 : 0;
  for (const [name, st] of Object.entries(statusColors)) {
    const l2 = st.l[li];
    const h2 = (st.h[li] + j + 360) % 360;
    vars[`--${name}`] = oklch({ c: Math.min(st.c[li] * k, 0.35), h: h2, l: l2 });
    vars[`--${name}-foreground`] = l2 > 0.67 ? oklch({ c: 0.0059, h: h2, l: 0.2103 }) : WHITE;
  }

  Object.assign(vars, {
    "--accent-hover": `color-mix(in oklab, var(--accent) 90%, var(--accent-foreground) 10%)`,
    "--accent-soft": `color-mix(in oklab, var(--accent) ${isLight ? 15 : 12}%, transparent)`,
    "--accent-soft-foreground": `color-mix(in oklab, var(--accent) ${isLight ? 70 : 80}%, var(--foreground) 30%)`,
    "--accent-soft-hover": `color-mix(in oklab, var(--accent) ${isLight ? 20 : 16}%, transparent)`,
    "--default-hover": `color-mix(in oklab, var(--default) 96%, var(--default-foreground) 4%)`,
    "--field-hover": `color-mix(in oklab, var(--field-background) 90%, var(--field-foreground) 2%)`,
    "--surface-hover": `color-mix(in oklab, var(--surface) 92%, var(--surface-foreground) 8%)`,
    "--field-radius": `calc(var(--radius) * 1.5)`,
    "--radius": radius,
    "--radius-2xl": `calc(var(--radius) * 2)`,
    "--radius-3xl": `calc(var(--radius) * 3)`,
    "--radius-field": `var(--field-radius)`,
    "--radius-lg": `var(--radius)`,
    "--radius-md": `calc(var(--radius) * 0.75)`,
    "--radius-sm": `calc(var(--radius) * 0.5)`,
    "--radius-xl": `calc(var(--radius) * 1.5)`,
  });
  return vars;
}

export const APPEARANCE_KEY = "vitepress-theme-appearance";
export const DESIGN_THEME_KEY = "heroui-docs-design-theme";
export const VIBRANT_KEY = "heroui-docs-vibrant-palette";

export const DESIGN_THEME_IDS = [
  "default",
  "sky",
  "lavender",
  "mint",
  "netflix",
  "uber",
  "spotify",
  "coinbase",
  "airbnb",
  "discord",
  "rabbit",
] as const;

export type DesignThemeId = (typeof DESIGN_THEME_IDS)[number];

export const MODES = ["dark", "light", "system"] as const;
export type ColorMode = (typeof MODES)[number];

export interface DesignThemeOption {
  id: DesignThemeId;
  label: string;
  swatch: string;
  hue: number;
  chroma: number;
  lightness: number;
}

/** Swatches are the preset accent colors. Edit theme links out to the official builder. */
export const DESIGN_THEMES: DesignThemeOption[] = [
  { id: "default", label: "Default", swatch: "oklch(0.6204 0.195 253.83)", hue: 253.83, chroma: 0.195, lightness: 0.6204 },
  { id: "sky", label: "Sky", swatch: "oklch(82.76% 0.1013 230.34)", hue: 225, chroma: 0.16, lightness: 0.78 },
  { id: "lavender", label: "Lavender", swatch: "oklch(72.17% 0.1768 305.49)", hue: 305, chroma: 0.13, lightness: 0.77 },
  { id: "mint", label: "Mint", swatch: "oklch(87.12% 0.1363 154.48)", hue: 155, chroma: 0.12, lightness: 0.82 },
  { id: "netflix", label: "Netflix", swatch: "oklch(58.14% 0.2348 27.98)", hue: 27.99, chroma: 0.2349, lightness: 0.5814 },
  { id: "uber", label: "Uber", swatch: "oklch(0% 0 0)", hue: 0, chroma: 0, lightness: 0 },
  { id: "spotify", label: "Spotify", swatch: "oklch(76.97% 0.2123 148.69)", hue: 148.67, chroma: 0.2124, lightness: 0.7697 },
  { id: "coinbase", label: "Coinbase", swatch: "oklch(50.31% 0.2262 277.63)", hue: 262.87, chroma: 0.2628, lightness: 0.5282 },
  { id: "airbnb", label: "Airbnb", swatch: "oklch(68.92% 0.2004 22.37)", hue: 17.07, chroma: 0.2309, lightness: 0.6579 },
  { id: "discord", label: "Discord", swatch: "oklch(57.74% 0.2092 273.85)", hue: 273.85, chroma: 0.2091, lightness: 0.5774 },
  { id: "rabbit", label: "Rabbit", swatch: "oklch(69.58% 0.2042 43.48)", hue: 36.66, chroma: 0.2232, lightness: 0.6678 },
];

export function isDesignThemeId(value: string | null | undefined): value is DesignThemeId {
  return DESIGN_THEME_IDS.includes(value as DesignThemeId);
}

export function isColorMode(value: string | null | undefined): value is ColorMode {
  return MODES.includes(value as ColorMode);
}

export function systemPrefersDark(): boolean {
  return typeof matchMedia === "function" && matchMedia("(prefers-color-scheme: dark)").matches;
}

export function resolveDark(mode: ColorMode): boolean {
  if (mode === "system") return systemPrefersDark();
  return mode === "dark";
}

export function readColorMode(): ColorMode {
  try {
    const stored = localStorage.getItem(APPEARANCE_KEY);
    return isColorMode(stored) ? stored : "light";
  } catch {
    return "light";
  }
}

export function applyColorMode(mode: ColorMode) {
  const root = document.documentElement;
  const dark = resolveDark(mode);
  root.classList.toggle("dark", dark);
  root.setAttribute("data-theme", dark ? "dark" : "light");
  root.setAttribute("data-color-mode", mode);
  try {
    localStorage.setItem(APPEARANCE_KEY, mode);
  } catch {
    /* ignore private-mode storage failures */
  }
}

export function cycleColorMode(mode: ColorMode): ColorMode {
  return MODES[(MODES.indexOf(mode) + 1) % MODES.length];
}

export function applyDesignTheme(id: DesignThemeId) {
  const root = document.documentElement;
  if (id === "default") root.removeAttribute("data-design-theme");
  else root.setAttribute("data-design-theme", id);
  try {
    localStorage.setItem(DESIGN_THEME_KEY, id);
  } catch {
    /* ignore */
  }
}

export function readDesignTheme(): DesignThemeId {
  try {
    const stored = localStorage.getItem(DESIGN_THEME_KEY);
    return isDesignThemeId(stored) ? stored : "default";
  } catch {
    return "default";
  }
}

export function applyVibrant(enabled: boolean) {
  const root = document.documentElement;
  if (enabled) root.setAttribute("data-vibrant-palette", "true");
  else root.removeAttribute("data-vibrant-palette");
  try {
    localStorage.setItem(VIBRANT_KEY, String(enabled));
  } catch {
    /* ignore */
  }
}

export function readVibrant(): boolean {
  try {
    return localStorage.getItem(VIBRANT_KEY) === "true";
  } catch {
    return false;
  }
}

export function applyStoredAppearance() {
  if (typeof document === "undefined") return;
  applyColorMode(readColorMode());
  applyDesignTheme(readDesignTheme());
  applyVibrant(readVibrant());
}

export function themeBuilderHref(theme: DesignThemeOption, isZh: boolean): string {
  const params = new URLSearchParams({
    chroma: String(theme.chroma),
    hue: String(theme.hue),
    lightness: String(theme.lightness),
  });
  const prefix = isZh ? "https://heroui.com/cn/themes" : "https://heroui.com/themes";
  return `${prefix}?${params.toString()}`;
}

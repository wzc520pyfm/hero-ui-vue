export const THEME_KEY = "heroui-theme";

export type ThemeMode = "dark" | "light" | "system";

export function readThemeMode(): ThemeMode {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "dark" || stored === "light" || stored === "system") return stored;
  } catch {
    /* private mode */
  }
  return "dark";
}

export function resolveDark(mode: ThemeMode): boolean {
  if (mode === "light") return false;
  if (mode === "system") return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  return true;
}

export function applyTheme(mode: ThemeMode) {
  const dark = resolveDark(mode);
  const root = document.documentElement;
  root.classList.toggle("dark", dark);
  root.setAttribute("data-theme", dark ? "dark" : "light");
  root.style.colorScheme = dark ? "dark" : "light";
  try {
    localStorage.setItem(THEME_KEY, mode);
  } catch {
    /* private mode */
  }
  return dark;
}

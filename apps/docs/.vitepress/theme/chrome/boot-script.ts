/** Runs from the VitePress head so a saved theme is applied before paint. */
export const appearanceBootScript = `(() => {
  const root = document.documentElement;
  const modes = ["dark", "light", "system"];
  const themes = ["sky", "lavender", "mint", "netflix", "uber", "spotify", "coinbase", "airbnb", "discord", "rabbit"];
  let mode = "light";
  try {
    const stored = localStorage.getItem("vitepress-theme-appearance");
    if (stored && modes.indexOf(stored) !== -1) mode = stored;
  } catch (e) {}
  const systemDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const dark = mode === "dark" || (mode === "system" && systemDark);
  root.classList.toggle("dark", !!dark);
  root.setAttribute("data-theme", dark ? "dark" : "light");
  root.setAttribute("data-color-mode", mode);
  try {
    const theme = localStorage.getItem("heroui-docs-design-theme");
    if (theme && themes.indexOf(theme) !== -1) root.setAttribute("data-design-theme", theme);
    if (localStorage.getItem("heroui-docs-vibrant-palette") === "true") {
      root.setAttribute("data-vibrant-palette", "true");
    }
  } catch (e) {}
})();`;

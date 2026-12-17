import { defineConfig } from "vitest/config";
import path from "node:path";
import vue from "@vitejs/plugin-vue";

// The homepage references hero images at root-absolute /images/* paths (they
// live in apps/playground/public and resolve in the real build). Vitest has no
// public dir, so alias those imports for tests that mount HomePage.
const images = path.resolve(process.cwd(), "apps/playground/public/images");
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: [
      { find: "/images/scenes/herospace-up-next-3840.webp", replacement: `${images}/scenes/herospace-up-next-3840.webp` },
      { find: "/images/scenes/herospace-up-next-dark-3840.webp", replacement: `${images}/scenes/herospace-up-next-dark-3840.webp` },
      { find: "/images/scenes/herospace-up-next-corner-3840.webp", replacement: `${images}/scenes/herospace-up-next-corner-3840.webp` },
      { find: "/images/scenes/herospace-up-next-corner-dark-3840.webp", replacement: `${images}/scenes/herospace-up-next-corner-dark-3840.webp` },
      { find: "/images/textures/herospace-3840.webp", replacement: `${images}/textures/herospace-3840.webp` },
      { find: "/images/textures/herospace-night-3840.webp", replacement: `${images}/textures/herospace-night-3840.webp` },
    ],
  },
  test: {
    environment: "happy-dom",
    globals: false,
    include: ["packages/**/*.spec.ts", "apps/docs/**/*.spec.ts", "apps/playground/**/*.spec.ts"],
  },
});

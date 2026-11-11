import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  optimizeDeps: {
    exclude: ["@hero-ui-vue/vue", "@hero-ui-vue/behavior"],
  },
  server: {
    port: 5173,
    host: true,
  },
});

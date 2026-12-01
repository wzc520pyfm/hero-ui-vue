import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { fileURLToPath, URL } from "node:url";
import { defineConfig, type Plugin } from "vite";

/** `/playground` has no client router, so both slash forms should open the gallery. */
function playgroundEntry(): Plugin {
  const redirect = (url: string | undefined) => url?.split("?")[0] === "/playground";
  return {
    name: "playground-entry",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!redirect(req.url)) return next();
        res.writeHead(302, { Location: "/playground/" });
        res.end();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!redirect(req.url)) return next();
        res.writeHead(302, { Location: "/playground/" });
        res.end();
      });
    },
  };
}

export default defineConfig({
  appType: "mpa",
  plugins: [vue(), tailwindcss(), playgroundEntry()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL("./index.html", import.meta.url)),
        playground: fileURLToPath(new URL("./playground/index.html", import.meta.url)),
      },
    },
  },
  optimizeDeps: {
    exclude: ["@hero-ui-vue/vue", "@hero-ui-vue/behavior"],
  },
  server: {
    port: 5173,
    host: true,
  },
});

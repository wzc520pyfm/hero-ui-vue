import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme";
import { Toast } from "@hero-ui-vue/vue";
import { h, watch } from "vue";
import Demo from "./Demo.vue";
import "./style.css";

function syncHeroTheme() {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const dark = root.classList.contains("dark");
  root.setAttribute("data-theme", dark ? "dark" : "light");
  document.body?.classList.add("bg-background", "text-foreground");
}

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      "layout-bottom": () => h(Toast.Provider),
    }),
  enhanceApp({ app, router }) {
    app.component("Demo", Demo);
    if (typeof window !== "undefined") {
      syncHeroTheme();
      const observer = new MutationObserver(syncHeroTheme);
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });
      watch(
        () => router.route.path,
        () => syncHeroTheme(),
      );
    }
  },
} satisfies Theme;

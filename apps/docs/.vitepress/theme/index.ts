import type { Theme } from "vitepress";
import { Toast } from "@hero-ui-vue/vue";
import { h, watch } from "vue";
import Layout from "./Layout.vue";
import Demo from "./Demo.vue";
import Callout from "./components/Callout.vue";
import RelatedComponents from "./components/RelatedComponents.vue";
import { applyStoredAppearance } from "./chrome/appearance";
import "./style.css";

function syncHeroTheme() {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const dark = root.classList.contains("dark");
  root.setAttribute("data-theme", dark ? "dark" : "light");
  document.body?.classList.add("bg-background", "text-foreground");
}

export default {
  Layout: () => h(Layout, null, { "layout-bottom": () => h(Toast.Provider) }),
  enhanceApp({ app, router }) {
    app.component("Demo", Demo);
    app.component("Callout", Callout);
    app.component("RelatedComponents", RelatedComponents);
    if (typeof window !== "undefined") {
      applyStoredAppearance();
      syncHeroTheme();
      const observer = new MutationObserver(syncHeroTheme);
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });
      watch(
        () => router.route.path,
        () => {
          syncHeroTheme();
          if (typeof window !== "undefined") window.scrollTo(0, 0);
        },
      );
    }
  },
} satisfies Theme;

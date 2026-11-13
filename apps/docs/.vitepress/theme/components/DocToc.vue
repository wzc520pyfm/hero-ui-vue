<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, shallowRef } from "vue";
import { useData, useRoute } from "vitepress";

interface Heading { level: number; title: string; slug: string }
const headings = shallowRef<Heading[]>([]);
const active = ref("");
const route = useRoute();
const { theme } = useData();

// Localized via the VitePress locale themeConfig `outline.label`
// (zh: 「本页大纲」). Never hardcode "On this page".
const tocLabel = computed(
  () => (theme.value.outline as { label?: string } | undefined)?.label ?? "On this page",
);
let observer: IntersectionObserver | null = null;

function collect() {
  const els = Array.from(document.querySelectorAll(".vp-doc h2, .vp-doc h3"));
  headings.value = els.map((el) => ({
    level: Number(el.tagName[1]),
    title: (el.textContent || "").replace(/#$/, "").trim(),
    slug: el.id,
  })).filter(h => h.slug);
  setupObserver(els);
}

function setupObserver(els: Element[]) {
  observer?.disconnect();
  const visible = new Map<string, boolean>();
  observer = new IntersectionObserver((entries) => {
    for (const e of entries) visible.set((e.target as HTMLElement).id, e.isIntersecting);
    const first = headings.value.find(h => visible.get(h.slug));
    if (first) active.value = first.slug;
  }, { rootMargin: "0px 0px -70% 0px", threshold: 0.1 });
  els.forEach(el => observer!.observe(el));
}

onMounted(() => setTimeout(collect, 50));
onUnmounted(() => observer?.disconnect());
if (typeof window !== "undefined") {
  // re-collect on route change
  import("vue").then(({ watch }) => watch(() => route.path, () => setTimeout(collect, 100)));
}
</script>

<template>
  <aside v-if="headings.length" class="doc-toc">
    <div class="doc-toc__inner">
      <div class="doc-toc__title">{{ tocLabel }}</div>
      <a
        v-for="h in headings"
        :key="h.slug"
        :href="`#${h.slug}`"
        class="doc-toc__link"
        :class="{ active: active === h.slug, sub: h.level === 3 }"
      >{{ h.title }}</a>
    </div>
  </aside>
</template>

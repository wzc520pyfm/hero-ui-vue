<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, shallowRef, watch } from "vue";
import { useData, useRoute } from "vitepress";
import ResourceLinks from "./ResourceLinks.vue";
import ProCard from "./ProCard.vue";

interface Heading {
  level: number;
  title: string;
  slug: string;
}

const headings = shallowRef<Heading[]>([]);
const active = ref("");
const open = ref(false);
const route = useRoute();
const { theme, lang } = useData();
const isZh = computed(() => route.path.includes("/zh/") || lang.value.startsWith("zh"));

const tocLabel = computed(
  () => (theme.value.outline as { label?: string } | undefined)?.label ?? "On this page",
);

const activeTitle = computed(
  () => headings.value.find((heading) => heading.slug === active.value)?.title ?? tocLabel.value,
);

function collect() {
  const els = Array.from(document.querySelectorAll(".vp-doc h2, .vp-doc h3, .vp-doc h4"));
  headings.value = els
    .filter((el) => el.getAttribute("data-toc-exclude") !== "true")
    .map((el) => ({
      level: Number(el.tagName[1]),
      title: (el.textContent || "").replace(/#$/, "").trim(),
      slug: el.id,
    }))
    .filter((heading) => heading.slug);
  onScroll();
}

/** Last heading whose top has reached the scroll margin, matching the official scroll-spy. */
function onScroll() {
  const margin = 112;
  let current = headings.value[0]?.slug ?? "";
  for (const heading of headings.value) {
    const el = document.getElementById(heading.slug);
    if (!el) continue;
    if (el.getBoundingClientRect().top <= margin) current = heading.slug;
  }
  active.value = current;
}

let frame = 0;
function scheduleScroll() {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(onScroll);
}

onMounted(() => {
  setTimeout(collect, 50);
  window.addEventListener("scroll", scheduleScroll, { passive: true });
});
onUnmounted(() => {
  window.removeEventListener("scroll", scheduleScroll);
  cancelAnimationFrame(frame);
});

watch(
  () => route.path,
  () => {
    open.value = false;
    setTimeout(collect, 80);
  },
);

function jump(slug: string) {
  open.value = false;
  const el = document.getElementById(slug);
  el?.scrollIntoView({ block: "start" });
}
</script>

<template>
  <div v-if="headings.length" class="doc-toc-bar">
    <button type="button" class="doc-toc-bar__trigger" :aria-expanded="open" @click="open = !open">
      <span class="doc-toc-bar__label">{{ open ? tocLabel : activeTitle }}</span>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" :class="{ open }"><path d="M6 9l6 6 6-6"/></svg>
    </button>
    <div v-if="open" class="doc-toc-bar__panel">
      <a
        v-for="heading in headings"
        :key="heading.slug"
        :href="`#${heading.slug}`"
        class="doc-toc__link"
        :class="{ active: active === heading.slug, sub: heading.level === 3, deep: heading.level > 3 }"
        @click.prevent="jump(heading.slug)"
      >{{ heading.title }}</a>
      <ResourceLinks variant="list" :is-zh="isZh" />
      <ProCard :is-zh="isZh" />
    </div>
  </div>

  <aside class="doc-toc">
    <div class="doc-toc__inner">
      <div v-if="headings.length" class="doc-toc__title" id="toc-title">{{ tocLabel }}</div>
      <a
        v-for="heading in headings"
        :key="heading.slug"
        :href="`#${heading.slug}`"
        class="doc-toc__link"
        :class="{ active: active === heading.slug, sub: heading.level === 3, deep: heading.level > 3 }"
      >{{ heading.title }}</a>
      <ResourceLinks variant="list" :is-zh="isZh" />
      <ProCard :is-zh="isZh" />
    </div>
  </aside>
</template>

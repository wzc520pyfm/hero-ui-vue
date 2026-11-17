<script setup lang="ts">
import { computed, defineAsyncComponent, onUnmounted, ref, watchEffect, type Component } from "vue";
import { useData } from "vitepress";
import { highlightCode } from "./highlight";

const props = defineProps<{ name: string }>();

const modules = import.meta.glob("../components/demos/**/*.vue");
const sources = import.meta.glob("../components/demos/**/*.vue", {
  query: "?raw",
  import: "default",
});

function findKey(record: Record<string, unknown>): string | undefined {
  const suffix = `/${props.name}.vue`;
  return Object.keys(record).find((key) => key.endsWith(suffix));
}

const Comp = computed<Component | null>(() => {
  const key = findKey(modules);
  if (!key) return null;
  return defineAsyncComponent(modules[key] as () => Promise<{ default: Component }>);
});

const source = ref("");
const expanded = ref(false);
const copied = ref(false);
let copiedTimer: ReturnType<typeof setTimeout> | null = null;

const { lang } = useData();
const isZh = computed(() => lang.value.startsWith("zh"));
const labels = computed(() =>
  isZh.value
    ? { view: "查看代码", hide: "收起代码", copy: "复制", copied: "已复制" }
    : { view: "View code", hide: "Hide code", copy: "Copy", copied: "Copied" },
);

function blockPlaceholderHash(event: MouseEvent) {
  const anchor = (event.target as HTMLElement | null)?.closest?.("a");
  if (anchor?.getAttribute("href") === "#") event.preventDefault();
}

const lineCount = computed(() => (source.value ? source.value.split("\n").length : 0));
const collapsible = computed(() => lineCount.value > 5);
const highlighted = computed(() => {
  if (!source.value) return "";
  return highlightCode(source.value)
    .split("\n")
    .map((line) => `<span class="line">${line || " "}</span>`)
    .join("");
});

watchEffect(async () => {
  const key = findKey(sources);
  if (!key) {
    source.value = "";
    return;
  }
  const loaded = await (sources[key] as () => Promise<string>)();
  source.value = loaded.trimEnd();
});

async function copySource() {
  if (!source.value) return;
  let copiedOk = false;
  try {
    await navigator.clipboard.writeText(source.value);
    copiedOk = true;
  } catch {
    // Fallback for non-secure contexts. A false return is a failed copy.
    const area = document.createElement("textarea");
    area.value = source.value;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      copiedOk = document.execCommand("copy") === true;
    } catch {
      copiedOk = false;
    }
    area.remove();
  }
  if (!copiedOk) return;
  copied.value = true;
  if (copiedTimer) clearTimeout(copiedTimer);
  copiedTimer = setTimeout(() => {
    copied.value = false;
    copiedTimer = null;
  }, 1600);
}

onUnmounted(() => {
  if (copiedTimer) clearTimeout(copiedTimer);
  copiedTimer = null;
});
</script>

<template>
  <!-- Official demo frame: tinted stage, page-colored preview, peeking source. -->
  <div class="hero-demo not-prose">
    <div class="hero-demo__frame">
      <div class="hero-demo__preview" @click.capture="blockPlaceholderHash">
        <component :is="Comp" v-if="Comp" />
        <p v-else class="hero-demo__missing">Missing demo: {{ name }}</p>
      </div>
      <div v-if="source" class="hero-demo__code" :class="{ collapsed: collapsible && !expanded }">
        <div class="hero-demo__code-actions">
          <button
            type="button"
            class="hero-demo__copy"
            :aria-label="copied ? labels.copied : labels.copy"
            @click="copySource"
          >
            <svg v-if="copied" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
            <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
          </button>
        </div>
        <pre><code v-html="highlighted" /></pre>
        <div v-if="collapsible && !expanded" class="hero-demo__fade" aria-hidden="true" />
        <div v-if="collapsible" class="hero-demo__toggle-wrap" :class="expanded ? 'is-expanded' : 'is-collapsed'">
          <button
            type="button"
            class="hero-demo__toggle"
            :aria-expanded="expanded"
            @click="expanded = !expanded"
          >
            {{ expanded ? labels.hide : labels.view }}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" :class="{ open: expanded }"><path d="M6 9l6 6 6-6"/></svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

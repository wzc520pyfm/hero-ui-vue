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
    ? { expand: "展开代码", collapse: "收起代码", copy: "复制", copied: "已复制" }
    : { expand: "Expand code", collapse: "Collapse code", copy: "Copy", copied: "Copied" },
);

const highlighted = computed(() => (source.value ? highlightCode(source.value) : ""));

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
  <!-- Official Hero UI demo frame: preview area on top, highlighted source
       below, with a copy control and an expand/collapse toggle. -->
  <div class="hero-demo not-prose">
    <div class="hero-demo__preview" :class="{ 'is-codeless': !source }">
      <component :is="Comp" v-if="Comp" />
      <p v-else class="hero-demo__missing">Missing demo: {{ name }}</p>
    </div>
    <div v-if="source" class="hero-demo__code" :class="{ collapsed: !expanded }">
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
    </div>
    <button
      v-if="source"
      type="button"
      class="hero-demo__toggle"
      @click="expanded = !expanded"
    >
      {{ expanded ? labels.collapse : labels.expand }}
    </button>
  </div>
</template>

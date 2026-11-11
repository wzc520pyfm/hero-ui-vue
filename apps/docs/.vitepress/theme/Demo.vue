<script setup lang="ts">
import { computed, defineAsyncComponent, ref, watchEffect, type Component } from "vue";

const props = defineProps<{
  name: string;
}>();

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

watchEffect(async () => {
  const key = findKey(sources);
  if (!key) {
    source.value = "";
    return;
  }
  const loaded = await (sources[key] as () => Promise<string>)();
  source.value = loaded.trimEnd();
});
</script>

<template>
  <div class="hero-demo">
    <div class="hero-demo__preview">
      <component :is="Comp" v-if="Comp" />
      <p v-else class="hero-demo__missing">Missing demo: {{ name }}</p>
    </div>
    <div v-if="source" class="hero-demo__code">
      <details open>
        <summary class="px-4 py-2 text-sm cursor-pointer select-none opacity-80">Vue source</summary>
        <pre class="px-4 pb-4 text-[13px] leading-5 overflow-auto"><code>{{ source }}</code></pre>
      </details>
    </div>
  </div>
</template>

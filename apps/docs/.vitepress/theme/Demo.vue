<script setup lang="ts">
import { computed, defineAsyncComponent, ref, watchEffect, type Component } from "vue";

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
const showCode = ref(false);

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
  <div class="hero-demo not-prose">
    <div class="hero-demo__preview">
      <component :is="Comp" v-if="Comp" />
      <p v-else class="hero-demo__missing">Missing demo: {{ name }}</p>
    </div>
    <div v-if="source" class="hero-demo__toolbar">
      <button type="button" class="hero-demo__toggle" @click="showCode = !showCode">
        {{ showCode ? "Hide code" : "Show code" }}
      </button>
    </div>
    <div v-if="source && showCode" class="hero-demo__code">
      <pre><code>{{ source }}</code></pre>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from "vue";
import { chromeCopy } from "../chrome/chrome-copy";

const props = defineProps<{ isZh: boolean }>();
const open = ref(false);
const root = ref<HTMLElement | null>(null);
const copy = computed(() => chromeCopy(props.isZh));
const nativeHref = computed(() =>
  props.isZh
    ? "https://heroui.com/cn/docs/native/getting-started"
    : "https://heroui.com/docs/native/getting-started",
);

function onPointer(event: PointerEvent) {
  if (!root.value?.contains(event.target as Node)) open.value = false;
}

function showNative() {
  open.value = !open.value;
  if (open.value) document.addEventListener("pointerdown", onPointer);
  else document.removeEventListener("pointerdown", onPointer);
}

onUnmounted(() => document.removeEventListener("pointerdown", onPointer));
</script>

<template>
  <div ref="root" class="framework-note" data-frameworks-tabs="">
    <div class="framework-note__tabs" role="tablist" :aria-label="copy.frameworkLabel">
      <span class="framework-note__tab is-selected" role="tab" aria-selected="true">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="6"/><path d="M2 8h12M8 2c1.6 1.8 2.4 3.8 2.4 6S9.6 12.2 8 14c-1.6-1.8-2.4-3.8-2.4-6S6.4 3.8 8 2z"/></svg>
        {{ copy.web }}
      </span>
      <button
        type="button"
        class="framework-note__tab"
        :aria-expanded="open"
        @click="showNative"
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="5" y="1.5" width="6" height="13" rx="1.4"/><path d="M7 12.5h2"/></svg>
        {{ copy.native }}
      </button>
    </div>
    <div v-if="open" class="chrome-popover framework-note__popover" role="dialog" :aria-label="copy.nativeTitle">
      <p class="framework-note__title">{{ copy.nativeTitle }}</p>
      <p>{{ copy.nativeBody }}</p>
      <a :href="nativeHref" target="_blank" rel="noreferrer">{{ copy.nativeLink }}</a>
    </div>
  </div>
</template>

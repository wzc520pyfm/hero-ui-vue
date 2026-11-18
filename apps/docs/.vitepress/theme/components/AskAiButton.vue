<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import { useData, useRoute } from "vitepress";
import { chromeCopy } from "../chrome/chrome-copy";
import { copyText } from "../chrome/copy-text";
import { buildPagePrompt, externalAskHref, pageUrl } from "../chrome/prompts";

const { lang, page } = useData();
const route = useRoute();
const isZh = computed(() => route.path.includes("/zh/") || lang.value.startsWith("zh"));
const copy = computed(() => chromeCopy(isZh.value));
const open = ref(false);
const copied = ref(false);
const root = ref<HTMLElement | null>(null);

const prompt = computed(() =>
  buildPagePrompt({
    isZh: isZh.value,
    path: route.path,
    title: page.value.title,
    url: pageUrl() || route.path,
  }),
);

function onPointer(event: PointerEvent) {
  if (!root.value?.contains(event.target as Node)) open.value = false;
}

function setOpen(next: boolean) {
  open.value = next;
  document.removeEventListener("pointerdown", onPointer);
  if (next) document.addEventListener("pointerdown", onPointer);
}

async function copyPrompt() {
  if (await copyText(prompt.value)) copied.value = true;
}

function onKey(event: KeyboardEvent) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "i") {
    event.preventDefault();
    setOpen(!open.value);
  }
}

onMounted(() => window.addEventListener("keydown", onKey));
onUnmounted(() => {
  window.removeEventListener("keydown", onKey);
  document.removeEventListener("pointerdown", onPointer);
});
</script>

<template>
  <div ref="root" class="ask-ai">
    <button
      type="button"
      class="docs-pill"
      aria-keyshortcuts="Meta+I Control+I"
      :aria-label="copy.askAi"
      :aria-expanded="open"
      @click="setOpen(!open)"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1.2A1.4 1.4 0 0 1 9.3 2.5c.2 1.2.58 1.9 1.08 2.4.5.5 1.2.88 2.4 1.08a1.4 1.4 0 0 1 0 2.64c-1.2.2-1.9.58-2.4 1.08-.5.5-.88 1.2-1.08 2.4a1.4 1.4 0 0 1-2.64 0c-.2-1.2-.58-1.9-1.08-2.4-.5-.5-1.2-.88-2.4-1.08a1.4 1.4 0 0 1 0-2.64c1.2-.2 1.9-.58 2.4-1.08.5-.5.88-1.2 1.08-2.4A1.4 1.4 0 0 1 8 1.2z"/></svg>
    </button>
    <div v-if="open" class="chrome-popover ask-ai__panel" role="dialog" :aria-label="copy.askAi">
      <p class="ask-ai__title">{{ copy.askAi }}</p>
      <p>{{ copy.askDisclosure }}</p>
      <button type="button" @click="copyPrompt">{{ copied ? copy.copied : copy.copyPrompt }}</button>
      <a :href="externalAskHref('chatgpt', prompt)" target="_blank" rel="noreferrer">{{ copy.openChatGpt }}</a>
      <a :href="externalAskHref('claude', prompt)" target="_blank" rel="noreferrer">{{ copy.openClaude }}</a>
    </div>
  </div>
</template>

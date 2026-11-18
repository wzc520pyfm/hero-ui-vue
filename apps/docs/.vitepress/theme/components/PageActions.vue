<script setup lang="ts">
import { computed, onUnmounted, ref } from "vue";
import { useData, useRoute } from "vitepress";
import { chromeCopy } from "../chrome/chrome-copy";
import { copyText } from "../chrome/copy-text";
import { loadPageMarkdown } from "../chrome/page-markdown";
import { buildPagePrompt, externalAskHref, pageUrl } from "../chrome/prompts";

const { lang, page } = useData();
const route = useRoute();
const isZh = computed(() => route.path.includes("/zh/") || lang.value.startsWith("zh"));
const copy = computed(() => chromeCopy(isZh.value));
const open = ref(false);
const copied = ref(false);
const pageCopied = ref(false);
const root = ref<HTMLElement | null>(null);
let timer: ReturnType<typeof setTimeout> | null = null;

const prompt = computed(() =>
  buildPagePrompt({
    isZh: isZh.value,
    path: route.path,
    title: page.value.title,
    url: pageUrl() || route.path,
  }),
);

function flash(which: "prompt" | "page") {
  if (which === "prompt") copied.value = true;
  else pageCopied.value = true;
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    copied.value = false;
    pageCopied.value = false;
  }, 1600);
}

async function copyPrompt() {
  if (await copyText(prompt.value)) flash("prompt");
}

async function copyPage() {
  const markdown = await loadPageMarkdown(route.path);
  if (markdown && (await copyText(markdown))) flash("page");
}

function viewMarkdown() {
  void loadPageMarkdown(route.path).then((markdown) => {
    if (!markdown) return;
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    window.open(URL.createObjectURL(blob), "_blank", "noopener");
  });
}

function onPointer(event: PointerEvent) {
  if (!root.value?.contains(event.target as Node)) open.value = false;
}

function toggle() {
  open.value = !open.value;
  if (open.value) document.addEventListener("pointerdown", onPointer);
  else document.removeEventListener("pointerdown", onPointer);
}

onUnmounted(() => {
  document.removeEventListener("pointerdown", onPointer);
  if (timer) clearTimeout(timer);
});
</script>

<template>
  <div ref="root" class="page-actions" data-page-actions="">
    <button
      type="button"
      class="page-actions__copy"
      data-strong=""
      :aria-label="copied ? copy.copiedPromptAria : copy.copyPromptAria"
      @click="copyPrompt"
    >
      <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M13 10a.75.75 0 0 1 .72.56 2.4 2.4 0 0 0 1.72 1.72.75.75 0 0 1 0 1.44 2.4 2.4 0 0 0-1.72 1.72.75.75 0 0 1-1.44 0 2.4 2.4 0 0 0-1.72-1.72.75.75 0 0 1 0-1.44A2.4 2.4 0 0 0 12.28 10.56.75.75 0 0 1 13 10zM7 1.2A1.4 1.4 0 0 1 8.3 2.5c.2 1.2.58 1.9 1.08 2.4.5.5 1.2.88 2.4 1.08a1.4 1.4 0 0 1 0 2.64c-1.2.2-1.9.58-2.4 1.08-.5.5-.88 1.2-1.08 2.4a1.4 1.4 0 0 1-2.64 0c-.2-1.2-.58-1.9-1.08-2.4-.5-.5-1.2-.88-2.4-1.08a1.4 1.4 0 0 1 0-2.64c1.2-.2 1.9-.58 2.4-1.08.5-.5.88-1.2 1.08-2.4A1.4 1.4 0 0 1 7 1.2z"/></svg>
      {{ copied ? copy.copied : copy.copyPrompt }}
    </button>
    <span class="page-actions__rule" aria-hidden="true" />
    <button type="button" class="page-actions__more" :aria-expanded="open" :aria-label="copy.moreOptions" @click="toggle">
      <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" :class="{ open }"><path d="M3.2 5.7a.75.75 0 0 1 1.06 0L8 9.44l3.74-3.74a.75.75 0 1 1 1.06 1.06l-4.27 4.27a.75.75 0 0 1-1.06 0L3.2 6.76a.75.75 0 0 1 0-1.06z"/></svg>
    </button>
    <div v-if="open" class="chrome-popover page-actions__menu" role="menu">
      <button type="button" role="menuitem" @click="copyPage">
        <strong>{{ pageCopied ? copy.copied : copy.copyPage }}</strong>
        <small>{{ copy.copyPageDescription }}</small>
      </button>
      <button type="button" role="menuitem" @click="viewMarkdown">
        <strong>{{ copy.viewMarkdown }}</strong>
        <small>{{ copy.viewMarkdownDescription }}</small>
      </button>
      <a role="menuitem" :href="externalAskHref('chatgpt', prompt)" target="_blank" rel="noreferrer">
        <strong>{{ copy.openChatGpt }}</strong>
        <small>{{ copy.askExternal }}</small>
      </a>
      <a role="menuitem" :href="externalAskHref('claude', prompt)" target="_blank" rel="noreferrer">
        <strong>{{ copy.openClaude }}</strong>
        <small>{{ copy.askExternal }}</small>
      </a>
      <p class="page-actions__note">{{ copy.mcpNote }}</p>
    </div>
  </div>
</template>

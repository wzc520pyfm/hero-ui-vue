<script setup lang="ts">
import { computed, onUnmounted, ref } from "vue";
import { chromeCopy } from "../chrome/chrome-copy";

const props = defineProps<{ isZh: boolean }>();
const open = ref(false);
const root = ref<HTMLElement | null>(null);
const copy = computed(() => chromeCopy(props.isZh));
const officialV3 = computed(() =>
  props.isZh ? "https://heroui.com/cn/docs/react/getting-started" : "https://heroui.com/docs/react/getting-started",
);

function onPointer(event: PointerEvent) {
  if (!root.value?.contains(event.target as Node)) open.value = false;
}

function toggle() {
  open.value = !open.value;
  if (open.value) document.addEventListener("pointerdown", onPointer);
  else document.removeEventListener("pointerdown", onPointer);
}

onUnmounted(() => document.removeEventListener("pointerdown", onPointer));
</script>

<template>
  <div ref="root" class="version-menu">
    <button
      type="button"
      class="version-menu__trigger"
      :aria-expanded="open"
      :aria-label="copy.versionLabel"
      @click="toggle"
    >
      <span>v3.2.7</span>
      <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" :class="{ open }"><path d="M3.2 5.7a.75.75 0 0 1 1.06 0L8 9.44l3.74-3.74a.75.75 0 1 1 1.06 1.06l-4.27 4.27a.75.75 0 0 1-1.06 0L3.2 6.76a.75.75 0 0 1 0-1.06z"/></svg>
    </button>
    <div v-if="open" class="chrome-popover version-menu__popover" role="menu">
      <div class="version-menu__row is-current" role="menuitem" aria-current="true">
        <span>{{ copy.versionCurrent }}</span>
        <span>3.2.7</span>
      </div>
      <p class="version-menu__note">{{ copy.versionVue }}</p>
      <a role="menuitem" :href="officialV3" target="_blank" rel="noreferrer">{{ copy.versionOfficialV3 }}</a>
      <a role="menuitem" href="https://v2.heroui.com" target="_blank" rel="noreferrer">
        <span>{{ copy.versionOfficialV2 }}</span>
        <span>2.8.x</span>
      </a>
    </div>
  </div>
</template>

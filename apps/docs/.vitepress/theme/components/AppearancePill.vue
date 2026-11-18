<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import { chromeCopy } from "../chrome/chrome-copy";
import {
  DESIGN_THEMES,
  type ColorMode,
  type DesignThemeId,
  applyColorMode,
  applyDesignTheme,
  applyVibrant,
  cycleColorMode,
  readColorMode,
  readDesignTheme,
  readVibrant,
  themeBuilderHref,
} from "../chrome/appearance";

const props = defineProps<{ isZh: boolean }>();
const copy = computed(() => chromeCopy(props.isZh));
const mode = ref<ColorMode>("light");
const themeId = ref<DesignThemeId>("default");
const vibrant = ref(false);
const open = ref(false);
const root = ref<HTMLElement | null>(null);
const current = computed(() => DESIGN_THEMES.find((theme) => theme.id === themeId.value) ?? DESIGN_THEMES[0]);
const nextMode = computed(() => cycleColorMode(mode.value));

function sync() {
  mode.value = readColorMode();
  themeId.value = readDesignTheme();
  vibrant.value = readVibrant();
}

function onSystem(event: MediaQueryListEvent) {
  if (mode.value === "system") applyColorMode("system");
  void event;
}

let media: MediaQueryList | null = null;

onMounted(() => {
  sync();
  if (typeof matchMedia === "function") {
    media = matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener?.("change", onSystem);
  }
});
onUnmounted(() => {
  media?.removeEventListener?.("change", onSystem);
  document.removeEventListener("pointerdown", onPointer);
});

function switchMode() {
  const next = cycleColorMode(mode.value);
  applyColorMode(next);
  mode.value = next;
}

function choose(id: DesignThemeId) {
  applyDesignTheme(id);
  themeId.value = id;
}

function toggleVibrant() {
  vibrant.value = !vibrant.value;
  applyVibrant(vibrant.value);
}

function onPointer(event: PointerEvent) {
  if (!root.value?.contains(event.target as Node)) open.value = false;
}

function toggleOpen() {
  open.value = !open.value;
  if (open.value) document.addEventListener("pointerdown", onPointer);
  else document.removeEventListener("pointerdown", onPointer);
}
</script>

<template>
  <div ref="root" class="appearance-pill" data-appearance-pill="">
    <button
      type="button"
      class="appearance-pill__mode"
      data-theme-toggle=""
      :aria-label="copy.modeSwitch(copy.modes[mode], copy.modes[nextMode])"
      @click="switchMode"
    >
      <svg v-if="mode === 'light'" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>
      <svg v-else-if="mode === 'dark'" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
      <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
    </button>
    <span class="appearance-pill__rule" aria-hidden="true" />
    <button
      type="button"
      class="appearance-pill__theme"
      :aria-expanded="open"
      :aria-label="copy.designTheme"
      @click="toggleOpen"
    >
      <span class="appearance-pill__swatch" :style="{ background: current.swatch }" />
      <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" :class="{ open }"><path d="M3.2 5.7a.75.75 0 0 1 1.06 0L8 9.44l3.74-3.74a.75.75 0 1 1 1.06 1.06l-4.27 4.27a.75.75 0 0 1-1.06 0L3.2 6.76a.75.75 0 0 1 0-1.06z"/></svg>
    </button>
    <div v-if="open" class="chrome-popover appearance-pill__popover" role="dialog" :aria-label="copy.designTheme">
      <div class="appearance-pill__grid" role="listbox" :aria-label="copy.designTheme">
        <button
          v-for="theme in DESIGN_THEMES"
          :key="theme.id"
          type="button"
          role="option"
          class="appearance-pill__option"
          :aria-selected="theme.id === themeId"
          @click="choose(theme.id)"
        >
          <span class="appearance-pill__dot" :style="{ background: theme.swatch }" :data-selected="theme.id === themeId ? 'true' : undefined" />
          <span>{{ theme.label }}</span>
        </button>
      </div>
      <div class="appearance-pill__vibrant">
        <span>
          <strong>{{ copy.vibrant }}</strong>
          <small>{{ copy.vibrantDescription }}</small>
        </span>
        <button type="button" class="appearance-pill__switch" role="switch" :aria-checked="vibrant" @click="toggleVibrant">
          <span />
        </button>
      </div>
      <a class="docs-soft-pill appearance-pill__edit" :href="themeBuilderHref(current, isZh)" target="_blank" rel="noreferrer">{{ copy.editTheme }}</a>
    </div>
  </div>
</template>

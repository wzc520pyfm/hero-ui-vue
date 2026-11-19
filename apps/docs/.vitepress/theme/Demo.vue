<script setup lang="ts">
import { computed, defineAsyncComponent, onUnmounted, ref, shallowRef, watch, watchEffect, type Component } from "vue";
import { useData } from "vitepress";
import { highlightCode } from "./highlight";
import { copyText } from "./chrome/copy-text";
import { demoControlCatalog } from "./chrome/demo-control-catalog";
import {
  applyPropsToSource,
  getChangedProps,
  getInitialControlValues,
  setControlValue,
  type DemoControlValue,
  type DemoControlValues,
} from "./chrome/demo-controls";
import { chromeCopy } from "./chrome/chrome-copy";
import DemoControlsPanel from "./components/DemoControlsPanel.vue";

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

const Comp = shallowRef<Component | null>(null);

const source = ref("");
const expanded = ref(false);
const copied = ref(false);
const controlsOpen = ref(false);
const controlValues = ref<DemoControlValues>({});
let copiedTimer: ReturnType<typeof setTimeout> | null = null;

const { lang } = useData();
const isZh = computed(() => lang.value.startsWith("zh"));
const labels = computed(() =>
  isZh.value
    ? { view: "查看代码", hide: "收起代码", copy: "复制", copied: "已复制" }
    : { view: "View code", hide: "Hide code", copy: "Copy", copied: "Copied" },
);
const controlsCopy = computed(() => chromeCopy(isZh.value));
function controlCatalogName(name: string): string {
  if (demoControlCatalog[name]) return name;
  if (name.endsWith("Zh") && demoControlCatalog[name.slice(0, -2)]) return name.slice(0, -2);
  return name;
}

const controls = computed(() => demoControlCatalog[controlCatalogName(props.name)]);
const controlsId = computed(() => `demo-controls-${props.name.replace(/[^a-z0-9]+/gi, "-")}`);
const changedProps = computed(() =>
  controls.value ? getChangedProps(controls.value, controlValues.value) : {},
);
const displayedSource = computed(() =>
  controls.value ? applyPropsToSource(source.value, changedProps.value) : source.value,
);
const controlsDirty = computed(() => {
  if (!controls.value) return false;
  const initial = getInitialControlValues(controls.value);
  return Object.keys(controlValues.value).some((name) => controlValues.value[name] !== initial[name]);
});

function setControl(name: string, value: DemoControlValue) {
  if (!controls.value) return;
  controlValues.value = setControlValue(controls.value, controlValues.value, name, value);
}

function resetControls() {
  if (!controls.value) return;
  controlValues.value = getInitialControlValues(controls.value);
}

function blockPlaceholderHash(event: MouseEvent) {
  const anchor = (event.target as HTMLElement | null)?.closest?.("a");
  if (anchor?.getAttribute("href") === "#") event.preventDefault();
}

const lineCount = computed(() => (source.value ? source.value.split("\n").length : 0));
const collapsible = computed(() => lineCount.value > 5);
const highlighted = computed(() => {
  if (!displayedSource.value) return "";
  return highlightCode(displayedSource.value)
    .split("\n")
    .map((line) => `<span class="line">${line || " "}</span>`)
    .join("");
});

watch(
  () => props.name,
  (name) => {
    const key = Object.keys(modules).find((item) => item.endsWith(`/${name}.vue`));
    Comp.value = key ? defineAsyncComponent(modules[key] as () => Promise<{ default: Component }>) : null;
    const catalog = demoControlCatalog[controlCatalogName(name)];
    controlValues.value = catalog ? getInitialControlValues(catalog) : {};
  },
  { immediate: true },
);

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
  if (!displayedSource.value) return;
  if (!(await copyText(displayedSource.value))) return;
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
      <div
        class="hero-demo__preview"
        :data-controls-open="controls && controlsOpen ? 'true' : undefined"
        @click.capture="blockPlaceholderHash"
      >
        <template v-if="controls">
          <div class="docs-demo-stage">
            <div class="docs-demo-stage__demo">
              <component :is="Comp" v-if="Comp" v-bind="changedProps" />
              <p v-else class="hero-demo__missing">Missing demo: {{ name }}</p>
            </div>
            <DemoControlsPanel
              class="docs-demo-stage__panel"
              :controls="controls"
              :values="controlValues"
              :is-open="controlsOpen"
              :is-dirty="controlsDirty"
              :is-zh="isZh"
              :id="controlsId"
              @change="setControl"
              @reset="resetControls"
            />
          </div>
          <button
            type="button"
            class="docs-demo-controls-toggle"
            :aria-controls="controlsId"
            :aria-expanded="controlsOpen"
            :aria-label="controlsOpen ? controlsCopy.controlsHide : controlsCopy.controlsShow"
            :data-open="controlsOpen || undefined"
            @click="controlsOpen = !controlsOpen"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h10M4 17h16"/><circle cx="18" cy="12" r="2"/></svg>
          </button>
        </template>
        <template v-else>
          <component :is="Comp" v-if="Comp" />
          <p v-else class="hero-demo__missing">Missing demo: {{ name }}</p>
        </template>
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

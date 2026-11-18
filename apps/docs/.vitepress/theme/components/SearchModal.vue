<script setup lang="ts">
import { computed, onMounted, ref, shallowRef, watch } from "vue";
import { useRouter, useData, withBase } from "vitepress";
import localSearchIndex from "@localSearchIndex";
import MiniSearch from "minisearch";
import { chromeCopy } from "../chrome/chrome-copy";
import { askQuery, externalAskHref, pageUrl } from "../chrome/prompts";

defineEmits<{ close: [] }>();
const router = useRouter();
const { localeIndex, lang } = useData();
const isZh = computed(() => lang.value.startsWith("zh"));
const copy = computed(() => chromeCopy(isZh.value));
const q = ref("");
const loading = ref(true);
const input = ref<HTMLInputElement | null>(null);
const index = shallowRef<ReturnType<typeof MiniSearch.loadJSON> | null>(null);
const results = ref<SearchRow[]>([]);
const filter = ref<Filter>("all");
const active = ref(0);
const nativeNote = ref(false);

type Filter = "all" | "components" | "guides" | "pro";
type Group = "components" | "guides" | "suggested" | "pro";

interface SearchRow {
  id: string;
  href: string;
  title: string;
  path: string;
  group: Group;
  external?: boolean;
  note?: string;
}

const filters: Filter[] = ["all", "components", "guides", "pro"];

const suggested = computed<SearchRow[]>(() => {
  const prefix = isZh.value ? "/zh" : "";
  const items: Array<[string, string, Group]> = isZh.value
    ? [
        ["/zh/vue/getting-started/quick-start", "快速开始", "guides"],
        ["/zh/vue/", "介绍", "guides"],
        ["/zh/vue/getting-started/theming", "主题", "guides"],
        ["/zh/vue/components/button", "Button", "components"],
        ["/zh/vue/components/text-field", "TextField", "components"],
      ]
    : [
        ["/vue/getting-started/quick-start", "Quick Start", "guides"],
        ["/vue/", "Introduction", "guides"],
        ["/vue/getting-started/theming", "Theming", "guides"],
        ["/vue/components/button", "Button", "components"],
        ["/vue/components/text-field", "TextField", "components"],
      ];
  return items
    .filter(([, , group]) => filter.value === "all" || filter.value === group)
    .map(([href, title, group]) => ({
      id: href,
      href: withBase(href),
      title,
      path: prefix ? "中文" : "Vue",
      group,
    }));
});

const proRow = computed<SearchRow>(() => ({
  id: "pro",
  href: isZh.value ? "https://heroui.com/cn/docs/react/components" : "https://heroui.com/docs/react/components",
  title: copy.value.proSearchTitle,
  path: "heroui.com",
  group: "pro",
  external: true,
  note: copy.value.proSearchBody,
}));

function kindOf(path: string): Group {
  return path.includes("/components/") ? "components" : "guides";
}

async function buildIndex(source: typeof localSearchIndex = localSearchIndex) {
  const payload = (await source[localeIndex.value]?.())?.default;
  index.value = payload
    ? MiniSearch.loadJSON(payload, {
        fields: ["title", "titles", "text"],
        storeFields: ["title", "titles"],
        searchOptions: {
          fuzzy: 0.2,
          prefix: true,
          boost: { title: 4, text: 2, titles: 1 },
        },
      })
    : null;
}

onMounted(async () => {
  input.value?.focus();
  try {
    await buildIndex();
  } catch {
    /* index is optional in tests */
  }
  loading.value = false;
});

if (import.meta.hot) {
  import.meta.hot.accept("/@localSearchIndex", async (mod: { default?: typeof localSearchIndex }) => {
    if (mod?.default) await buildIndex(mod.default);
  });
}

function search() {
  const term = q.value.trim().toLowerCase();
  active.value = 0;
  if (filter.value === "pro") {
    results.value = [proRow.value];
    return;
  }
  if (!term || !index.value) {
    results.value = suggested.value;
    return;
  }
  const grouped: Record<"components" | "guides", SearchRow[]> = { components: [], guides: [] };
  for (const hit of index.value.search(term)) {
    const id = String(hit.id ?? "");
    const [path, anchor] = id.split("#");
    const group = kindOf(path);
    if (filter.value !== "all" && filter.value !== group) continue;
    if (grouped[group].length >= (filter.value === "all" ? 6 : 20)) continue;
    grouped[group].push({
      id: path,
      href: anchor ? `${path}#${anchor}` : path,
      title: hit.title ?? path,
      path: Array.isArray(hit.titles) ? hit.titles.join(" › ") : "",
      group,
    });
  }
  results.value = [...grouped.components, ...grouped.guides];
}

watch([q, index, filter, suggested], () => search(), { immediate: true });

const rows = computed(() => results.value);

function headingFor(index: number): string | null {
  const row = rows.value[index];
  if (!row) return null;
  if (index > 0 && rows.value[index - 1]?.group === row.group) return null;
  return copy.value.groups[row.group];
}

function go(row: SearchRow) {
  if (row.external) {
    window.open(row.href, "_blank", "noopener");
    return;
  }
  router.go(row.href);
}

function onKey(event: KeyboardEvent) {
  if (event.key === "ArrowDown") {
    event.preventDefault();
    active.value = Math.min(rows.value.length - 1, active.value + 1);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    active.value = Math.max(0, active.value - 1);
  } else if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
    event.preventDefault();
    const question = askQuery(q.value.trim() || copy.value.askAi, pageUrl(), isZh.value);
    window.open(externalAskHref("chatgpt", question), "_blank", "noopener");
  } else if (event.key === "Enter") {
    const row = rows.value[active.value];
    if (!row) return;
    event.preventDefault();
    go(row);
  }
}
</script>

<template>
  <div class="search-overlay" @click.self="$emit('close')">
    <div class="search-modal" role="dialog" aria-modal="true" :aria-label="copy.searchPlaceholder">
      <div class="search-modal__input-wrap">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
        <input
          ref="input"
          v-model="q"
          class="search-modal__input"
          :placeholder="copy.searchPlaceholder"
          @keydown.esc="$emit('close')"
          @keydown="onKey"
        />
        <button class="search-esc" type="button" @click="$emit('close')">esc</button>
      </div>
      <div class="search-filters" role="tablist" :aria-label="copy.filters.all">
        <button
          v-for="item in filters"
          :key="item"
          type="button"
          role="tab"
          :aria-selected="filter === item"
          :class="{ 'is-selected': filter === item }"
          @click="filter = item"
        >{{ copy.filters[item] }}</button>
      </div>
      <div class="search-modal__body">
        <div v-if="loading" class="search-modal__hint">{{ copy.searchLoading }}</div>
        <div v-else-if="!rows.length" class="search-modal__hint">{{ q ? copy.searchEmpty : copy.searchHint }}</div>
        <template v-for="(row, index) in rows" :key="row.id">
          <div v-if="headingFor(index)" class="search-group">{{ headingFor(index) }}</div>
          <a
            class="search-result"
            :class="{ 'is-active': index === active }"
            :href="row.href"
            :target="row.external ? '_blank' : undefined"
            :rel="row.external ? 'noreferrer' : undefined"
            @click.prevent="go(row); if (!row.external) $emit('close')"
            @mouseenter="active = index"
          >
            <div class="search-result__title">{{ row.title }}</div>
            <div class="search-result__path">{{ row.note || row.path }}</div>
          </a>
        </template>
        <p v-if="nativeNote" class="search-native-note">{{ copy.nativeBody }} <a :href="isZh ? 'https://heroui.com/cn/docs/native/getting-started' : 'https://heroui.com/docs/native/getting-started'" target="_blank" rel="noreferrer">{{ copy.nativeLink }}</a></p>
      </div>
      <div class="search-modal__footer">
        <span><kbd>↑</kbd><kbd>↓</kbd> {{ copy.searchNavigate }}</span>
        <span><kbd>↵</kbd> {{ copy.searchOpen }}</span>
        <span><kbd>⌘</kbd><kbd>↵</kbd> {{ copy.searchAsk }}</span>
        <button type="button" class="search-modal__surface" @click="nativeNote = !nativeNote">Vue · {{ copy.web }}</button>
      </div>
    </div>
  </div>
</template>

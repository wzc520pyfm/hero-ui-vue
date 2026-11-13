<script setup lang="ts">
import { computed, onMounted, ref, shallowRef, watch } from "vue";
import { useRouter, useData } from "vitepress";
import localSearchIndex from "@localSearchIndex";
import MiniSearch from "minisearch";

defineEmits<{ close: [] }>();
const router = useRouter();
const { localeIndex, lang } = useData();
const isZh = computed(() => lang.value.startsWith("zh"));
const q = ref("");
const loading = ref(true);
const input = ref<HTMLInputElement | null>(null);
const index = shallowRef<ReturnType<typeof MiniSearch.loadJSON> | null>(null);
const results = ref<any[]>([]);

async function buildIndex(source: typeof localSearchIndex = localSearchIndex) {
  const payload = (await source[localeIndex.value]?.())?.default;
  index.value = payload ? MiniSearch.loadJSON(payload, {
    fields: ["title", "titles", "text"],
    storeFields: ["title", "titles"],
    searchOptions: {
      fuzzy: 0.2,
      prefix: true,
      boost: { title: 4, text: 2, titles: 1 },
    },
  }) : null;
}

onMounted(async () => {
  input.value?.focus();
  try {
    await buildIndex();
  } catch {}
  loading.value = false;
});

// HMR: re-index when the generated local search index changes
if (import.meta.hot) {
  import.meta.hot.accept("/@localSearchIndex", async (m: any) => {
    if (m?.default) await buildIndex(m.default);
  });
}

// Run a search against the loaded MiniSearch index.
// Hit ids are VitePress page paths that already include the site base
// (e.g. "/docs/vue/components/button"), optionally with a "#anchor".
function search() {
  const term = q.value.trim().toLowerCase();
  if (!term || !index.value) { results.value = []; return; }
  const out: any[] = [];
  for (const hit of index.value.search(term)) {
    const id = String(hit.id ?? "");
    const [path, anchor] = id.split("#");
    out.push({
      id: path,
      href: anchor ? `${path}#${anchor}` : path,
      title: hit.title ?? path,
      titles: Array.isArray(hit.titles) ? hit.titles : [],
    });
    if (out.length >= 12) break;
  }
  results.value = out;
}

// re-run search when the query changes or the index finishes loading
watch([q, index], () => search());

function go(href: string) { router.go(href); }
</script>

<template>
  <div class="search-overlay" @click.self="$emit('close')">
    <div class="search-modal">
      <div class="search-modal__input-wrap">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
        <input ref="input" v-model="q" class="search-modal__input" :placeholder="isZh ? '搜索文档…' : 'Search documentation...'" @keydown.esc="$emit('close')" />
        <button class="search-esc" type="button" @click="$emit('close')">Esc</button>
      </div>
      <div class="search-modal__body">
        <div v-if="loading" class="search-modal__hint">{{ isZh ? "正在加载搜索索引…" : "Loading search index…" }}</div>
        <div v-else-if="!q" class="search-modal__hint">{{ isZh ? "搜索页面和标题。" : "Search pages and headings." }}</div>
        <div v-else-if="!results.length" class="search-modal__hint">{{ isZh ? `没有找到“${q}”的结果` : `No results for "${q}"` }}</div>
        <a v-for="r in results" :key="r.id" class="search-result" :href="r.href" @click.prevent="go(r.href); $emit('close')">
          <div class="search-result__title">{{ r.title }}</div>
          <div v-if="r.titles && r.titles.length" class="search-result__path">{{ r.titles.join(' › ') }}</div>
        </a>
      </div>
    </div>
  </div>
</template>

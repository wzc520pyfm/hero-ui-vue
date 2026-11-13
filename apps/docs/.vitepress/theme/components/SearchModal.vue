<script setup lang="ts">
import { onMounted, ref, shallowRef, watch } from "vue";
import { useRouter, withBase } from "vitepress";

defineEmits<{ close: [] }>();
const router = useRouter();
const q = ref("");
const loading = ref(true);
const input = ref<HTMLInputElement | null>(null);
const indexData = shallowRef<Record<string, any>>({});
const results = ref<any[]>([]);

onMounted(async () => {
  input.value?.focus();
  try {
    const res = await fetch(withBase("hashmap.json"));
    if (res.ok) indexData.value = await res.json();
  } catch {}
  loading.value = false;
});

watch(q, (val) => {
  const term = val.trim().toLowerCase();
  if (!term) { results.value = []; return; }
  const out: any[] = [];
  for (const [id, doc] of Object.entries(indexData.value)) {
    const d: any = doc || {};
    const hay = [d.title, ...(d.titles || []), d.text || ""].join(" ").toLowerCase();
    if (hay.includes(term)) {
      const href = withBase("/" + id.replace(/\.md$/, "").replace(/\/index$/, "/"));
      out.push({ id, href, title: d.title || id, titles: d.titles || [] });
    }
    if (out.length >= 12) break;
  }
  results.value = out;
});

function go(href: string) { router.go(href); }
</script>

<template>
  <div class="search-overlay" @click.self="$emit('close')">
    <div class="search-modal">
      <div class="search-modal__input-wrap">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
        <input ref="input" v-model="q" class="search-modal__input" placeholder="Search documentation..." @keydown.esc="$emit('close')" />
        <button class="search-esc" type="button" @click="$emit('close')">Esc</button>
      </div>
      <div class="search-modal__body">
        <div v-if="loading" class="search-modal__hint">Loading search index…</div>
        <div v-else-if="!q" class="search-modal__hint">Search pages and headings.</div>
        <div v-else-if="!results.length" class="search-modal__hint">No results for "{{ q }}"</div>
        <a v-for="r in results" :key="r.id" class="search-result" :href="r.href" @click.prevent="go(r.href); $emit('close')">
          <div class="search-result__title">{{ r.title }}</div>
          <div v-if="r.titles && r.titles.length" class="search-result__path">{{ r.titles.join(' › ') }}</div>
        </a>
      </div>
    </div>
  </div>
</template>

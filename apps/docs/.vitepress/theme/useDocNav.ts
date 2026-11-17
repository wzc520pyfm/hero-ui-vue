import { computed } from "vue";
import { useData, useRoute, withBase } from "vitepress";

export interface SidebarLeaf {
  text: string;
  link: string;
}

function normalize(path: string): string {
  const cleaned = path
    .replace(/\/index\.html$/, "/")
    .replace(/\.html$/, "")
    .replace(/\/+$/, "");
  return cleaned || "/";
}

function flatten(items: any[]): SidebarLeaf[] {
  const out: SidebarLeaf[] = [];
  for (const item of items ?? []) {
    if (Array.isArray(item.items) && item.items.length) out.push(...flatten(item.items));
    else if (item.link) out.push({ text: item.text, link: item.link });
  }
  return out;
}

/** Previous and next pages in the locale sidebar order. */
export function useDocNav() {
  const { theme, lang } = useData();
  const route = useRoute();

  const leaves = computed<SidebarLeaf[]>(() => flatten((theme.value.sidebar as any[]) || []));

  const index = computed(() => {
    const current = normalize(route.path);
    return leaves.value.findIndex((leaf) => current === normalize(withBase(leaf.link)));
  });

  const prev = computed(() => (index.value > 0 ? leaves.value[index.value - 1] : null));
  const next = computed(() =>
    index.value >= 0 && index.value < leaves.value.length - 1
      ? leaves.value[index.value + 1]
      : null,
  );

  const isZh = computed(() => lang.value.startsWith("zh"));
  const labels = computed(() => {
    const docFooter = (theme.value as { docFooter?: { prev?: string; next?: string } }).docFooter;
    return {
      prev: docFooter?.prev ?? "Previous",
      next: docFooter?.next ?? "Next",
    };
  });

  return { prev, next, isZh, labels };
}

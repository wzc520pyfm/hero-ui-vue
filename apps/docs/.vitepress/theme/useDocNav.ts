import { computed } from "vue";
import { useData, useRoute, withBase } from "vitepress";

export interface SidebarLeaf {
  text: string;
  link: string;
  /** Destination sidebar section, present only when the link leaves the current section. */
  section?: string;
}

interface FlatSidebarLeaf {
  text: string;
  link: string;
  section?: string;
  sectionId: number;
}

const EXTERNAL_URL = /^[a-z][a-z\d+.-]*:/i;

function normalize(path: string): string {
  const cleaned = path
    .replace(/\/index\.html$/, "/")
    .replace(/\.html$/, "")
    .replace(/\/+$/, "");
  return cleaned || "/";
}

/**
 * Flattens the VitePress sidebar in reading order, tagging each page with the
 * group (section) it sits under. Mirrors official 3.2.9 `toSectionedPages`:
 * off-site links and duplicates are skipped, and each group starts a section.
 */
function flatten(items: any[]): FlatSidebarLeaf[] {
  const out: FlatSidebarLeaf[] = [];
  const seen = new Set<string>();
  let lastId = 0;

  const add = (text: string, link: string, section: string | undefined, sectionId: number) => {
    if (typeof link !== "string" || EXTERNAL_URL.test(link) || seen.has(link)) return;
    seen.add(link);
    out.push({ text, link, section: section || undefined, sectionId });
  };

  const walk = (nodes: any[], currentSection: string | undefined, currentSectionId: number) => {
    let section = currentSection;
    let sectionId = currentSectionId;

    for (const node of nodes ?? []) {
      if (!node) continue;
      if (Array.isArray(node.items) && node.items.length) {
        sectionId = ++lastId;
        if (node.text) section = node.text;
        if (node.link) add(node.text, node.link, section, sectionId);
        walk(node.items, section, sectionId);
      } else if (node.link) {
        add(node.text, node.link, section, sectionId);
      }
    }
  };

  walk(items, undefined, 0);
  return out;
}

/** Accessible name for a previous/next link: "Next Page: Buttons: Button". */
export function docNavLabel(label: string, item: { text: string; section?: string }): string {
  return item.section ? `${label}: ${item.section}: ${item.text}` : `${label}: ${item.text}`;
}

/** Previous and next pages in the locale sidebar order, across sections. */
export function useDocNav() {
  const { theme, lang } = useData();
  const route = useRoute();

  const leaves = computed<FlatSidebarLeaf[]>(() => flatten((theme.value.sidebar as any[]) || []));

  const index = computed(() => {
    const current = normalize(route.path);
    return leaves.value.findIndex((leaf) => current === normalize(withBase(leaf.link)));
  });

  const current = computed(() => (index.value >= 0 ? leaves.value[index.value] : null));

  function toNeighbour(leaf: FlatSidebarLeaf | undefined): SidebarLeaf | null {
    if (!leaf) return null;
    const here = current.value;
    const sameSection =
      !here ||
      leaf.sectionId === here.sectionId ||
      (typeof leaf.section === "string" && leaf.section === here.section);
    if (sameSection || !leaf.section) return { text: leaf.text, link: leaf.link };
    return { text: leaf.text, link: leaf.link, section: leaf.section };
  }

  const prev = computed(() =>
    index.value > 0 ? toNeighbour(leaves.value[index.value - 1]) : null,
  );
  const next = computed(() =>
    index.value >= 0 && index.value < leaves.value.length - 1
      ? toNeighbour(leaves.value[index.value + 1])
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

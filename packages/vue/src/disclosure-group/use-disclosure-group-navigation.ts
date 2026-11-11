import { computed, toValue, type MaybeRefOrGetter } from "vue";
import type { DisclosureKey } from "../disclosure/expanded-keys";

const EMPTY_ITEM_IDS: string[] = [];

export interface UseDisclosureGroupNavigationProps {
  expandedKeys: MaybeRefOrGetter<Set<DisclosureKey>>;
  itemIds: MaybeRefOrGetter<string[]>;
  onExpandedChange: (keys: Set<DisclosureKey>) => void;
  allowsMultipleExpanded?: MaybeRefOrGetter<boolean | undefined>;
}

export function useDisclosureGroupNavigation(options: UseDisclosureGroupNavigationProps) {
  const itemIds = computed(() => toValue(options.itemIds) ?? EMPTY_ITEM_IDS);
  const expandedKeys = computed(() => toValue(options.expandedKeys) ?? new Set<DisclosureKey>());
  const allowsMultipleExpanded = computed(() => Boolean(toValue(options.allowsMultipleExpanded)));

  const currentIndex = computed(() => {
    const ids = itemIds.value;
    const expandedItems = ids.filter((id) => expandedKeys.value.has(id));
    const currentItem = expandedItems.length > 0 ? expandedItems[0] : ids[0];
    if (!currentItem) return -1;
    return ids.indexOf(currentItem);
  });

  function onPrevious() {
    const index = currentIndex.value;
    if (index <= 0) return;
    const prevItem = itemIds.value[index - 1];
    if (!prevItem) return;
    if (allowsMultipleExpanded.value) {
      const next = new Set(expandedKeys.value);
      next.add(prevItem);
      options.onExpandedChange(next);
    } else {
      options.onExpandedChange(new Set([prevItem]));
    }
  }

  function onNext() {
    const ids = itemIds.value;
    const index = currentIndex.value;
    if (index >= ids.length - 1) return;
    const nextItem = ids[index + 1];
    if (!nextItem) return;
    if (allowsMultipleExpanded.value) {
      const next = new Set(expandedKeys.value);
      next.add(nextItem);
      options.onExpandedChange(next);
    } else {
      options.onExpandedChange(new Set([nextItem]));
    }
  }

  const isPrevDisabled = computed(() => currentIndex.value <= 0);
  const isNextDisabled = computed(() => currentIndex.value >= itemIds.value.length - 1);

  return {
    currentIndex,
    isPrevDisabled,
    isNextDisabled,
    onPrevious,
    onNext,
  };
}

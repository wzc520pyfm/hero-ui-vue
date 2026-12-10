import type { ComputedRef, InjectionKey, Ref } from "vue";
import type { tabsVariants } from "@heroui/styles";

export type TabsKey = string | number;
export type TabsSlots = ReturnType<typeof tabsVariants>;
export type TabsOrientation = "horizontal" | "vertical";

/**
 * Snapshot of the previously selected `Tabs.Indicator` taken right before it is
 * removed, so the newly selected indicator can animate from it (shared element
 * / FLIP, matching React Aria `SelectionIndicator`).
 */
export type TabsIndicatorSnapshot = {
  rect: DOMRect;
  /** `[property, computedValue]` for each property in `transition-property`. */
  style: [property: string, value: string][];
};

/** Plain mutable holder (not a Vue ref) so writing it never triggers a render. */
export type TabsIndicatorSnapshotHolder = {
  current: TabsIndicatorSnapshot | null;
};

export type TabsContext = {
  slots: ComputedRef<TabsSlots>;
  orientation: ComputedRef<TabsOrientation>;
  selectedKey: ComputedRef<TabsKey | undefined>;
  isIndicatorReady: Ref<boolean>;
  /** Per Tabs root: snapshot of the indicator that is being replaced. */
  indicatorSnapshot: TabsIndicatorSnapshotHolder;
  select: (key: TabsKey) => void;
  registerTab: (key: TabsKey) => void;
  unregisterTab: (key: TabsKey) => void;
  registerTabEl: (key: TabsKey, el: HTMLElement | null) => void;
  enabledKeys: () => TabsKey[];
  tabIds: Ref<TabsKey[]>;
  triggerId: (key: TabsKey) => string;
  panelId: (key: TabsKey) => string;
};

export type TabsListContainerContext = {
  className: ComputedRef<string | undefined>;
  attrs: ComputedRef<Record<string, unknown>>;
};

export const tabsContextKey: InjectionKey<TabsContext> = Symbol("hero-ui-vue-tabs");
export const tabsListContainerContextKey: InjectionKey<TabsListContainerContext> = Symbol(
  "hero-ui-vue-tabs-list-container",
);

export type TabsTabContext = {
  isSelected: ComputedRef<boolean>;
};

export const tabsTabContextKey: InjectionKey<TabsTabContext> = Symbol("hero-ui-vue-tabs-tab");

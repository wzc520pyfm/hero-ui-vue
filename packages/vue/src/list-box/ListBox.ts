import {
  computed,
  defineComponent,
  h,
  inject,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  useAttrs,
  watch,
  type PropType,
} from "vue";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
} from "@hero-ui-vue/behavior";
import {
  listboxItemVariants,
  listboxSectionVariants,
  listboxVariants,
  type ListBoxVariants,
} from "@heroui/styles";
import { listBoxHostContextKey, listFilterContextKey } from "../selection/host";
import { normalizeClass, omitClass } from "../utils/class-name";
import {
  isKeySelected,
  normalizeSelection,
  textFromChildren,
  toKeySet,
  type Key,
  type Selection,
  type SelectionMode,
} from "../selection/keys";
import {
  listBoxContextKey,
  listBoxItemContextKey,
  type ListBoxItemRecord,
  type ListBoxItemVariant,
  type ListBoxVariant,
} from "./context";

export type { ListBoxVariants, ListBoxVariant, ListBoxItemVariant, Key, Selection, SelectionMode };

const CHECKMARK = {
  "aria-hidden": "true",
  "data-slot": "list-box-item-indicator--checkmark",
  fill: "none",
  role: "presentation",
  stroke: "currentColor",
  "stroke-dasharray": 22,
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": 2,
  viewBox: "0 0 17 18",
};

function flattenKeys(value: Selection | Iterable<Key> | undefined): Selection | undefined {
  if (value == null) return undefined;
  return normalizeSelection(value);
}

export const ListBoxRoot = defineComponent({
  name: "HeroListBox",
  inheritAttrs: false,
  props: {
    selectionMode: { type: String as PropType<SelectionMode>, default: "single" },
    selectedKeys: { type: [String, Object, Array] as PropType<Selection | Iterable<Key>>, default: undefined },
    defaultSelectedKeys: { type: [String, Object, Array] as PropType<Selection | Iterable<Key>>, default: undefined },
    disabledKeys: { type: Object as PropType<Iterable<Key>>, default: undefined },
    variant: { type: String as PropType<ListBoxVariant>, default: "default" },
    items: { type: Array as PropType<readonly unknown[] | undefined>, default: undefined },
    renderEmptyState: { type: Function as PropType<(() => unknown) | undefined>, default: undefined },
    "aria-label": { type: String, default: undefined },
    "aria-labelledby": { type: String, default: undefined },
  },
  emits: {
    "update:selectedKeys": (_value: Selection) => true,
    "selection-change": (_value: Selection) => true,
    selectionChange: (_value: Selection) => true,
    action: (_key: Key) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const host = inject(listBoxHostContextKey, null);
    const filter = inject(listFilterContextKey, null);
    const items: ListBoxItemRecord[] = [];
    const internal = ref<Selection>(
      flattenKeys(props.defaultSelectedKeys) ?? new Set(),
    );
    const selectedKeys = computed<Selection>({
      get() {
        if (props.selectedKeys !== undefined) return flattenKeys(props.selectedKeys) ?? new Set();
        if (host) return host.selectedKeys.value;
        return internal.value;
      },
      set(value) {
        if (props.selectedKeys === undefined && !host) internal.value = value;
        host?.setSelectedKeys(value);
        emit("update:selectedKeys", value);
        emit("selection-change", value);
        emit("selectionChange", value);
      },
    });
    const focusedKey = ref<Key | null>(null);
    const isFocusVisible = ref(false);
    let typeahead = "";
    let typeaheadTimer: ReturnType<typeof setTimeout> | undefined;

    const disabledKeys = computed(() =>
      host ? host.disabledKeys.value : toKeySet(props.disabledKeys),
    );
    const selectionMode = computed(() =>
      host ? host.selectionMode.value : props.selectionMode,
    );

    const emitSelection = (next: Selection) => {
      selectedKeys.value = next;
    };

    const ctx = {
      selectionMode,
      selectedKeys,
      disabledKeys,
      focusedKey,
      isFocusVisible,
      variant: computed(() => props.variant),
      isSelected: (key: Key) => isKeySelected(selectedKeys.value, key, items.map((item) => item.key)),
      isItemDisabled: (key: Key) => disabledKeys.value.has(key),
      select(key: Key) {
        if (ctx.isItemDisabled(key) || selectionMode.value === "none") return;
        if (selectionMode.value === "single") {
          emitSelection(new Set([key]));
          host?.onItemChosen(key);
          return;
        }
        emitSelection(
          (selectedKeys.value === "all"
            ? toggleFromAll(key)
            : (() => {
                const next = new Set(selectedKeys.value as Set<Key>);
                if (next.has(key)) next.delete(key);
                else next.add(key);
                return next;
              })()),
        );
      },
      action(key: Key) {
        if (ctx.isItemDisabled(key)) return;
        emit("action", key);
      },
      focusItem(key: Key) {
        focusedKey.value = key;
        const item = items.find((entry) => entry.key === key);
        item?.el?.focus();
      },
      registerItem(item: ListBoxItemRecord) {
        items.push(item);
        return () => {
          const index = items.indexOf(item);
          if (index >= 0) items.splice(index, 1);
        };
      },
      items: () => items,
    };

    function toggleFromAll(key: Key): Selection {
      const next = new Set(items.map((item) => item.key).filter((item) => item !== key));
      return next;
    }

    function enabledItems() {
      return items.filter((item) => {
        if (ctx.isItemDisabled(item.key)) return false;
        if (filter && !filter.isVisible(item.textValue, item.key)) return false;
        return true;
      });
    }

    function moveFocus(delta: number, toEnd = false) {
      const enabled = enabledItems();
      if (enabled.length === 0) return;
      if (toEnd) {
        ctx.focusItem(delta < 0 ? enabled[0].key : enabled[enabled.length - 1].key);
        return;
      }
      const current = enabled.findIndex((item) => item.key === focusedKey.value);
      const nextIndex = current < 0 ? 0 : (current + delta + enabled.length) % enabled.length;
      ctx.focusItem(enabled[nextIndex].key);
    }

    function onTypeahead(character: string) {
      typeahead += character.toLowerCase();
      clearTimeout(typeaheadTimer);
      typeaheadTimer = setTimeout(() => {
        typeahead = "";
      }, 500);
      const enabled = enabledItems();
      const current = enabled.findIndex((item) => item.key === focusedKey.value);
      const ordered = [...enabled.slice(current + 1), ...enabled.slice(0, current + 1)];
      const match = ordered.find((item) => item.textValue.toLowerCase().startsWith(typeahead));
      if (match) ctx.focusItem(match.key);
    }

    function onKeydown(event: KeyboardEvent) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        moveFocus(1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        moveFocus(-1);
      } else if (event.key === "Home") {
        event.preventDefault();
        moveFocus(-1, true);
      } else if (event.key === "End") {
        event.preventDefault();
        moveFocus(1, true);
      } else if (event.key === "Enter" || event.key === " ") {
        if (focusedKey.value != null) {
          event.preventDefault();
          ctx.select(focusedKey.value);
          ctx.action(focusedKey.value);
        }
      } else if (
        event.key === "a" &&
        (event.metaKey || event.ctrlKey) &&
        selectionMode.value === "multiple"
      ) {
        event.preventDefault();
        emitSelection("all");
      } else if (event.key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
        onTypeahead(event.key);
      }
    }

    provide(listBoxContextKey, ctx);

    return () => {
      const children =
        props.items !== undefined
          ? props.items.map((item, index) => slots.default?.({ item, index }))
          : slots.default?.();
      const empty =
        slots.empty || props.renderEmptyState
          ? h(ListBoxEmpty, () => slots.empty?.() ?? props.renderEmptyState?.())
          : null;
      return h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: listboxVariants({
            variant: props.variant,
            class: normalizeClass(attrs.class),
          }),
          "data-slot": "list-box",
          role: "listbox",
          tabindex: focusedKey.value == null ? 0 : -1,
          "aria-label": props["aria-label"] ?? (attrs["aria-label"] as string | undefined),
          "aria-labelledby":
            props["aria-labelledby"] ?? (attrs["aria-labelledby"] as string | undefined),
          id: host?.listId,
          "aria-multiselectable": selectionMode.value === "multiple" ? "true" : undefined,
          onKeydown,
          onFocusin: (event: FocusEvent) => {
            isFocusVisible.value = (event.target as HTMLElement).matches?.(":focus-visible") ?? false;
            if (focusedKey.value == null) {
              const first = enabledItems()[0];
              if (first) focusedKey.value = first.key;
            }
          },
        },
        [children, empty],
      );
    };
  },
});

export const ListBoxItem = defineComponent({
  name: "HeroListBoxItem",
  inheritAttrs: false,
  props: {
    id: { type: [String, Number] as PropType<Key>, default: undefined },
    textValue: { type: String, default: undefined },
    isDisabled: { type: Boolean, default: false },
    variant: { type: String as PropType<ListBoxItemVariant>, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const list = inject(listBoxContextKey, null);
    const autoId = `list-box-item-${Math.random().toString(36).slice(2, 9)}`;
    const key = computed(() => props.id ?? autoId);
    const el = ref<HTMLElement | null>(null);
    const extractedText = ref(props.textValue ?? String(key.value));
    const textValue = computed(() => props.textValue ?? extractedText.value);
    const isDisabled = computed(
      () => props.isDisabled || Boolean(list?.isItemDisabled(key.value)),
    );
    const isSelected = computed(() => Boolean(list?.isSelected(key.value)));
    const isFocused = computed(() => list?.focusedKey.value === key.value);

    const record: ListBoxItemRecord = {
      key: key.value,
      get textValue() {
        return textValue.value;
      },
      get disabled() {
        return isDisabled.value;
      },
      get el() {
        return el.value;
      },
    };
    const host = inject(listBoxHostContextKey, null);
    const filter = inject(listFilterContextKey, null);
    const unregister = list?.registerItem(record);
    onBeforeUnmount(() => unregister?.());
    if (host) host.rememberItem({ key: key.value, textValue: textValue.value });

    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: () => {
        list?.focusItem(key.value);
        list?.select(key.value);
        list?.action(key.value);
      },
    });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused: isDomFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });

    provide(listBoxItemContextKey, {
      isSelected,
      isFocused,
      isDisabled,
      isPressed,
      renderProps: () => ({
        isSelected: isSelected.value,
        isFocused: isFocused.value,
        isDisabled: isDisabled.value,
        isPressed: isPressed.value,
      }),
    });

    return () => {
      record.key = key.value;
      if (props.textValue == null) {
        const extracted = textFromChildren(slots.default?.());
        if (extracted) extractedText.value = extracted;
      }
      host?.rememberItem({ key: key.value, textValue: textValue.value });
      const isFilteredOut = Boolean(
        filter && !filter.isVisible(textValue.value, key.value),
      );
      const slotsMap = listboxItemVariants({
        variant: props.variant ?? list?.variant.value ?? "default",
      });
      const renderProps = {
        isSelected: isSelected.value,
        isFocused: isFocused.value,
        isDisabled: isDisabled.value,
        isPressed: isPressed.value,
      };
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...pressProps,
          ...hoverProps,
          ...focusProps,
          as: "div",
          ref: (node: unknown) => {
            el.value = (node as { $el?: HTMLElement })?.$el ?? (node as HTMLElement) ?? null;
          },
          role: "option",
          tabindex: isFilteredOut ? -1 : isFocused.value ? 0 : -1,
          id: String(key.value),
          hidden: isFilteredOut || undefined,
          "aria-hidden": isFilteredOut ? "true" : undefined,
          style: isFilteredOut ? "display: none" : undefined,
          class: slotsMap.item({ class: normalizeClass(attrs.class) }),
          "aria-selected": isSelected.value,
          "aria-disabled": isDisabled.value || undefined,
          ...toHeroDataAttrs({
            slot: "list-box-item",
            selected: isSelected.value,
            disabled: isDisabled.value,
            focused: isFocused.value || isDomFocused.value,
            pressed: isPressed.value,
            hovered: isHovered.value,
            focusVisible: isFocusVisible.value || (isFocused.value && list?.isFocusVisible.value),
          }),
          onFocus: () => list?.focusItem(key.value),
        },
        () => slots.default?.(renderProps) ?? slots.default?.(),
      );
    };
  },
});

export const ListBoxItemIndicator = defineComponent({
  name: "HeroListBoxItemIndicator",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const item = inject(listBoxItemContextKey, null);
    return () => {
      const isSelected = item?.isSelected.value ?? false;
      const content =
        slots.default?.(item?.renderProps() ?? { isSelected, isFocused: false, isDisabled: false, isPressed: false }) ??
        slots.default?.() ??
        h(
          "svg",
          { ...CHECKMARK, "stroke-dashoffset": isSelected ? 44 : 66 },
          h("polyline", { points: "1 9 7 14 15 4" }),
        );
      return h(
        "span",
        {
          ...omitClass(attrs as Record<string, unknown>),
          "aria-hidden": "true",
          class: listboxItemVariants().indicator({ class: normalizeClass(attrs.class) }),
          "data-slot": "list-box-item-indicator",
          "data-visible": isSelected || undefined,
        },
        content,
      );
    };
  },
});

export const ListBoxSection = defineComponent({
  name: "HeroListBoxSection",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: listboxSectionVariants({ class: normalizeClass(attrs.class) }),
          role: "group",
        },
        slots.default?.(),
      );
  },
});

const ListBoxEmpty = defineComponent({
  name: "HeroListBoxEmpty",
  setup(_props, { slots }) {
    const list = inject(listBoxContextKey, null);
    const filter = inject(listFilterContextKey, null);
    return () => {
      const records = list?.items() ?? [];
      const visible = records.filter(
        (item) => !filter || filter.isVisible(item.textValue, item.key),
      );
      if (visible.length > 0) return null;
      return slots.default?.();
    };
  },
});

/** Vue stand-in for React Aria `Collection`. The default slot receives `{ item, index }`. */
export const ListBoxCollection = defineComponent({
  name: "HeroListBoxCollection",
  inheritAttrs: false,
  props: {
    items: { type: Array as PropType<readonly unknown[]>, default: () => [] },
  },
  setup(props, { slots }) {
    return () =>
      (props.items ?? []).map((item, index) => slots.default?.({ item, index }));
  },
});

/**
 * Vue stand-in for React Aria `ListBoxLoadMoreItem`.
 * Calls `onLoadMore` when the sentinel intersects the list scroller.
 */
export const ListBoxLoadMoreItem = defineComponent({
  name: "HeroListBoxLoadMoreItem",
  inheritAttrs: false,
  props: {
    isLoading: { type: Boolean, default: false },
    scrollOffset: { type: Number, default: 0 },
  },
  emits: {
    "load-more": () => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const sentinel = ref<HTMLElement | null>(null);
    const intersecting = ref(false);

    function trigger() {
      if (props.isLoading || !intersecting.value) return;
      emit("load-more");
    }

    let observer: IntersectionObserver | null = null;
    onMounted(() => {
      const el = sentinel.value;
      if (!el || typeof IntersectionObserver === "undefined") return;
      const root = scrollParent(el);
      observer = new IntersectionObserver(
        (entries) => {
          intersecting.value = entries.some((entry) => entry.isIntersecting);
          trigger();
        },
        {
          root,
          rootMargin: `0px 0px ${props.scrollOffset ?? 0}px 0px`,
          threshold: 0,
        },
      );
      observer.observe(el);
    });
    onBeforeUnmount(() => observer?.disconnect());
    watch(
      () => props.isLoading,
      (loading, was) => {
        if (was && !loading) trigger();
      },
    );

    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: normalizeClass(attrs.class),
          role: "option",
          "aria-selected": "false",
          "data-slot": "list-box-load-more",
          "data-loading": props.isLoading ? "true" : undefined,
          ref: sentinel,
        },
        slots.default?.(),
      );
  },
});

function scrollParent(el: HTMLElement): Element | null {
  let node: HTMLElement | null = el.parentElement;
  while (node) {
    const style = typeof getComputedStyle === "function" ? getComputedStyle(node) : undefined;
    const overflow = `${style?.overflowY ?? ""} ${style?.overflow ?? ""}`;
    if (/(auto|scroll)/.test(overflow)) return node;
    node = node.parentElement;
  }
  return el.closest("[data-slot='list-box']");
}

export const ListBox = Object.assign(ListBoxRoot, {
  Root: ListBoxRoot,
  Item: ListBoxItem,
  ItemIndicator: ListBoxItemIndicator,
  Section: ListBoxSection,
  Collection: ListBoxCollection,
  LoadMoreItem: ListBoxLoadMoreItem,
});

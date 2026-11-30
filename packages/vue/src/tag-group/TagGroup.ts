import {
  computed,
  defineComponent,
  getCurrentInstance,
  h,
  inject,
  provide,
  ref,
  useAttrs,
  type PropType,
} from "vue";
import { focusSafely } from "@hero-ui-vue/behavior";
import { tagGroupVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";
import {
  isKeySelected,
  normalizeSelection,
  toKeySet,
  type Key,
  type Selection,
  type SelectionMode,
} from "../selection/keys";
import { tagGroupContextKey, type TagSize, type TagVariant } from "./context";

export type { TagSize, TagVariant, Key, Selection, SelectionMode };

type RegisteredTag = { key: Key; el: HTMLElement | null; disabled: boolean; textValue: string };

function flatten(value: Selection | Iterable<Key> | undefined): Selection | undefined {
  if (value == null) return undefined;
  return normalizeSelection(value);
}

function hasRemoveHandler(
  propsOnRemove: unknown,
  instance: ReturnType<typeof getCurrentInstance>,
): boolean {
  if (typeof propsOnRemove === "function") return true;
  const vnodeProps = instance?.vnode.props ?? {};
  return typeof (vnodeProps as { onRemove?: unknown }).onRemove === "function";
}

export const TagGroupRoot = defineComponent({
  name: "HeroTagGroup",
  inheritAttrs: false,
  props: {
    selectionMode: { type: String as PropType<SelectionMode>, default: "none" },
    selectedKeys: {
      type: [String, Object, Array] as PropType<Selection | Iterable<Key>>,
      default: undefined,
    },
    defaultSelectedKeys: {
      type: [String, Object, Array] as PropType<Selection | Iterable<Key>>,
      default: undefined,
    },
    disabledKeys: { type: Object as PropType<Iterable<Key>>, default: undefined },
    isDisabled: { type: Boolean, default: false },
    size: { type: String as PropType<TagSize>, default: "md" },
    variant: { type: String as PropType<TagVariant>, default: "default" },
    onRemove: { type: Function as PropType<(keys: Set<Key>) => void>, default: undefined },
    /** Vue stand-in for official `render={(props) => <div {...props} />}`. */
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  emits: {
    "update:selectedKeys": (_value: Selection) => true,
    "selection-change": (_value: Selection) => true,
    selectionChange: (_value: Selection) => true,
    remove: (_keys: Set<Key>) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const instance = getCurrentInstance();
    const groupSlots = tagGroupVariants();
    const tags: RegisteredTag[] = [];
    const internal = ref<Selection>(flatten(props.defaultSelectedKeys) ?? new Set());
    const focusedKey = ref<Key | null>(null);

    const selectedKeys = computed<Selection>({
      get() {
        return props.selectedKeys !== undefined
          ? (flatten(props.selectedKeys) ?? new Set())
          : internal.value;
      },
      set(value) {
        if (props.selectedKeys === undefined) internal.value = value;
        emit("update:selectedKeys", value);
        emit("selection-change", value);
        emit("selectionChange", value);
      },
    });

    const disabledKeys = computed(() => toKeySet(props.disabledKeys));
    const allowsRemoving = computed(() => hasRemoveHandler(props.onRemove, instance));

    const ctx = {
      slots: groupSlots,
      size: computed(() => props.size),
      variant: computed(() => props.variant),
      selectionMode: computed(() => props.selectionMode),
      isDisabled: computed(() => props.isDisabled),
      disabledKeys,
      selectedKeys,
      allowsRemoving,
      isSelected: (key: Key) =>
        isKeySelected(
          selectedKeys.value,
          key,
          tags.map((tag) => tag.key),
        ),
      isTagDisabled: (key: Key) => props.isDisabled || disabledKeys.value.has(key),
      select(key: Key) {
        if (ctx.isTagDisabled(key) || props.selectionMode === "none") return;
        if (props.selectionMode === "single") {
          selectedKeys.value = new Set([key]);
          return;
        }
        const current = selectedKeys.value;
        if (current === "all") {
          selectedKeys.value = new Set(tags.map((tag) => tag.key).filter((item) => item !== key));
          return;
        }
        const next = new Set(current);
        if (next.has(key)) next.delete(key);
        else next.add(key);
        selectedKeys.value = next;
      },
      remove(key: Key) {
        if (!allowsRemoving.value || ctx.isTagDisabled(key)) return;
        const keys = new Set<Key>([key]);
        // `onRemove` is both the official prop and the Vue listener for `remove`.
        // Call emit only; Vue will invoke the same handler once.
        emit("remove", keys);
        if (props.onRemove && props.onRemove !== (instance?.vnode.props as { onRemove?: unknown } | undefined)?.onRemove) {
          props.onRemove(keys);
        }
      },
      register(item: RegisteredTag) {
        tags.push(item);
        return () => {
          const index = tags.indexOf(item);
          if (index >= 0) tags.splice(index, 1);
        };
      },
      focusedKey,
      focusTag(key: Key) {
        focusedKey.value = key;
        const tag = tags.find((entry) => entry.key === key)?.el;
        if (tag) focusSafely(tag);
      },
    };

    provide(tagGroupContextKey, ctx);

    function enabledTags() {
      return tags.filter((tag) => !ctx.isTagDisabled(tag.key));
    }

    function onKeydown(event: KeyboardEvent) {
      const enabled = enabledTags();
      if (enabled.length === 0) return;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        const current = enabled.findIndex((tag) => tag.key === focusedKey.value);
        const next = enabled[(current + 1 + enabled.length) % enabled.length];
        ctx.focusTag(next.key);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        const current = enabled.findIndex((tag) => tag.key === focusedKey.value);
        const next = enabled[(current - 1 + enabled.length) % enabled.length];
        ctx.focusTag(next.key);
      } else if ((event.key === "Backspace" || event.key === "Delete") && focusedKey.value != null) {
        event.preventDefault();
        ctx.remove(focusedKey.value);
      } else if ((event.key === "Enter" || event.key === " ") && focusedKey.value != null) {
        event.preventDefault();
        ctx.select(focusedKey.value);
      }
    }

    return () =>
      h(
        props.as as string,
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: groupSlots.base({ class: normalizeClass(attrs.class) }),
          "data-slot": "tag-group",
          onKeydown,
        },
        slots.default?.(),
      );
  },
});

export const TagGroupList = defineComponent({
  name: "HeroTagGroupList",
  inheritAttrs: false,
  props: {
    items: { type: Object as PropType<Iterable<unknown>>, default: undefined },
    renderEmptyState: { type: Function as PropType<() => unknown>, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(tagGroupContextKey, null);
    return () => {
      const collection = props.items ? Array.from(props.items) : null;
      const isEmpty = collection && collection.length === 0;
      const children = isEmpty
        ? (props.renderEmptyState?.() ?? slots.renderEmptyState?.() ?? null)
        : collection
          ? collection.map((item, index) =>
              slots.default?.({ item, index }) ?? slots.default?.(item),
            )
          : slots.default?.();
      return h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx?.slots.list({ class: normalizeClass(attrs.class) }),
          "data-slot": "tag-group-list",
          role: ctx?.selectionMode.value === "none" ? "group" : "listbox",
          "aria-multiselectable": ctx?.selectionMode.value === "multiple" ? "true" : undefined,
        },
        children,
      );
    };
  },
});

export const TagGroup = Object.assign(TagGroupRoot, {
  Root: TagGroupRoot,
  List: TagGroupList,
});

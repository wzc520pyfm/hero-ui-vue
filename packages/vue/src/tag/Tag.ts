import {
  computed,
  defineComponent,
  h,
  inject,
  onBeforeUnmount,
  provide,
  ref,
  useAttrs,
  type PropType,
  type VNode,
} from "vue";
import {
  BehaviorElement,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
} from "@hero-ui-vue/behavior";
import { tagVariants } from "@heroui/styles";
import { CloseButton } from "../close-button";
import { type Key, textFromChildren } from "../selection/keys";
import {
  tagContextKey,
  tagGroupContextKey,
  tagRemoveContextKey,
} from "../tag-group/context";
import { normalizeClass, omitClass } from "../utils/class-name";
import { flattenVNodes } from "../utils/vnode";

export const TagRemoveButton = defineComponent({
  name: "HeroTagRemoveButton",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(tagContextKey, null);
    return () =>
      h(
        CloseButton,
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: ctx?.slots.removeButton({ class: normalizeClass(attrs.class) }),
          "data-slot": "tag-remove-button",
          "aria-label": (attrs["aria-label"] as string | undefined) ?? "Remove tag",
          slot: "remove",
        },
        () => slots.default?.(),
      );
  },
});

function isRemoveButton(node: VNode) {
  const type = node.type as { name?: string } | string;
  return typeof type === "object" && type.name === "HeroTagRemoveButton";
}

export const TagRoot = defineComponent({
  name: "HeroTag",
  inheritAttrs: false,
  props: {
    id: { type: [String, Number] as PropType<Key>, default: undefined },
    textValue: { type: String, default: undefined },
    isDisabled: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const group = inject(tagGroupContextKey, null);
    const autoId = `tag-${Math.random().toString(36).slice(2, 9)}`;
    const key = computed(() => props.id ?? autoId);
    const el = ref<HTMLElement | null>(null);
    const isDisabled = computed(
      () => props.isDisabled || Boolean(group?.isTagDisabled(key.value)),
    );
    const isSelected = computed(() => Boolean(group?.isSelected(key.value)));
    const isFocused = computed(() => group?.focusedKey.value === key.value);
    const slotsMap = computed(() =>
      tagVariants({
        size: group?.size.value ?? "md",
        variant: group?.variant.value ?? "default",
      }),
    );

    provide(tagContextKey, { get slots() { return slotsMap.value; } } as never);
    provide(tagRemoveContextKey, () => group?.remove(key.value));

    const record = {
      key: key.value,
      el: null as HTMLElement | null,
      disabled: isDisabled.value,
      textValue: props.textValue ?? String(key.value),
    };
    const unregister = group?.register(record);
    onBeforeUnmount(() => unregister?.());

    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: () => {
        group?.focusTag(key.value);
        group?.select(key.value);
      },
    });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused: isDomFocused, isFocusVisible, focusProps } = useFocusVisible({
      isDisabled,
    });

    return () => {
      record.key = key.value;
      record.el = el.value;
      record.disabled = isDisabled.value;
      const renderProps = {
        isSelected: isSelected.value,
        isDisabled: isDisabled.value,
        isHovered: isHovered.value,
        isPressed: isPressed.value,
        isFocused: isFocused.value || isDomFocused.value,
        isFocusVisible: isFocusVisible.value,
        allowsRemoving: group?.allowsRemoving.value ?? false,
      };
      const raw = slots.default?.(renderProps) ?? slots.default?.();
      const nodes = flattenVNodes(Array.isArray(raw) ? raw : raw ? [raw as VNode] : []);
      const removeNodes = nodes.filter(isRemoveButton);
      const rest = nodes.filter((node) => !isRemoveButton(node));
      const text = props.textValue ?? textFromChildren(rest[0]?.children) ?? String(key.value);
      record.textValue = text;
      const autoRemove =
        renderProps.allowsRemoving && removeNodes.length === 0 ? [h(TagRemoveButton)] : [];
      const role = group?.selectionMode.value === "none" ? "listitem" : "option";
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
          role,
          tabindex: isDisabled.value ? -1 : isFocused.value || group?.focusedKey.value == null ? 0 : -1,
          id: String(key.value),
          class: slotsMap.value.base({ class: normalizeClass(attrs.class) }),
          "aria-selected": role === "option" ? isSelected.value : undefined,
          "aria-disabled": isDisabled.value || undefined,
          ...toHeroDataAttrs({
            slot: "tag",
            selected: isSelected.value,
            disabled: isDisabled.value,
            focused: isFocused.value || isDomFocused.value,
            pressed: isPressed.value,
            hovered: isHovered.value,
            focusVisible: isFocusVisible.value,
          }),
          onFocus: () => group?.focusTag(key.value),
        },
        () => [...rest, ...removeNodes, ...autoRemove],
      );
    };
  },
});

export const Tag = Object.assign(TagRoot, {
  Root: TagRoot,
  RemoveButton: TagRemoveButton,
});

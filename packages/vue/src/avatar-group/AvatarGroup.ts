import { computed, defineComponent, h, inject, provide, useAttrs, type PropType } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { avatarGroupVariants } from "@heroui/styles";
import { Avatar } from "../avatar";
import {
  AVATAR_GROUP_CHILD,
  avatarGroupContextKey,
  type AvatarColor,
  type AvatarGroupContext,
  type AvatarSize,
  type AvatarVariant,
} from "../avatar/context";
import { normalizeClass, omitClass } from "../utils/class-name";
import { flattenVNodes, markDirectChildren } from "../utils/vnode";
import type { VNode } from "vue";

export const AvatarGroupCount = defineComponent({
  name: "HeroAvatarGroupCount",
  inheritAttrs: false,
  props: {
    size: { type: String as PropType<AvatarSize>, default: undefined },
    color: { type: String as PropType<AvatarColor>, default: undefined },
    variant: { type: String as PropType<AvatarVariant>, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const group = inject(avatarGroupContextKey, null);
    const className = computed(() =>
      (group?.value.slots.value ?? avatarGroupVariants()).count({
        class: normalizeClass(attrs.class),
      }),
    );

    return () =>
      h(
        Avatar,
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: className.value,
          size: props.size,
          color: props.color,
          variant: props.variant,
          "data-slot": "avatar-group-count",
          [AVATAR_GROUP_CHILD]: true,
        },
        () => h(Avatar.Fallback, () => slots.default?.()),
      );
  },
});

function isCountNode(node: VNode): boolean {
  return node.type === AvatarGroupCount;
}

export const AvatarGroupRoot = defineComponent({
  name: "HeroAvatarGroup",
  inheritAttrs: false,
  props: {
    size: { type: String as PropType<AvatarSize>, default: "md" },
    color: { type: String as PropType<AvatarColor>, default: undefined },
    variant: { type: String as PropType<AvatarVariant>, default: undefined },
    max: { type: Number, default: undefined },
    isGrid: { type: Boolean, default: false },
    overlap: { type: String as PropType<"clip" | "ring">, default: "clip" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const variantSlots = computed(() =>
      avatarGroupVariants({ isGrid: props.isGrid, overlap: props.overlap }),
    );
    const context = computed<AvatarGroupContext>(() => ({
      slots: variantSlots,
      size: props.size,
      color: props.color,
      variant: props.variant,
    }));
    provide(avatarGroupContextKey, context);

    const className = computed(() =>
      variantSlots.value.base({ class: normalizeClass(attrs.class) }),
    );

    return () => {
      const nodes = flattenVNodes(slots.default?.());
      const avatars: VNode[] = [];
      const counts: VNode[] = [];
      for (const node of nodes) {
        if (isCountNode(node)) counts.push(node);
        else avatars.push(node);
      }
      const visible =
        props.max == null ? avatars : avatars.slice(0, Math.max(0, props.max));
      const remaining = props.max == null ? 0 : Math.max(0, avatars.length - visible.length);
      const marked = markDirectChildren(visible, AVATAR_GROUP_CHILD);
      const countContent =
        counts.length > 0
          ? counts
          : remaining > 0
            ? [h(AvatarGroupCount, () => `+${remaining}`)]
            : [];

      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "div",
          class: className.value,
          "data-slot": "avatar-group",
        },
        () => [...marked, ...countContent],
      );
    };
  },
});

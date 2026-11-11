import {
  computed,
  defineComponent,
  h,
  inject,
  onBeforeUnmount,
  provide,
  ref,
  useAttrs,
  watch,
  type PropType,
} from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { avatarVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";
import { flattenVNodes } from "../utils/vnode";
import {
  AVATAR_GROUP_CHILD,
  avatarContextKey,
  avatarGroupContextKey,
  type AvatarColor,
  type AvatarImageStatus,
  type AvatarSize,
  type AvatarVariant,
} from "./context";

export type { AvatarColor, AvatarSize, AvatarVariant };

export const AvatarRoot = defineComponent({
  name: "HeroAvatar",
  inheritAttrs: false,
  props: {
    size: { type: String as PropType<AvatarSize>, default: undefined },
    color: { type: String as PropType<AvatarColor>, default: undefined },
    variant: { type: String as PropType<AvatarVariant>, default: undefined },
    [AVATAR_GROUP_CHILD]: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const group = inject(avatarGroupContextKey, null);
    const inherited = computed(() => {
      const fromGroup = props[AVATAR_GROUP_CHILD] ? group?.value : undefined;
      return {
        size: props.size ?? fromGroup?.size ?? "md",
        color: props.color ?? fromGroup?.color ?? "default",
        variant: props.variant ?? fromGroup?.variant ?? "default",
      };
    });
    const variantSlots = computed(() =>
      avatarVariants({
        size: inherited.value.size,
        color: inherited.value.color,
        variant: inherited.value.variant,
      }),
    );
    const status = ref<AvatarImageStatus>("idle");
    const hasImage = ref(false);
    provide(avatarContextKey, {
      slots: variantSlots,
      color: computed(() => inherited.value.color),
      status,
      hasImage,
    });

    const className = computed(() =>
      variantSlots.value.base({ class: normalizeClass(attrs.class) }),
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "span",
          class: className.value,
          "data-slot": (attrs["data-slot"] as string | undefined) ?? "avatar",
        },
        () => slots.default?.(),
      );
  },
});

export const AvatarImage = defineComponent({
  name: "HeroAvatarImage",
  inheritAttrs: false,
  props: {
    src: { type: String, default: undefined },
    srcSet: { type: String, default: undefined },
    sizes: { type: String, default: undefined },
    alt: { type: String, default: undefined },
    crossOrigin: {
      type: String as PropType<"anonymous" | "use-credentials">,
      default: undefined,
    },
    loading: { type: String as PropType<"eager" | "lazy">, default: undefined },
  },
  emits: {
    load: (_event: Event) => true,
    error: (_event: Event) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const ctx = inject(avatarContextKey, null);
    const className = computed(() => {
      const slotsFn = ctx?.slots.value ?? avatarVariants();
      return slotsFn.image({ class: normalizeClass(attrs.class) });
    });

    watch(
      () => props.src,
      (src) => {
        if (!ctx) return;
        ctx.hasImage.value = Boolean(src) || Boolean(slots.default?.()?.length);
        ctx.status.value = src || slots.default?.()?.length ? "loading" : "idle";
      },
      { immediate: true },
    );

    function onLoad(event: Event) {
      if (ctx) ctx.status.value = "loaded";
      emit("load", event);
    }
    function onError(event: Event) {
      if (ctx) ctx.status.value = "error";
      emit("error", event);
    }

    return () => {
      const hidden = ctx?.status.value !== "loaded";
      const merged = {
        ...omitClass(attrs as Record<string, unknown>),
        src: props.src,
        srcset: props.srcSet,
        sizes: props.sizes,
        alt: props.alt,
        crossorigin: props.crossOrigin,
        loading: props.loading,
        class: className.value,
        "data-slot": "avatar-image",
        onLoad,
        onError,
        hidden: hidden || undefined,
        style: hidden ? { display: "none" } : attrs.style,
      };
      const slotted = flattenVNodes(slots.default?.());
      if (slotted.length) {
        const child = slotted[0];
        return h(child.type as never, { ...(child.props ?? {}), ...merged }, child.children as never);
      }
      return h("img", merged);
    };
  },
});

export const AvatarFallback = defineComponent({
  name: "HeroAvatarFallback",
  inheritAttrs: false,
  props: {
    delayMs: { type: Number, default: undefined },
    color: { type: String as PropType<AvatarColor>, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const ctx = inject(avatarContextKey, null);
    const delayReady = ref(!props.delayMs);
    let timer: ReturnType<typeof setTimeout> | undefined;

    watch(
      () => props.delayMs,
      (delay) => {
        if (timer) clearTimeout(timer);
        if (!delay) {
          delayReady.value = true;
          return;
        }
        delayReady.value = false;
        timer = setTimeout(() => {
          delayReady.value = true;
        }, delay);
      },
      { immediate: true },
    );
    onBeforeUnmount(() => {
      if (timer) clearTimeout(timer);
    });

    const className = computed(() => {
      const slotsFn =
        ctx?.slots.value ??
        avatarVariants({ color: props.color });
      return slotsFn.fallback({
        class: normalizeClass(attrs.class),
        color: props.color,
      });
    });

    const visible = computed(() => {
      const status = ctx?.status.value ?? "idle";
      if (status === "loaded") return false;
      return delayReady.value;
    });

    return () => {
      if (!visible.value) return null;
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: "span",
          class: className.value,
          "data-slot": "avatar-fallback",
        },
        () => slots.default?.(),
      );
    };
  },
});

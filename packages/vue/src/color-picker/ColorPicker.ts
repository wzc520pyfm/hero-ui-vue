import {
  BehaviorElement,
  focusSafely,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
} from "@hero-ui-vue/behavior";
import { colorPickerVariants } from "@heroui/styles";
import {
  computed,
  defineComponent,
  h,
  inject,
  onBeforeUnmount,
  provide,
  ref,
  Teleport,
  useAttrs,
  watch,
  type InjectionKey,
  type PropType,
} from "vue";
import {
  colorValueContextKey,
  normalizeColor,
  parseColor,
  toColor,
  type Color,
  type ColorValue,
  type ColorValueContext,
} from "../color";
import { useControllableValue, useInheritedDisabled } from "../field";
import {
  createOverlayController,
  provideOverlayContent,
  provideOverlayRoot,
  useAnchorPosition,
  useExitHold,
  useOverlayRoot,
  type OverlayPlacement,
} from "../overlay";
import { surfaceContextKey, type SurfaceContext } from "../surface/Surface";
import { normalizeClass, omitClass } from "../utils/class-name";

const pickerSlots = colorPickerVariants();

export const colorPickerSlotsKey: InjectionKey<typeof pickerSlots> = Symbol("hero-color-picker-slots");

export type ColorPickerPlacement = OverlayPlacement | "bottom left" | "bottom right" | "top left" | "top right";

function toOverlayPlacement(placement: ColorPickerPlacement): OverlayPlacement {
  return placement.replace("left", "start").replace("right", "end") as OverlayPlacement;
}

function emitOpen(
  emit: (e: "update:isOpen" | "open-change" | "openChange", value: boolean) => void,
  value: boolean,
) {
  emit("update:isOpen", value);
  emit("open-change", value);
  emit("openChange", value);
}

const DEFAULT_COLOR = "#0485F7";

export const ColorPickerRoot = defineComponent({
  name: "HeroColorPicker",
  inheritAttrs: false,
  props: {
    modelValue: { type: [String, Object] as PropType<ColorValue>, default: undefined },
    value: { type: [String, Object] as PropType<ColorValue>, default: undefined },
    defaultValue: { type: [String, Object] as PropType<ColorValue>, default: undefined },
    isOpen: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    defaultOpen: { type: Boolean, default: false },
    isDisabled: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  emits: {
    "update:modelValue": (_value: Color) => true,
    "update:value": (_value: Color) => true,
    change: (_value: Color) => true,
    "update:isOpen": (_value: boolean) => true,
    "open-change": (_value: boolean) => true,
    openChange: (_value: boolean) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const isDisabled = useInheritedDisabled(computed(() => props.isDisabled));
    const { current, set } = useControllableValue<ColorValue | undefined>({
      modelValue: () => props.modelValue,
      value: () => props.value,
      defaultValue: () => props.defaultValue,
      fallback: DEFAULT_COLOR,
      onChange: (value) => {
        if (value == null) return;
        const color = normalizeColor(value);
        emit("update:modelValue", color);
        emit("update:value", color);
        emit("change", color);
      },
    });
    const color = computed(() => toColor(current.value, DEFAULT_COLOR)!);
    const colorContext: ColorValueContext = {
      value: color,
      setValue: (value) => set(value),
    };
    provide(colorValueContextKey, colorContext);

    const controller = createOverlayController({
      isOpen: () => props.isOpen,
      defaultOpen: () => props.defaultOpen,
      onChange: (value) => emitOpen(emit, value),
    });
    provideOverlayRoot(controller);
    provide(colorPickerSlotsKey, pickerSlots);

    const className = computed(() => pickerSlots.base({ class: normalizeClass(attrs.class) }));

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: className.value,
          "data-slot": "color-picker",
          "data-disabled": isDisabled.value ? "true" : undefined,
          "data-open": controller.isOpen.value ? "true" : undefined,
        },
        () =>
          slots.default?.({
            isOpen: controller.isOpen.value,
            isDisabled: isDisabled.value,
            color: color.value,
          }),
      );
  },
});

export const ColorPickerTrigger = defineComponent({
  name: "HeroColorPickerTrigger",
  inheritAttrs: false,
  props: {
    isDisabled: { type: Boolean, default: undefined },
    as: { type: [String, Object] as PropType<string | object>, default: "button" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const slotsApi = inject(colorPickerSlotsKey, pickerSlots);
    const root = useOverlayRoot();
    const isDisabled = computed(() => props.isDisabled ?? false);
    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: () => {
        if (!isDisabled.value) root?.toggle();
      },
    });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });
    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...pressProps,
          ...hoverProps,
          ...focusProps,
          as: props.as,
          type: props.as === "button" ? "button" : undefined,
          class: slotsApi.trigger({ class: normalizeClass(attrs.class) }),
          disabled: isDisabled.value || undefined,
          "aria-haspopup": "dialog",
          "aria-expanded": root?.isOpen.value ?? false,
          "aria-label": (attrs["aria-label"] as string) ?? "Color picker",
          "data-slot": "color-picker-trigger",
          "data-open": root?.isOpen.value ? "true" : undefined,
          ...toHeroDataAttrs({
            pressed: isPressed.value,
            hovered: isHovered.value,
            focused: isFocused.value,
            focusVisible: isFocusVisible.value,
            disabled: isDisabled.value,
          }),
          ref: (el: unknown) => {
            const node = el as { $el?: HTMLElement } | HTMLElement | null;
            const dom =
              node && typeof node === "object" && "$el" in node ? node.$el : (node as HTMLElement | null);
            if (dom instanceof HTMLElement && root) root.triggerEl.value = dom;
          },
        },
        () => slots.default?.(),
      );
  },
});

export const ColorPickerPopover = defineComponent({
  name: "HeroColorPickerPopover",
  inheritAttrs: false,
  props: {
    placement: { type: String as PropType<ColorPickerPlacement>, default: "bottom left" },
    offset: { type: Number, default: 8 },
    shouldFlip: { type: Boolean, default: true },
    portalContainer: { type: [Object, String] as PropType<HTMLElement | string | null>, default: null },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const slotsApi = inject(colorPickerSlotsKey, pickerSlots);
    const controller = useOverlayRoot();
    if (!controller) throw new Error("ColorPicker.Popover must be used within ColorPicker");
    provideOverlayContent();
    const floating = ref<HTMLElement | null>(null);
    const { present, phase, bind } = useExitHold(controller.isOpen);
    watch(
      () => floating.value,
      (el) => bind(el),
    );
    useAnchorPosition({
      trigger: controller.triggerEl,
      floating,
      placement: computed(() => toOverlayPlacement(props.placement)),
      offset: computed(() => props.offset),
      shouldFlip: computed(() => props.shouldFlip),
      active: present,
    });
    function onDocumentPointer(event: MouseEvent) {
      if (!controller.isOpen.value) return;
      const target = event.target as Node | null;
      if (!target) return;
      if (floating.value?.contains(target)) return;
      if (controller.triggerEl.value?.contains(target)) return;
      const root = controller.triggerEl.value?.closest("[data-slot='color-picker']");
      if (root?.contains(target)) return;
      controller.close();
    }
    function onKeydown(event: KeyboardEvent) {
      if (!controller.isOpen.value) return;
      if (event.key === "Escape") {
        event.preventDefault();
        controller.close();
        const trigger = controller.triggerEl.value;
        if (trigger) focusSafely(trigger);
      }
    }
    if (typeof document !== "undefined") {
      document.addEventListener("mousedown", onDocumentPointer, true);
      document.addEventListener("keydown", onKeydown);
      onBeforeUnmount(() => {
        document.removeEventListener("mousedown", onDocumentPointer, true);
        document.removeEventListener("keydown", onKeydown);
      });
    }
    const surface = computed<SurfaceContext>(() => ({ variant: "default" }));
    provide(surfaceContextKey, surface);
    return () => {
      if (!present.value) return null;
      const presence = toHeroDataAttrs({
        entering: phase.value === "entering",
        exiting: phase.value === "exiting",
      });
      const content = h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          ref: floating,
          class: slotsApi.popover({ class: normalizeClass(attrs.class) }),
          "data-slot": "color-picker-popover",
          "data-placement": props.placement,
          role: "dialog",
          ...presence,
        },
        slots.default?.(),
      );
      return h(Teleport, { to: props.portalContainer ?? "body" }, content);
    };
  },
});

export const ColorPicker = Object.assign(ColorPickerRoot, {
  Root: ColorPickerRoot,
  Trigger: ColorPickerTrigger,
  Popover: ColorPickerPopover,
});

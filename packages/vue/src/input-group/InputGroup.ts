import {
  computed,
  defineComponent,
  h,
  inject,
  provide,
  ref,
  useAttrs,
  type PropType,
} from "vue";
import { BehaviorElement, toHeroDataAttrs, useHover } from "@hero-ui-vue/behavior";
import { inputGroupVariants, type InputGroupVariants } from "@heroui/styles";
import { useFocusWithin, useInheritedDisabled, useOptionalField } from "../field";
import { textFieldContextKey } from "../textfield/context";
import { normalizeClass, omitClass } from "../utils/class-name";
import { inputGroupContextKey } from "./context";
import { InputGroupInput } from "./Input";
import { InputGroupTextArea } from "./TextArea";
import { InputGroupPrefix, InputGroupSuffix } from "./Affix";

export type InputGroupVariant = NonNullable<InputGroupVariants["variant"]>;

export const InputGroupRoot = defineComponent({
  name: "HeroInputGroup",
  inheritAttrs: false,
  props: {
    variant: {
      type: String as PropType<InputGroupVariant>,
      default: undefined,
    },
    fullWidth: {
      type: Boolean,
      default: false,
    },
    id: {
      type: String,
      default: undefined,
    },
    role: {
      type: String as PropType<"group" | "region" | "presentation">,
      default: "group",
    },
    as: {
      type: [String, Object] as PropType<string | object>,
      default: "div",
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const field = useOptionalField();
    const textField = inject(textFieldContextKey, null);
    const isDisabled = useInheritedDisabled(computed(() => field?.isDisabled.value));
    const variant = computed(() => props.variant ?? textField?.variant.value);
    const groupEl = ref<HTMLElement | null>(null);
    const { isFocusWithin, isFocusVisible, focusWithinProps } = useFocusWithin();
    const { isHovered, hoverProps } = useHover({ isDisabled });

    const slotsFn = computed(() =>
      inputGroupVariants({
        fullWidth: props.fullWidth,
        variant: variant.value,
      }),
    );
    provide(inputGroupContextKey, { slots: slotsFn, groupEl });

    const className = computed(() =>
      slotsFn.value.base({ class: normalizeClass(attrs.class) }),
    );

    const dataAttrs = computed(() =>
      toHeroDataAttrs({
        slot: "input-group",
        disabled: isDisabled.value,
        invalid: field?.isInvalid.value ?? false,
        hovered: isHovered.value,
        focusWithin: isFocusWithin.value,
        focusVisible: isFocusVisible.value,
      }),
    );

    function setElement(el: unknown) {
      const node = el && typeof el === "object" && "$el" in el ? (el as { $el: unknown }).$el : el;
      groupEl.value = node instanceof HTMLElement ? node : null;
    }

    function onClick(event: MouseEvent) {
      const group = groupEl.value;
      const target = event.target as HTMLElement | null;
      if (!group || !target) return;
      const control = group.querySelector("input, textarea") as HTMLElement | null;
      if (control && target !== control && !control.contains(target)) control.focus();
      const native = attrs.onClick as ((event: MouseEvent) => void) | undefined;
      native?.(event);
    }

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...hoverProps,
          ...focusWithinProps,
          ref: setElement,
          as: props.as,
          id: props.id,
          role: props.role,
          class: className.value,
          ...dataAttrs.value,
          "aria-disabled": isDisabled.value ? "true" : undefined,
          "aria-invalid": field?.isInvalid.value ? "true" : undefined,
          onClick,
        },
        () => slots.default?.(),
      );
  },
});

export { InputGroupInput, InputGroupTextArea, InputGroupPrefix, InputGroupSuffix };

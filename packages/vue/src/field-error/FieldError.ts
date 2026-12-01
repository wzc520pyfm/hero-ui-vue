import {
  Comment,
  Fragment,
  computed,
  defineComponent,
  h,
  isVNode,
  onMounted,
  onUpdated,
  ref,
  useAttrs,
  useId,
  watch,
  type PropType,
  type StyleValue,
} from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { fieldErrorVariants } from "@heroui/styles";
import { useOptionalField, type ValidationResult } from "../field";
import { normalizeClass, omitClass, resolveUserClass } from "../utils/class-name";

export type { ValidationResult };

/**
 * Slot props for the default scoped slot.
 * React Aria `FieldError` calls a children function with `ValidationResult`
 * plus `defaultChildren` (the joined `validationErrors`).
 */
export interface FieldErrorSlotProps extends ValidationResult {
  defaultChildren: string | undefined;
}

/**
 * Validation message for a form field. Hero UI 3.2.8 renders React Aria
 * `FieldError`, which renders `Text` with `slot="errorMessage"` only while
 * the field is invalid and the message is non-null.
 *
 * `useSlotId` keeps that id in `aria-describedby` only while the element is
 * in the document. `registerError` is the same gate: the id joins describedby
 * only while this element is mounted. `ErrorMessage` uses `registerDescription`
 * instead, so its id stays while it is mounted even if the field is valid.
 */
export const FieldError = defineComponent({
  name: "HeroFieldError",
  inheritAttrs: false,
  props: {
    /** Official React Aria `FieldError` `elementType`. Defaults to `span` via `Text`. */
    elementType: {
      type: String,
      default: undefined,
    },
    /**
     * Vue alias of `elementType`. Also accepts a component.
     * React Aria's `render` function, which must forward DOM props and ref, is not provided.
     */
    as: {
      type: [String, Object] as PropType<string | object>,
      default: undefined,
    },
    /**
     * Official `className`, including a render-prop function.
     * A function passed as `class` is normalized away by Vue.
     * The argument is `FieldErrorSlotProps`. React Aria also passes
     * `defaultClassName` (`react-aria-FieldError`); Hero UI replaces that class
     * with `field-error`, so it is not included here.
     */
    className: {
      type: [String, Array, Object, Function] as PropType<
        | string
        | unknown[]
        | Record<string, boolean>
        | ((state: FieldErrorSlotProps) => string)
      >,
      default: undefined,
    },
    /** Official function `style`. Object styles use Vue's `style` attribute. */
    renderStyle: {
      type: Function as PropType<(state: FieldErrorSlotProps) => StyleValue>,
      default: undefined,
    },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const field = useOptionalField();
    const autoId = useId();
    const id = computed(() => {
      const explicit = attrs.id;
      if (explicit != null && explicit !== "") return String(explicit);
      return autoId;
    });

    // Publish the id only after the error element is committed. `registerError`
    // feeds `describedBy` only while the field is invalid; skipping registration
    // when nothing is mounted also covers invalid fields whose message is null,
    // which `useSlotId` drops because `getElementById` misses.
    const registeredId = ref<string | undefined>();
    if (field) {
      watch(
        registeredId,
        (next, _previous, onCleanup) => {
          if (!next) return;
          onCleanup(field.registerError(next));
        },
        { flush: "sync", immediate: true },
      );
    }

    let pendingId: string | undefined;
    function publishRegistration() {
      if (registeredId.value === pendingId) return;
      registeredId.value = pendingId;
    }
    onMounted(publishRegistration);
    onUpdated(publishRegistration);

    const renderState = computed<FieldErrorSlotProps>(() => {
      const state: ValidationResult = {
        isInvalid: field?.isInvalid.value ?? false,
        validationErrors: field?.validationErrors.value ?? [],
        validationDetails: field?.validationDetails.value ?? null,
      };
      return {
        ...state,
        defaultChildren: state.validationErrors.length
          ? state.validationErrors.join(" ")
          : undefined,
      };
    });

    const tag = computed(() => props.elementType || props.as || "span");
    const className = computed(() =>
      fieldErrorVariants({
        class:
          [normalizeClass(attrs.class), resolveUserClass(props.className, renderState.value)]
            .filter(Boolean)
            .join(" ") || undefined,
      }),
    );

    return () => {
      const state = renderState.value;
      // RAC `FieldError` returns null before rendering children when the field is valid.
      if (!state.isInvalid) {
        pendingId = undefined;
        return null;
      }

      // `useRenderProps`: a children function result of null/undefined falls back
      // to `defaultChildren`. Static children are used as-is.
      let content: unknown = state.defaultChildren;
      if (slots.default) {
        // Vue turns a slot that returns null into a comment vnode. Treat that
        // as RAC's null children so `defaultChildren` can fill in.
        const rendered = normalizeSlotContent(slots.default(state));
        content = rendered == null ? state.defaultChildren : rendered;
      }
      if (content == null) {
        pendingId = undefined;
        return null;
      }

      pendingId = id.value;
      const passed = omitClass(attrs as Record<string, unknown>);
      const slot = Object.prototype.hasOwnProperty.call(passed, "slot")
        ? passed.slot
        : "errorMessage";
      delete passed.slot;
      const dataSlot = Object.prototype.hasOwnProperty.call(passed, "data-slot")
        ? passed["data-slot"]
        : "field-error";
      delete passed["data-slot"];
      const dataVisible = Object.prototype.hasOwnProperty.call(passed, "data-visible")
        ? passed["data-visible"]
        : "true";
      delete passed["data-visible"];
      delete passed.id;
      const userStyle = passed.style as StyleValue | undefined;
      delete passed.style;
      const renderedStyle = props.renderStyle?.(state);
      const style = renderedStyle == null ? userStyle : [userStyle, renderedStyle];

      return h(
        BehaviorElement,
        {
          ...passed,
          id: id.value,
          ...(slot != null ? { slot } : {}),
          ...(style != null ? { style } : {}),
          as: tag.value,
          class: className.value,
          "data-slot": dataSlot,
          "data-visible": dataVisible,
        },
        () => content,
      );
    };
  },
});

/** Collapse Vue comment / empty slot output to null. Strings and elements stay. */
function normalizeSlotContent(rendered: unknown): unknown {
  if (rendered == null || rendered === false) return null;
  if (Array.isArray(rendered)) {
    const meaningful = rendered.filter((node) => normalizeSlotContent(node) != null);
    return meaningful.length ? rendered : null;
  }
  if (isVNode(rendered)) {
    if (rendered.type === Comment) return null;
    if (rendered.type === Fragment) return normalizeSlotContent(rendered.children);
    return rendered;
  }
  return rendered;
}

import {
  computed,
  defineComponent,
  h,
  onMounted,
  provide,
  ref,
  useAttrs,
  watch,
  type PropType,
} from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import {
  toggleButtonGroupVariants,
  type ToggleButtonGroupVariants,
} from "@heroui/styles";
import type { ToggleButtonSize } from "../toggle-button/ToggleButton";
import {
  TOGGLE_BUTTON_GROUP_CHILD,
  toggleButtonGroupContextKey,
  type ToggleButtonGroupContext,
  type ToggleButtonGroupSelectionMode,
} from "../toggle-button/context";
import { normalizeClass, omitClass } from "../utils/class-name";
import { isElementRtl } from "../utils/direction";
import { useInheritedDisabled } from "../field";
import { useOptionalToolbar } from "../toolbar/context";
import { markDirectChildren } from "../utils/vnode";

export type { ToggleButtonGroupSelectionMode };
export type ToggleButtonGroupOrientation = NonNullable<ToggleButtonGroupVariants["orientation"]>;
export type ToggleButtonGroupKey = string;

function readHost(el: unknown): HTMLElement | null {
  const node = el && typeof el === "object" && "$el" in el ? (el as { $el: unknown }).$el : el;
  return node instanceof HTMLElement ? node : null;
}

function groupButtons(root: HTMLElement): HTMLButtonElement[] {
  const buttons: HTMLButtonElement[] = [];
  for (const button of root.querySelectorAll<HTMLButtonElement>("button")) {
    if (button.closest("[data-slot='toggle-button-group']") !== root) continue;
    if (button.disabled || button.getAttribute("aria-disabled") === "true") continue;
    buttons.push(button);
  }
  return buttons;
}

function toKeySet(keys: Iterable<unknown> | undefined | null): Set<string> {
  const set = new Set<string>();
  if (!keys) return set;
  for (const key of keys) {
    if (key != null) set.add(String(key));
  }
  return set;
}

export const ToggleButtonGroupRoot = defineComponent({
  name: "HeroToggleButtonGroup",
  inheritAttrs: false,
  props: {
    selectionMode: {
      type: String as PropType<ToggleButtonGroupSelectionMode>,
      default: "single",
    },
    selectedKeys: {
      type: [Array, Object] as PropType<Iterable<unknown> | undefined>,
      default: undefined,
    },
    defaultSelectedKeys: {
      type: [Array, Object] as PropType<Iterable<unknown> | undefined>,
      default: undefined,
    },
    disallowEmptySelection: {
      type: Boolean,
      default: false,
    },
    orientation: {
      type: String as PropType<ToggleButtonGroupOrientation | undefined>,
      default: undefined,
    },
    size: {
      type: String as PropType<ToggleButtonSize>,
      default: "md",
    },
    isDetached: {
      type: Boolean,
      default: false,
    },
    fullWidth: {
      type: Boolean,
      default: false,
    },
    isDisabled: {
      type: Boolean as PropType<boolean | undefined>,
      default: undefined,
    },
  },
  emits: {
    "update:selectedKeys": (_keys: Set<string>) => true,
    "selection-change": (_keys: Set<string>) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const unmanaged = ref(toKeySet(props.defaultSelectedKeys));

    const selectedKeys = computed(() =>
      props.selectedKeys !== undefined ? toKeySet(props.selectedKeys) : unmanaged.value,
    );

    function commit(next: Set<string>) {
      if (props.selectedKeys === undefined) unmanaged.value = next;
      emit("update:selectedKeys", next);
      emit("selection-change", next);
    }

    function toggle(key: string) {
      const current = selectedKeys.value;
      const next = new Set(current);
      const isOn = next.has(key);
      if (props.selectionMode === "single") {
        if (isOn) {
          if (props.disallowEmptySelection) return;
          next.clear();
        } else {
          next.clear();
          next.add(key);
        }
      } else if (isOn) {
        if (props.disallowEmptySelection && next.size === 1) return;
        next.delete(key);
      } else {
        next.add(key);
      }
      commit(next);
    }

    const isDisabled = useInheritedDisabled(computed(() => props.isDisabled));
    const toolbar = useOptionalToolbar();
    const orientation = computed<ToggleButtonGroupOrientation>(
      () => props.orientation ?? toolbar?.orientation.value ?? "horizontal",
    );
    const variantSlots = computed(() =>
      toggleButtonGroupVariants({
        fullWidth: props.fullWidth,
        isDetached: props.isDetached,
        orientation: orientation.value,
      }),
    );

    const context = computed<ToggleButtonGroupContext>(() => ({
      size: props.size,
      isDisabled: isDisabled.value,
      selectionMode: props.selectionMode,
      selectedKeys: selectedKeys.value,
      isSelected: (key) => selectedKeys.value.has(key),
      toggle,
    }));
    provide(toggleButtonGroupContextKey, context);

    const className = computed(() =>
      variantSlots.value.base({ class: normalizeClass(attrs.class) }),
    );

    const rootEl = ref<HTMLElement | null>(null);
    const nestedInToolbar = ref(false);
    let lastFocused: HTMLElement | null = null;

    function syncNesting() {
      nestedInToolbar.value = Boolean(
        rootEl.value?.parentElement?.closest("[role='toolbar']"),
      );
    }

    function setElement(el: unknown) {
      rootEl.value = readHost(el);
      syncNesting();
    }

    onMounted(syncNesting);

    const role = computed(() => {
      if (props.selectionMode === "single") return "radiogroup";
      return nestedInToolbar.value ? "group" : "toolbar";
    });

    function onKeydownCapture(event: KeyboardEvent) {
      if (nestedInToolbar.value) return;
      const root = rootEl.value;
      if (!root || !(event.target instanceof Node) || !root.contains(event.target)) return;
      const buttons = groupButtons(root);
      if (!buttons.length) return;
      const horizontal = orientation.value === "horizontal";
      const reverse = horizontal && isElementRtl(root);
      const forward =
        (horizontal && event.key === "ArrowRight") || (!horizontal && event.key === "ArrowDown");
      const backward =
        (horizontal && event.key === "ArrowLeft") || (!horizontal && event.key === "ArrowUp");
      if (event.key === "Tab") {
        const active = document.activeElement;
        if (active instanceof HTMLElement && buttons.includes(active as HTMLButtonElement)) {
          lastFocused = active;
        }
        (event.shiftKey ? buttons[0] : buttons[buttons.length - 1])?.focus();
        return;
      }
      if (!forward && !backward) return;
      event.preventDefault();
      event.stopPropagation();
      const active = document.activeElement;
      const index = active instanceof HTMLElement ? buttons.indexOf(active as HTMLButtonElement) : -1;
      const delta = forward === reverse ? -1 : 1;
      if (index < 0) {
        (delta > 0 ? buttons[0] : buttons[buttons.length - 1])?.focus();
        return;
      }
      buttons[index + delta]?.focus();
    }

    function onFocusCapture(event: FocusEvent) {
      if (nestedInToolbar.value || !lastFocused || !rootEl.value) return;
      const root = rootEl.value;
      const relatedInside = event.relatedTarget instanceof Node && root.contains(event.relatedTarget);
      const targetInside = event.target instanceof Node && root.contains(event.target);
      if (!relatedInside && targetInside && root.contains(lastFocused)) {
        const restore = lastFocused;
        lastFocused = null;
        restore.focus();
      }
    }

    function onBlurCapture(event: FocusEvent) {
      if (nestedInToolbar.value || lastFocused || !rootEl.value) return;
      const root = rootEl.value;
      const relatedInside = event.relatedTarget instanceof Node && root.contains(event.relatedTarget);
      if (!relatedInside && event.target instanceof HTMLElement && root.contains(event.target)) {
        lastFocused = event.target;
      }
    }

    watch(
      () => props.defaultSelectedKeys,
      () => {
        /* defaultSelectedKeys is initial-only */
      },
    );

    return () =>
      h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ref: setElement,
          as: "div",
          role: role.value,
          class: className.value,
          "data-slot": "toggle-button-group",
          "data-orientation": orientation.value,
          "data-disabled": isDisabled.value || undefined,
          "aria-orientation": role.value === "group" ? undefined : orientation.value,
          "aria-disabled": isDisabled.value ? "true" : undefined,
          onKeydownCapture,
          onFocusCapture,
          onBlurCapture,
        },
        () => markDirectChildren(slots.default?.(), TOGGLE_BUTTON_GROUP_CHILD),
      );
  },
});

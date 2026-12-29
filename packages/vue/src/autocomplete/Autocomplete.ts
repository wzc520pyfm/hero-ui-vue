import {
  computed,
  defineComponent,
  Fragment,
  h,
  inject,
  nextTick,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  Teleport,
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
import { autocompleteVariants, type AutocompleteVariants } from "@heroui/styles";
import { useControllableValue, useOptionalField, usePickerField } from "../field";
import { useListFormatter } from "../i18n/use-list-formatter";
import { CloseIcon, ChevronDownIcon } from "../icons";
import {
  createOverlayController,
  provideOverlayContent,
  provideOverlayRoot,
  useAnchorPosition,
  useExitHold,
  useOverlayRoot,
  type OverlayPlacement,
} from "../overlay";
import { usePopoverEscape, usePopoverFocusRestore } from "../overlay/popover-focus-restore";
import { type Key, type Selection, type SelectionMode, toKeySet } from "../selection/keys";
import {
  collectionInputContextKey,
  hiddenCollectionContextKey,
  listBoxHostContextKey,
  listFilterContextKey,
  virtualFocusContextKey,
  type CollectionItemChildren,
  type CollectionItemRenderProps,
} from "../selection/host";
import { useFilter } from "../selection/use-filter";
import { surfaceContextKey, type SurfaceContext } from "../surface";
import { normalizeClass, omitClass } from "../utils/class-name";
import { useFrameDeferred } from "../utils/use-frame-deferred";
import {
  autocompleteHostContextKey,
  type AutocompleteHostContext,
  type AutocompleteItemInfo,
  type AutocompleteValue,
} from "./context";

export type { AutocompleteValue };

export type AutocompleteVariant = NonNullable<AutocompleteVariants["variant"]>;

function useAutocompleteHost() {
  const ctx = inject(autocompleteHostContextKey, null);
  if (!ctx) throw new Error("Autocomplete compound parts must be used within Autocomplete");
  return ctx;
}

function valueToSelection(value: AutocompleteValue | undefined, mode: SelectionMode): Selection {
  if (value == null) return new Set();
  if (Array.isArray(value)) return new Set(value);
  if (mode === "multiple") return new Set([value]);
  return new Set([value]);
}

function selectionToValue(selection: Selection, mode: SelectionMode): AutocompleteValue {
  if (selection === "all") return mode === "multiple" ? [] : null;
  const keys = [...selection];
  if (mode === "multiple") return keys;
  return keys[0] ?? null;
}

function emitValue(
  emit: (e: "update:modelValue" | "change", value: AutocompleteValue) => void,
  value: AutocompleteValue,
) {
  emit("update:modelValue", value);
  emit("change", value);
}

function emitOpen(
  emit: (e: "update:isOpen" | "open-change" | "openChange", value: boolean) => void,
  value: boolean,
) {
  emit("update:isOpen", value);
  emit("open-change", value);
  emit("openChange", value);
}

export const AutocompleteRoot = defineComponent({
  name: "HeroAutocomplete",
  inheritAttrs: false,
  props: {
    placeholder: { type: String, default: "Select an item" },
    selectionMode: { type: String as PropType<SelectionMode>, default: "single" },
    isOpen: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    defaultOpen: { type: Boolean, default: false },
    disabledKeys: { type: [Array, Set, Object] as PropType<Iterable<Key>>, default: undefined },
    isDisabled: { type: Boolean, default: false },
    modelValue: { type: [String, Number, Array] as PropType<AutocompleteValue | undefined>, default: undefined },
    value: { type: [String, Number, Array] as PropType<AutocompleteValue | undefined>, default: undefined },
    defaultValue: { type: [String, Number, Array] as PropType<AutocompleteValue | undefined>, default: undefined },
    isRequired: { type: Boolean, default: false },
    isInvalid: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    /** Accepted for API parity. An empty list can already open; the prop is not a separate mode. */
    allowsEmptyCollection: { type: Boolean, default: false },
    name: { type: String, default: undefined },
    autoComplete: { type: String, default: undefined },
    fullWidth: { type: Boolean, default: false },
    variant: { type: String as PropType<AutocompleteVariant>, default: "primary" },
    onClear: { type: Function as PropType<() => void>, default: undefined },
  },
  emits: {
    "update:modelValue": (_value: AutocompleteValue) => true,
    change: (_value: AutocompleteValue) => true,
    "update:isOpen": (_value: boolean) => true,
    "open-change": (_value: boolean) => true,
    openChange: (_value: boolean) => true,
    clear: () => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const itemText = new Map<Key, string>();
    const itemValue = new Map<Key, unknown>();
    const itemChildren = new Map<Key, CollectionItemChildren | undefined>();
    const itemTextVersion = ref(0);
    const triggerDisabled = ref(false);
    const focusEl = ref<HTMLElement | null>(null);
    const triggerId = ref<string | undefined>(undefined);
    let clearButtonCount = 0;
    const listId = `autocomplete-list-${Math.random().toString(36).slice(2, 9)}`;

    const { current, set } = useControllableValue<AutocompleteValue>({
      modelValue: () => props.modelValue,
      value: () => props.value,
      defaultValue: () => props.defaultValue,
      fallback: null,
      onChange: (value) => emitValue(emit, value),
    });

    const selectedKeys = computed(() => valueToSelection(current.value, props.selectionMode));
    const disabledKeys = computed(() => toKeySet(props.disabledKeys));
    const slotsMap = computed(() =>
      autocompleteVariants({ fullWidth: props.fullWidth, variant: props.variant }),
    );

    const controller = createOverlayController({
      isOpen: () => props.isOpen,
      defaultOpen: () => props.defaultOpen,
      onChange: (value) => emitOpen(emit, value),
    });
    provideOverlayRoot(controller);

    const isEmpty = computed(() => {
      const value = current.value;
      if (Array.isArray(value)) return value.length === 0;
      return value == null;
    });
    const picker = usePickerField({
      name: computed(() => props.name),
      isDisabled: computed(() => props.isDisabled),
      isRequired: computed(() => props.isRequired),
      isInvalid: computed(() => props.isInvalid),
      isEmpty,
      getValue: () => current.value,
      focus: () => (focusEl.value ?? controller.triggerEl.value)?.focus(),
    });

    function setSelectedKeys(selection: Selection) {
      set(selectionToValue(selection, props.selectionMode));
      picker.clearErrors();
    }

    function onItemChosen(_key: Key) {
      if (props.selectionMode === "single") controller.close();
    }

    const selectedItems = computed<AutocompleteItemInfo[]>(() => {
      itemTextVersion.value;
      const keys = selectedKeys.value === "all" ? [...itemText.keys()] : [...selectedKeys.value];
      return keys.map((key) => ({
        key,
        textValue: itemText.get(key) ?? String(key),
        value: itemValue.get(key),
      }));
    });

    const host: AutocompleteHostContext = {
      selectionMode: computed(() => props.selectionMode),
      selectedKeys,
      disabledKeys,
      setSelectedKeys,
      onItemChosen,
      rememberItem: (item) => {
        const hasChildren = "children" in item;
        const nextChildren = hasChildren ? item.children : itemChildren.get(item.key);
        if (
          itemText.get(item.key) === item.textValue &&
          itemValue.get(item.key) === item.value &&
          itemChildren.get(item.key) === nextChildren
        ) {
          return;
        }
        itemText.set(item.key, item.textValue);
        itemValue.set(item.key, item.value);
        if (hasChildren) itemChildren.set(item.key, item.children);
        itemTextVersion.value += 1;
      },
      rememberedItemChildren: (key) => itemChildren.get(key),
      selectedItems,
      isOpen: controller.isOpen,
      isDisabled: computed(() => props.isDisabled),
      isInvalid: computed(() => picker.validation.value.isInvalid),
      isRequired: computed(() => props.isRequired),
      placeholder: computed(() => props.placeholder),
      slots: slotsMap,
      hasClearButton: () => clearButtonCount > 0,
      registerClearButton: () => {
        clearButtonCount += 1;
        return () => {
          clearButtonCount -= 1;
        };
      },
      listId,
      triggerDisabled: computed(() => triggerDisabled.value),
      setTriggerDisabled: (value) => {
        triggerDisabled.value = value;
      },
      focusEl,
      triggerId,
      onClear: () => {
        // `onClear` is both the official prop and the Vue listener for `clear`.
        emit("clear");
      },
    };
    provide(autocompleteHostContextKey, host);
    provide(listBoxHostContextKey, host);

    return () => {
      const hidden =
        props.name != null
          ? props.selectionMode === "multiple"
            ? (Array.isArray(current.value) ? current.value : current.value != null ? [current.value] : []).map(
                (key) =>
                  h("input", {
                    type: "hidden",
                    name: props.name,
                    value: String(key),
                    key: String(key),
                  }),
              )
            : [
                h("input", {
                  type: "hidden",
                  name: props.name,
                  value: current.value == null ? "" : String(current.value),
                  autocomplete: props.autoComplete,
                }),
              ]
          : [];
      return h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: slotsMap.value.base({ class: normalizeClass(attrs.class) }),
          "data-slot": "autocomplete",
          ...toHeroDataAttrs({
            disabled: props.isDisabled,
            invalid: picker.validation.value.isInvalid,
            required: props.isRequired,
            open: controller.isOpen.value,
          }),
        },
        [...hidden, slots.default?.()],
      );
    };
  },
});

export const AutocompleteTrigger = defineComponent({
  name: "HeroAutocompleteTrigger",
  inheritAttrs: false,
  props: {
    isDisabled: { type: Boolean, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const host = useAutocompleteHost();
    const field = useOptionalField();
    const root = useOverlayRoot();
    const isDisabled = computed(() => props.isDisabled ?? host.isDisabled.value);
    host.setTriggerDisabled(isDisabled.value);
    watch(isDisabled, (value) => host.setTriggerDisabled(value));

    const triggerId = computed(
      () => (attrs.id as string | undefined) ?? field?.inputId,
    );
    watch(
      triggerId,
      (id) => {
        host.triggerId.value = id;
      },
      { immediate: true },
    );

    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: () => {
        if (!isDisabled.value) root?.toggle();
      },
    });
    // Clear and tag-remove controls are real buttons inside the group trigger.
    // Starting a press on the group would capture the pointer and toggle the menu.
    function onPointerdown(event: PointerEvent) {
      const target = event.target;
      if (target instanceof Element) {
        const inner = target.closest(
          "[data-slot='autocomplete-clear-button'], [data-slot='tag-remove-button']",
        );
        if (inner) return;
      }
      pressProps.onPointerdown(event);
    }
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });

    return () => {
      const renderProps = {
        isOpen: host.isOpen.value,
        isDisabled: isDisabled.value,
        isPressed: isPressed.value,
        isHovered: isHovered.value,
        isFocused: isFocused.value,
        isFocusVisible: isFocusVisible.value,
        isInvalid: host.isInvalid.value,
        isRequired: host.isRequired.value,
      };
      const triggerAttrs = omitClass(attrs as Record<string, unknown>);
      delete triggerAttrs.id;
      return h(
        BehaviorElement,
        {
          ...triggerAttrs,
          ...pressProps,
          onPointerdown,
          ...hoverProps,
          ...focusProps,
          onFocusin: (event: FocusEvent) => {
            focusProps.onFocus(event);
          },
          onFocusout: (event: FocusEvent) => {
            const next = event.relatedTarget as Node | null;
            const current = event.currentTarget as Node | null;
            if (next && current?.contains(next)) return;
            focusProps.onBlur(event);
          },
          as: "div",
          role: "group",
          class: host.slots.value.trigger({ class: normalizeClass(attrs.class) }),
          "aria-haspopup": "listbox",
          "aria-expanded": host.isOpen.value,
          "aria-controls": host.listId,
          "aria-invalid": host.isInvalid.value || undefined,
          "aria-required": host.isRequired.value || undefined,
          "aria-labelledby": field?.labelledBy.value,
          "aria-describedby": field?.describedBy.value,
          ...toHeroDataAttrs({
            slot: "autocomplete-trigger",
            disabled: isDisabled.value,
            invalid: host.isInvalid.value,
            open: host.isOpen.value,
            pressed: isPressed.value,
            hovered: isHovered.value,
            focused: isFocused.value,
            focusVisible: isFocusVisible.value,
          }),
          ref: (el: unknown) => {
            const node = el as { $el?: HTMLElement } | HTMLElement | null;
            const dom =
              node && typeof node === "object" && "$el" in node
                ? node.$el
                : (node as HTMLElement | null);
            if (dom instanceof HTMLElement && root) root.triggerEl.value = dom;
          },
        },
        () => slots.default?.(renderProps) ?? slots.default?.(),
      );
    };
  },
});

function selectedEmpty(selection: Selection) {
  return selection !== "all" && selection.size === 0;
}

/**
 * RAC SelectValue calls function children with every flag false and
 * `selectionMode: "single"` even when the autocomplete is multiple.
 * Official Autocomplete.Value is that SelectValue.
 */
const autocompleteValueItemRenderProps: CollectionItemRenderProps = {
  isHovered: false,
  isPressed: false,
  isSelected: false,
  isFocused: false,
  isFocusVisible: false,
  isDisabled: false,
  selectionMode: "single",
  selectionBehavior: "toggle",
};

function renderAutocompleteItemChildren(children: CollectionItemChildren | undefined) {
  if (typeof children !== "function") return children;
  return children(autocompleteValueItemRenderProps);
}

export const AutocompleteValue = defineComponent({
  name: "HeroAutocompleteValue",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const host = useAutocompleteHost();
    const formatter = useListFormatter();
    return () => {
      const items = host.selectedItems.value;
      const isPlaceholder = items.length === 0;
      const selectionMode = host.selectionMode.value;
      // RAC SelectValue formats every text value, including empty strings.
      const textValue = items.map((item) => item.textValue);
      const rendered = items.map((item) =>
        renderAutocompleteItemChildren(host.rememberedItemChildren(item.key)),
      );
      // The closed collection is not rendered during SSR (no document to teleport
      // into), so the item slot is not remembered yet. Use textValue until it is.
      // A remembered slot that returns null stays null for the single-value path.
      const contentAt = (index: number) => {
        const item = items[index];
        if (!item || typeof host.rememberedItemChildren(item.key) !== "function") {
          return textValue[index] ?? "";
        }
        return rendered[index];
      };
      const selectedText =
        selectionMode === "single" ? (textValue[0] ?? "") : formatter.value.format(textValue);
      let built: unknown;
      if (selectionMode === "single") {
        built = items.length === 0 ? undefined : contentAt(0);
      } else {
        const parts = formatter.value.formatToParts(textValue);
        if (parts.length === 0) {
          built = null;
        } else {
          let index = 0;
          built = parts.map((part) => {
            if (part.type === "element") {
              const child = contentAt(index++);
              // Fragment children must be an array. A string child is frozen, and
              // Vue SSR throws when the child list is null.
              const content =
                child == null || child === "" ? [] : Array.isArray(child) ? child : [child];
              return h(Fragment, { key: index - 1 }, content);
            }
            return part.value;
          });
        }
      }
      // Root placeholder already defaults to the en-US `selectPlaceholder` string.
      const defaultChildren = built ?? host.placeholder.value;
      // Official SelectValue: render props expose source objects (`T | null`),
      // while `state.selectedItems` stays the collection nodes.
      const selectedValues = items.map((item) => item.value ?? null);
      const renderProps = {
        defaultChildren,
        isPlaceholder,
        selectedItems: selectedValues,
        selectedItem: selectedValues[0] ?? null,
        selectedText,
        state: { selectedItems: items },
      };
      const children = slots.default?.(renderProps) ?? defaultChildren;
      return h(
        "span",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: host.slots.value.value({ class: normalizeClass(attrs.class) }),
          "data-slot": "autocomplete-value",
          "data-placeholder": isPlaceholder ? "true" : undefined,
        },
        children as never,
      );
    };
  },
});

export const AutocompleteIndicator = defineComponent({
  name: "HeroAutocompleteIndicator",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const host = useAutocompleteHost();
    const field = useOptionalField();
    const root = useOverlayRoot();
    const deferredOpen = useFrameDeferred(() => host.isOpen.value);
    const isDisabled = computed(() => host.isDisabled.value || host.triggerDisabled.value);
    // Keep SSR deterministic with the field ids, then drop references that do
    // not resolve to an element in the document (e.g. a Label inside a hidden
    // collection item). Fall back to a value/placeholder accessible name so
    // the button is never named only by dangling ids.
    const labelledBy = ref<string | undefined>(field?.labelledBy.value);
    const describedBy = ref<string | undefined>(field?.describedBy.value);

    function existingIds(value: string | undefined): string | undefined {
      if (!value || typeof document === "undefined") return value;
      const ids = value.split(/\s+/).filter((id) => id && document.getElementById(id));
      return ids.length ? ids.join(" ") : undefined;
    }

    function syncFieldIds() {
      labelledBy.value = existingIds(field?.labelledBy.value);
      describedBy.value = existingIds(field?.describedBy.value);
    }

    if (field) {
      watch([field.labelledBy, field.describedBy], () => {
        void nextTick(syncFieldIds);
      });
    }
    onMounted(() => {
      void nextTick(syncFieldIds);
    });

    const fallbackLabel = computed(() => {
      const text = host.selectedItems.value
        .map((item) => item.textValue)
        .filter((value) => value.length > 0)
        .join(", ");
      return text || host.placeholder.value || "Select an item";
    });

    function onKeydown(event: KeyboardEvent) {
      if (isDisabled.value) return;
      if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
        event.preventDefault();
        event.stopPropagation();
        root?.toggle();
        return;
      }
      const isClearKey = event.key === "Backspace" || event.key === "Delete";
      const empty = selectedEmpty(host.selectedKeys.value);
      if (isClearKey && host.hasClearButton() && !empty && !host.isOpen.value) {
        event.preventDefault();
        event.stopPropagation();
        host.setSelectedKeys(new Set());
        host.onClear?.();
        return;
      }
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        event.stopPropagation();
        if (!host.isOpen.value) root?.open();
        return;
      }
      if (event.key === "Escape" && host.isOpen.value) {
        event.preventDefault();
        event.stopPropagation();
        root?.close();
      }
    }

    function onClick(event: MouseEvent) {
      if (isDisabled.value) return;
      // Pointer presses are handled by the trigger's press interaction. This
      // catches keyboard and programmatic activation of the native button.
      if (event.detail === 0) root?.toggle();
    }

    return () => {
      const custom = slots.default?.();
      const className = host.slots.value.indicator({ class: normalizeClass(attrs.class) });
      const open = deferredOpen.value ? "true" : undefined;
      const rest = omitClass(attrs as Record<string, unknown>);
      const indicator =
        custom && custom.length
          ? h(
              "span",
              {
                ...rest,
                class: className,
                "data-slot": "autocomplete-indicator",
                "data-open": open,
              },
              custom,
            )
          : ChevronDownIcon({
              ...rest,
              class: className,
              "data-slot": "autocomplete-default-indicator",
              "data-open": open,
            } as never);
      return h(
        "button",
        {
          type: "button",
          id: host.triggerId.value ?? field?.inputId,
          class: host.slots.value.indicatorButton(),
          "data-slot": "autocomplete-indicator-button",
          disabled: isDisabled.value || undefined,
          "aria-haspopup": "listbox",
          "aria-expanded": host.isOpen.value,
          "aria-controls": host.listId,
          "aria-invalid": host.isInvalid.value || undefined,
          "aria-required": host.isRequired.value || undefined,
          "aria-labelledby": labelledBy.value,
          "aria-label": labelledBy.value ? undefined : fallbackLabel.value,
          "aria-describedby": describedBy.value,
          onKeydown,
          onClick,
          ref: (el: unknown) => {
            host.focusEl.value = el instanceof HTMLElement ? el : null;
          },
        },
        indicator,
      );
    };
  },
});

export const AutocompleteClearButton = defineComponent({
  name: "HeroAutocompleteClearButton",
  inheritAttrs: false,
  emits: {
    click: (_event: MouseEvent) => true,
  },
  setup(_props, { emit, slots }) {
    const attrs = useAttrs();
    const host = useAutocompleteHost();
    const unregister = host.registerClearButton();
    onBeforeUnmount(() => unregister());
    const isDisabled = computed(() => host.triggerDisabled.value || host.isDisabled.value);
    const isEmpty = computed(() => selectedEmpty(host.selectedKeys.value));

    function onPointerdown(event: PointerEvent) {
      event.stopPropagation();
    }
    function onClick(event: MouseEvent) {
      event.preventDefault();
      event.stopPropagation();
      if (!isDisabled.value && !isEmpty.value) {
        host.setSelectedKeys(new Set());
        host.onClear?.();
      }
      emit("click", event);
    }

    return () =>
      h(
        "button",
        {
          ...omitClass(attrs as Record<string, unknown>),
          type: "button",
          tabindex: -1,
          disabled: isDisabled.value || undefined,
          "aria-hidden": isEmpty.value || undefined,
          "aria-label": "Clear selection",
          class: host.slots.value.clearButton({ class: normalizeClass(attrs.class) }),
          "data-slot": "autocomplete-clear-button",
          "data-empty": isEmpty.value ? "true" : undefined,
          onPointerdown,
          onClick,
        },
        slots.default?.() ?? CloseIcon({ "data-slot": "autocomplete-clear-button-icon" }),
      );
  },
});

const HiddenCollection = defineComponent({
  name: "HeroHiddenCollection",
  setup(_, { slots }) {
    provide(hiddenCollectionContextKey, true);
    return () => slots.default?.();
  },
});

export const AutocompletePopover = defineComponent({
  name: "HeroAutocompletePopover",
  inheritAttrs: false,
  props: {
    placement: { type: String as PropType<OverlayPlacement>, default: "bottom" },
    offset: { type: Number, default: 8 },
    shouldFlip: { type: Boolean, default: true },
    portalContainer: { type: Object as PropType<HTMLElement | string | null>, default: null },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const host = useAutocompleteHost();
    const controller = useOverlayRoot();
    if (!controller) throw new Error("Autocomplete.Popover must be used within Autocomplete");
    provideOverlayContent();
    const floating = ref<HTMLElement | null>(null);
    const { present, phase, bind } = useExitHold(controller.isOpen);
    const focusableDescendant = [
      "a[href]",
      "button:not([disabled]):not([tabindex='-1'])",
      "input:not([disabled])",
      "select:not([disabled])",
      "textarea:not([disabled])",
      "[tabindex]:not([tabindex='-1'])",
    ].join(",");
    const focusTarget = computed<HTMLElement | null>(() => {
      if (host.focusEl.value) return host.focusEl.value;
      const trigger = controller.triggerEl.value;
      if (!trigger) return null;
      if (trigger.matches(focusableDescendant)) return trigger;
      return trigger.querySelector<HTMLElement>(focusableDescendant) ?? trigger;
    });
    usePopoverFocusRestore(focusTarget, present);
    watch(
      () => floating.value,
      (el) => bind(el),
    );
    useAnchorPosition({
      trigger: controller.triggerEl,
      floating,
      placement: computed(() => props.placement),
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
      controller.close();
    }
    usePopoverEscape(controller.isOpen, () => controller.close());
    if (typeof document !== "undefined") {
      document.addEventListener("mousedown", onDocumentPointer, true);
      onBeforeUnmount(() => {
        document.removeEventListener("mousedown", onDocumentPointer, true);
      });
    }

    const surface = computed<SurfaceContext>(() => ({ variant: "default" }));
    provide(surfaceContextKey, surface);
    // React Aria builds the Autocomplete collection while the popover is closed, inside
    // a hidden <template>, and hideable fields return null during that pass. Keep the
    // list off-document and mark the pass so SearchField, TextField, and Input do not
    // mount (no form name, no auto-focus) until the popover opens. There is no document
    // during SSR, so the label appears after hydration. A virtualized list only
    // registers its mounted window.
    const collectionTarget = typeof document !== "undefined" ? document.createElement("div") : null;

    return () => {
      if (!present.value) {
        if (!collectionTarget) return null;
        return h(Teleport, { to: collectionTarget }, [
          h(HiddenCollection, {}, () => slots.default?.()),
        ]);
      }
      const presence = toHeroDataAttrs({
        entering: phase.value === "entering",
        exiting: phase.value === "exiting",
      });
      const content = h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          ref: floating,
          class: host.slots.value.popover({ class: normalizeClass(attrs.class) }),
          "data-slot": "autocomplete-popover",
          "data-placement": props.placement,
          ...presence,
        },
        slots.default?.(),
      );
      return h(Teleport, { to: props.portalContainer ?? "body" }, content);
    };
  },
});

export const AutocompleteFilter = defineComponent({
  name: "HeroAutocompleteFilter",
  inheritAttrs: false,
  props: {
    filter: {
      type: Function as PropType<(text: string, input: string) => boolean>,
      default: undefined,
    },
    inputValue: { type: String, default: undefined },
    defaultInputValue: { type: String, default: undefined },
  },
  emits: {
    "update:inputValue": (_value: string) => true,
    "input-change": (_value: string) => true,
    inputChange: (_value: string) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const host = useAutocompleteHost();
    const input = useControllableValue<string>({
      modelValue: () => props.inputValue,
      value: () => undefined,
      defaultValue: () => props.defaultInputValue,
      fallback: "",
      onChange: (value) => {
        emit("update:inputValue", value);
        emit("input-change", value);
        emit("inputChange", value);
      },
    });
    const { contains } = useFilter({ sensitivity: "base" });
    const filterFn = computed(() => props.filter ?? contains);
    provide(listFilterContextKey, {
      isVisible: (textValue: string) => filterFn.value(textValue, input.current.value),
    });
    provide(collectionInputContextKey, {
      inputValue: input.current,
      setInputValue: (value: string) => input.set(value),
      isDisabled: host.isDisabled,
      isReadOnly: computed(() => false),
    });
    // Official RAC Autocomplete (Hero UI Autocomplete.Filter) opts the wrapped
    // collection into virtual focus. DOM focus stays on the search input.
    const collectionEl = ref<HTMLElement | null>(null);
    const focusedNodeId = ref<string | null>(null);
    let pendingInputType = "";
    function forwardKey(event: KeyboardEvent): boolean {
      const list = collectionEl.value;
      if (!list) return false;
      const forwarded = new KeyboardEvent("keydown", {
        key: event.key,
        code: event.code,
        bubbles: true,
        cancelable: true,
        shiftKey: event.shiftKey,
        altKey: event.altKey,
        ctrlKey: event.ctrlKey,
        metaKey: event.metaKey,
      });
      list.dispatchEvent(forwarded);
      return forwarded.defaultPrevented;
    }
    function requestCollectionFocus(focusStrategy?: "first") {
      collectionEl.value?.dispatchEvent(
        new CustomEvent("react-aria-focus", {
          cancelable: true,
          bubbles: true,
          detail: focusStrategy ? { focusStrategy } : {},
        }),
      );
    }
    function requestClearFocus(clearFocusKey: boolean) {
      collectionEl.value?.dispatchEvent(
        new CustomEvent("react-aria-clear-focus", {
          cancelable: true,
          bubbles: true,
          detail: { clearFocusKey },
        }),
      );
    }
    /**
     * `useAutocomplete` `onKeyDown`. Arrow keys move virtual focus in the
     * collection and must not move the text cursor. Space stays in the input.
     * Enter selects the active option. ArrowLeft/ArrowRight clear virtual
     * focus so the caret can move. Typeahead stays off (`disallowTypeAhead`).
     */
    function onKeyDown(event: KeyboardEvent) {
      if (event.isComposing) return;
      if (event.key === " " || event.key === "Tab") return;
      if ((event.key === "a" || event.key === "A") && (event.ctrlKey || event.metaKey)) return;
      // Shift+Home/End with no active option selects text in the input.
      if (
        (event.key === "Home" || event.key === "End") &&
        !focusedNodeId.value &&
        event.shiftKey
      ) {
        return;
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        if (!focusedNodeId.value) return;
        if (!forwardKey(event)) requestClearFocus(false);
        return;
      }
      const navigate =
        event.key === "ArrowDown" ||
        event.key === "ArrowUp" ||
        event.key === "Home" ||
        event.key === "End";
      if (navigate) {
        event.preventDefault();
        requestCollectionFocus();
        forwardKey(event);
        return;
      }
      if (event.key === "Enter" && focusedNodeId.value) {
        forwardKey(event);
        event.preventDefault();
      }
    }
    function onBeforeInput(event: InputEvent) {
      pendingInputType = event.inputType || "";
    }
    /**
     * `useAutocomplete` `onChange`. `disableAutoFocusFirst` stays at its
     * default (false): forward typing virtual-focuses the first item after
     * the collection updates. Backspace, paste, and history clear it.
     */
    function onTextInput(inputType: string) {
      const type = inputType || pendingInputType;
      pendingInputType = "";
      if (!type) return;
      if (
        type === "insertText" ||
        type === "insertCompositionText" ||
        type === "insertFromComposition"
      ) {
        void nextTick(() => requestCollectionFocus("first"));
        return;
      }
      if (type.includes("insert") || type.includes("delete") || type.includes("history")) {
        requestClearFocus(true);
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (event.button !== 0 || event.pointerType === "touch") return;
      if (!focusedNodeId.value) return;
      requestClearFocus(false);
    }
    provide(virtualFocusContextKey, {
      shouldUseVirtualFocus: true,
      collectionId: host.listId,
      collectionEl,
      focusedNodeId,
      onKeyDown,
      onBeforeInput,
      onTextInput,
      onPointerDown,
    });
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: host.slots.value.filter({ class: normalizeClass(attrs.class) }),
          "data-slot": "autocomplete-filter",
        },
        slots.default?.({ inputValue: input.current.value }),
      );
  },
});

export const Autocomplete = Object.assign(AutocompleteRoot, {
  Root: AutocompleteRoot,
  Trigger: AutocompleteTrigger,
  Value: AutocompleteValue,
  Indicator: AutocompleteIndicator,
  ClearButton: AutocompleteClearButton,
  Popover: AutocompletePopover,
  Filter: AutocompleteFilter,
});

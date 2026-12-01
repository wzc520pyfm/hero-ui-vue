import {
  computed,
  defineComponent,
  Fragment,
  h,
  inject,
  onBeforeUnmount,
  provide,
  ref,
  Teleport,
  useAttrs,
  watch,
  type PropType,
} from "vue";
import {
  BehaviorElement,
  focusSafely,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
} from "@hero-ui-vue/behavior";
import { selectVariants, type SelectVariants } from "@heroui/styles";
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
import { usePopoverFocusRestore } from "../overlay/popover-focus-restore";
import {
  listBoxHostContextKey,
  type CollectionItemChildren,
  type CollectionItemRenderProps,
} from "../selection/host";
import { type Key, type Selection, type SelectionMode, toKeySet } from "../selection/keys";
import { surfaceContextKey, type SurfaceContext } from "../surface";
import { normalizeClass, omitClass } from "../utils/class-name";
import {
  selectHostContextKey,
  type SelectHostContext,
  type SelectItemInfo,
  type SelectValue,
} from "./context";

export type { SelectValue };

export type SelectVariant = NonNullable<SelectVariants["variant"]>;

function useSelectHost() {
  const ctx = inject(selectHostContextKey, null);
  if (!ctx) throw new Error("Select compound parts must be used within Select");
  return ctx;
}

function valueToSelection(value: SelectValue | undefined, mode: SelectionMode): Selection {
  if (value == null) return new Set();
  if (Array.isArray(value)) return new Set(value);
  if (mode === "multiple") return new Set([value]);
  return new Set([value]);
}

function selectionToValue(selection: Selection, mode: SelectionMode): SelectValue {
  if (selection === "all") return mode === "multiple" ? [] : null;
  const keys = [...selection];
  if (mode === "multiple") return keys;
  return keys[0] ?? null;
}

function emitValue(
  emit: (e: "update:modelValue" | "change", value: SelectValue) => void,
  value: SelectValue,
) {
  emit("update:modelValue", value);
  emit("change", value);
}

/**
 * RAC SelectValue calls function children with every flag false and
 * `selectionMode: "single"` even when the select is multiple.
 */
const selectValueItemRenderProps: CollectionItemRenderProps = {
  isHovered: false,
  isPressed: false,
  isSelected: false,
  isFocused: false,
  isFocusVisible: false,
  isDisabled: false,
  selectionMode: "single",
  selectionBehavior: "toggle",
};

function renderSelectItemChildren(children: CollectionItemChildren | undefined) {
  if (typeof children !== "function") return children;
  return children(selectValueItemRenderProps);
}

function emitOpen(
  emit: (e: "update:isOpen" | "open-change" | "openChange", value: boolean) => void,
  value: boolean,
) {
  emit("update:isOpen", value);
  emit("open-change", value);
  emit("openChange", value);
}

export const SelectRoot = defineComponent({
  name: "HeroSelect",
  inheritAttrs: false,
  props: {
    placeholder: { type: String, default: "Select an item" },
    selectionMode: { type: String as PropType<SelectionMode>, default: "single" },
    isOpen: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    defaultOpen: { type: Boolean, default: false },
    disabledKeys: { type: [Array, Set, Object] as PropType<Iterable<Key>>, default: undefined },
    isDisabled: { type: Boolean, default: false },
    modelValue: { type: [String, Number, Array] as PropType<SelectValue | undefined>, default: undefined },
    value: { type: [String, Number, Array] as PropType<SelectValue | undefined>, default: undefined },
    defaultValue: { type: [String, Number, Array] as PropType<SelectValue | undefined>, default: undefined },
    isRequired: { type: Boolean, default: false },
    isInvalid: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    name: { type: String, default: undefined },
    autoComplete: { type: String, default: undefined },
    fullWidth: { type: Boolean, default: false },
    variant: { type: String as PropType<SelectVariant>, default: "primary" },
    /** Vue stand-in for React `render={(props) => <div {...props} />}`. */
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
    onClear: { type: Function as PropType<() => void>, default: undefined },
  },
  emits: {
    "update:modelValue": (_value: SelectValue) => true,
    change: (_value: SelectValue) => true,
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
    let clearButtonCount = 0;
    const listId = `select-list-${Math.random().toString(36).slice(2, 9)}`;

    const { current, set } = useControllableValue<SelectValue>({
      modelValue: () => props.modelValue,
      value: () => props.value,
      defaultValue: () => props.defaultValue,
      fallback: null,
      onChange: (value) => emitValue(emit, value),
    });

    const selectedKeys = computed(() => valueToSelection(current.value, props.selectionMode));
    const disabledKeys = computed(() => toKeySet(props.disabledKeys));
    const slotsMap = computed(() =>
      selectVariants({ fullWidth: props.fullWidth, variant: props.variant }),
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
      focus: () => controller.triggerEl.value?.focus(),
    });

    function setSelectedKeys(selection: Selection) {
      set(selectionToValue(selection, props.selectionMode));
      picker.clearErrors();
    }

    function onItemChosen(_key: Key) {
      if (props.selectionMode === "single") controller.close();
    }

    const selectedItems = computed<SelectItemInfo[]>(() => {
      itemTextVersion.value;
      const keys = selectedKeys.value === "all" ? [...itemText.keys()] : [...selectedKeys.value];
      return keys.map((key) => ({
        key,
        textValue: itemText.get(key) ?? String(key),
        value: itemValue.get(key),
      }));
    });

    const host: SelectHostContext = {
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
      onClear: () => {
        // `onClear` is both the official prop and the Vue listener for `clear`.
        emit("clear");
      },
    };
    provide(selectHostContextKey, host);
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
        props.as as string,
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: slotsMap.value.base({ class: normalizeClass(attrs.class) }),
          "data-slot": "select",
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

export const SelectTrigger = defineComponent({
  name: "HeroSelectTrigger",
  inheritAttrs: false,
  props: {
    isDisabled: { type: Boolean, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const host = useSelectHost();
    const field = useOptionalField();
    const root = useOverlayRoot();
    const isDisabled = computed(() => props.isDisabled ?? host.isDisabled.value);
    host.setTriggerDisabled(isDisabled.value);
    watch(isDisabled, (value) => host.setTriggerDisabled(value));

    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: () => {
        if (!isDisabled.value) root?.toggle();
      },
    });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });

    function onKeydown(event: KeyboardEvent) {
      if (isDisabled.value) return;
      const isClearKey = event.key === "Backspace" || event.key === "Delete";
      const empty = selectedEmpty(host.selectedKeys.value);
      if (isClearKey && host.hasClearButton() && !empty && !host.isOpen.value) {
        event.preventDefault();
        host.setSelectedKeys(new Set());
        host.onClear?.();
        return;
      }
      if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter") {
        event.preventDefault();
        if (!host.isOpen.value) root?.open();
      } else if (event.key === "Escape" && host.isOpen.value) {
        event.preventDefault();
        root?.close();
      }
    }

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
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...pressProps,
          ...hoverProps,
          ...focusProps,
          as: "button",
          type: "button",
          id: (attrs.id as string | undefined) ?? field?.inputId,
          class: host.slots.value.trigger({ class: normalizeClass(attrs.class) }),
          disabled: isDisabled.value || undefined,
          "aria-haspopup": "listbox",
          "aria-expanded": host.isOpen.value,
          "aria-controls": host.listId,
          "aria-invalid": host.isInvalid.value || undefined,
          "aria-required": host.isRequired.value || undefined,
          "aria-labelledby": field?.labelledBy.value,
          "aria-describedby": field?.describedBy.value,
          ...toHeroDataAttrs({
            slot: "select-trigger",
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
          onKeydown,
        },
        () => slots.default?.(renderProps) ?? slots.default?.(),
      );
    };
  },
});

function selectedEmpty(selection: Selection) {
  return selection !== "all" && selection.size === 0;
}

export const SelectValue = defineComponent({
  name: "HeroSelectValue",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const host = useSelectHost();
    const formatter = useListFormatter();
    return () => {
      const items = host.selectedItems.value;
      const isPlaceholder = items.length === 0;
      const selectionMode = host.selectionMode.value;
      // RAC SelectValue formats every text value, including empty strings.
      const textValue = items.map((item) => item.textValue);
      const rendered = items.map((item) =>
        renderSelectItemChildren(host.rememberedItemChildren(item.key)),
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
          "data-slot": "select-value",
          "data-placeholder": isPlaceholder ? "true" : undefined,
        },
        children as never,
      );
    };
  },
});

export const SelectIndicator = defineComponent({
  name: "HeroSelectIndicator",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const host = useSelectHost();
    return () => {
      const custom = slots.default?.();
      const className = host.slots.value.indicator({ class: normalizeClass(attrs.class) });
      const open = host.isOpen.value ? "true" : undefined;
      if (custom && custom.length) {
        return h(
          "span",
          {
            ...omitClass(attrs as Record<string, unknown>),
            class: className,
            "data-slot": "select-indicator",
            "data-open": open,
          },
          custom,
        );
      }
      return ChevronDownIcon({
        ...omitClass(attrs as Record<string, unknown>),
        class: className,
        "data-slot": "select-default-indicator",
        "data-open": open,
      } as never);
    };
  },
});

export const SelectClearButton = defineComponent({
  name: "HeroSelectClearButton",
  inheritAttrs: false,
  emits: {
    click: (_event: MouseEvent) => true,
  },
  setup(_props, { emit, slots }) {
    const attrs = useAttrs();
    const host = useSelectHost();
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
        "span",
        {
          ...omitClass(attrs as Record<string, unknown>),
          "aria-hidden": "true",
          class: host.slots.value.clearButton({ class: normalizeClass(attrs.class) }),
          "data-slot": "select-clear-button",
          "data-empty": isEmpty.value ? "true" : undefined,
          onPointerdown,
          onClick,
        },
        slots.default?.() ?? CloseIcon({ "data-slot": "select-clear-button-icon" }),
      );
  },
});

export const SelectPopover = defineComponent({
  name: "HeroSelectPopover",
  inheritAttrs: false,
  props: {
    placement: { type: String as PropType<OverlayPlacement>, default: "bottom" },
    offset: { type: Number, default: 8 },
    shouldFlip: { type: Boolean, default: true },
    portalContainer: { type: Object as PropType<HTMLElement | string | null>, default: null },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const host = useSelectHost();
    const controller = useOverlayRoot();
    if (!controller) throw new Error("Select.Popover must be used within Select");
    provideOverlayContent();
    const floating = ref<HTMLElement | null>(null);
    const { present, phase, bind } = useExitHold(controller.isOpen);
    usePopoverFocusRestore(controller.triggerEl, present);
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
    // React Aria builds the Select collection even while the popover is closed.
    // Keep that render off-document so Select.Value can read textValue without
    // putting a second listbox in the page.
    const collectionTarget = typeof document !== "undefined" ? document.createElement("div") : null;

    watch(
      () => present.value && controller.isOpen.value,
      (open) => {
        if (!open) return;
        requestAnimationFrame(() => {
          const list = floating.value?.querySelector<HTMLElement>("[data-slot='list-box']");
          if (list) focusSafely(list);
        });
      },
    );

    return () => {
      if (!present.value) {
        if (!collectionTarget) return null;
        return h(Teleport, { to: collectionTarget }, slots.default?.());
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
          "data-slot": "select-popover",
          "data-placement": props.placement,
          ...presence,
        },
        slots.default?.(),
      );
      return h(Teleport, { to: props.portalContainer ?? "body" }, content);
    };
  },
});

export const Select = Object.assign(SelectRoot, {
  Root: SelectRoot,
  Trigger: SelectTrigger,
  Value: SelectValue,
  Indicator: SelectIndicator,
  ClearButton: SelectClearButton,
  Popover: SelectPopover,
});

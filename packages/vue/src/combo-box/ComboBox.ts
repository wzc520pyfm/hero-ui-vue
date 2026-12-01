import {
  computed,
  defineComponent,
  h,
  inject,
  nextTick,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  Teleport,
  useAttrs,
  useId,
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
import { comboBoxVariants } from "@heroui/styles";
import {
  createFieldContext,
  fieldContextKey,
  runValidate,
  toErrorList,
  useOptionalForm,
  type ValidateResult,
  type ValidationBehavior,
} from "../field";
import { useControllableValue } from "../field/use-controllable";
import { ChevronDownIcon } from "../icons";
import {
  createOverlayController,
  provideOverlayContent,
  provideOverlayRoot,
  useAnchorPosition,
  useExitHold,
  useOverlayRoot,
  type OverlayPlacement,
} from "../overlay";
import {
  collectionInputContextKey,
  listBoxHostContextKey,
  listFilterContextKey,
  virtualFocusContextKey,
} from "../selection/host";
import { type Key, type Selection, type SelectionMode, toKeySet } from "../selection/keys";
import { useListFormatter } from "../i18n/use-list-formatter";
import { useFilter } from "../selection/use-filter";
import { surfaceContextKey, type SurfaceContext } from "../surface";
import { normalizeClass, omitClass } from "../utils/class-name";
import {
  comboBoxHostContextKey,
  type ComboBoxHostContext,
  type ComboBoxMenuTrigger,
  type ComboBoxValue,
} from "./context";

export type { ComboBoxMenuTrigger, ComboBoxValue };
export type ComboBoxVariant = "primary" | "secondary";

/** Value passed to official `validate`. `selectedKey` is null when nothing is selected. */
export interface ComboBoxValidationValue {
  inputValue: string;
  selectedKey: Key | null;
  selectedKeys: Selection;
}

const REQUIRED_MESSAGE = "Please fill out this field.";

function isComboValueMissing(value: ComboBoxValidationValue, mode: SelectionMode): boolean {
  const noKeys = value.selectedKeys !== "all" && value.selectedKeys.size === 0;
  if (mode === "multiple") return noKeys && value.inputValue.trim() === "";
  return value.selectedKey == null && value.inputValue.trim() === "";
}

function useComboHost() {
  const ctx = inject(comboBoxHostContextKey, null);
  if (!ctx) throw new Error("ComboBox compound parts must be used within ComboBox");
  return ctx;
}

function valueToSelection(value: ComboBoxValue | undefined, mode: SelectionMode): Selection {
  if (value == null) return new Set();
  if (Array.isArray(value)) return new Set(value);
  if (mode === "multiple") return new Set([value]);
  return new Set([value]);
}

function selectionToValue(selection: Selection, mode: SelectionMode): ComboBoxValue {
  if (selection === "all") return mode === "multiple" ? [] : null;
  const keys = [...selection];
  if (mode === "multiple") return keys;
  return keys[0] ?? null;
}

function emitValue(
  emit: (
    e:
      | "update:modelValue"
      | "change"
      | "update:selectedKey"
      | "selection-change"
      | "selectionChange",
    value: ComboBoxValue | Key | null,
  ) => void,
  value: ComboBoxValue,
  mode: SelectionMode,
) {
  emit("update:modelValue", value);
  emit("change", value);
  if (mode === "single") {
    const key = Array.isArray(value) ? (value[0] ?? null) : value;
    emit("update:selectedKey", key);
    emit("selection-change", key);
    emit("selectionChange", key);
  }
}

function emitOpen(
  emit: (e: "update:isOpen" | "open-change" | "openChange", value: boolean) => void,
  value: boolean,
) {
  emit("update:isOpen", value);
  emit("open-change", value);
  emit("openChange", value);
}

export const ComboBoxRoot = defineComponent({
  name: "HeroComboBox",
  inheritAttrs: false,
  props: {
    inputValue: { type: String, default: undefined },
    defaultInputValue: { type: String, default: undefined },
    selectionMode: { type: String as PropType<SelectionMode>, default: "single" },
    selectedKey: { type: [String, Number] as PropType<Key | null | undefined>, default: undefined },
    defaultSelectedKey: { type: [String, Number] as PropType<Key | null | undefined>, default: undefined },
    modelValue: { type: [String, Number, Array] as PropType<ComboBoxValue | undefined>, default: undefined },
    value: { type: [String, Number, Array] as PropType<ComboBoxValue | undefined>, default: undefined },
    defaultValue: { type: [String, Number, Array] as PropType<ComboBoxValue | undefined>, default: undefined },
    isOpen: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    defaultOpen: { type: Boolean, default: false },
    disabledKeys: { type: [Array, Set, Object] as PropType<Iterable<Key>>, default: undefined },
    defaultFilter: {
      type: Function as PropType<(text: string, inputValue: string) => boolean>,
      default: undefined,
    },
    isDisabled: { type: Boolean, default: false },
    isReadOnly: { type: Boolean, default: false },
    isRequired: { type: Boolean, default: false },
    isInvalid: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    /**
     * Official `validate`. Receives `{ inputValue, selectedKey, selectedKeys }`.
     * Return an error message, `true` when valid, or null/undefined.
     */
    validate: {
      type: Function as PropType<(value: ComboBoxValidationValue) => ValidateResult>,
      default: undefined,
    },
    validationBehavior: {
      type: String as PropType<ValidationBehavior>,
      default: undefined,
    },
    name: { type: String, default: undefined },
    formValue: { type: String as PropType<"text" | "key">, default: "key" },
    autoComplete: { type: String, default: undefined },
    allowsCustomValue: { type: Boolean, default: false },
    allowsEmptyCollection: { type: Boolean, default: false },
    menuTrigger: { type: String as PropType<ComboBoxMenuTrigger>, default: "focus" },
    fullWidth: { type: Boolean, default: false },
    variant: { type: String as PropType<ComboBoxVariant>, default: "primary" },
    /** Official `render={(props) => <div {...props} />}`. Default host stays a div. */
    as: { type: [String, Object] as PropType<string | object>, default: "div" },
  },
  emits: {
    "update:modelValue": (_value: ComboBoxValue) => true,
    change: (_value: ComboBoxValue) => true,
    "update:selectedKey": (_value: Key | null) => true,
    "selection-change": (_value: Key | null) => true,
    selectionChange: (_value: Key | null) => true,
    "update:inputValue": (_value: string) => true,
    "input-change": (_value: string) => true,
    inputChange: (_value: string) => true,
    "update:isOpen": (_value: boolean) => true,
    "open-change": (_value: boolean) => true,
    openChange: (_value: boolean) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const itemText = new Map<Key, string>();
    const itemValue = new Map<Key, unknown>();
    const itemCount = ref(0);
    const itemTextVersion = ref(0);
    const listId = `combo-list-${Math.random().toString(36).slice(2, 9)}`;
    const valueId = useId();
    const isValuePresent = ref(false);
    const inputGroupEl = ref<HTMLElement | null>(null);
    const slotsMap = computed(() => comboBoxVariants({ fullWidth: props.fullWidth }));
    const defaultSelection =
      props.defaultValue !== undefined
        ? props.defaultValue
        : props.defaultSelectedKey !== undefined
          ? props.defaultSelectedKey
          : null;
    const { current, set } = useControllableValue<ComboBoxValue>({
      modelValue: () => props.modelValue,
      value: () => (props.value !== undefined ? props.value : props.selectedKey),
      defaultValue: () => defaultSelection,
      fallback: null,
      onChange: (value) => emitValue(emit, value, props.selectionMode),
    });
    const selectedKeys = computed(() => valueToSelection(current.value, props.selectionMode));
    const disabledKeys = computed(() => toKeySet(props.disabledKeys));
    let noteEdit = () => {};
    const input = useControllableValue<string>({
      modelValue: () => props.inputValue,
      value: () => undefined,
      defaultValue: () => props.defaultInputValue,
      fallback: "",
      onChange: (value) => {
        emit("update:inputValue", value);
        emit("input-change", value);
        emit("inputChange", value);
        noteEdit();
      },
    });
    const form = useOptionalForm();
    const validationBehavior = computed(
      () => props.validationBehavior ?? form?.validationBehavior.value ?? "native",
    );
    const serverErrors = computed(() => {
      const name = props.name;
      if (!name || !form || form.isServerErrorCleared(name)) return [];
      return toErrorList(form.validationErrors.value[name]);
    });
    const { field, validation } = createFieldContext({
      // The submitted name stays on the hidden input so `formValue` can choose key or text.
      name: computed(() => undefined),
      isDisabled: computed(() => props.isDisabled),
      isRequired: computed(() => props.isRequired),
      isReadOnly: computed(() => props.isReadOnly),
      isInvalidProp: computed(() => props.isInvalid),
      validationBehavior,
      serverErrors,
      onClearServerError: () => {
        if (props.name) form?.clearServerError(props.name);
      },
    });
    provide(fieldContextKey, field);

    function validationPayload(): ComboBoxValidationValue {
      const value = current.value;
      const selectedKey =
        props.selectionMode === "multiple" || value == null || Array.isArray(value) ? null : value;
      return {
        inputValue: input.current.value,
        selectedKey,
        selectedKeys: valueToSelection(value, props.selectionMode),
      };
    }

    function applyValidate() {
      const value = validationPayload();
      const errors = [...runValidate(props.validate, value)];
      if (
        !errors.length &&
        props.isInvalid === undefined &&
        props.isRequired &&
        isComboValueMissing(value, props.selectionMode)
      ) {
        errors.push(REQUIRED_MESSAGE);
      }
      field.setCustomErrors(errors);
      return errors;
    }

    noteEdit = () => {
      field.clearServerError();
      if (validationBehavior.value === "aria") applyValidate();
      else field.setCustomErrors([]);
    };

    watch(
      () =>
        [
          current.value,
          input.current.value,
          props.isRequired,
          props.validationBehavior,
          props.validate,
          props.selectionMode,
          props.allowsCustomValue,
        ] as const,
      () => {
        if (validationBehavior.value === "aria") applyValidate();
      },
      { immediate: true },
    );

    if (props.name && form) {
      const unregister = form.registerField(props.name, {
        focus: () => field.focusInput(),
        validate: () => {
          const errors = applyValidate();
          // `aria` displays errors and still lets the form submit. `native` blocks it.
          if (validationBehavior.value === "aria") return [];
          return errors.length ? errors : field.validationErrors.value;
        },
        getValue: () => validationPayload(),
      });
      onBeforeUnmount(unregister);
    }

    const inputEdited = ref(false);
    function syncSelectedInput() {
      if (props.selectionMode !== "single" || props.inputValue !== undefined || inputEdited.value) return;
      if (
        props.defaultInputValue !== undefined &&
        props.defaultInputValue !== "" &&
        input.current.value === props.defaultInputValue
      ) {
        return;
      }
      const value = current.value;
      const key = value == null || Array.isArray(value) ? null : value;
      if (key == null) return;
      const text = itemText.get(key);
      if (!text || input.current.value === text) return;
      input.set(text);
    }
    watch(
      () => [itemCount.value, itemTextVersion.value, current.value] as const,
      () => syncSelectedInput(),
      { flush: "post" },
    );
    const controller = createOverlayController({
      isOpen: () => props.isOpen,
      defaultOpen: () => props.defaultOpen,
      onChange: (value) => emitOpen(emit, value),
      canOpen: () => canOpenComboBox(pendingTrigger),
    });
    function openWithTrigger(trigger: ComboBoxMenuTrigger = "focus") {
      if (displayAllItems(trigger) && !controller.isOpen.value) {
        showAllItems.value = true;
      }
      pendingTrigger = trigger;
      if (!canOpenComboBox(trigger)) return;
      controller.setOpen(true);
    }
    function toggleWithTrigger(trigger: ComboBoxMenuTrigger = "manual") {
      if (controller.isOpen.value) {
        controller.close();
        return;
      }
      openWithTrigger(trigger);
    }
    provideOverlayRoot({
      ...controller,
      open: () => openWithTrigger("focus"),
      toggle: () => toggleWithTrigger("manual"),
    });
    watch(inputGroupEl, (el) => {
      if (el) controller.triggerEl.value = el;
    });
    function setSelectedKeys(selection: Selection) {
      set(selectionToValue(selection, props.selectionMode));
      if (props.selectionMode === "single") {
        const key = selection !== "all" ? [...selection][0] : undefined;
        if (key != null) input.set(itemText.get(key) ?? String(key));
      }
      noteEdit();
    }
    function onItemChosen(_key: Key) {
      if (props.selectionMode === "single") controller.close();
    }
    const selectedItems = computed(() => {
      itemTextVersion.value;
      const keys = selectedKeys.value === "all" ? [...itemText.keys()] : [...selectedKeys.value];
      return keys.map((key) => ({
        key,
        textValue: itemText.get(key) ?? String(key),
        value: itemValue.get(key),
      }));
    });
    const { contains } = useFilter({ sensitivity: "base" });
    const filterFn = computed(() => props.defaultFilter ?? contains);
    const showAllItems = ref(false);
    let pendingTrigger: ComboBoxMenuTrigger = "focus";
    const filteredCount = computed(() => {
      itemTextVersion.value;
      const inputValue = input.current.value;
      let count = 0;
      for (const textValue of itemText.values()) {
        if (filterFn.value(textValue, inputValue)) count += 1;
      }
      return count;
    });
    function displayAllItems(trigger: ComboBoxMenuTrigger | undefined): boolean {
      return trigger === "manual" || (trigger === "focus" && props.menuTrigger === "focus");
    }
    // Mirrors official `useComboBoxState`: the menu may open when `allowsEmptyCollection` is
    // set, when the filtered collection has items, or when this open displays the full
    // (unfiltered) collection and the original collection is not empty. The popover keeps
    // that collection mounted off-document while closed, so a display-all open can see it.
    function canOpenComboBox(trigger: ComboBoxMenuTrigger | undefined = pendingTrigger): boolean {
      if (props.allowsEmptyCollection) return true;
      if (filteredCount.value > 0) return true;
      if (displayAllItems(trigger) && itemCount.value > 0) return true;
      return false;
    }
    const closeWhenEmpty = computed(() => {
      if (!controller.isOpen.value) return false;
      if (props.allowsEmptyCollection) return false;
      // While showAllItems is true the unfiltered collection is displayed; do not auto-close
      // just because the (unused) filter would be empty.
      if (showAllItems.value) return false;
      // Items register through the popover content; wait until the collection is populated
      // before deciding the open menu should close on an empty filtered collection.
      if (itemCount.value === 0) return false;
      return filteredCount.value === 0;
    });
    watch(closeWhenEmpty, (shouldClose) => {
      if (shouldClose) controller.close();
    });
    provide(listFilterContextKey, {
      isVisible: (textValue: string) =>
        showAllItems.value || filterFn.value(textValue, input.current.value),
    });
    // `useComboBox` keeps DOM focus on the input. The listbox is created with
    // `shouldUseVirtualFocus`, and `aria-activedescendant` names `getItemId`.
    const collectionEl = ref<HTMLElement | null>(null);
    const focusedNodeId = ref<string | null>(null);
    /** ArrowDown opens with `'first'`, ArrowUp with `'last'`. Consumed on open. */
    let pendingArrowStrategy: "first" | "last" | null = null;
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
    function requestCollectionFocus(focusStrategy?: "first" | "last") {
      collectionEl.value?.dispatchEvent(
        new CustomEvent("react-aria-focus", {
          cancelable: true,
          bubbles: true,
          detail: {
            ...(focusStrategy ? { focusStrategy } : {}),
            // `autoFocus: state.focusStrategy || true` still prefers a selected key.
            preferSelection: true,
          },
        }),
      );
    }
    function clearVirtualFocus() {
      const list = collectionEl.value;
      if (!list) {
        focusedNodeId.value = null;
        return;
      }
      list.dispatchEvent(
        new CustomEvent("react-aria-clear-focus", {
          cancelable: true,
          bubbles: true,
          detail: { clearFocusKey: true },
        }),
      );
    }
    /**
     * Listbox `autoFocus` runs once the open menu's collection is mounted.
     * Closing teleports that collection off-document, so the strategy cannot
     * be applied on the keydown that opens the menu.
     */
    function applyOpenAutoFocus(strategy: "first" | "last" | null, attempt = 0) {
      void nextTick(() => {
        if (!controller.isOpen.value) return;
        if (!collectionEl.value) {
          if (attempt < 5) applyOpenAutoFocus(strategy, attempt + 1);
          return;
        }
        requestCollectionFocus(strategy ?? undefined);
      });
    }
    watch(controller.isOpen, (open) => {
      if (!open) {
        pendingArrowStrategy = null;
        clearVirtualFocus();
        return;
      }
      const strategy = pendingArrowStrategy;
      pendingArrowStrategy = null;
      applyOpenAutoFocus(strategy);
    });
    onMounted(() => {
      if (controller.isOpen.value) applyOpenAutoFocus(null);
    });
    /**
     * `useComboBoxState` `selectedKey` is null in multiple mode, so commit
     * restores `""` unless `allowsCustomValue` keeps the typed text.
     */
    function commitItemText(): string {
      if (props.selectionMode !== "single") return "";
      const value = current.value;
      const key = value == null || Array.isArray(value) ? null : value;
      if (key == null) return "";
      return itemText.get(key) ?? "";
    }
    function selectionIsControlled(): boolean {
      return (
        props.modelValue !== undefined || props.value !== undefined || props.selectedKey !== undefined
      );
    }
    function closeMenu() {
      if (controller.isOpen.value) controller.close();
    }
    /**
     * `commitSelection`. When both the value and the input are controlled,
     * notify and close without writing the input. Otherwise restore the
     * selected item's text.
     */
    function commitSelection() {
      const text = commitItemText();
      if (selectionIsControlled() && props.inputValue !== undefined) {
        if (props.selectionMode === "multiple" || input.current.value !== text) {
          emitValue(
            emit,
            current.value ?? (props.selectionMode === "multiple" ? [] : null),
            props.selectionMode,
          );
        }
        closeMenu();
        return;
      }
      if (input.current.value !== text) input.set(text);
      closeMenu();
    }
    /** `commitCustomValue`. Single mode clears the selection and keeps the typed text. */
    function commitCustomValue() {
      if (props.selectionMode === "multiple") {
        closeMenu();
        return;
      }
      set(null);
      closeMenu();
    }
    /**
     * `commitValue`. `allowsCustomValue` commits the custom text when it
     * differs from the selected item, and commits the selection when it matches.
     */
    function commitValue() {
      if (props.allowsCustomValue && input.current.value !== commitItemText()) {
        commitCustomValue();
        return;
      }
      commitSelection();
    }
    /**
     * `useComboBox` `onKeyDown` while the field is editable.
     * When the menu is open, collection navigation (arrows / Home / End) runs
     * first and DOM focus stays on the input. ArrowDown then opens with
     * `'first'` and ArrowUp with `'last'` (`shouldPreventDefault: false`).
     * ArrowLeft / ArrowRight clear `focusedKey` without preventing the caret.
     * Enter always calls `commit()`. `shouldPreventDefault` is `state.isOpen`:
     * an open menu commits even when nothing is virtually focused. A focused
     * option is selected; otherwise `commitValue()` resets the input.
     * Read-only and disabled fields skip this chain. PageUp / PageDown stay on
     * the listbox port and are not forwarded.
     */
    function onKeyDown(event: KeyboardEvent) {
      if (props.isDisabled || props.isReadOnly || event.isComposing) return;
      const menuOpen = controller.isOpen.value;
      const navigate =
        event.key === "ArrowDown" ||
        event.key === "ArrowUp" ||
        event.key === "Home" ||
        event.key === "End";
      if (menuOpen && navigate) {
        // Shift+Home/End with no focused key selects text in the input.
        const shiftBoundary =
          (event.key === "Home" || event.key === "End") && event.shiftKey && !focusedNodeId.value;
        if (!shiftBoundary) {
          event.preventDefault();
          forwardKey(event);
        }
      }
      if (event.key === "Enter") {
        if (menuOpen) event.preventDefault();
        if (menuOpen && focusedNodeId.value) {
          forwardKey(event);
          return;
        }
        commitValue();
        return;
      }
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        // Already-open menus keep the key `useSelectableCollection` just moved.
        // `open('first' | 'last')` only chooses the key when the menu was closed.
        if (!menuOpen) {
          pendingArrowStrategy = event.key === "ArrowDown" ? "first" : "last";
          openWithTrigger("manual");
          if (!controller.isOpen.value) pendingArrowStrategy = null;
        }
        return;
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        // `setFocusedKey(null)`. The caret still moves (`shouldPreventDefault: false`).
        if (focusedNodeId.value) clearVirtualFocus();
      }
    }
    provide(virtualFocusContextKey, {
      shouldUseVirtualFocus: true,
      collectionId: listId,
      collectionEl,
      focusedNodeId,
      onKeyDown,
      onBeforeInput: () => {},
      onTextInput: () => {},
      onPointerDown: () => {},
    });
    provide(listBoxHostContextKey, {
      selectionMode: computed(() => props.selectionMode),
      selectedKeys,
      disabledKeys,
      setSelectedKeys,
      onItemChosen,
      rememberItem: (item) => {
        const known = itemText.get(item.key);
        if (known === undefined) itemCount.value += 1;
        if (known === item.textValue && itemValue.get(item.key) === item.value) return;
        itemText.set(item.key, item.textValue);
        itemValue.set(item.key, item.value);
        itemTextVersion.value += 1;
      },
      listId,
    });
    provide(collectionInputContextKey, {
      inputValue: input.current,
      setInputValue: (value: string) => {
        // `useComboBoxState` clears `focusedKey` when the input value changes.
        if (value !== input.current.value) clearVirtualFocus();
        inputEdited.value = true;
        input.set(value);
        // Official: input value changes clear showAllItems and open with trigger "input".
        showAllItems.value = false;
        if (!props.isReadOnly && !props.isDisabled) {
          if (props.menuTrigger !== "manual") {
            if (props.menuTrigger === "input" || controller.isOpen.value) openWithTrigger("input");
          } else if (controller.isOpen.value) {
            // Keep an already-open manual menu in sync with the filtered collection.
            openWithTrigger("input");
          }
        }
        // Auto-close when the (now un-displayed) filter is empty.
        if (
          controller.isOpen.value &&
          !showAllItems.value &&
          !props.allowsEmptyCollection &&
          filteredCount.value === 0
        ) {
          controller.close();
        }
      },
      isDisabled: computed(() => props.isDisabled),
      isReadOnly: computed(() => props.isReadOnly),
      isRequired: computed(() => props.isRequired),
      isInvalid: computed(() => validation.value.isInvalid),
      onInvalid: () => {
        applyValidate();
      },
      onFocus: () => {
        if (props.menuTrigger === "focus" && !props.isReadOnly && !props.isDisabled) {
          openWithTrigger("focus");
        }
      },
      onInput: () => {
        if (props.menuTrigger === "input" && !props.isReadOnly && !props.isDisabled) {
          openWithTrigger("input");
        }
      },
      open: openWithTrigger,
      toggle: toggleWithTrigger,
      listId,
      isOpen: controller.isOpen,
    });
    const host: ComboBoxHostContext = {
      slots: slotsMap,
      // Official mapping: the root `variant` travels through ComboBox context for children
      // (the inner Input picks it up); it is NOT passed into `comboBoxVariants({ fullWidth })`.
      variant: computed(() => props.variant),
      isOpen: controller.isOpen,
      isDisabled: computed(() => props.isDisabled),
      isReadOnly: computed(() => props.isReadOnly),
      isInvalid: computed(() => validation.value.isInvalid),
      isRequired: computed(() => props.isRequired),
      inputValue: input.current,
      selectedItems,
      setInputGroupEl: (el) => {
        inputGroupEl.value = el;
      },
      valueId,
      isValuePresent,
    };
    provide(comboBoxHostContextKey, host);
    return () => {
      const hidden =
        props.name != null
          ? h("input", {
              type: "hidden",
              name: props.name,
              value:
                props.formValue === "text" || props.allowsCustomValue
                  ? input.current.value
                  : current.value == null
                    ? ""
                    : Array.isArray(current.value)
                      ? current.value.join(",")
                      : String(current.value),
              autocomplete: props.autoComplete,
            })
          : null;
      return h(
        BehaviorElement,
        {
          ...omitClass(attrs as Record<string, unknown>),
          as: props.as,
          class: slotsMap.value.base({ class: normalizeClass(attrs.class) }),
          "data-slot": "combo-box",
          ...toHeroDataAttrs({
            disabled: props.isDisabled,
            invalid: validation.value.isInvalid,
            readonly: props.isReadOnly,
            open: controller.isOpen.value,
          }),
        },
        () => [hidden, slots.default?.()],
      );
    };
  },
});

export const ComboBoxInputGroup = defineComponent({
  name: "HeroComboBoxInputGroup",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const host = useComboHost();
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          ref: (el: unknown) => host.setInputGroupEl((el as HTMLElement) ?? null),
          class: host.slots.value.inputGroup({ class: normalizeClass(attrs.class) }),
          "data-slot": "combo-box-input-group",
        },
        slots.default?.(),
      );
  },
});

export const ComboBoxValue = defineComponent({
  name: "HeroComboBoxValue",
  inheritAttrs: false,
  props: {
    placeholder: { type: String, default: undefined },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const host = useComboHost();
    const formatter = useListFormatter();
    onMounted(() => {
      host.isValuePresent.value = true;
    });
    onBeforeUnmount(() => {
      host.isValuePresent.value = false;
    });
    return () => {
      const items = host.selectedItems.value;
      const isPlaceholder = items.length === 0;
      const selectedText = formatter.value.format(
        items.map((item) => item.textValue || "").filter((value) => value !== ""),
      );
      const defaultChildren = selectedText || props.placeholder || "";
      return h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          id: host.valueId,
          class: host.slots.value.value({ class: normalizeClass(attrs.class) }),
          "data-slot": "combo-box-value",
          "data-placeholder": isPlaceholder ? "true" : undefined,
        },
        slots.default?.({
          defaultChildren,
          isPlaceholder,
          // Official ComboBoxValue: source objects (`T | null`), not nodes.
          selectedItems: items.map((item) => item.value ?? null),
          selectedText,
          state: {
            selectedItems: items,
            selectedItem: items[0],
          },
        }) ?? defaultChildren,
      );
    };
  },
});

export const ComboBoxTrigger = defineComponent({
  name: "HeroComboBoxTrigger",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const host = useComboHost();
    const root = useOverlayRoot();
    const isDisabled = computed(() => host.isDisabled.value || host.isReadOnly.value);
    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: () => {
        if (!isDisabled.value) (root as any)?.toggle?.("manual");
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
          as: "button",
          type: "button",
          tabindex: -1,
          class: host.slots.value.trigger({ class: normalizeClass(attrs.class) }),
          "aria-label": (attrs["aria-label"] as string | undefined) ?? "Show suggestions",
          ...toHeroDataAttrs({
            slot: "combo-box-trigger",
            open: host.isOpen.value,
            pressed: isPressed.value,
            hovered: isHovered.value,
            focused: isFocused.value,
            focusVisible: isFocusVisible.value,
            disabled: isDisabled.value,
          }),
        },
        () =>
          slots.default?.() ??
          ChevronDownIcon({ "data-slot": "combo-box-trigger-default-icon" } as never),
      );
  },
});

export const ComboBoxPopover = defineComponent({
  name: "HeroComboBoxPopover",
  inheritAttrs: false,
  props: {
    placement: { type: String as PropType<OverlayPlacement>, default: "bottom" },
    offset: { type: Number, default: 8 },
    shouldFlip: { type: Boolean, default: true },
    portalContainer: { type: Object as PropType<HTMLElement | string | null>, default: null },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const host = useComboHost();
    const controller = useOverlayRoot();
    if (!controller) throw new Error("ComboBox.Popover must be used within ComboBox");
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
    // React Aria builds the ComboBox collection even while the popover is closed.
    // Keep that render off-document so the input and ComboBox.Value can read textValue
    // without putting a second listbox in the page. There is no document during SSR,
    // so the label appears after hydration. A virtualized list only registers its window.
    const collectionTarget = typeof document !== "undefined" ? document.createElement("div") : null;
    return () => {
      if (!present.value) {
        if (!collectionTarget) return null;
        return h(Teleport, { to: collectionTarget }, slots.default?.());
      }
      const presence = toHeroDataAttrs({
        entering: phase.value === "entering",
        exiting: phase.value === "exiting",
      });
      return h(
        Teleport,
        { to: props.portalContainer ?? "body" },
        h(
          "div",
          {
            ...omitClass(attrs as Record<string, unknown>),
            ref: floating,
            class: host.slots.value.popover({ class: normalizeClass(attrs.class) }),
            "data-slot": "combo-box-popover",
            "data-placement": props.placement,
            ...presence,
          },
          slots.default?.(),
        ),
      );
    };
  },
});

export const ComboBox = Object.assign(ComboBoxRoot, {
  Root: ComboBoxRoot,
  InputGroup: ComboBoxInputGroup,
  Value: ComboBoxValue,
  Trigger: ComboBoxTrigger,
  Popover: ComboBoxPopover,
});

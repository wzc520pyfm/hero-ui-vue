import {
  computed,
  defineComponent,
  cloneVNode,
  h,
  inject,
  onBeforeUnmount,
  onMounted,
  onUpdated,
  provide,
  ref,
  Teleport,
  useAttrs,
  watch,
  type ComputedRef,
  type InjectionKey,
  type PropType,
  type Ref,
} from "vue";
import {
  BehaviorElement,
  focusSafely,
  toHeroDataAttrs,
  useFocusVisible,
  useHover,
  usePress,
} from "@hero-ui-vue/behavior";
import { dropdownVariants, menuItemVariants, menuSectionVariants, menuVariants } from "@heroui/styles";
import { ChevronRightIcon } from "../icons";
import {
  createOverlayController,
  provideOverlayContent,
  provideOverlayExplicitTrigger,
  provideOverlayRoot,
  useAnchorPosition,
  useExitHold,
  useOverlayRoot,
  type OverlayPlacement,
} from "../overlay";
import { usePopoverEscape, usePopoverFocusRestore } from "../overlay/popover-focus-restore";
import { flattenVNodes } from "../utils/vnode";
import {
  isKeySelected,
  normalizeSelection,
  type Key,
  type Selection,
  type SelectionMode,
  textFromChildren,
  toKeySet,
} from "../selection/keys";
import { surfaceContextKey, type SurfaceContext } from "../surface";
import { normalizeClass, omitClass } from "../utils/class-name";

const slotsRoot = dropdownVariants();

type MenuItemRecord = {
  key: Key;
  textValue: string;
  disabled: boolean;
  el: HTMLElement | null;
  activate: () => void;
};

type DropdownMenuContext = {
  selectionMode: ComputedRef<SelectionMode>;
  selectedKeys: ComputedRef<Selection>;
  disabledKeys: ComputedRef<Set<Key>>;
  focusedKey: Ref<Key | null>;
  isSelected: (key: Key) => boolean;
  isItemDisabled: (key: Key) => boolean;
  select: (key: Key) => void;
  action: (key: Key, options?: { close?: boolean }) => void;
  focusItem: (key: Key) => void;
  registerItem: (item: MenuItemRecord) => () => void;
  items: () => MenuItemRecord[];
  closeRoot: () => void;
};

const dropdownMenuContextKey: InjectionKey<DropdownMenuContext> = Symbol("hero-ui-vue.dropdown-menu");
const dropdownItemContextKey: InjectionKey<{
  isSelected: ComputedRef<boolean>;
  isDisabled: ComputedRef<boolean>;
  isFocused: ComputedRef<boolean>;
  isPressed: ComputedRef<boolean>;
  hasSubmenu: ComputedRef<boolean>;
  slots: ComputedRef<ReturnType<typeof menuItemVariants>>;
}> = Symbol("hero-ui-vue.dropdown-item");
const dropdownSubmenuContextKey: InjectionKey<{ hasSubmenu: ComputedRef<boolean> }> = Symbol(
  "hero-ui-vue.dropdown-submenu",
);

function emitOpen(
  emit: (e: "update:isOpen" | "open-change" | "openChange", value: boolean) => void,
  value: boolean,
) {
  emit("update:isOpen", value);
  emit("open-change", value);
  emit("openChange", value);
}

export const DropdownRoot = defineComponent({
  name: "HeroDropdown",
  inheritAttrs: false,
  props: {
    isOpen: { type: Boolean as PropType<boolean | undefined>, default: undefined },
    defaultOpen: { type: Boolean, default: false },
    trigger: { type: String as PropType<"press" | "longPress">, default: "press" },
  },
  emits: {
    "update:isOpen": (_value: boolean) => true,
    "open-change": (_value: boolean) => true,
    openChange: (_value: boolean) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const controller = createOverlayController({
      isOpen: () => props.isOpen,
      defaultOpen: () => props.defaultOpen,
      onChange: (value) => emitOpen(emit, value),
    });
    provideOverlayRoot(controller);
    provide(dropdownTriggerModeKey, computed(() => props.trigger));
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: slotsRoot.root({ class: normalizeClass(attrs.class) }),
          "data-slot": "dropdown",
        },
        slots.default?.(),
      );
  },
});

const dropdownTriggerModeKey: InjectionKey<ComputedRef<"press" | "longPress">> = Symbol(
  "hero-ui-vue.dropdown-trigger-mode",
);

export const DropdownTrigger = defineComponent({
  name: "HeroDropdownTrigger",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const root = useOverlayRoot();
    const mode = inject(dropdownTriggerModeKey, computed(() => "press" as const));
    const isDisabled = computed(() => false);
    let longPressTimer: ReturnType<typeof setTimeout> | undefined;
    provideOverlayExplicitTrigger();
    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: () => {
        if (mode.value === "press") root?.toggle();
      },
    });
    const { isFocusVisible, focusProps } = useFocusVisible({ isDisabled });
    // A `display: contents` wrapper is not a reliable event target: happy-dom
    // sometimes does not bubble pointer events through it, so a Button trigger
    // never opens. Listen on the button element itself.
    let wrapsButton = false;
    let hostEl: HTMLElement | null = null;
    let bound: HTMLElement | null = null;
    let detachPress = () => {};
    function handledOnButton(event: Event) {
      // The button listener already ran. Ignore the bubbled copy so the menu
      // toggles once. A press whose target is the contents wrapper itself
      // (tests, or a hit on the host) still runs here.
      if (!wrapsButton || bound == null || event.currentTarget === bound) return false;
      const target = event.target;
      return target instanceof Node && bound.contains(target);
    }
    function onPointerdown(event: PointerEvent) {
      if (handledOnButton(event)) return;
      (pressProps as { onPointerdown: (event: PointerEvent) => void }).onPointerdown(event);
      if (mode.value !== "longPress") return;
      longPressTimer = setTimeout(() => root?.open(), 500);
    }
    function onPointerup(event: PointerEvent) {
      if (handledOnButton(event)) return;
      (pressProps as { onPointerup: (event: PointerEvent) => void }).onPointerup(event);
      clearTimeout(longPressTimer);
    }
    function detachButtonPress() {
      detachPress();
      detachPress = () => {};
      bound = null;
    }
    function attachButtonPress(target: HTMLElement) {
      if (bound === target) return;
      detachButtonPress();
      const cancel = (event: PointerEvent) => {
        clearTimeout(longPressTimer);
        pressProps.onPointercancel(event);
      };
      target.addEventListener("pointerdown", onPointerdown);
      target.addEventListener("pointerup", onPointerup);
      target.addEventListener("pointercancel", cancel);
      target.addEventListener("keydown", pressProps.onKeydown);
      target.addEventListener("keyup", pressProps.onKeyup);
      bound = target;
      detachPress = () => {
        target.removeEventListener("pointerdown", onPointerdown);
        target.removeEventListener("pointerup", onPointerup);
        target.removeEventListener("pointercancel", cancel);
        target.removeEventListener("keydown", pressProps.onKeydown);
        target.removeEventListener("keyup", pressProps.onKeyup);
      };
    }
    function syncPressTarget() {
      const node = hostEl;
      if (!(node instanceof HTMLElement)) return;
      const button = wrapsButton ? node.querySelector("button") : null;
      const target = button instanceof HTMLElement ? button : node;
      if (root) root.triggerEl.value = target;
      if (wrapsButton && button instanceof HTMLElement) attachButtonPress(button);
      else detachButtonPress();
    }
    onMounted(syncPressTarget);
    onUpdated(syncPressTarget);
    onBeforeUnmount(() => {
      clearTimeout(longPressTimer);
      detachButtonPress();
    });
    return () => {
      const children = slots.default?.() ?? [];
      // Official usage puts the HeroUI Button itself in the menu trigger, so the
      // trigger box and the button are the same element. Vue keeps an explicit
      // Trigger, but a wrapper box would scale on :active in addition to the
      // button. `display: contents` leaves one painted control.
      const flat = flattenVNodes(children);
      wrapsButton =
        flat.length === 1 &&
        (flat[0].type === "button" ||
          (typeof flat[0].type === "object" &&
            (flat[0].type as { name?: string }).name === "HeroButton"));
      const expanded = root?.isOpen.value ? "true" : "false";
      const rendered = wrapsButton
        ? flat.map((node) =>
            cloneVNode(node, {
              "aria-haspopup": "menu",
              "aria-expanded": expanded,
            }),
          )
        : children;
      return h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          ...pressProps,
          ...(wrapsButton ? {} : focusProps),
          onPointerdown,
          onPointerup,
          onPointercancel: (event: PointerEvent) => {
            if (handledOnButton(event)) return;
            clearTimeout(longPressTimer);
            pressProps.onPointercancel(event);
          },
          onKeydown: (event: KeyboardEvent) => {
            if (handledOnButton(event)) return;
            pressProps.onKeydown(event);
          },
          onKeyup: (event: KeyboardEvent) => {
            if (handledOnButton(event)) return;
            pressProps.onKeyup(event);
          },
          class: slotsRoot.trigger({ class: normalizeClass(attrs.class) }),
          style: wrapsButton ? { display: "contents" } : undefined,
          role: wrapsButton ? undefined : "button",
          tabindex: wrapsButton ? undefined : 0,
          "data-slot": "dropdown-trigger",
          "data-pressed": !wrapsButton && isPressed.value ? "true" : undefined,
          "data-focus-visible": !wrapsButton && isFocusVisible.value ? "true" : undefined,
          "aria-haspopup": wrapsButton ? undefined : "menu",
          "aria-expanded": wrapsButton ? undefined : expanded,
          ref: (el: unknown) => {
            hostEl = el instanceof HTMLElement ? el : null;
            syncPressTarget();
          },
        },
        rendered,
      );
    };
  },
});

export const DropdownPopover = defineComponent({
  name: "HeroDropdownPopover",
  inheritAttrs: false,
  props: {
    placement: { type: String as PropType<OverlayPlacement>, default: "bottom" },
    offset: { type: Number, default: 8 },
    shouldFlip: { type: Boolean, default: true },
    portalContainer: { type: Object as PropType<HTMLElement | string | null>, default: null },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const controller = useOverlayRoot();
    if (!controller) throw new Error("Dropdown.Popover must be used within Dropdown");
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
    usePopoverEscape(controller.isOpen, () => controller.close());
    if (typeof document !== "undefined") {
      document.addEventListener("mousedown", onDocumentPointer, true);
      onBeforeUnmount(() => {
        document.removeEventListener("mousedown", onDocumentPointer, true);
      });
    }
    const surface = computed<SurfaceContext>(() => ({ variant: "default" }));
    provide(surfaceContextKey, surface);
    watch(
      () => present.value && controller.isOpen.value,
      (open) => {
        if (!open) return;
        requestAnimationFrame(() => {
          const menu = floating.value?.querySelector<HTMLElement>("[data-slot='dropdown-menu']");
          if (menu) focusSafely(menu);
        });
      },
    );
    return () => {
      if (!present.value) return null;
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
            class: slotsRoot.popover({ class: normalizeClass(attrs.class) }),
            "data-slot": "dropdown-popover",
            "data-placement": props.placement,
            ...presence,
          },
          slots.default?.(),
        ),
      );
    };
  },
});

export const DropdownMenu = defineComponent({
  name: "HeroDropdownMenu",
  inheritAttrs: false,
  props: {
    selectionMode: { type: String as PropType<SelectionMode>, default: "none" },
    selectedKeys: { type: [Array, Set, String, Object] as PropType<Selection | Iterable<Key>>, default: undefined },
    defaultSelectedKeys: {
      type: [Array, Set, String, Object] as PropType<Selection | Iterable<Key>>,
      default: undefined,
    },
    disabledKeys: { type: [Array, Set, Object] as PropType<Iterable<Key>>, default: undefined },
  },
  emits: {
    "update:selectedKeys": (_value: Selection) => true,
    "selection-change": (_value: Selection) => true,
    selectionChange: (_value: Selection) => true,
    action: (_key: Key) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const overlay = useOverlayRoot();
    const items: MenuItemRecord[] = [];
    const internal = ref<Selection>(normalizeSelection(props.defaultSelectedKeys));
    const selectedKeys = computed<Selection>({
      get() {
        return props.selectedKeys !== undefined
          ? (normalizeSelection(props.selectedKeys))
          : internal.value;
      },
      set(value) {
        if (props.selectedKeys === undefined) internal.value = value;
        emit("update:selectedKeys", value);
        emit("selection-change", value);
        emit("selectionChange", value);
      },
    });
    const focusedKey = ref<Key | null>(null);
    const disabledKeys = computed(() => toKeySet(props.disabledKeys));
    let typeahead = "";
    let typeaheadTimer: ReturnType<typeof setTimeout> | undefined;
    const ctx: DropdownMenuContext = {
      selectionMode: computed(() => props.selectionMode),
      selectedKeys,
      disabledKeys,
      focusedKey,
      isSelected: (key) => isKeySelected(selectedKeys.value, key, items.map((item) => item.key)),
      isItemDisabled: (key) => disabledKeys.value.has(key),
      select(key: Key) {
        if (ctx.isItemDisabled(key) || props.selectionMode === "none") return;
        if (props.selectionMode === "single") {
          selectedKeys.value = new Set([key]);
          return;
        }
        const next = new Set(selectedKeys.value === "all" ? items.map((item) => item.key) : selectedKeys.value);
        if (selectedKeys.value === "all") {
          next.delete(key);
          selectedKeys.value = next;
          return;
        }
        if (next.has(key)) next.delete(key);
        else next.add(key);
        selectedKeys.value = next;
      },
      action(key: Key, options?: { close?: boolean }) {
        if (ctx.isItemDisabled(key)) return;
        emit("action", key);
        const close =
          options?.close ?? (props.selectionMode === "none" || props.selectionMode === "single");
        if (close) overlay?.close();
      },
      focusItem(key: Key) {
        focusedKey.value = key;
        const item = items.find((entry) => entry.key === key)?.el;
        if (item) focusSafely(item);
      },
      registerItem(item) {
        items.push(item);
        return () => {
          const index = items.indexOf(item);
          if (index >= 0) items.splice(index, 1);
        };
      },
      items: () => items,
      closeRoot: () => overlay?.close(),
    };
    provide(dropdownMenuContextKey, ctx);
    function enabledItems() {
      return items.filter((item) => !ctx.isItemDisabled(item.key));
    }
    function moveFocus(delta: number, toEnd = false) {
      const enabled = enabledItems();
      if (!enabled.length) return;
      if (toEnd) {
        ctx.focusItem(delta < 0 ? enabled[0].key : enabled[enabled.length - 1].key);
        return;
      }
      const current = enabled.findIndex((item) => item.key === focusedKey.value);
      const nextIndex = current < 0 ? 0 : (current + delta + enabled.length) % enabled.length;
      ctx.focusItem(enabled[nextIndex].key);
    }
    function onKeydown(event: KeyboardEvent) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        moveFocus(1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        moveFocus(-1);
      } else if (event.key === "Home") {
        event.preventDefault();
        moveFocus(-1, true);
      } else if (event.key === "End") {
        event.preventDefault();
        moveFocus(1, true);
      } else if (event.key === "Enter" || event.key === " ") {
        if (focusedKey.value != null) {
          event.preventDefault();
          const item = items.find((entry) => entry.key === focusedKey.value);
          if (item) item.activate();
          else {
            ctx.select(focusedKey.value);
            ctx.action(focusedKey.value);
          }
        }
      } else if (event.key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
        typeahead += event.key.toLowerCase();
        clearTimeout(typeaheadTimer);
        typeaheadTimer = setTimeout(() => {
          typeahead = "";
        }, 500);
        const enabled = enabledItems();
        const match = enabled.find((item) => item.textValue.toLowerCase().startsWith(typeahead));
        if (match) ctx.focusItem(match.key);
      }
    }
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: [menuVariants(), slotsRoot.menu({ class: normalizeClass(attrs.class) })]
            .filter(Boolean)
            .join(" "),
          "data-slot": "dropdown-menu",
          "data-selection-mode": props.selectionMode !== "none" ? props.selectionMode : undefined,
          role: "menu",
          tabindex: focusedKey.value == null ? 0 : -1,
          "aria-multiselectable": props.selectionMode === "multiple" ? "true" : undefined,
          onKeydown,
        },
        slots.default?.(),
      );
  },
});

export const DropdownItem = defineComponent({
  name: "HeroDropdownItem",
  inheritAttrs: false,
  props: {
    id: { type: [String, Number] as PropType<Key>, default: undefined },
    textValue: { type: String, default: undefined },
    variant: { type: String as PropType<"default" | "danger">, default: "default" },
    isDisabled: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const menu = inject(dropdownMenuContextKey, null);
    const submenu = inject(dropdownSubmenuContextKey, null);
    const autoId = `dropdown-item-${Math.random().toString(36).slice(2, 9)}`;
    const key = computed(() => props.id ?? autoId);
    const el = ref<HTMLElement | null>(null);
    const extractedText = ref(props.textValue ?? String(key.value));
    const textValue = computed(() => props.textValue ?? extractedText.value);
    const isDisabled = computed(() => props.isDisabled || Boolean(menu?.isItemDisabled(key.value)));
    const isSelected = computed(() => Boolean(menu?.isSelected(key.value)));
    const isFocused = computed(() => menu?.focusedKey.value === key.value);
    const hasSubmenu = computed(() => Boolean(submenu?.hasSubmenu.value));
    const itemSlots = computed(() => menuItemVariants({ variant: props.variant }));
    const record: MenuItemRecord = {
      key: key.value,
      textValue: textValue.value,
      disabled: isDisabled.value,
      el: null,
      activate: () => {
        menu?.select(key.value);
        menu?.action(key.value);
      },
    };
    const unregister = menu?.registerItem(record);
    onBeforeUnmount(() => unregister?.());
    const { isPressed, pressProps } = usePress({
      isDisabled,
      onPress: () => {
        menu?.focusItem(key.value);
        if (hasSubmenu.value) return;
        menu?.select(key.value);
        menu?.action(key.value);
      },
    });
    const { isHovered, hoverProps } = useHover({ isDisabled });
    const { isFocused: isDomFocused, isFocusVisible, focusProps } = useFocusVisible({ isDisabled });
    provide(dropdownItemContextKey, {
      isSelected,
      isDisabled,
      isFocused,
      isPressed,
      hasSubmenu,
      slots: itemSlots,
    });
    const role = computed(() => {
      if (hasSubmenu.value) return "menuitem";
      if (menu?.selectionMode.value === "multiple") return "menuitemcheckbox";
      if (menu?.selectionMode.value === "single") return "menuitemradio";
      return "menuitem";
    });
    return () => {
      record.key = key.value;
      record.el = el.value;
      record.disabled = isDisabled.value;
      if (props.textValue == null) {
        const extracted = textFromChildren(slots.default?.());
        if (extracted) extractedText.value = extracted;
      }
      record.textValue = textValue.value;
      const renderProps = {
        isSelected: isSelected.value,
        isFocused: isFocused.value,
        isDisabled: isDisabled.value,
        isPressed: isPressed.value,
      };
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
          role: role.value,
          tabindex: isFocused.value ? 0 : -1,
          class: itemSlots.value.item({ class: normalizeClass(attrs.class) }),
          "aria-checked":
            role.value === "menuitemcheckbox" || role.value === "menuitemradio"
              ? isSelected.value
              : undefined,
          "aria-disabled": isDisabled.value || undefined,
          "aria-haspopup": hasSubmenu.value ? "menu" : undefined,
          "aria-expanded": hasSubmenu.value ? submenuOpen(submenu) : undefined,
          ...toHeroDataAttrs({
            slot: "menu-item",
            selected: isSelected.value,
            disabled: isDisabled.value,
            focused: isFocused.value || isDomFocused.value,
            pressed: isPressed.value,
            hovered: isHovered.value,
            focusVisible: isFocusVisible.value,
            open: hasSubmenu.value ? Boolean(submenuOpen(submenu)) : undefined,
          }),
          "data-selection-mode":
            menu?.selectionMode.value && menu.selectionMode.value !== "none"
              ? menu.selectionMode.value
              : undefined,
          "data-has-submenu": hasSubmenu.value ? "true" : undefined,
        },
        () => slots.default?.(renderProps) ?? slots.default?.(),
      );
    };
  },
});

function submenuOpen(submenu: { isOpen?: ComputedRef<boolean> } | null | undefined) {
  return submenu && "isOpen" in submenu && (submenu as { isOpen?: ComputedRef<boolean> }).isOpen
    ? Boolean((submenu as { isOpen: ComputedRef<boolean> }).isOpen.value)
    : undefined;
}

export const DropdownItemIndicator = defineComponent({
  name: "HeroDropdownItemIndicator",
  inheritAttrs: false,
  props: {
    type: { type: String as PropType<"checkmark" | "dot">, default: "checkmark" },
  },
  setup(props, { slots }) {
    const attrs = useAttrs();
    const item = inject(dropdownItemContextKey, null);
    return () => {
      const isSelected = item?.isSelected.value ?? false;
      const content =
        slots.default?.({ isSelected, isIndeterminate: false }) ??
        (props.type === "dot"
          ? h(
              "svg",
              {
                "aria-hidden": "true",
                "data-slot": "menu-item-indicator--dot",
                fill: "currentColor",
                role: "presentation",
                viewBox: "0 0 16 16",
                xmlns: "http://www.w3.org/2000/xml",
              },
              h("path", {
                "clip-rule": "evenodd",
                d: "M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14",
                "fill-rule": "evenodd",
              }),
            )
          : h(
              "svg",
              {
                "aria-hidden": "true",
                "data-slot": "menu-item-indicator--checkmark",
                fill: "none",
                role: "presentation",
                stroke: "currentColor",
                "stroke-dasharray": 22,
                "stroke-dashoffset": isSelected ? 44 : 66,
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": 2,
                viewBox: "0 0 17 18",
              },
              h("polyline", { points: "1 9 7 14 15 4" }),
            ));
      return h(
        "span",
        {
          ...omitClass(attrs as Record<string, unknown>),
          "aria-hidden": "true",
          class: item?.slots.value.indicator({ class: normalizeClass(attrs.class) }),
          "data-slot": "menu-item-indicator",
          "data-type": props.type,
          "data-visible": isSelected || undefined,
        },
        content,
      );
    };
  },
});

export const DropdownSubmenuIndicator = defineComponent({
  name: "HeroDropdownSubmenuIndicator",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const item = inject(dropdownItemContextKey, null);
    return () => {
      if (!item?.hasSubmenu.value) return null;
      return h(
        "span",
        {
          ...omitClass(attrs as Record<string, unknown>),
          "aria-hidden": "true",
          class: item.slots.value.submenuIndicator({ class: normalizeClass(attrs.class) }),
          "data-slot": "submenu-indicator",
        },
        slots.default?.() ?? ChevronRightIcon(),
      );
    };
  },
});

export const DropdownSubmenuTrigger = defineComponent({
  name: "HeroDropdownSubmenuTrigger",
  inheritAttrs: false,
  setup(_props, { slots }) {
    const attrs = useAttrs();
    const local = createOverlayController({
      defaultOpen: () => false,
      onChange: () => undefined,
    });
    provideOverlayRoot(local);
    const hasSubmenu = computed(() => true);
    provide(dropdownSubmenuContextKey, { hasSubmenu, isOpen: local.isOpen } as never);
    let hostEl: HTMLElement | null = null;
    // RAC SubmenuTrigger's triggerRef is the menu item. That item is what
    // FocusScope restores when it was focused, and the fallback when focus
    // never left the body.
    function syncSubmenuTrigger() {
      const item = hostEl?.querySelector<HTMLElement>("[data-slot='menu-item']");
      if (item) local.triggerEl.value = item;
    }
    onMounted(syncSubmenuTrigger);
    onUpdated(syncSubmenuTrigger);
    let closeTimer: ReturnType<typeof setTimeout> | undefined;
    function openSoon() {
      clearTimeout(closeTimer);
      local.open();
    }
    function closeSoon() {
      clearTimeout(closeTimer);
      closeTimer = setTimeout(() => local.close(), 200);
    }
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          "data-slot": "dropdown-submenu-trigger",
          ref: (el: unknown) => {
            hostEl = el instanceof HTMLElement ? el : null;
            syncSubmenuTrigger();
          },
          onMouseenter: openSoon,
          onMouseleave: closeSoon,
          onKeydown: (event: KeyboardEvent) => {
            if (event.key === "ArrowRight" || event.key === "Enter") {
              event.preventDefault();
              local.open();
            } else if (event.key === "ArrowLeft") {
              event.preventDefault();
              local.close();
            }
          },
        },
        slots.default?.(),
      );
  },
});

export const DropdownSection = defineComponent({
  name: "HeroDropdownSection",
  inheritAttrs: false,
  props: {
    selectionMode: {
      type: String as PropType<SelectionMode | undefined>,
      default: undefined,
    },
    selectedKeys: {
      type: [Array, Set, String, Object] as PropType<Selection | Iterable<Key> | undefined>,
      default: undefined,
    },
    defaultSelectedKeys: {
      type: [Array, Set, String, Object] as PropType<Selection | Iterable<Key> | undefined>,
      default: undefined,
    },
  },
  emits: {
    "update:selectedKeys": (_value: Selection) => true,
    "selection-change": (_value: Selection) => true,
    selectionChange: (_value: Selection) => true,
  },
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const parent = inject(dropdownMenuContextKey, null);
    const internal = ref<Selection>(normalizeSelection(props.defaultSelectedKeys));
    const selectedKeys = computed<Selection>({
      get() {
        return props.selectedKeys !== undefined
          ? normalizeSelection(props.selectedKeys)
          : internal.value;
      },
      set(value) {
        if (props.selectedKeys === undefined) internal.value = value;
        emit("update:selectedKeys", value);
        emit("selection-change", value);
        emit("selectionChange", value);
      },
    });
    // Section selection is independent of Dropdown.Menu selectedKeys.
    if (parent && props.selectionMode) {
      const sectionItems: MenuItemRecord[] = [];
      const mode = computed(() => props.selectionMode as SelectionMode);
      const section: DropdownMenuContext = {
        selectionMode: mode,
        selectedKeys,
        disabledKeys: parent.disabledKeys,
        focusedKey: parent.focusedKey,
        isSelected: (key) =>
          isKeySelected(
            selectedKeys.value,
            key,
            sectionItems.map((item) => item.key),
          ),
        isItemDisabled: parent.isItemDisabled,
        select(key) {
          if (parent.isItemDisabled(key) || mode.value === "none") return;
          if (mode.value === "single") {
            selectedKeys.value = new Set([key]);
            return;
          }
          const next = new Set(
            selectedKeys.value === "all"
              ? sectionItems.map((item) => item.key)
              : selectedKeys.value,
          );
          if (next.has(key)) next.delete(key);
          else next.add(key);
          selectedKeys.value = next;
        },
        action(key, options) {
          parent.action(key, { close: false, ...options });
        },
        focusItem: parent.focusItem,
        registerItem(item) {
          sectionItems.push(item);
          const unregister = parent.registerItem(item);
          return () => {
            const index = sectionItems.indexOf(item);
            if (index >= 0) sectionItems.splice(index, 1);
            unregister();
          };
        },
        items: parent.items,
        closeRoot: parent.closeRoot,
      };
      provide(dropdownMenuContextKey, section);
    }
    return () =>
      h(
        "div",
        {
          ...omitClass(attrs as Record<string, unknown>),
          class: menuSectionVariants({ class: normalizeClass(attrs.class) }),
          "data-slot": "menu-section",
          role: "group",
          "data-selection-mode": props.selectionMode || undefined,
        },
        slots.default?.(),
      );
  },
});

export const Dropdown = Object.assign(DropdownRoot, {
  Root: DropdownRoot,
  Trigger: DropdownTrigger,
  Popover: DropdownPopover,
  Menu: DropdownMenu,
  Section: DropdownSection,
  Item: DropdownItem,
  ItemIndicator: DropdownItemIndicator,
  SubmenuIndicator: DropdownSubmenuIndicator,
  SubmenuTrigger: DropdownSubmenuTrigger,
});

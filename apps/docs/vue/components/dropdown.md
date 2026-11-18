---
title: Dropdown
description: A dropdown displays a list of actions or options that a user can choose
---

## Usage

```tsx
import { Button, Dropdown } from "@hero-ui-vue/vue";
```

<Demo name="dropdown/Basic" />

## Anatomy

```tsx
import { Button, Description, Dropdown, Header, Kbd, Label, Separator } from "@hero-ui-vue/vue";

export default () => (
  <Dropdown>
    <Dropdown.Trigger>
      <Button />
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu>
        <Dropdown.Item>
          <Label />
          <Description />
          <Kbd />
          <Dropdown.ItemIndicator />
        </Dropdown.Item>
        <Separator />
        <Dropdown.Section>
          <Header />
          <Dropdown.Item />
        </Dropdown.Section>
        <Dropdown.SubmenuTrigger>
          <Dropdown.Item>
            <Label />
            <Dropdown.SubmenuIndicator />
          </Dropdown.Item>
          <Dropdown.Popover>
            <Dropdown.Menu>
              <Dropdown.Item />
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown.SubmenuTrigger>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
)
```

## Examples

### With Icons

Icon paths match the official Gravity UI glyphs. Vue keeps an explicit `Dropdown.Trigger`. Official `slot="keyboard"` is not a Vue slot name here; `Kbd` is a normal child of the item.

<Demo name="dropdown/WithIcons" />

### With Descriptions

<Demo name="dropdown/WithDescriptions" />

### With Disabled Items

<Demo name="dropdown/WithDisabledItems" />

### With Sections

<Demo name="dropdown/WithSections" />

### With Multiple Selection

<Demo name="dropdown/Multiple" />

### Controlled

<Demo name="dropdown/Controlled" />

### Controlled Open State

<Demo name="dropdown/ControlledOpen" />

### Selection

<Demo name="dropdown/Selection" />

### Submenu

<Demo name="dropdown/Submenu" />

### Long Press Trigger

<Demo name="dropdown/LongPress" />

### Single With Custom Indicator

`Dropdown.ItemIndicator`'s scoped slot receives `{ isSelected }`.

<Demo name="dropdown/SingleWithCustomIndicator" />

### With Section Level Selection

`Dropdown.Section` `selection-mode` and `v-model:selected-keys` are independent of `Dropdown.Menu`. Choosing a row in one section does not change the other section, and the menu stays open.

<Demo name="dropdown/WithSectionLevelSelection" />

### With Keyboard Shortcuts

Official `slot="keyboard"` is a React Aria collection slot, not a Vue slot. Render `Kbd` as a normal child of the item. `class="ms-auto"` keeps it on the inline end.

<Demo name="dropdown/WithKeyboardShortcuts" />

### With Custom Submenu Indicator

<Demo name="dropdown/WithCustomSubmenuIndicator" />

### Custom Trigger

A trigger that is not a single `Button` stays a real box (`role="button"`, `tabindex="0"`) so an avatar can open the menu. Icon paths are the Gravity UI glyphs, inlined.

<Demo name="dropdown/CustomTrigger" />

## Customization

### Tailwind CSS

<Demo name="dropdown/CustomStyles" />

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([dropdown.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/dropdown.css), [menu-item.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/menu-item.css))

- `.dropdown`, `.dropdown__trigger`, `.dropdown__popover`, `.dropdown__menu`
- Menu items: `.menu`, `.menu-item`, `.menu-item__indicator`, `.menu-item--danger`, `.menu-section`
- Indicator slots: `menu-item-indicator--checkmark`, `menu-item-indicator--dot`, `submenu-indicator`

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/dropdown) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

The root only manages open state. Selection and actions live on `Dropdown.Menu`, which is official **key-based** API. `selectionMode` defaults to `"none"` (actions, not a select).

| Official React | Hero UI Vue |
| --- | --- |
| `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` |
| `trigger` | `"press" \| "longPress"` (default `"press"`) |
| Menu `selectedKeys` / `onSelectionChange` | `v-model:selected-keys` + `@selection-change` |
| Menu `onAction` | `@action` |
| `Dropdown.ItemIndicator` `type` | `"checkmark" \| "dot"` (default `"checkmark"`) |

`longPress` is a simplified ~500ms press. The long-press example is on this page. `Dropdown.Section` can own `selectionMode` and `selectedKeys` without writing them onto `Dropdown.Menu`. Iconify is not a dependency; icon examples inline the Gravity UI paths.

`Dropdown.Trigger` stays explicit. When it wraps a single `Button`, the trigger host uses `display: contents` so the button is the only painted control (official usage puts that button directly in the menu trigger). The button then carries `aria-haspopup="menu"` and `aria-expanded`.

### Not yet ported

Custom indicator, section-level selection, keyboard shortcuts, custom submenu indicator, custom trigger, and Tailwind examples follow the live HeroUI page. Iconify is still not a dependency; those icons are inlined Gravity UI paths.

There is no remaining Dropdown example from the current HeroUI page in this leftover list.

Official `Dropdown.Popover` `placement` defaults to `"bottom"` (Vue previously defaulted `"bottom start"`). Official React can treat a non-Item child as an implicit trigger; Vue keeps an explicit `Dropdown.Trigger` because the default slot cannot distinguish a trigger from menu content. Do not omit `Dropdown.Trigger`.

`Dropdown.Menu` emits official `data-selection-mode` when selection is not `"none"`. Menu items also emit `data-selection-mode` (required by `@heroui/styles` `.menu-item[data-selection-mode="multiple"]`) and `data-has-submenu="true"` when a submenu is present.

## API Reference

### Dropdown

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` / `defaultOpen` | `boolean` | - | `v-model:is-open` |
| `trigger` | `"press" \| "longPress"` | `"press"` | How the menu opens |

### Dropdown.Menu

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selectionMode` | `"none" \| "single" \| "multiple"` | `"none"` | Selection behavior |
| `selectedKeys` / `defaultSelectedKeys` | `"all" \| Set<Key>` | - | `v-model:selected-keys` |
| `disabledKeys` | `Iterable<Key>` | - | Disabled item keys |

`none` and `single` close the menu after an action; `multiple` stays open. A `Dropdown.Section` with its own `selectionMode` updates only that section and does not close the menu.

## Related Components

- [Button](/vue/components/button)
- [Popover](/vue/components/popover)
- [ListBox](/vue/components/list-box)

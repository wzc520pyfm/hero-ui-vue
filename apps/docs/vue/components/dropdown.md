---
title: Dropdown
description: A dropdown displays a list of actions or options that a user can choose
---

## Usage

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

### With Single Selection

<Demo name="dropdown/Selection" />

### Single With Custom Indicator

`Dropdown.ItemIndicator`'s scoped slot receives `{ isSelected, isIndeterminate }`. `isIndeterminate` is always `false`.

<Demo name="dropdown/SingleWithCustomIndicator" />

### With Section Level Selection

`Dropdown.Section` `selection-mode` and `v-model:selected-keys` are independent of `Dropdown.Menu`. Choosing a row in one section does not change the other section, and the menu stays open.

<Demo name="dropdown/WithSectionLevelSelection" />

### With Keyboard Shortcuts

Official `slot="keyboard"` is a React Aria collection slot, not a Vue slot. Render `Kbd` as a normal child of the item. `class="ms-auto"` keeps it on the inline end.

<Demo name="dropdown/WithKeyboardShortcuts" />

### With Submenus

<Demo name="dropdown/Submenu" />

### With Custom Submenu Indicator

<Demo name="dropdown/WithCustomSubmenuIndicator" />

### Custom Trigger

A trigger that is not a single `Button` stays a real box (`role="button"`, `tabindex="0"`) so an avatar can open the menu. Icon paths are the Gravity UI glyphs, inlined.

<Demo name="dropdown/CustomTrigger" />

### Long Press Trigger

<Demo name="dropdown/LongPress" />

## Customization

### Tailwind CSS

<Demo name="dropdown/CustomStyles" />

### Global CSS

To customize the Dropdown component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .dropdown {
    @apply flex flex-col gap-1;
  }

  .dropdown__trigger {
    @apply outline-none;
  }

  .dropdown__popover {
    @apply rounded-lg border border-border bg-overlay p-2;
  }

  .dropdown__menu {
    @apply flex flex-col gap-1;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Dropdown component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/dropdown.css)):

#### Base Classes [!toc]
- `.dropdown` - Base dropdown container
- `.dropdown__trigger` - The button or element that triggers the dropdown
- `.dropdown__popover` - The popover container
- `.dropdown__menu` - The menu container inside the popover

#### State Classes [!toc]
- `.dropdown__trigger[data-focus-visible="true"]` - Focused trigger state
- `.dropdown__trigger[data-disabled="true"]` - Disabled trigger state
- `.dropdown__trigger[data-pressed="true"]` - Pressed trigger state
- `.dropdown__popover[data-entering]` - Entering animation state
- `.dropdown__popover[data-exiting]` - Exiting animation state
- `.dropdown__menu[data-selection-mode="single"]` - Single selection mode
- `.dropdown__menu[data-selection-mode="multiple"]` - Multiple selection mode

### Menu Component Classes

The Dropdown component uses Menu, MenuItem, and MenuSection as base components. These classes are also available for customization:

#### Menu Classes [!toc]
- `.menu` - Base menu container ([menu.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/menu.css))
  - `[data-slot="separator"]` - Separator elements within the menu

#### MenuItem Classes [!toc]
- `.menu-item` - Base menu item container ([menu-item.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/menu-item.css))
- `.menu-item__indicator` - Selection indicator (checkmark or dot)
  - `[data-slot="menu-item-indicator--checkmark"]` - Checkmark indicator SVG
  - `[data-slot="menu-item-indicator--dot"]` - Dot indicator SVG
- `.menu-item__indicator--submenu` - Submenu indicator (chevron)
- `.menu-item--default` - Default variant styling
- `.menu-item--danger` - Danger variant styling

#### MenuItem State Classes [!toc]
- `.menu-item[data-focus-visible="true"]` - Focused item state (keyboard focus)
- `.menu-item[data-focus="true"]` - Focused item state
- `.menu-item[data-pressed]` - Pressed item state
- `.menu-item[data-hovered]` - Hovered item state
- `.menu-item[data-selected="true"]` - Selected item state
- `.menu-item[data-disabled]` - Disabled item state
- `.menu-item[data-has-submenu="true"]` - Item with submenu
- `.menu-item[data-selection-mode="single"]` - Single selection mode
- `.menu-item[data-selection-mode="multiple"]` - Multiple selection mode
- `.menu-item[aria-checked="true"]` - Checked item (ARIA)
- `.menu-item[aria-selected="true"]` - Selected item (ARIA)

#### MenuSection Classes [!toc]
- `.menu-section` - Base menu section container ([menu-section.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/menu-section.css))

### Interactive States

The component supports both CSS pseudo-classes and data attributes for flexibility:

- **Hover**: `:hover` or `[data-hovered="true"]` on trigger and items
- **Focus**: `:focus-visible` or `[data-focus-visible="true"]` on trigger and items
- **Disabled**: `:disabled` or `[data-disabled="true"]` on trigger and items
- **Pressed**: `:active` or `[data-pressed="true"]` on trigger and items
- **Selected**: `[data-selected="true"]` or `[aria-selected="true"]` on items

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

`none` and `single` close the menu after an action; `multiple` stays open. A `Dropdown.Section` with its own `selectionMode` updates only that section and does not close the menu.

### Dropdown

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isOpen` | `boolean` | - | Sets the open state of the menu (controlled) |
| `defaultOpen` | `boolean` | - | Sets the default open state of the menu (uncontrolled) |
| `@open-change` | `(isOpen: boolean) => void` | - | Handler called when the open state changes |
| `trigger` | `"press" \| "longPress"` | `"press"` | The type of interaction that triggers the menu |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `ReactNode` | - | Dropdown content |

### Dropdown.Trigger

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `ReactNode \| RenderFunction` | - | Trigger content or render function |

All [Button](https://react-spectrum.adobe.com/react-aria/Button.html) props are also supported when using a Button as the trigger.

### Dropdown.Popover

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `placement` | `"bottom" \| "bottom left" \| "bottom right" \| "bottom start" \| "bottom end" \| "top" \| "top left" \| "top right" \| "top start" \| "top end" \| "left" \| "left top" \| "left bottom" \| "start" \| "start top" \| "start bottom" \| "right" \| "right top" \| "right bottom" \| "end" \| "end top" \| "end bottom"` | `"bottom"` | Placement of the popover relative to the trigger |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `ReactNode` | - | Content children |

All [Popover](https://react-spectrum.adobe.com/react-aria/Popover.html) props are also supported.

### Dropdown.Menu

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `selectionMode` | `"single" \| "multiple" \| "none"` | `"none"` | Whether single or multiple selection is enabled |
| `selectedKeys` | `Iterable<Key>` | - | The currently selected keys (controlled) |
| `defaultSelectedKeys` | `Iterable<Key>` | - | The initial selected keys (uncontrolled) |
| `@selection-change` | `(keys: Selection) => void` | - | Handler called when the selection changes |
| `disabledKeys` | `Iterable<Key>` | - | Keys of disabled items |
| `@action` | `(key: Key) => void` | - | Handler called when an item is activated |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `ReactNode` | - | Menu content |

All [Menu](https://react-spectrum.adobe.com/react-aria/Menu.html#menu) props are also supported.

### Dropdown.Section

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `selectionMode` | `"single" \| "multiple"` | - | Selection mode for items within this section |
| `selectedKeys` | `Iterable<Key>` | - | The currently selected keys (controlled) |
| `defaultSelectedKeys` | `Iterable<Key>` | - | The initial selected keys (uncontrolled) |
| `@selection-change` | `(keys: Selection) => void` | - | Handler called when the selection changes |
| `disabledKeys` | `Iterable<Key>` | - | Keys of disabled items |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `ReactNode` | - | Section content |

All [MenuSection](https://react-spectrum.adobe.com/react-aria/Menu.html#menusection) props are also supported.

### Dropdown.Item

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `Key` | - | Unique identifier for the item |
| `textValue` | `string` | - | Text content of the item for typeahead |
| `variant` | `"default" \| "danger"` | `"default"` | Visual variant of the item |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `ReactNode \| RenderFunction` | - | Item content or render function |

All [MenuItem](https://react-spectrum.adobe.com/react-aria/Menu.html#menuitem) props are also supported.

### Dropdown.ItemIndicator

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Additional CSS classes |
| `type` | `"checkmark" \| "dot"` | `"checkmark"` | Type of indicator to display |
| `default slot` | `ReactNode \| RenderFunction` | - | Custom indicator content or render function |

When using a render function, these values are provided:

| Prop | Type | Description |
|------|------|-------------|
| `isSelected` | `boolean` | Whether the item is selected |
| `isIndeterminate` | `boolean` | Whether the item is in an indeterminate state |

This port always passes `isIndeterminate` as `false`.

### Dropdown.SubmenuIndicator

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `ReactNode` | - | Custom indicator content |

### Dropdown.SubmenuTrigger

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `ReactNode` | - | Submenu trigger content |

All [SubmenuTrigger](https://react-spectrum.adobe.com/react-aria/Menu.html#submenutrigger) props are also supported.

### Render Props

When using render functions with Dropdown.Item, these values are provided:

| Prop | Type | Description |
|------|------|-------------|
| `isSelected` | `boolean` | Whether the item is selected |
| `isFocused` | `boolean` | Whether the item is focused |
| `isDisabled` | `boolean` | Whether the item is disabled |
| `isPressed` | `boolean` | Whether the item is being pressed |

## Accessibility

The Dropdown component implements the ARIA menu pattern and provides:

- Full keyboard navigation support (arrow keys, home/end, typeahead)
- Screen reader announcements for actions and selection changes
- Proper focus management
- Support for disabled states
- Long press interaction support
- Submenu navigation

For more information, see the [React Aria Menu documentation](https://react-spectrum.adobe.com/react-aria/Menu.html#menu).

## Related Components

<RelatedComponents component="dropdown" />

---
title: Dropdown
description: A dropdown displays a list of actions or options that a user can choose
---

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

`longPress` is a simplified ~500ms press. Official Gravity / Iconify icon demos are rewritten with text items. Section-level independently controlled `selectedKeys` is not fully ported as a separate model.

Official `Dropdown.Popover` `placement` defaults to `"bottom"` (Vue previously defaulted `"bottom start"`). Official React can treat a non-Item child as an implicit trigger; Vue keeps an explicit `Dropdown.Trigger` because the default slot cannot distinguish a trigger from menu content. Do not omit `Dropdown.Trigger`.

`Dropdown.Menu` emits official `data-selection-mode` when selection is not `"none"`. Menu items also emit `data-selection-mode` (required by `@heroui/styles` `.menu-item[data-selection-mode="multiple"]`) and `data-has-submenu="true"` when a submenu is present.

## Usage

```tsx
import { Button, Dropdown } from "@hero-ui-vue/vue";
```

<Demo name="dropdown/Basic" />

## Anatomy

```tsx
import { Button, Dropdown, Header, Kbd, Label, Separator } from "@hero-ui-vue/vue";

export default () => (
  <Dropdown>
    <Dropdown.Trigger>
      <Button />
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu>
        <Dropdown.Item>
          <Label />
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

### Selection

<Demo name="dropdown/Selection" />

### Submenu

<Demo name="dropdown/Submenu" />

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([dropdown.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/dropdown.css), [menu-item.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/menu-item.css))

- `.dropdown`, `.dropdown__trigger`, `.dropdown__popover`, `.dropdown__menu`
- Menu items: `.menu`, `.menu-item`, `.menu-item__indicator`, `.menu-item--danger`, `.menu-section`
- Indicator slots: `menu-item-indicator--checkmark`, `menu-item-indicator--dot`, `submenu-indicator`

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

`none` and `single` close the menu after an action; `multiple` stays open.

## Related Components

- [Button](/vue/components/button)
- [Popover](/vue/components/popover)
- [ListBox](/vue/components/list-box)

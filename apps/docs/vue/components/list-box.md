---
title: ListBox
description: A listbox displays a list of options and allows a user to select one or more of them
---

## Usage

<Demo name="list-box/Basic" />

## Anatomy

```tsx
import { Description, Header, Label, ListBox } from "@hero-ui-vue/vue";

export default () => (
  <ListBox>
    <ListBox.Item>
      <Label />
      <Description />
      <ListBox.ItemIndicator />
    </ListBox.Item>
    <ListBox.Section>
      <Header />
      <ListBox.Item>
        <Label />
      </ListBox.Item>
    </ListBox.Section>
  </ListBox>
)
```

## Examples

### With Disabled Items

`SquarePlus`, `Pencil`, and `TrashBin` from Gravity UI are omitted. The item label, description, and shortcut stay.

<Demo name="list-box/Disabled" />

### With Sections

<Demo name="list-box/Sections" />

### Multi Select

<Demo name="list-box/Multiple" />

### Controlled

`v-model:selected-keys` maps `selectedKeys` / `onSelectionChange`. The Gravity UI `Check` icon is a text checkmark in the `ItemIndicator` slot (`isSelected`).

<Demo name="list-box/Controlled" />

### Virtualization

ListBox supports virtualization through [Virtualizer](https://react-aria.adobe.com/Virtualizer), enabling efficient rendering of large datasets by displaying only the rows visible within the viewport.

The example matches the official Hero UI 3.2.8 demo: 1000 users, `Virtualizer` with `ListLayout`, `rowHeight` 50, and a 400×300 scrollport (`h-[400px] w-[300px] overflow-y-auto`). React `items={(user) => ...}` maps to the default slot `{ item, index }`. The list is the scrollport. Visible rows, section headers, and loading rows share one content box. A section `Header` takes `headingHeight` (default 48) in that order, and `gap` sits between rows with no extra gap after the last row.

<Demo name="list-box/Virtualization" />

### Custom Check Icon

<Demo name="list-box/CustomCheckIcon" />

### Render Function

React `render={(props) => <div {...props} data-custom="true" />}` on `ListBox`, and `render={(props) => <span {...props} data-custom="foo" />}` on each `ListBox.Item`, map to the `as` prop plus fallthrough attributes. `as` replaces the element (default `"div"` for the list and for each item). The component still applies list behavior, classes, and ARIA onto that host. Item content render props stay on the scoped slot.

<Demo name="list-box/RenderFunction" />

## Customization

### Tailwind CSS

<Demo name="list-box/CustomStyles" />

### Global CSS

To customize the ListBox component classes, you can use the `@layer components` directive. [Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .list-box {
    @apply rounded-lg border border-border bg-surface p-2;
  }

  .list-box-item {
    @apply rounded px-2 py-1 cursor-pointer;
  }

  .list-box-item--danger {
    @apply text-danger;
  }

  .list-box-item__indicator {
    @apply text-accent;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The ListBox component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/list-box.css)):

#### Base Classes

- `.list-box` - Base listbox container
- `.list-box-item` - Individual listbox item
- `.list-box-item__indicator` - Selection indicator icon
- `.list-box-section` - Section container for grouping items

#### Variant Classes

- `.list-box--default` - Default variant styling
- `.list-box--danger` - Danger variant styling
- `.list-box-item--default` - Default item variant
- `.list-box-item--danger` - Danger item variant

#### State Classes

- `.list-box-item[data-selected="true"]` - Selected item state
- `.list-box-item[data-focus-visible="true"]` - Focused item state
- `.list-box-item[data-disabled="true"]` - Disabled item state
- `.list-box-item__indicator[data-visible="true"]` - Visible indicator state

### Interactive States

The component supports both CSS pseudo-classes and data attributes for flexibility:

- **Hover**: `:hover` or `[data-hovered="true"]` on item
- **Focus**: `:focus-visible` or `[data-focus-visible="true"]` on item
- **Selected**: `[data-selected="true"]` on item
- **Disabled**: `:disabled` or `[data-disabled="true"]` on item

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/list-box) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

Official ListBox is **key-based** (`selectedKeys` / `onSelectionChange`). This port does not invent a `value` model.

| Official React | Hero UI Vue |
| --- | --- |
| `selectedKeys` / `onSelectionChange` | `v-model:selected-keys` + `@selection-change` (also emits `selectionChange`) |
| `defaultSelectedKeys` | `default-selected-keys` |
| `disabledKeys` | `disabled-keys` |
| `onAction` | `@action` |
| `selectionMode` | `selection-mode` (default `"single"`) |
| `className` | `class` |
| `render` | `as` (default `"div"`) plus fallthrough attributes such as `data-custom` |
| `items` + render function `(user) => …` | `:items` + default slot `{ item, index }` |
| `layout` / `layoutOptions` | `:layout` / `:layout-options` |
| `ListBox.Item` / `ItemIndicator` render props | scoped slot `{ isSelected, isFocused, isDisabled, isPressed }` |

`ListBox.Section` anatomy uses the official standalone `Header` (`data-slot="header"`), which is exported from `@hero-ui-vue/vue`. `Virtualizer`, `ListLayout`, and `EmptyState` are exported. `ListLayout` windows `ListBox` `items`, `ListBox.Collection`, and section `Header` rows on one axis.

### Not yet ported

- Gravity UI / Iconify icons are not dependencies. File-action examples keep `Label`, `Description`, and `Kbd`. Controlled selection and the custom indicator use a text checkmark in the `ItemIndicator` slot.
- `dropIndicatorThickness` is listed on official `ListLayout` (default 2) and is not read. HeroUI 3.2.8 does not document a ListBox drop indicator or a drag-and-drop example. Table row reorder reads that option from `TableLayout`.
- `estimatedRowHeight` and `estimatedHeadingHeight` are fixed heights. Rows are not remeasured after render.

## API Reference

### ListBox

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-label` | `string` | - | Accessibility label for the listbox |
| `aria-labelledby` | `string` | - | ID of element that labels the listbox |
| `selectionMode` | `"none" \| "single" \| "multiple"` | `"single"` | Selection behavior |
| `selectedKeys` / `defaultSelectedKeys` | `"all" \| Set<Key>` | - | Selection (`v-model:selected-keys`) |
| `disabledKeys` | `Iterable<Key>` | - | Keys of disabled items |
| `@selection-change` | `(keys: Selection) => void` | - | Handler called when selection changes |
| `@action` | `(key: Key) => void` | - | Handler called when an item is activated |
| `items` | `readonly unknown[]` | - | Collection. The default slot receives `{ item, index }` |
| `dependencies` | `readonly unknown[]` | - | Drops the virtual item cache when an entry changes. React Aria `Collection` `dependencies` |
| `variant` | `"default" \| "danger"` | `"default"` | Visual variant |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `VNode` | - | ListBox items and sections |
| `as` | `string \| Component` | `"div"` | Root element. Vue stand-in for React `render` |

`@action` receives the item key. `@selection-change` receives the next selection.

### ListBox.Item

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `Key` | - | Unique identifier for the item |
| `textValue` | `string` | - | Text value for accessibility and typeahead |
| `isDisabled` | `boolean` | `false` | Whether this item is disabled |
| `variant` | `"default" \| "danger"` | inherits | Item variant |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `VNode` | - | Item content or render function |
| `as` | `string \| Component` | `"div"` | Item element. Vue stand-in for React `render` |

Render props: `isSelected`, `isFocused`, `isDisabled`, `isPressed`.

### ListBox.ItemIndicator

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `class` | `string` | - | Additional CSS classes |
| default slot | render props | checkmark | Custom indicator content. Replaces the default icon |

`ItemIndicator` shows the checkmark when the item is selected (`data-visible`). The slot receives `{ isSelected, isFocused, isDisabled, isPressed }`.

### ListBox.Section

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `class` | `string` | - | Additional CSS classes |
| default slot | `VNode` | - | Section content, including `Header` and items |

`Section` groups items (`role="group"`) and is typically headed by `Header`.

### Virtualizer / ListLayout

Pass these as `layout-options` on `Virtualizer` with `:layout="ListLayout"`. While the list is virtualized, its CSS padding is reset to 0 and this `padding` value is the inset.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `layout` | `ListLayout` \| `TableLayout` | `TableLayout` | Pass `ListLayout` for a list |
| `rowHeight` | `number` | `48` | Fixed row height in px. `estimatedRowHeight` fills this in when `rowHeight` is omitted |
| `estimatedRowHeight` | `number` | — | Fixed stand-in when `rowHeight` is omitted. Rows are not remeasured after render |
| `headingHeight` | `number` | `48` | Fixed section `Header` height in px. Does not follow `rowHeight` |
| `estimatedHeadingHeight` | `number` | — | Fixed stand-in when `headingHeight` is omitted |
| `loaderHeight` | `number` | row height | `ListBox.LoadMoreItem` height while `isLoading` is true. Omitted values use the resolved row height (48 when that is also omitted). A loader that is not loading takes no height |
| `gap` | `number` | `0` | Space between rows. Nothing is added after the last row |
| `padding` | `number` | `0` | Inset around the virtual content |
| `dropIndicatorThickness` | `number` | `2` | Documented on official `ListLayout`. Not applied: HeroUI 3.2.8 ListBox has no drop indicator |

## Accessibility

The ListBox component implements the ARIA listbox pattern and provides:

- Full keyboard navigation support
- Screen reader announcements for selection changes
- Proper focus management
- Support for disabled states
- Typeahead search functionality

For more information, see the [React Aria ListBox documentation](https://react-spectrum.adobe.com/react-aria/ListBox.html).

## Related Components

<RelatedComponents component="list-box" />

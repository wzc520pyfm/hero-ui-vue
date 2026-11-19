---
title: Autocomplete
description: An autocomplete is a searchable select that filters options from a list
---

## Usage

<Demo name="autocomplete/Basic" />

## Anatomy

```tsx
import { Autocomplete, Label, ListBox, SearchField } from "@hero-ui-vue/vue";

export default () => (
  <Autocomplete>
    <Label />
    <Autocomplete.Trigger>
      <Autocomplete.Value />
      <Autocomplete.ClearButton />
      <Autocomplete.Indicator />
    </Autocomplete.Trigger>
    <Autocomplete.Popover>
      <Autocomplete.Filter>
        <SearchField>
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input />
          </SearchField.Group>
        </SearchField>
        <ListBox>
          <ListBox.Item>
            <Label />
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Autocomplete.Filter>
    </Autocomplete.Popover>
  </Autocomplete>
)
```

## Examples

### Variants

Autocomplete supports `primary` (default, with shadow) and `secondary` (lower emphasis, for surfaces). Multiple values render as tags.

<Demo name="autocomplete/Variants" />

### Full Width

<Demo name="autocomplete/FullWidth" />

### With Description

<Demo name="autocomplete/WithDescription" />

### Required

<Demo name="autocomplete/Required" />

### Disabled

<Demo name="autocomplete/Disabled" />

### With Disabled Options

<Demo name="autocomplete/DisabledOptions" />

### Allows Empty Collection

`allowsEmptyCollection` keeps the field usable when the list is empty. Render the public `EmptyState` from `ListBox`'s `#empty` slot (React `renderEmptyState`).

<Demo name="autocomplete/AllowsEmpty" />

### With Sections

<Demo name="autocomplete/Sections" />

### Multiple Select

<Demo name="autocomplete/Multiple" />

In multiple mode, a bare `Autocomplete.Value` joins each selected item's `textValue`. The scoped slot also receives `selectedText` (that joined string), `defaultChildren`, `isPlaceholder`, and `selectedItems`.

```vue
<Autocomplete.Value>
  <template #default="{ isPlaceholder, defaultChildren, selectedText }">
    {{ isPlaceholder ? defaultChildren : selectedText }}
  </template>
</Autocomplete.Value>
```

For removable tags, render `selectedItems` yourself, as in the example above.

### Controlled

<Demo name="autocomplete/Controlled" />

### Controlled Multiple

<Demo name="autocomplete/ControlledMultiple" />

### Controlled Open State

<Demo name="autocomplete/ControlledOpen" />

### Asynchronous Filtering

Bind `Autocomplete.Filter` with `:input-value="list.filterText"` and `@input-change="list.setFilterText"`. `useAsyncList` aborts the previous request when the filter text changes. `#empty` maps React `renderEmptyState`.

<Demo name="autocomplete/AsynchronousFiltering" />

### Custom Indicator

<Demo name="autocomplete/CustomIndicator" />

### Custom Value

You can customize the displayed value with the scoped slot. `state.selectedItems` matches the React render prop.

<Demo name="autocomplete/CustomValue" />

### In Surface

When used inside a [Surface](/vue/components/surface) component, use `variant="secondary"` to apply the lower emphasis variant suitable for surface backgrounds.

<Demo name="autocomplete/OnSurface" />

### Virtualization

Autocomplete supports virtualization through `Virtualizer`, so only the rows inside the viewport are rendered. Import `Virtualizer` and `ListLayout` from `@hero-ui-vue/vue` and pass `layout-options` (`rowHeight` 50 in the live example). This is the same fixed-row window as Table, not the React Aria absolute `Virtualizer`. The list filters by name or email before it is windowed, matching the live example.

<Demo name="autocomplete/Virtualization" />

## Advanced Examples

### User Selection

The trigger renders the selected user's avatar from `state.selectedItems`.

<Demo name="autocomplete/UserSelection" />

### User Selection Multiple

Selected teammates render as removable `TagGroup` tags. A press on the tag remove button does not toggle the menu. The live example passes both `defaultValue` and a controlled `value` that starts empty, so the controlled value is what shows.

<Demo name="autocomplete/UserSelectionMultiple" />

### Location Search

`Autocomplete.Filter`'s `filter` receives the option text and the input. The loading flag follows the query and clears after a short delay, so the empty state can read "Searching..." and then "No cities found".

<Demo name="autocomplete/LocationSearch" />

### Tag Group Selection

<Demo name="autocomplete/TagGroupSelection" />

### Email Recipients

<Demo name="autocomplete/EmailRecipients" />

## Customization

### Tailwind CSS

<Demo name="autocomplete/CustomStyles" />

### Global CSS

To customize the Autocomplete component classes, you can use the `@layer components` directive.

[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .autocomplete {
    @apply flex flex-col gap-1;
  }

  .autocomplete__trigger {
    @apply rounded-lg border border-border bg-surface p-2;
  }

  .autocomplete__value {
    @apply text-current;
  }

  .autocomplete__clear-button {
    @apply text-muted hover:text-foreground;
  }

  .autocomplete__indicator {
    @apply text-muted;
  }

  .autocomplete__popover {
    @apply rounded-lg border border-border bg-surface p-2;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Autocomplete component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/autocomplete.css)):

#### Base Classes [!toc]

- `.autocomplete` - Base autocomplete container
- `.autocomplete__trigger` - The button that triggers the autocomplete
- `.autocomplete__value` - The displayed value or placeholder
- `.autocomplete__clear-button` - The clear button that removes the selected value
- `.autocomplete__indicator` - The dropdown indicator icon
- `.autocomplete__popover` - The popover container
- `.autocomplete__filter` - The filter wrapper

#### Variant Classes [!toc]

- `.autocomplete--primary` - Primary variant with shadow (default)
- `.autocomplete--secondary` - Secondary variant without shadow, suitable for use in surfaces

#### State Classes [!toc]

- `.autocomplete[data-invalid="true"]` - Invalid state
- `.autocomplete__trigger[data-focus-visible="true"]` - Focused trigger state
- `.autocomplete__trigger[data-disabled="true"]` - Disabled trigger state
- `.autocomplete__value[data-placeholder="true"]` - Placeholder state
- `.autocomplete__clear-button[data-empty="true"]` - Clear button hidden when no selection
- `.autocomplete__indicator[data-open="true"]` - Open indicator state

### Interactive States

The component supports both CSS pseudo-classes and data attributes for flexibility:

- **Hover**: `:hover` or `[data-hovered="true"]` on trigger
- **Focus**: `:focus-visible` or `[data-focus-visible="true"]` on trigger
- **Disabled**: `:disabled` or `[data-disabled="true"]` on autocomplete
- **Open**: `[data-open="true"]` on indicator

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/autocomplete) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

Autocomplete is closer to Select on the trigger (`Trigger` / `Value` / `ClearButton` / `Indicator`). Filtering happens inside `Autocomplete.Filter`, typically with the already-exported `SearchField` and `ListBox`.

| Official React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` + `@change` |
| `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` |
| `placeholder` | default `"Select an item"` |
| `Autocomplete.Filter` `filter` / `inputValue` / `onInputChange` | `filter` + `v-model:input-value` + `@input-change` |
| `useFilter` from `@heroui/react` | `useFilter` from `@hero-ui-vue/vue` (`contains` / `startsWith` / `endsWith`, `sensitivity` default `"base"`). Implemented with `Intl.Collator({ usage: "search" })` so `"base"` vs `"accent"` differ (accents are ignored only for `"base"`). |
| `onClear` | `@clear` |

`Autocomplete.Trigger` renders a `div` (official Group) so `ClearButton` and tag remove buttons can be real `button`s. A press that starts on `[data-slot="autocomplete-clear-button"]` or `[data-slot="tag-remove-button"]` does not toggle the menu.

A closed `Autocomplete.Value` reads the selected label from the option collection (`textValue`, or the option text) without opening the popover. That collection stays off-document, so it is not a second listbox on the page. The search field lives in the popover. React Aria builds this collection inside a hidden template and skips hideable fields, so the closed pass does not mount `SearchField`, `TextField`, or `Input`. Their `name` and `autoFocus` apply only after the popover opens. The collection is not built during SSR, so the label appears after hydration. A virtualized list only registers options in the mounted window, so a selected key outside that window still shows the key.

`EmptyState` is the public component (`emptyStateVariants`, `data-slot="empty-state"`). Live docs export it from `@heroui/react`; the styles pin already includes `.empty-state`.

### Not yet ported

Asynchronous filtering, custom indicator, custom value, in-surface, Tailwind, `EmptyState`, virtualization, and the user, location, tag, and email showcases follow the live HeroUI page. Nothing from that page remains in this leftover list.

## API Reference

Root props match Select's value / open / field-state model (`v-model`, `v-model:is-open`, `selectionMode`, `disabledKeys`, `fullWidth`, `variant`, `isRequired`, `isDisabled`, `name`). `allowsEmptyCollection` is accepted so an empty list can stay open. `useFilter({ sensitivity: "base" })` returns `{ contains, startsWith, endsWith }` for `Autocomplete.Filter`.
`Autocomplete.Value` also receives `state.selectedItems`. `useAsyncList()` returns `{ items, filterText, loadingState, isLoading, error, loadMore, setFilterText, reload }`. `ListBox` accepts `items` plus an `#empty` slot (or `renderEmptyState`). Wrap that list in `Virtualizer` with `ListLayout` to window large collections.

### Autocomplete

| Prop            | Type                                    | Default            | Description                                              |
| --------------- | --------------------------------------- | ------------------ | -------------------------------------------------------- |
| `placeholder` | `string`                                | `'Select an item'` | Temporary text that occupies the autocomplete when it is empty |
| `selectionMode` | `"single" \| "multiple"`                | `"single"`         | Whether single or multiple selection is enabled          |
| `allowsEmptyCollection` | `boolean`                        | `false`            | Whether the autocomplete allows an empty collection. When true, the autocomplete can function even with no items. |
| `isOpen` | `boolean`                               | -                  | Sets the open state of the popover (controlled)             |
| `defaultOpen` | `boolean`                               | -                  | Sets the default open state of the popover (uncontrolled)   |
| `@open-change` | `(isOpen: boolean) => void`             | -                  | Handler called when the open state changes               |
| `disabledKeys` | `Iterable<Key>`                         | -                  | Keys of disabled items                                   |
| `isDisabled` | `boolean`                               | -                  | Whether the autocomplete is disabled                           |
| `value` | `Key \| Key[] \| null`                  | -                  | Current value (controlled)                               |
| `defaultValue` | `Key \| Key[] \| null`                  | -                  | Default value (uncontrolled)                             |
| `@change` | `(value: Key \| Key[] \| null) => void` | -                  | Handler called when the value changes                    |
| `isRequired` | `boolean`                               | -                  | Whether user input is required                           |
| `isInvalid` | `boolean`                               | -                  | Whether the autocomplete value is invalid                      |
| `fullWidth` | `boolean`                               | `false`             | Whether the autocomplete should take full width of its container |
| `variant` | `"primary" \| "secondary"`             | `"primary"`         | Visual variant of the component. `primary` is the default style with shadow. `secondary` is a lower emphasis variant without shadow, suitable for use in surfaces. |
| `class` | `string`                                | -                  | Additional CSS classes                                   |
| `default slot` | `ReactNode \| RenderFunction`           | -                  | Autocomplete content or render function                        |
| `name` | `string` | - | The name of the input, used when submitting an HTML form |

### Autocomplete.Trigger

| Prop        | Type                          | Default | Description                        |
| ----------- | ----------------------------- | ------- | ---------------------------------- |
| `class` | `string`                      | -       | Additional CSS classes             |
| `default slot` | `ReactNode \| RenderFunction` | -       | Trigger content or render function |

### Autocomplete.Value

| Prop        | Type                          | Default | Description                      |
| ----------- | ----------------------------- | ------- | -------------------------------- |
| `class` | `string`                      | -       | Additional CSS classes           |
| `default slot` | `ReactNode \| RenderFunction` | -       | Value content or render function |

### Autocomplete.Indicator

| Prop        | Type        | Default | Description              |
| ----------- | ----------- | ------- | ------------------------ |
| `class` | `string`    | -       | Additional CSS classes   |
| `default slot` | `ReactNode` | -       | Custom indicator content |

### Autocomplete.ClearButton

| Prop        | Type                          | Default | Description                      |
| ----------- | ----------------------------- | ------- | -------------------------------- |
| `class` | `string`                      | -       | Additional CSS classes           |
| `@click` | `(event: MouseEvent) => void` | -       | Handler called when button is clicked |

### Autocomplete.Popover

| Prop        | Type                                                                                                                                                                                                                                                                                                                     | Default    | Description                                      |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------- | ------------------------------------------------ |
| `placement` | `"bottom" \| "bottom left" \| "bottom right" \| "bottom start" \| "bottom end" \| "top" \| "top left" \| "top right" \| "top start" \| "top end" \| "left" \| "left top" \| "left bottom" \| "start" \| "start top" \| "start bottom" \| "right" \| "right top" \| "right bottom" \| "end" \| "end top" \| "end bottom"` | `"bottom"` | Placement of the popover relative to the trigger |
| `class` | `string`                                                                                                                                                                                                                                                                                                                 | -          | Additional CSS classes                           |
| `default slot` | `ReactNode`                                                                                                                                                                                                                                                                                                              | -          | Content children                                 |

### Autocomplete.Filter

| Prop         | Type                                           | Default | Description                      |
| ------------ | ---------------------------------------------- | ------- | -------------------------------- |
| `filter` | `(text: string, input: string) => boolean`     | -       | Custom filter function           |
| `inputValue` | `string`                                       | -       | Controlled input value          |
| `@input-change` | `(value: string) => void`                  | -       | Handler called when input value changes |
| `default slot` | `ReactNode`                                    | -       | Filter content (SearchField and ListBox) |

### useFilter Hook

The `useFilter` hook from React Aria provides filtering functions for autocomplete functionality.

```tsx
import {useFilter} from "@heroui/react";

const {contains} = useFilter({sensitivity: "base"});

<Autocomplete.Filter filter={contains}>
  <SearchField>...</SearchField>
  <ListBox>...</ListBox>
</Autocomplete.Filter>
```

**Options:**

| Option        | Type                                                         | Default      | Description                     |
| ------------- | ------------------------------------------------------------ | ------------ | ------------------------------- |
| `sensitivity` | `"base" \| "accent" \| "case" \| "variant"`                  | `"base"`     | Locale sensitivity for matching |

**Returns:**

| Function        | Type                                                | Description                     |
| --------------- | --------------------------------------------------- | ------------------------------- |
| `contains`      | `(string: string, substring: string) => boolean`          | Returns whether a string contains a given substring |
| `startsWith`    | `(string: string, substring: string) => boolean`          | Returns whether a string starts with a given substring    |
| `endsWith`      | `(string: string, substring: string) => boolean`          | Returns whether a string ends with a given substring     |

### Render Props

When using render functions with Autocomplete.Value, these values are provided:

| Prop              | Type            | Description                                                                                                                     |
| ----------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `defaultChildren` | `string` | The default rendered value. Placeholder when nothing is selected; otherwise each selected item's `textValue` joined with `", "` |
| `isPlaceholder` | `boolean` | Whether the value is a placeholder |
| `state` | `SelectState`   | The state of the autocomplete. Use `state.selectedItems` for the selected collection nodes                                      |
| `selectedItems` | `(T \| null)[]` | The values of the currently selected items                                                                                      |
| `selectedText` | `string` | The `textValue` of the selected items joined with `", "`. Empty when the value is a placeholder |

## Accessibility

The Autocomplete component implements the ARIA select pattern with filtering and provides:

- Full keyboard navigation support
- Screen reader announcements for selection changes
- Proper focus management
- Support for disabled states
- Search functionality with filtering
- HTML form integration

For more information, see the [React Aria Select documentation](https://react-spectrum.adobe.com/react-aria/Select.html).

`ref` stays off this table: the clear control exposes the component instance, not the button element. `defaultChildren` and `selectedText` join each selected item's `textValue` with `", "`.

## Related Components

<RelatedComponents component="autocomplete" />

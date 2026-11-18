---
title: Input
description: Primitive single-line text input component that accepts standard HTML attributes
---

## Usage

```tsx
import { Input } from "@hero-ui-vue/vue";
```

<Demo name="input/Basic" />

<Callout>
  For validation, labels, and error messages, see **[TextField](/vue/components/text-field)**.
</Callout>

## Examples

### Variants

The Input component supports two visual variants:

- **`primary`** (default) - Standard styling with shadow, suitable for most use cases
- **`secondary`** - Lower emphasis variant without shadow, suitable for use in Surface components

<Demo name="input/Variants" />

### In Surface

When used inside a [Surface](/vue/components/surface) component, use `variant="secondary"` to apply the lower emphasis variant suitable for surface backgrounds.

<Demo name="input/OnSurface" />

### Full Width

<Demo name="input/FullWidth" />

### Input Types

<Demo name="input/Types" />

### Controlled

<Demo name="input/Controlled" />

## Customization

### Tailwind CSS

<Demo name="input/CustomStyles" />

### Global CSS

The base class `.input` powers every instance. Override it once with `@layer components`.

```css
@layer components {
  .input {
    @apply rounded-lg border border-border bg-surface px-4 py-2 text-sm shadow-sm transition-colors;

    &:hover,
    &[data-hovered="true"] {
      @apply bg-surface-secondary border-border/80;
    }

    &:focus-visible,
    &[data-focus-visible="true"] {
      @apply border-accent ring-2 ring-accent/20;
    }

    &[data-invalid="true"] {
      @apply border-danger bg-danger-soft text-danger;
    }
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

#### Base Classes [!toc]

- `.input` – Native input element styling

### Interactive States

- **Hover**: `:hover` or `[data-hovered="true"]`
- **Focus Visible**: `:focus-visible` or `[data-focus-visible="true"]`
- **Invalid**: `[data-invalid="true"]` (also syncs with `aria-invalid`)
- **Disabled**: `:disabled` or `[aria-disabled="true"]`
- **Read Only**: `[aria-readonly="true"]`

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/input) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `value` + DOM `onChange` | `v-model` (no custom string `@change`) |
| `className` | `class` |
| `htmlFor` | `for` or `htmlFor` |
| `className` / `style` render props | `className` and `renderStyle` (Vue normalizes function `class` and `style`) |
| `render` | `as` when implemented; extra DOM attrs allowed |

## API Reference

### Input

Input accepts all standard HTML `<input>` attributes plus the following:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Tailwind classes merged with the component styles. |
| `type` | `string` | `"text"` | Input type (text, email, password, number, etc.). |
| `value` | `string` | - | Controlled value. |
| `defaultValue` | `string` | - | Uncontrolled initial value. |
| `onChange` | `(event: Event) => void` | - | Change handler. |
| `placeholder` | `string` | - | Placeholder text. |
| `disabled` | `boolean` | `false` | Disables the input. |
| `readOnly` | `boolean` | `false` | Makes the input read-only. |
| `required` | `boolean` | `false` | Marks the input as required. |
| `name` | `string` | - | Name for form submission. |
| `autoComplete` | `string` | - | Autocomplete hint for the browser. |
| `maxLength` | `number` | - | Maximum number of characters. |
| `minLength` | `number` | - | Minimum number of characters. |
| `pattern` | `string` | - | Regex pattern for validation. |
| `min` | `number \| string` | - | Minimum value (for number/date inputs). |
| `max` | `number \| string` | - | Maximum value (for number/date inputs). |
| `step` | `number \| string` | - | Stepping interval (for number inputs). |
| `fullWidth` | `boolean` | `false` | Whether the input should take full width of its container |
| `variant` | `"primary" \| "secondary"` | `"primary"` | Visual variant of the component. `primary` is the default style with shadow. `secondary` is a lower emphasis variant without shadow, suitable for use in surfaces. |
| `isInvalid` | `boolean` | - | Marks the input invalid (`data-invalid`, `aria-invalid`). Overrides TextField context when set. |
| `isRequired` | `boolean` | - | Marks the input required. Overrides `required` and TextField context when set. |
| `className` | `string \| (state: InputRenderProps) => string` | - | Official `className`, including a render-prop function. Vue normalizes a function `class` before the component sees it, so functions go here. |
| `style` | `StyleValue` | - | Vue inline style. |
| `renderStyle` | `(state: InputRenderProps) => StyleValue` | - | Official function `style`. Vue normalizes a function passed as `style`. |
| `as` | `string \| Component` | `"input"` | Element override. The default `<input>` is void, so the default scoped slot renders only when `as` accepts children. |

`InputRenderProps`: `isHovered`, `isFocused`, `isFocusVisible`, `isDisabled`, `isInvalid`, `isReadOnly`, `isRequired`.

> Error messages still belong on **[TextField](/vue/components/text-field)** with `FieldError`. `isInvalid` and `isRequired` also work on `Input` itself so the native control can carry the field state without a text field. The live HeroUI Input API table points those props at TextField; React Aria's `Input` accepts them, and this port does too.

## Related Components


- [TextField](/vue/components/text-field)
- [TextArea](/vue/components/text-area)
- [InputGroup](/vue/components/input-group)

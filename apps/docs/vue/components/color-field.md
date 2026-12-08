---
title: ColorField
description: Color input field with labels, descriptions, and validation built on React Aria ColorField
---

## Usage

<Demo name="color-field/Basic" />

## Anatomy

```tsx
import { ColorField, ColorSwatch, Description, FieldError, Label, parseColor } from "@hero-ui-vue/vue";

export default () => (
  <ColorField>
    <Label />
    <ColorField.Group>
      <ColorField.Prefix>
        <ColorSwatch color="#000000" />
      </ColorField.Prefix>
      <ColorField.Input />
    </ColorField.Group>
    <Description />
    <FieldError />
  </ColorField>
);
```

> **ColorField** combines label, color input, description, and error into a single accessible component.

## Examples

### Variants

The ColorField.Group component supports two visual variants:

- **`primary`** (default) - Standard styling with shadow, suitable for most use cases
- **`secondary`** - Lower emphasis variant without shadow, suitable for use in Surface components

<Demo name="color-field/Variants" />

### On Surface

When used inside a [Surface](/vue/components/surface) component, use `variant="secondary"` on ColorField.Group to apply the lower emphasis variant suitable for surface backgrounds.

<Demo name="color-field/OnSurface" />

### With Description

<Demo name="color-field/WithDescription" />

### Required Field

<Demo name="color-field/Required" />

### Disabled State

<Demo name="color-field/Disabled" />

### Full Width

<Demo name="color-field/FullWidth" />

### Validation

Use `isInvalid` together with `FieldError` to surface validation messages.

<Demo name="color-field/Invalid" />

### Channel Editing

ColorField supports editing individual color channels (hue, saturation, lightness, red, green, blue, alpha) by setting the `colorSpace` and `channel` props.

<Demo name="color-field/ChannelEditing" />

### Controlled

Control the value to synchronize with other components or state management.

<Demo name="color-field/Controlled" />

### Form Example

Complete form example with validation and submission handling.

<Demo name="color-field/FormExample" />

### Render Function

React `render={(props) => <div {...props} data-custom="foo" />}` on `ColorField` and on `ColorField.Group` maps to `as` plus fallthrough attributes. `as` replaces the element (default `"div"`). Field behavior and classes stay on that host.

<Demo name="color-field/RenderFunction" />

## Customization

### Tailwind CSS

<Demo name="color-field/CustomStyles" />

### Global CSS

ColorField has minimal default styling. Override the `.color-field` class to customize the container styling.

```css
@layer components {
  .color-field {
    @apply flex flex-col gap-1;

    &[data-invalid="true"],
    &[aria-invalid="true"] {
      [data-slot="description"] {
        @apply hidden;
      }
    }

    [data-slot="label"] {
      @apply w-fit;
    }

    [data-slot="description"] {
      @apply px-1;
    }
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

- `.color-field` – Root container with minimal styling (`flex flex-col gap-1`)

> **Note:** Child components ([Label](https://heroui.com/docs/react/components/label), [Description](https://heroui.com/docs/react/components/description), [FieldError](https://heroui.com/docs/react/components/field-error)) have their own CSS classes and styling. See their respective documentation for customization options. ColorField.Group styling is documented below in the API Reference section.

### Interactive States

ColorField automatically manages these data attributes based on its state:

- **Invalid**: `[data-invalid="true"]` or `[aria-invalid="true"]` - Automatically hides the description slot when invalid
- **Required**: `[data-required="true"]` - Applied when `isRequired` is true
- **Disabled**: `[data-disabled="true"]` - Applied when `isDisabled` is true
- **Focus Within**: `[data-focus-within="true"]` - Applied when any child input is focused

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/color-field) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue. Chinese source: [heroui.com/cn/...](https://heroui.com/cn/docs/react/components/color-field).
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` + `@change` (`Color \| null`) |
| `channel` / `colorSpace` | `channel` / `color-space`. Without `channel`, the input edits hex |
| `isRequired` / `isDisabled` / `isReadOnly` / `isInvalid` | `is-required` / `is-disabled` / `is-read-only` / `is-invalid` |
| `isWheelDisabled` | `is-wheel-disabled` (channel fields only) |
| `validate` | `validate` |
| `fullWidth` | `full-width` |
| `ColorField.Group` `variant` | `"primary"` (default) or `"secondary"` |
| `render` | `as` (default `"div"`) plus fallthrough attributes such as `data-custom` on `ColorField` and `ColorField.Group` |

Works with already-shipped [Label](/vue/components/label), [Description](/vue/components/description), [FieldError](/vue/components/field-error), and [ColorSwatch](/vue/components/color-swatch). A prefix swatch with no `color` inherits the field value. Inside [ColorPicker](/vue/components/color-picker), the field inherits the shared color when no local value is passed.

`color.toString("hex")` is lowercase, matching official examples such as `const hex = color.toString('hex'); // "#3b82f6"`.

## API Reference

### ColorField

ColorField inherits all props from React Aria's [ColorField](https://react-aria.adobe.com/ColorField.md) component.

#### Base Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `default slot` | `React.ReactNode \| (values: ColorFieldRenderProps) => React.ReactNode` | - | Child components (Label, ColorField.Group, etc.) or render function. |
| `class` | `string \| (values: ColorFieldRenderProps) => string` | - | CSS classes for styling, supports render props. |
| `fullWidth` | `boolean` | `false` | Whether the color field should take full width of its container |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, ColorFieldRenderProps>` | - | Overrides the default DOM element with a custom render function.|
| `name` | `string` | - | Name of the input element, for HTML form submission. |

#### Value Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `Color \| null` | - | Current value (controlled). |
| `defaultValue` | `Color \| null` | - | Default value (uncontrolled). |
| `@change` | `(color: Color \| null) => void` | - | Handler called when the value changes. |

#### Channel Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `colorSpace` | `ColorSpace` | - | The color space that the color field operates in when `channel` is provided. |
| `channel` | `ColorChannel` | - | The color channel to edit. If not provided, edits hex value. |

#### Validation Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isRequired` | `boolean` | `false` | Whether user input is required before form submission. |
| `isInvalid` | `boolean` | - | Whether the value is invalid. |
| `validate` | `(value: Color) => ValidationError \| true \| null \| undefined` | - | Custom validation function. |
| `validationBehavior` | `'native' \| 'aria'` | `'native'` | Whether to use native HTML form validation or ARIA attributes. |

#### State Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isDisabled` | `boolean` | - | Whether the input is disabled. |
| `isReadOnly` | `boolean` | - | Whether the input can be selected but not changed. |
| `isWheelDisabled` | `boolean` | - | Whether to disable changing the value with scroll. |

#### Form Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `autoFocus` | `boolean` | - | Whether the element should receive focus on render. |

### Composition Components

ColorField works with these separate components that should be imported and used directly:

- **Label** - Field label component from `@heroui/react`
- **ColorField.Group** - Color input group component (documented below)
- **ColorField.Input** - Input element within ColorField.Group
- **ColorField.Prefix** / **ColorField.Suffix** - Prefix and suffix slots for the input group
- **ColorSwatch** - Color preview component from `@heroui/react`
- **Description** - Helper text component from `@heroui/react`
- **FieldError** - Validation error message from `@heroui/react`

Each of these components has its own props API. Use them directly within ColorField for composition:

```tsx
import {ColorField, Label, ColorSwatch, Description, FieldError, parseColor} from '@heroui/react';

<ColorField
  isRequired
  isInvalid={hasError}
  value={color}
  onChange={setColor}
>
  <Label>Brand Color</Label>
  <ColorField.Group>
    <ColorField.Prefix>
      <ColorSwatch color={color?.toString("hex") || "#E4E4E7"} />
    </ColorField.Prefix>
    <ColorField.Input />
  </ColorField.Group>
  <Description>Select your brand's primary color.</Description>
  <FieldError>Please enter a valid color.</FieldError>
</ColorField>
```

### Color Types

ColorField uses `Color` objects from React Aria Components:

```tsx
import {parseColor} from '@heroui/react';

// Parse from hex string
const color = parseColor('#3B82F6');

// Get hex string from color
const hex = color.toString('hex'); // "#3b82f6"

// Get RGB values
const rgb = color.toString('rgb'); // "rgb(59, 130, 246)"

// Use in ColorField
<ColorField value={color} onChange={setColor}>
  {/* ... */}
</ColorField>
```

### Render Props

When using render props with `className`, `style`, or `children`, these values are available:

| Prop | Type | Description |
|------|------|-------------|
| `isDisabled` | `boolean` | Whether the field is disabled. |
| `isInvalid` | `boolean` | Whether the field is currently invalid. |
| `isReadOnly` | `boolean` | Whether the field is read-only. |
| `isRequired` | `boolean` | Whether the field is required. |

### ColorField.Group

ColorField.Group accepts all props from React Aria's `Group` component plus the following:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Tailwind classes merged with the component styles. |
| `fullWidth` | `boolean` | `false` | Whether the color input group should take full width of its container |
| `variant` | `"primary" \| "secondary"` | `"primary"` | Visual variant of the component. `primary` is the default style with shadow. `secondary` is a lower emphasis variant without shadow, suitable for use in surfaces. |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, GroupRenderProps>` | - | Overrides the default DOM element with a custom render function.|

### ColorField.Input

ColorField.Input accepts all props from React Aria's `Input` component plus the following:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Tailwind classes merged with the component styles. |

### ColorField.Prefix

ColorField.Prefix accepts standard HTML `div` attributes:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Tailwind classes merged with the component styles. |
| `default slot` | `ReactNode` | - | Content to display in the prefix slot. |

### ColorField.Suffix

ColorField.Suffix accepts standard HTML `div` attributes:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Tailwind classes merged with the component styles. |
| `default slot` | `ReactNode` | - | Content to display in the suffix slot. |

## ColorField.Group Styling

### Customizing the component classes

The base classes power every instance. Override them once with `@layer components`.

```css
@layer components {
  .color-input-group {
    @apply inline-flex h-9 items-center overflow-hidden rounded-field border bg-field text-sm text-field-foreground shadow-field outline-none;

    &:hover,
    &[data-hovered="true"] {
      @apply bg-field-hover;
    }

    &[data-focus-within="true"],
    &:focus-within {
      @apply status-focused-field;
    }

    &[data-invalid="true"] {
      @apply status-invalid-field;
    }

    &[data-disabled="true"],
    &[aria-disabled="true"] {
      @apply status-disabled;
    }
  }

  .color-input-group__input {
    @apply flex flex-1 items-center rounded-none border-0 bg-transparent px-3 py-2 shadow-none outline-none;
  }

  .color-input-group__prefix,
  .color-input-group__suffix {
    @apply shrink-0 text-field-placeholder flex items-center;
  }
}
```

### ColorField.Group CSS Classes

- `.color-input-group` – Root container styling
- `.color-input-group__input` – Input wrapper styling
- `.color-input-group__prefix` – Prefix element styling
- `.color-input-group__suffix` – Suffix element styling

### ColorField.Group Interactive States

- **Hover**: `:hover` or `[data-hovered="true"]`
- **Focus Within**: `[data-focus-within="true"]` or `:focus-within`
- **Invalid**: `[data-invalid="true"]` (also syncs with `aria-invalid`)
- **Disabled**: `[data-disabled="true"]` or `[aria-disabled="true"]`

These official rows are omitted because the Vue public API does not expose that prop, event, or part: `style`, `id`, `aria-label`, `aria-labelledby`, `aria-describedby`, `aria-details`, `isFocused`, `isFocusWithin`, `isFocusVisible`, `placeholder`.

## Related Components

<RelatedComponents component="color-field" />

---
title: ColorField
description: Color input field with labels, descriptions, and validation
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

## Examples

### Variants

<Demo name="color-field/Variants" />

### On Surface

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

<Demo name="color-field/Invalid" />

### Channel Editing

<Demo name="color-field/ChannelEditing" />

### Controlled

<Demo name="color-field/Controlled" />

### Form Example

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

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([color-field.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-field.css), [color-input-group.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-input-group.css))

- `.color-field`, `.color-field--full-width`
- `.color-input-group`, `.color-input-group__input`, `.color-input-group__prefix`, `.color-input-group__suffix`
- `.color-input-group--primary`, `.color-input-group--secondary`, `.color-input-group--full-width`

## Related Components

<RelatedComponents component="color-field" />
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

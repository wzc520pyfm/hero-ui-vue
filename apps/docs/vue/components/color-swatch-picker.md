---
title: ColorSwatchPicker
description: A list of color swatches that allows users to select a color from a predefined palette
---

## Usage

<Demo name="color-swatch-picker/Basic" />

## Anatomy

```tsx
import { ColorSwatchPicker } from "@hero-ui-vue/vue";

export default () => (
  <ColorSwatchPicker>
    <ColorSwatchPicker.Item color="#F43F5E">
      <ColorSwatchPicker.Swatch />
      <ColorSwatchPicker.Indicator />
    </ColorSwatchPicker.Item>
    <ColorSwatchPicker.Item color="#D946EF">
      <ColorSwatchPicker.Swatch />
      <ColorSwatchPicker.Indicator />
    </ColorSwatchPicker.Item>
    <ColorSwatchPicker.Item color="#8B5CF6">
      <ColorSwatchPicker.Swatch />
      <ColorSwatchPicker.Indicator />
    </ColorSwatchPicker.Item>
  </ColorSwatchPicker>
);
```

## Examples

### Variants

<Demo name="color-swatch-picker/Variants" />

### Sizes

<Demo name="color-swatch-picker/Sizes" />

### Disabled

<Demo name="color-swatch-picker/Disabled" />

### Stack Layout

<Demo name="color-swatch-picker/StackLayout" />

### Default Value

<Demo name="color-swatch-picker/DefaultValue" />

### Controlled

<Demo name="color-swatch-picker/Controlled" />

### Custom Indicator

The official example puts Gravity UI `HeartFill` inside `ColorSwatchPicker.Indicator`. The glyph is the MIT `heart-fill` path, inlined in the docs app, so `@gravity-ui/icons` is not a dependency. Indicator slot content replaces the default checkmark. Official English and Chinese copies of this example are the same.

<Demo name="color-swatch-picker/CustomIndicator" />

### Render Function

React `render={(props) => <div {...props} data-custom="foo" />}` on `ColorSwatchPicker` maps to `as` plus fallthrough attributes. `as` replaces the element (default `"div"`). Picker behavior and classes stay on that host. Official English and Chinese copies of this example are the same.

<Demo name="color-swatch-picker/RenderFunction" />

## Customization

### Tailwind CSS

<Demo name="color-swatch-picker/CustomStyles" />

### Global CSS

To customize the ColorSwatchPicker component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .color-swatch-picker {
    @apply gap-4;
  }

  .color-swatch-picker__item {
    @apply shadow-md;
  }

  .color-swatch-picker__swatch {
    @apply border-2 border-white;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([color-swatch-picker.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-swatch-picker.css))

- `.color-swatch-picker`, `.color-swatch-picker--grid`, `.color-swatch-picker--stack`
- `.color-swatch-picker--circle`, `.color-swatch-picker--square`
- `.color-swatch-picker--xs` … `.color-swatch-picker--xl`
- `.color-swatch-picker__item`, `.color-swatch-picker__swatch`, `.color-swatch-picker__indicator`

## Related Components

<RelatedComponents component="color-swatch-picker" />
::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/color-swatch-picker) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue. Chinese source: [heroui.com/cn/...](https://heroui.com/cn/docs/react/components/color-swatch-picker).
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` + `@change` (emits a `Color`) |
| `defaultValue` | `default-value` |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` (default `"md"`) |
| `variant` | `"circle"` (default) or `"square"` |
| `layout` | `"grid"` (default) or `"stack"` |
| `ColorSwatchPicker.Item` `color` | required `color` |
| `isDisabled` (Item) | `is-disabled` |
| `parseColor` | Re-exported from `@hero-ui-vue/vue` |
| `render` | `as` (default `"div"`) plus fallthrough attributes such as `data-custom` |
| `ColorSwatchPicker.Indicator` children | slot content replaces the default checkmark |

Inside a [ColorPicker](/vue/components/color-picker), a picker with no local value inherits the shared color.

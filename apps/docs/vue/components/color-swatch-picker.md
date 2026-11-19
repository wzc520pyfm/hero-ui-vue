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

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The ColorSwatchPicker component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-swatch-picker.css)):

#### Base & Structure [!toc]
- `.color-swatch-picker` - Base container (flex layout)
- `.color-swatch-picker__item` - Individual swatch item wrapper
- `.color-swatch-picker__swatch` - The color swatch visual element

#### Size Classes [!toc]
- `.color-swatch-picker--xs` - Extra small (16px)
- `.color-swatch-picker--sm` - Small (24px)
- `.color-swatch-picker--md` - Medium (32px, default)
- `.color-swatch-picker--lg` - Large (36px)
- `.color-swatch-picker--xl` - Extra large (40px)

#### Shape Variants [!toc]
- `.color-swatch-picker--circle` - Circle shape (default)
- `.color-swatch-picker--square` - Square shape with rounded corners

#### Layout Classes [!toc]
- `.color-swatch-picker--grid` - Horizontal wrapping layout (default)
- `.color-swatch-picker--stack` - Vertical stacked layout

### Interactive States

The component supports both CSS pseudo-classes and data attributes for flexibility:

- **Hover**: `:hover` or `[data-hovered="true"]` - Scale up to 1.1 (only when not selected)
- **Focus**: `:focus-visible` or `[data-focus-visible="true"]` - Focus ring
- **Selected**: `[data-selected="true"]` - Inner border with same color as swatch
- **Disabled**: `[data-disabled="true"]` - Reduced opacity

## API Reference

### ColorSwatchPicker

Inherits from [React Aria ColorSwatchPicker](https://react-spectrum.adobe.com/react-aria/ColorSwatchPicker.html).

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string \| Color` | - | The current selected color (controlled) |
| `defaultValue` | `string \| Color` | - | The default selected color (uncontrolled) |
| `@change` | `(value: Color) => void` | - | Handler called when selection changes |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Size of the swatches |
| `variant` | `"circle" \| "square"` | `"circle"` | Shape of the swatches |
| `layout` | `"grid" \| "stack"` | `"grid"` | Layout direction |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `React.ReactNode` | - | ColorSwatchPicker.Item elements |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, ColorSwatchPickerRenderProps>` | - | Overrides the default DOM element with a custom render function.|

### ColorSwatchPicker.Item

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `color` | `string \| Color` | **Required** | The color of the swatch |
| `isDisabled` | `boolean` | `false` | Whether the item is disabled |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `React.ReactNode` | - | ColorSwatchPicker.Swatch element |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, ColorSwatchPickerItemRenderProps>` | - | Overrides the default DOM element with a custom render function.|

### ColorSwatchPicker.Swatch

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Additional CSS classes |

### parseColor

The `parseColor` function is re-exported from React Aria Components for convenience:

```tsx
import { parseColor } from '@heroui/react';

// Parse hex color
const red = parseColor('#ff0000');

// Parse RGB
const green = parseColor('rgb(0, 255, 0)');

// Parse HSL
const blue = parseColor('hsl(240, 100%, 50%)');
```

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

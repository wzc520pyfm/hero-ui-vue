---
title: ColorSwatch
description: A visual preview of a color value with accessibility support
---

## Usage

<Demo name="color-swatch/Basic" />

## Examples

### Sizes

<Demo name="color-swatch/Sizes" />

### Shapes

<Demo name="color-swatch/Shapes" />

### Transparency

The swatch uses a checkerboard behind `--color-swatch-current`, so semi-transparent colors are visible.

<Demo name="color-swatch/Transparency" />

### Render Function

You can use the `style` render props to access the color value and create custom visual effects.

<Demo name="color-swatch/RenderFunction" />

### Accessibility

Use `colorName` to provide a custom accessible name for the color, and `aria-label` to add context about how the color is used.

<Demo name="color-swatch/Accessibility" />

## Customization

### Tailwind CSS

<Demo name="color-swatch/CustomStyles" />

### Global CSS

To customize the ColorSwatch component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .color-swatch {
    @apply border-2 border-white;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The ColorSwatch component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-swatch.css)):

#### Base Classes [!toc]
- `.color-swatch` - Base swatch styles with checkered background for transparency

#### Shape Classes [!toc]
- `.color-swatch--circle` - Circular shape (default)
- `.color-swatch--square` - Square shape with rounded corners

#### Size Classes [!toc]
- `.color-swatch--xs` - Extra small (16px)
- `.color-swatch--sm` - Small (24px)
- `.color-swatch--md` - Medium (32px, default)
- `.color-swatch--lg` - Large (36px)
- `.color-swatch--xl` - Extra large (40px)

## API Reference

### ColorSwatch

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `color` | `string \| Color` | - | The color value to display (hex, rgb, hsl, etc.) |
| `colorName` | `string` | - | Accessible name for the color (overrides auto-generated description) |
| `class` | `string` | - | Additional CSS classes |
| `shape` | `"circle" \| "square"` | `"circle"` | Shape of the swatch |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Size of the swatch |
| `style` | `StyleValue` | - | Object inline style, applied after `--color-swatch-current` |
| `renderStyle` | `(state: { color: Color }) => StyleValue` | - | Official function `style`. Receives `{ color }` and is applied after `--color-swatch-current` |
| `aria-label` | `string` | - | Accessible label for the swatch |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, ColorSwatchRenderProps>` | - | Overrides the default DOM element with a custom render function.|

### Style Render Props

The official style render function maps to Vue `renderStyle`. The function receives `{ color }`:

```vue
<ColorSwatch
  color="#0485F7"
  :render-style="({ color }) => ({
    boxShadow: `0 4px 14px ${color.toString('css')}80`,
  })"
/>
```

The `color` object provides methods like:
- `color.toString("css")` - Returns CSS color string
- `color.toString("hex")` - Returns hex color string
- `color.getChannelValue("alpha")` - Returns alpha channel value

## Related Components

<RelatedComponents component="color-swatch" />
::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/color-swatch) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue. Chinese source: [heroui.com/cn/...](https://heroui.com/cn/docs/react/components/color-swatch).
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `color` | `color` (`string` or `Color`). Bare swatches inherit the nearest `ColorPicker` / `ColorField` value |
| `colorName` | `color-name` overrides the accessible name when `aria-label` is not set |
| `shape` | `"circle"` (default) or `"square"` |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` (default `"md"`) |
| `parseColor` | Re-exported from `@hero-ui-vue/vue` (in-tree Color math; see notes below) |
| `style` function | `renderStyle` (`(state: { color: Color }) => StyleValue`). Pass the function as `render-style` |
| `render` | `as` plus fallthrough attributes such as `data-custom` |

### Style Render Props

When the official `style` prop is a function, pass it as `renderStyle` (`render-style` in templates). It receives `{ color }` and is applied after `--color-swatch-current`. Object `style` is a separate inline style.

```vue
<ColorSwatch
  color="#0485F7"
  :render-style="({ color }) => ({
    boxShadow: `0 4px 14px ${color.toString("css")}80`,
  })"
/>
```

The `color` object provides methods like:

- `color.toString("css")` — Returns a CSS color string
- `color.toString("hex")` — Returns a hex color string
- `color.getChannelValue("alpha")` — Returns the alpha channel value

`parseColor` / `Color` live in `@hero-ui-vue/vue`. `@internationalized/color` is not published on npm, and this port does not depend on RAC / `@react-stately/color`. The same parse / channel / conversion surface is implemented in-tree, including official-style `getColorName(locale)`, `getChannelName(channel, locale)`, and `getHueName(locale)` (OKLCH classification with English strings; no React runtime). `toString("hex")` / `toString("hexa")` use lowercase digits, matching official Hero UI examples such as `"#3b82f6"`. A caller-provided `aria-label` is never overwritten; otherwise `color-name`, then `getColorName()`, is used.

The Render Function demo maps the official `render` prop to `as` plus fallthrough attributes. Tailwind customization uses `class`. The glow and gradient examples pass the official `style` render prop as `renderStyle`, which receives `{ color }` and is applied after `--color-swatch-current`.

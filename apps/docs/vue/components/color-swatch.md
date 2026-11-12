---
title: ColorSwatch
description: A visual preview of a color value with accessibility support
---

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

`parseColor` / `Color` live in `@hero-ui-vue/vue`. `@internationalized/color` is not published on npm, and this port does not depend on RAC / `@react-stately/color`. The same parse / channel / conversion surface is implemented in-tree, including official-style `getColorName(locale)`, `getChannelName(channel, locale)`, and `getHueName(locale)` (OKLCH classification with English strings; no React runtime). `toString("hex")` / `toString("hexa")` use lowercase digits, matching official Hero UI examples such as `"#3b82f6"`. A caller-provided `aria-label` is never overwritten; otherwise `color-name`, then `getColorName()`, is used.

Official [render function](https://heroui.com/docs/react/components/color-swatch) / Tailwind customization examples are omitted here (no React render props).

## Usage

```tsx
import { ColorSwatch } from "@hero-ui-vue/vue";
```

<Demo name="color-swatch/Basic" />

## Examples

### Sizes

<Demo name="color-swatch/Sizes" />

### Shapes

<Demo name="color-swatch/Shapes" />

### Transparency

The swatch uses a checkerboard behind `--color-swatch-current`, so semi-transparent colors are visible.

<Demo name="color-swatch/Transparency" />

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([color-swatch.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-swatch.css))

- `.color-swatch`, `.color-swatch--circle`, `.color-swatch--square`
- `.color-swatch--xs`, `.color-swatch--sm`, `.color-swatch--md`, `.color-swatch--lg`, `.color-swatch--xl`
- `--color-swatch-current`

Related: [ColorSwatchPicker](/vue/components/color-swatch-picker), [ColorField](/vue/components/color-field), [ColorPicker](/vue/components/color-picker).

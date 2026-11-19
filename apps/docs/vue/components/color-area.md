---
title: ColorArea
description: A 2D color picker that allows users to select colors from a gradient area
---

## Usage

<Demo name="color-area/Basic" />

## Anatomy

```tsx
import { ColorArea } from "@hero-ui-vue/vue";

export default () => (
  <ColorArea>
    <ColorArea.Thumb />
  </ColorArea>
);
```

## Examples

### With Dots

<Demo name="color-area/WithDots" />

### Color Space & Channels

<Demo name="color-area/SpaceAndChannels" />

### Disabled

<Demo name="color-area/Disabled" />

### Controlled

<Demo name="color-area/Controlled" />

### Render Function

React `render={(props) => <div {...props} data-custom="slider" />}` on `ColorArea`, and `render={(props) => <div {...props} data-custom="thumb" />}` on `ColorArea.Thumb`, map to the `as` prop plus fallthrough attributes. `as` replaces the element (default `"div"`). The component still applies the area behavior, classes, and thumb position onto that host.

<Demo name="color-area/RenderFunction" />

## Customization

### Tailwind CSS

<Demo name="color-area/CustomStyles" />

### Global CSS

To customize the ColorArea component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .color-area {
    @apply rounded-3xl;
  }

  .color-area__thumb {
    @apply size-5 border-4;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([color-area.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-area.css))

- `.color-area`, `.color-area--show-dots`, `.color-area__thumb`
- `--color-area-background`, `--color-area-thumb-color`

## Related Components

<RelatedComponents component="color-area" />
::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/color-area) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue. Chinese source: [heroui.com/cn/...](https://heroui.com/cn/docs/react/components/color-area).
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` + `@change` |
| `onChangeEnd` | `@change-end` |
| `xChannel` | `x-channel` (default `"saturation"`) |
| `yChannel` | `y-channel` (default `"brightness"`) |
| `colorSpace` | `color-space` (`"hsl" \| "hsb" \| "rgb"`) |
| `isDisabled` | `is-disabled` |
| `showDots` | `show-dots` (default `false`) |
| `render` | `as` (default `"div"`) plus fallthrough attributes such as `data-custom` |

When used inside [ColorPicker](/vue/components/color-picker) without a local value, the area reads and writes the shared color.

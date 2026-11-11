---
title: ColorArea
description: A 2D color picker that allows users to select colors from a gradient area
---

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

When used inside [ColorPicker](/vue/components/color-picker) without a local value, the area reads and writes the shared color. Official render-function examples are omitted.

## Usage

```tsx
import { ColorArea } from "@hero-ui-vue/vue";
```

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

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([color-area.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-area.css))

- `.color-area`, `.color-area--show-dots`, `.color-area__thumb`
- `--color-area-background`, `--color-area-thumb-color`

Related: [ColorSlider](/vue/components/color-slider), [ColorPicker](/vue/components/color-picker), [ColorSwatch](/vue/components/color-swatch).

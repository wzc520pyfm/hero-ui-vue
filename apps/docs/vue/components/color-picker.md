---
title: ColorPicker
description: A composable color picker that synchronizes color value between multiple color components
---

## Usage

<Demo name="color-picker/Basic" />

## Anatomy

```tsx
import { ColorArea, ColorPicker, ColorSlider, ColorSwatch, Label } from "@hero-ui-vue/vue";

export default () => (
  <ColorPicker defaultValue="#0485F7">
    <ColorPicker.Trigger>
      <ColorSwatch />
      <Label>Pick a color</Label>
    </ColorPicker.Trigger>
    <ColorPicker.Popover>
      <ColorArea colorSpace="hsb" xChannel="saturation" yChannel="brightness">
        <ColorArea.Thumb />
      </ColorArea>
      <ColorSlider channel="hue" colorSpace="hsb">
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
    </ColorPicker.Popover>
  </ColorPicker>
);
```

## Examples

### Controlled

<Demo name="color-picker/Controlled" />

### With Swatches

<Demo name="color-picker/WithSwatches" />

### With Fields

Use [ColorField](/vue/components/color-field) to edit individual channels, with a [Select](/vue/components/select) to switch color spaces.

<Demo name="color-picker/WithFields" />

### With Sliders

<Demo name="color-picker/WithSliders" />

## Customization

### Tailwind CSS

<Demo name="color-picker/CustomStyles" />

### Global CSS

To customize the ColorPicker component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .color-picker {
    @apply inline-flex;
  }

  .color-picker__trigger {
    @apply inline-flex items-center gap-4 rounded-lg;
  }

  .color-picker__popover {
    @apply p-4 rounded-xl;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([color-picker.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-picker.css))

- `.color-picker`, `.color-picker__trigger`, `.color-picker__popover`

## Related Components

<RelatedComponents component="color-picker" />
::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/color-picker) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue. Chinese source: [heroui.com/cn/...](https://heroui.com/cn/docs/react/components/color-picker).
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` + `@change` |
| `isOpen` / `onOpenChange` (overlay) | `v-model:is-open` + `@open-change` on the root (also `openChange`) |
| `ColorPicker.Popover` `placement` | default `"bottom left"` (mapped to the existing overlay `bottom start`) |
| composed `ColorArea` / `ColorSlider` / `ColorField` / `ColorSwatch` / `ColorSwatchPicker` | inherit the shared color when they do not pass a local value |

`ColorPicker.Popover` reuses the already-shipped overlay primitives (anchor position, exit-hold, Teleport). The official Iconify shuffle icon in the controlled demo is replaced with a tertiary [Button](/vue/components/button) labeled "Shuffle".

The in-tree `Color` object matches the official method surface: `toString(format)` (`"hex"` / `"hexa"` are lowercase, e.g. `"#3b82f6"`), `toFormat`, `getChannelValue`, `withChannelValue`, plus `getColorName()`, `getChannelName()`, and `getHueName()` from the RAC Color API that official docs point to for the full surface.

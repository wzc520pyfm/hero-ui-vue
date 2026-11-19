---
title: ColorSlider
description: A color slider allows users to adjust an individual channel of a color value
---

## Usage

<Demo name="color-slider/Basic" />

## Anatomy

```tsx
import { ColorSlider, Label } from "@hero-ui-vue/vue";

export default () => (
  <ColorSlider channel="hue" defaultValue="hsl(0, 100%, 50%)">
    <Label>Hue</Label>
    <ColorSlider.Output />
    <ColorSlider.Track>
      <ColorSlider.Thumb />
    </ColorSlider.Track>
  </ColorSlider>
);
```

## Examples

### Disabled

<Demo name="color-slider/Disabled" />

### Vertical

<Demo name="color-slider/Vertical" />

### Controlled

<Demo name="color-slider/Controlled" />

### HSL Channels

<Demo name="color-slider/Channels" />

### Alpha Channel

<Demo name="color-slider/AlphaChannel" />

### RGB Channels

<Demo name="color-slider/RgbChannels" />

### Render Function

React `render={(props) => <div {...props} data-custom="foo" />}` on `ColorSlider` maps to `as` plus fallthrough attributes. `as` replaces the element (default `"div"`). Slider behavior and classes stay on that host.

<Demo name="color-slider/RenderFunction" />

## Customization

### Tailwind CSS

<Demo name="color-slider/CustomStyles" />

### Global CSS

To customize the ColorSlider component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .color-slider {
    @apply flex flex-col gap-2;
  }

  .color-slider__output {
    @apply text-muted text-sm;
  }

  .color-slider__track {
    @apply relative h-5 w-full rounded-full;
  }

  .color-slider__thumb {
    @apply size-4 rounded-full border-3 border-white shadow-overlay;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([color-slider.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-slider.css))

- `.color-slider`, `.color-slider__output`, `.color-slider__track`, `.color-slider__thumb`
- `--track-start-color`, `--track-end-color`

## Related Components

<RelatedComponents component="color-slider" />
::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/color-slider) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue. Chinese source: [heroui.com/cn/...](https://heroui.com/cn/docs/react/components/color-slider).
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `channel` | required `channel` |
| `colorSpace` | `color-space`. Invalid combinations are auto-corrected like official Hero (`red`/`green`/`blue` → `rgb`, `lightness` → `hsl`, `brightness` → `hsb`, `hue`/`saturation` with `rgb` → `hsl`) |
| `value` / `onChange` | `v-model` + `@change` |
| `onChangeEnd` | `@change-end` |
| `orientation` | default `"horizontal"` |
| `isDisabled` | `is-disabled` |
| `ColorSlider.Output` | defaults to the formatted channel value |
| `name` | `name` — renders a hidden form input whose value is the current channel number, matching official form integration |
| `render` | `as` (default `"div"`) plus fallthrough attributes such as `data-custom` |

Works with already-shipped [Label](/vue/components/label). Inside [ColorPicker](/vue/components/color-picker), the slider inherits the shared color when no local value is passed.

---
title: ColorPicker
description: A composable color picker that synchronizes color value between multiple color components
---

## Usage

<Demo name="color-picker/Basic" />

## Anatomy

The ColorPicker is a composable component that combines multiple color components:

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

Use [ColorField](/vue/components/color-field) to allow users to edit individual color channel values with a [Select](/vue/components/select) to switch between color spaces.

<Demo name="color-picker/WithFields" />

### With Sliders

Use multiple `ColorSlider` components to adjust each channel of a color value.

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

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The ColorPicker component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-picker.css)):

#### Base Classes [!toc]
- `.color-picker` - Base container
- `.color-picker__trigger` - Trigger button
- `.color-picker__popover` - Popover container

### Interactive States

The component supports both CSS pseudo-classes and data attributes for flexibility:

- **Focus**: `:focus-visible` or `[data-focus-visible="true"]`
- **Disabled**: `:disabled` or `[data-disabled="true"]`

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

## API Reference

### ColorPicker

Inherits from [React Aria ColorPicker](https://react-spectrum.adobe.com/react-aria/ColorPicker.html).

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string \| Color` | - | The current color value (controlled) |
| `defaultValue` | `string \| Color` | - | The default color value (uncontrolled) |
| `@change` | `(color: Color) => void` | - | Handler called when the color changes |
| `default slot` | `React.ReactNode` | - | Content of the color picker (Trigger, Popover, etc.) |
| `class` | `string` | - | Additional CSS classes |

### ColorPicker.Trigger

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `default slot` | `React.ReactNode \| ((renderProps) => React.ReactNode)` | - | Trigger content or render prop |
| `class` | `string` | - | Additional CSS classes |

### ColorPicker.Popover

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `placement` | `Placement` | `"bottom left"` | Placement of the popover |
| `default slot` | `React.ReactNode` | - | Popover content |
| `class` | `string` | - | Additional CSS classes |

### Related Types

#### Color

Represents a color value. See [React Aria Color](https://react-spectrum.adobe.com/react-aria/ColorPicker.html#color) for full API.

| Method | Description |
|--------|-------------|
| `toString(format)` | Converts the color to a string in the given format (hex, rgb, hsl, hsb, css) |
| `toFormat(format)` | Converts the color to the given format and returns a new Color object |
| `getChannelValue(channel)` | Returns the numeric value for a given channel |
| `withChannelValue(channel, value)` | Sets the numeric value for a channel and returns a new Color |

#### parseColor

```tsx
import { parseColor } from 'react-aria-components';

// Parse from string
const color = parseColor('#ff0000');
const hslColor = parseColor('hsl(0, 100%, 50%)');
```

## Related Components

<RelatedComponents component="color-picker" />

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

Use multiple ColorSliders to control different channels of a color value. The sliders can share the same color value to create a complete color picker.

<Demo name="color-slider/Channels" />

### Alpha Channel

The alpha channel slider shows a transparency checkerboard pattern to help visualize the transparency level.

<Demo name="color-slider/AlphaChannel" />

### RGB Channels

You can also use RGB color space with red, green, and blue channels.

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

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The ColorSlider component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-slider.css)):

#### Base Classes [!toc]
- `.color-slider` - Base slider container
- `.color-slider__output` - Output element displaying current value
- `.color-slider__track` - Track element with color gradient
- `.color-slider__thumb` - Thumb element showing current color

#### State Classes [!toc]
- `.color-slider[data-disabled="true"]` - Disabled slider state
- `.color-slider[data-orientation="vertical"]` - Vertical orientation
- `.color-slider__thumb[data-dragging="true"]` - Thumb being dragged
- `.color-slider__thumb[data-focus-visible="true"]` - Thumb keyboard focused
- `.color-slider__thumb[data-disabled="true"]` - Disabled thumb state

### Interactive States

The component supports both CSS pseudo-classes and data attributes for flexibility:

- **Hover**: `:hover` or `[data-hovered="true"]` on thumb
- **Focus**: `:focus-visible` or `[data-focus-visible="true"]` on thumb
- **Dragging**: `[data-dragging="true"]` on thumb
- **Disabled**: `:disabled` or `[data-disabled="true"]` on slider or thumb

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
| locale direction | `I18nProvider` locale. Horizontal geometry flips for RTL locales; `document.dir` alone does not |
| `render` | `as` (default `"div"`) plus fallthrough attributes such as `data-custom` |

Works with already-shipped [Label](/vue/components/label). Inside [ColorPicker](/vue/components/color-picker), the slider inherits the shared color when no local value is passed.

## API Reference

### ColorSlider

Inherits from [React Aria ColorSlider](https://react-spectrum.adobe.com/react-aria/ColorSlider.html).

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `channel` | `ColorChannel` | - | The color channel that the slider manipulates (hue, saturation, lightness, brightness, alpha, red, green, blue) |
| `colorSpace` | `ColorSpace` | - | The color space (hsl, hsb, rgb). Defaults to the color space of the value |
| `value` | `string \| Color` | - | The current color value (controlled) |
| `defaultValue` | `string \| Color` | - | The default color value (uncontrolled) |
| `@change` | `(value: Color) => void` | - | Handler called when the value changes during dragging |
| `@change-end` | `(value: Color) => void` | - | Handler called when dragging ends |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The orientation of the slider |
| `isDisabled` | `boolean` | - | Whether the slider is disabled |
| `name` | `string` | - | The name of the input element for form submission |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `ReactNode \| RenderFunction` | - | Slider content or render function |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, ColorSliderRenderProps>` | - | Overrides the default DOM element with a custom render function.|

### ColorSlider.Output

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `ReactNode \| RenderFunction` | - | Output content or render function |

### ColorSlider.Track

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `ReactNode \| RenderFunction` | - | Track content or render function |

### ColorSlider.Thumb

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `ReactNode \| RenderFunction` | - | Thumb content or render function |

## Accessibility

The ColorSlider component implements the ARIA slider pattern and provides:

- Full keyboard navigation support (Arrow keys, Home, End, Page Up/Down)
- Screen reader announcements for value changes
- Proper focus management
- Support for disabled states
- HTML form integration via hidden input elements
- Internationalization support with locale-aware value formatting
- Horizontal fill, thumb, pointer, and Left/Right keys follow the `I18nProvider` locale direction, the same way React Aria does. `dir` on the document alone does not flip the slider

For more information, see the [React Aria ColorSlider documentation](https://react-spectrum.adobe.com/react-aria/ColorSlider.html).

These official rows are omitted because the Vue public API does not expose that prop, event, or part: `aria-label`, `style`, `state`, `color`. The default slot does not receive `state`, `color`, `orientation`, or `isDisabled`. Track and Thumb merge an object `style` attribute with their own positioning styles, and do not accept a style render function.

## Related Components

<RelatedComponents component="color-slider" />

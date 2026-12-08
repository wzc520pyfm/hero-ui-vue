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

Use `colorSpace` to set the color space (RGB, HSL, HSB) and `xChannel`/`yChannel` props to customize which color channels are displayed on each axis.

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

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The ColorArea component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-area.css)):

#### Base Classes [!toc]
- `.color-area` - Base styles with gradient background and inner shadow
- `.color-area--show-dots` - Adds dot grid overlay for precision picking

#### Element Classes [!toc]
- `.color-area__thumb` - Draggable thumb indicator

### Interactive States

The component supports both CSS pseudo-classes and data attributes for flexibility:

- **Disabled**: `[data-disabled="true"]`
- **Focus**: `[data-focus-visible="true"]`
- **Dragging**: `[data-dragging="true"]` (thumb only)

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
| locale direction | `I18nProvider` locale. The horizontal axis, thumb, pointer, and Left/Right keys flip for RTL locales; `document.dir` alone does not |

When used inside [ColorPicker](/vue/components/color-picker) without a local value, the area reads and writes the shared color.

## API Reference

### ColorArea

Inherits from [React Aria ColorArea](https://react-spectrum.adobe.com/react-aria/ColorArea.html).

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string \| Color` | - | The current color value (controlled) |
| `defaultValue` | `string \| Color` | - | The default color value (uncontrolled) |
| `@change` | `(color: Color) => void` | - | Handler called when the color changes while dragging |
| `@change-end` | `(color: Color) => void` | - | Handler called when the user stops dragging |
| `xChannel` | `ColorChannel` | `"saturation"` | Color channel for the horizontal axis |
| `yChannel` | `ColorChannel` | `"brightness"` | Color channel for the vertical axis |
| `colorSpace` | `ColorSpace` | - | The color space for the channels |
| `isDisabled` | `boolean` | `false` | Whether the color area is disabled |
| `showDots` | `boolean` | `false` | Whether to show the dot grid overlay |
| `class` | `string` | - | Additional CSS classes |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, ColorAreaRenderProps>` | - | Overrides the default DOM element with a custom render function.|

### ColorArea.Thumb

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Additional CSS classes |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, ColorThumbRenderProps>` | - | Overrides the default DOM element with a custom render function.|

These official rows are omitted because the Vue public API does not expose that prop, event, or part: `style`.

## Related Components

<RelatedComponents component="color-area" />

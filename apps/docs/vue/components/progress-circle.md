---
title: ProgressCircle
description: A circular progress indicator that shows determinate or indeterminate progress.
---

## Usage

<Demo name="progress-circle/Basic" />

## Anatomy

```tsx
import { ProgressCircle } from "@hero-ui-vue/vue";

export default () => (
  <ProgressCircle aria-label="Loading" value={60}>
    <ProgressCircle.Track>
      <ProgressCircle.TrackCircle />
      <ProgressCircle.FillCircle />
    </ProgressCircle.Track>
  </ProgressCircle>
);
```

## Examples

### Sizes

<Demo name="progress-circle/Sizes" />

### Colors

<Demo name="progress-circle/Colors" />

### Indeterminate

Use `isIndeterminate` when progress cannot be determined.

<Demo name="progress-circle/Indeterminate" />

### With Label

<Demo name="progress-circle/WithLabel" />

### Custom SVG Props

Since each part is a composable component, you can override SVG attributes like `strokeWidth`, `r`, `cx`, `cy`, and `viewBox` directly.

<Demo name="progress-circle/CustomSvg" />

## Customization

### Tailwind CSS

<Demo name="progress-circle/CustomStyles" />

### Global CSS

To customize the ProgressCircle component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .progress-circle {
    @apply inline-flex;
  }

  .progress-circle__track {
    @apply size-12;
  }

  .progress-circle__fill-circle {
    stroke: purple;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The ProgressCircle component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/progress-circle.css)):

#### Base & Element Classes

- `.progress-circle` - Base container
- `.progress-circle__track` - SVG element
- `.progress-circle__track-circle` - Background circle
- `.progress-circle__fill-circle` - Progress arc

#### Size Classes

- `.progress-circle--sm` - Small size variant
- `.progress-circle--md` - Medium size variant (default)
- `.progress-circle--lg` - Large size variant

#### Color Classes

- `.progress-circle--default` - Default color variant
- `.progress-circle--accent` - Accent color variant
- `.progress-circle--success` - Success color variant
- `.progress-circle--warning` - Warning color variant
- `.progress-circle--danger` - Danger color variant

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/progress-circle) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue. Chinese source: [heroui.com/cn/...](https://heroui.com/cn/docs/react/components/progress-circle).
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `value` / `minValue` / `maxValue` | `value` (default `0`) / `min-value` (default `0`) / `max-value` (default `100`) |
| `isIndeterminate` | `is-indeterminate` (default `false`). Omits `aria-valuenow` so the official spin animation applies; `FillCircle` uses the official `circumference * 0.75` dash offset |
| `formatOptions` | `format-options` (default `{style: 'percent'}`) |
| `size` | `"sm" \| "md" \| "lg"` (default `"md"`) |
| `color` | `"default" \| "accent" \| "success" \| "warning" \| "danger"` (default `"accent"`) |
| `isDisabled` | `is-disabled` |
| children / render props | default scoped slot (`percentage`, `valueText`, `isIndeterminate`) |

Official Meter / ProgressBar / ProgressCircle expose `value` only (no `onChange`), so this port uses props rather than `v-model`. Pass `aria-label` when there is no visible label, as in official examples.

SVG attributes such as `stroke-width`, `r`, `cx`, `cy`, and `viewBox` can be set directly on `ProgressCircle.Track`, `TrackCircle`, and `FillCircle`.

## API Reference

### ProgressCircle

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `number` | `0` | The current value |
| `minValue` | `number` | `0` | The minimum value |
| `maxValue` | `number` | `100` | The maximum value |
| `isIndeterminate` | `boolean` | `false` | Whether progress is indeterminate |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Size of the circle |
| `color` | `"default" \| "accent" \| "success" \| "warning" \| "danger"` | `"accent"` | Color of the progress arc |
| `formatOptions` | `Intl.NumberFormatOptions` | `{style: 'percent'}` | Number format for the value display |
| `isDisabled` | `boolean` | - | Whether the progress circle is disabled |
| `default slot` | `VNode` | - | Content or render prop |

### Render props (default scoped slot)

| Prop | Type | Description |
|------|------|-------------|
| `percentage` | `number` | The percentage of the progress (0-100) |
| `valueText` | `string` | The formatted value text |
| `isIndeterminate` | `boolean` | Whether progress is indeterminate |

## Related Components

<RelatedComponents component="progress-circle" />

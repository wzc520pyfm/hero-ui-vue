---
title: ProgressBar
description: A progress bar shows either determinate or indeterminate progress of an operation over time.
---

## Usage

<Demo name="progress-bar/Basic" />

## Anatomy

```tsx
import { ProgressBar, Label } from "@hero-ui-vue/vue";

export default () => (
  <ProgressBar value={60}>
    <Label>Loading</Label>
    <ProgressBar.Output />
    <ProgressBar.Track>
      <ProgressBar.Fill />
    </ProgressBar.Track>
  </ProgressBar>
);
```

> **ProgressBar** combines a label, output, track, and fill into one accessible component.

## Examples

### Sizes

<Demo name="progress-bar/Sizes" />

### Colors

<Demo name="progress-bar/Colors" />

### Without Label

When no visible label is needed, use `aria-label` for accessibility.

<Demo name="progress-bar/WithoutLabel" />

### Indeterminate

Use `isIndeterminate` when progress cannot be determined.

<Demo name="progress-bar/Indeterminate" />

### Custom Value Scale

Use `minValue`, `maxValue`, and `formatOptions` to customize the value range and display format.

<Demo name="progress-bar/CustomValue" />

## Customization

### Tailwind CSS

<Demo name="progress-bar/CustomStyles" />

### Global CSS

To customize the ProgressBar component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .progress-bar {
    @apply w-full gap-2;
  }

  .progress-bar__track {
    @apply h-3 rounded-full;
  }

  .progress-bar__fill {
    @apply rounded-full;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The ProgressBar component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/progress-bar.css)):

#### Base & Element Classes

- `.progress-bar` - Base container (grid layout)
- `.progress-bar__output` - Value text display
- `.progress-bar__track` - Track background
- `.progress-bar__fill` - Filled portion of the track

#### Size Classes

- `.progress-bar--sm` - Small size variant (thinner track)
- `.progress-bar--md` - Medium size variant (default)
- `.progress-bar--lg` - Large size variant (thicker track)

#### Color Classes

- `.progress-bar--default` - Default color variant
- `.progress-bar--accent` - Accent color variant
- `.progress-bar--success` - Success color variant
- `.progress-bar--warning` - Warning color variant
- `.progress-bar--danger` - Danger color variant

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/progress-bar) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue. Chinese source: [heroui.com/cn/...](https://heroui.com/cn/docs/react/components/progress-bar).
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `value` / `minValue` / `maxValue` | `value` (default `0`) / `min-value` (default `0`) / `max-value` (default `100`) |
| `isIndeterminate` | `is-indeterminate` (default `false`). Omits `aria-valuenow` so official CSS animations apply; `ProgressBar.Fill` does not set `width` |
| `formatOptions` | `format-options` (default `{style: 'percent'}`) |
| `valueLabel` | `value-label` (string or number). `ProgressBar.Output` defaults to the formatted value text |
| `size` | `"sm" \| "md" \| "lg"` (default `"md"`) |
| `color` | `"default" \| "accent" \| "success" \| "warning" \| "danger"` (default `"accent"`) |
| `isDisabled` | `is-disabled` |
| children / render props | default scoped slot (`percentage`, `valueText`, `isIndeterminate`) |

Official Meter / ProgressBar / ProgressCircle expose `value` only (no `onChange`), so this port uses props rather than `v-model`. A visible `Label` is associated via field context (`aria-labelledby`). When there is no visible label, pass `aria-label`.

## API Reference

### ProgressBar

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `number` | `0` | The current value |
| `minValue` | `number` | `0` | The minimum value |
| `maxValue` | `number` | `100` | The maximum value |
| `isIndeterminate` | `boolean` | `false` | Whether progress is indeterminate |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Size of the progress track |
| `color` | `"default" \| "accent" \| "success" \| "warning" \| "danger"` | `"accent"` | Color of the fill bar |
| `formatOptions` | `Intl.NumberFormatOptions` | `{style: 'percent'}` | Number format for the value display |
| `valueLabel` | `string \| number` | - | Custom value label content |
| `isDisabled` | `boolean` | - | Whether the progress bar is disabled |
| `default slot` | `VNode` | - | Content or render prop |

### Render props (default scoped slot)

| Prop | Type | Description |
|------|------|-------------|
| `percentage` | `number` | The percentage of the progress (0-100) |
| `valueText` | `string` | The formatted value text |
| `isIndeterminate` | `boolean` | Whether progress is indeterminate |

## Related Components

<RelatedComponents component="progress-bar" />

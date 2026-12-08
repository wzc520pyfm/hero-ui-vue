---
title: Meter
description: A meter represents a quantity within a known range, or a fractional value.
---

## Usage

<Demo name="meter/Basic" />

## Anatomy

```tsx
import { Meter, Label } from "@hero-ui-vue/vue";

export default () => (
  <Meter value={60}>
    <Label>Storage</Label>
    <Meter.Output />
    <Meter.Track>
      <Meter.Fill />
    </Meter.Track>
  </Meter>
);
```

> **Meter** combines a label, output, track, and fill into one accessible component.

## Examples

### Sizes

<Demo name="meter/Sizes" />

### Colors

<Demo name="meter/Colors" />

### Without Label

When no visible label is needed, use `aria-label` for accessibility.

<Demo name="meter/WithoutLabel" />

### Custom Value Scale

Use `minValue`, `maxValue`, and `formatOptions` to customize the value range and display format.

<Demo name="meter/CustomValue" />

## Customization

### Tailwind CSS

<Demo name="meter/CustomStyles" />

### Global CSS

To customize the Meter component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .meter {
    @apply w-full gap-2;
  }

  .meter__track {
    @apply h-3 rounded-full;
  }

  .meter__fill {
    @apply rounded-full;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Meter component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/meter.css)):

#### Base & Element Classes

- `.meter` - Base container (grid layout)
- `.meter__output` - Value text display
- `.meter__track` - Track background
- `.meter__fill` - Filled portion of the track

#### Size Classes

- `.meter--sm` - Small size variant (thinner track)
- `.meter--md` - Medium size variant (default)
- `.meter--lg` - Large size variant (thicker track)

#### Color Classes

- `.meter--default` - Default color variant
- `.meter--accent` - Accent color variant
- `.meter--success` - Success color variant
- `.meter--warning` - Warning color variant
- `.meter--danger` - Danger color variant

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/meter) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue. Chinese source: [heroui.com/cn/...](https://heroui.com/cn/docs/react/components/meter).
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `value` / `minValue` / `maxValue` | `value` (default `0`) / `min-value` (default `0`) / `max-value` (default `100`) |
| `formatOptions` | `format-options` (default `{style: 'percent'}`). Percent style formats the 0–1 ratio; other styles format the raw `value` |
| `valueLabel` | `value-label` (string or number). `Output` defaults to the formatted value text |
| `size` | `"sm" \| "md" \| "lg"` (default `"md"`) |
| `color` | `"default" \| "accent" \| "success" \| "warning" \| "danger"` (default `"accent"`) |
| `isDisabled` | `is-disabled` |
| children / render props | default scoped slot (`percentage`, `valueText`) |

Official Meter / ProgressBar / ProgressCircle expose `value` only (no `onChange`), so this port uses props rather than `v-model`. A visible `Label` is associated via field context (`aria-labelledby`). When there is no visible label, pass `aria-label`.

## API Reference

### Meter

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `number` | `0` | The current value |
| `minValue` | `number` | `0` | The minimum value |
| `maxValue` | `number` | `100` | The maximum value |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Size of the meter track |
| `color` | `"default" \| "accent" \| "success" \| "warning" \| "danger"` | `"accent"` | Color of the fill bar |
| `formatOptions` | `Intl.NumberFormatOptions` | `{style: 'percent'}` | Number format for the value display |
| `valueLabel` | `string \| number` | - | Custom value label content |
| `isDisabled` | `boolean` | - | Whether the meter is disabled |
| `default slot` | `VNode` | - | Content or render prop |

`formatOptions` is `format-options` in templates. The default `{style: 'percent'}` formats the 0–1 ratio.

### Render props (default scoped slot)

| Prop | Type | Description |
|------|------|-------------|
| `percentage` | `number` | The percentage of the meter (0-100) |
| `valueText` | `string` | The formatted value text |

## Related Components

<RelatedComponents component="meter" />

---
title: Tooltip
description: Displays informative text when users hover over or focus on an element
---

## Usage

<Demo name="tooltip/Basic" />

## Anatomy

```tsx
import { Button, Tooltip } from "@hero-ui-vue/vue";

export default () => (
  <Tooltip>
    <Tooltip.Trigger>
      <Button>Hover for tooltip</Button>
    </Tooltip.Trigger>
    <Tooltip.Content>
      <Tooltip.Arrow />
      Helpful information about this element
    </Tooltip.Content>
  </Tooltip>
)
```

## Examples

### Placement

<Demo name="tooltip/Placement" />

### With Arrow

<Demo name="tooltip/WithArrow" />

### Custom Triggers

<Demo name="tooltip/CustomTrigger" />

### Render Function

The official `render` callback is not ported. The demo uses `class` and extra DOM attributes instead.

<Demo name="tooltip/RenderFunction" />

## Customization

### Tailwind CSS

<Demo name="tooltip/CustomStyles" />

### Global CSS

To customize the Tooltip component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .tooltip {
    @apply rounded-xl shadow-lg;
  }

  .tooltip__trigger {
    @apply cursor-help;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### Global Delay Configuration

The default theme sets the opening delay to `1500ms` and the closing delay to `500ms`. Override these CSS variables in your global stylesheet:

```css
:root {
  --tooltip-delay: 1500ms;
  --tooltip-close-delay: 500ms;
}

.light, [data-theme="light"] {
  --tooltip-delay: 1200ms;
}

.dark, [data-theme="dark"] {
  --tooltip-close-delay: 300ms;
}
```

Values support CSS time units such as `ms` and `s`. The `delay` and `closeDelay` props on an individual Tooltip override these global settings.

### CSS Classes

The Tooltip component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/tooltip.css)):

#### Base Classes [!toc]

- `.tooltip` - Base tooltip styles with animations
- `.tooltip__trigger` - Trigger element styles

### Interactive States

The component supports animation states:

- **Entering**: `[data-entering]` - Applied during tooltip appearance
- **Exiting**: `[data-exiting]` - Applied during tooltip disappearance
- **Placement**: `[data-placement="*"]` - Applied based on tooltip position

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/tooltip) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `delay` / `closeDelay` | same (defaults `1500` / `500`, or CSS `--tooltip-delay` / `--tooltip-close-delay`) |
| `trigger` | `"hover" \| "focus"` (hover also listens to focus for accessibility) |
| `Tooltip.Content` `placement` / `offset` / `showArrow` | same (default placement `top`, offset `3`, or `7` with `showArrow`) |
| `isDisabled` | same |
| `className` | `class` |
| `render` | `as` plus extra DOM attributes (the official render callback is not ported) |

Demo icons use demos-local Gravity UI paths (`CircleInfo`, `CircleCheckFill`, `CircleQuestion`) inlined in `gravity-icons.ts`. Anatomy and copy-pasteable samples only import symbols exported from `@hero-ui-vue/vue`.

## API Reference

### Tooltip

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Trigger element and content |
| `delay` | `number` | `1500` or CSS variable | Delay in milliseconds before showing tooltip; configured globally with `--tooltip-delay` |
| `closeDelay` | `number` | `500` or CSS variable | Delay in milliseconds before hiding tooltip; configured globally with `--tooltip-close-delay` |
| `trigger` | `"hover" \| "focus"` | `"hover"` | How the tooltip is triggered |
| `isDisabled` | `boolean` | `false` | Whether the tooltip is disabled |

### Tooltip.Content

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Content to display in the tooltip |
| `showArrow` | `boolean` | `false` | Whether to show the arrow indicator |
| `offset` | `number` | `3` (7 with arrow) | Distance from the trigger element |
| `placement` | `"top" \| "bottom" \| "left" \| "right"` (and variants) | `"top"` | Placement of the tooltip |
| `class` | `string` | - | Additional CSS classes |

### Tooltip.Trigger

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Element that triggers the tooltip |
| `class` | `string` | - | Additional CSS classes |

### Tooltip.Arrow

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Custom arrow element |
| `class` | `string` | - | Additional CSS classes |

When no children are passed, Arrow renders the official path.

## Related Components

<RelatedComponents component="tooltip" />

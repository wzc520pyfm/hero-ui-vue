---
title: Spinner
description: A loading indicator component to show pending states
---

## Usage

<Demo name="spinner/Basic" />


## Examples

### Colors

<Demo name="spinner/Colors" />


### Sizes

<Demo name="spinner/Sizes" />


### Speed

Apply an animation utility to change how fast a single spinner rotates. Pair it with
`motion-reduce:animate-none` so it stays still for users who prefer reduced motion.

<Demo name="spinner/Speed" />


## Customization

### Tailwind CSS

<Demo name="spinner/CustomStyles" />


### Global CSS

To customize the Spinner component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .spinner {
    @apply animate-spin;
  }

  .spinner--accent {
    color: var(--accent);
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Spinner component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/spinner.css)):

#### Base & Size Classes
- `.spinner` - Base spinner styles with default size
- `.spinner--sm` - Small size variant
- `.spinner--md` - Medium size variant (default)
- `.spinner--lg` - Large size variant
- `.spinner--xl` - Extra large size variant

#### Color Classes
- `.spinner--current` - Inherits current text color
- `.spinner--accent` - Accent color variant
- `.spinner--danger` - Danger color variant
- `.spinner--success` - Success color variant
- `.spinner--warning` - Warning color variant

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/spinner) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `onPress` | `@press` |
| `onChange` (ToggleButton) | `v-model:is-selected` / `@change` |
| `onSelectionChange` | `v-model:selected-keys` / `@selection-change` (emits a `Set`) |
| `onVisibilityChange` | `@visibility-change` |
| `children` render prop | default scoped slot (`#default="{ isPending, isPressed, ... }"` ) |
| `render` | `as` when the component implements it (Button, Typography, Separator, Link). |
| Avatar.Image `asChild` | `Avatar.Image` default slot |
| `className` | `class` |
| `Kbd.Key` in the official API table | Official source and examples use `Kbd.Content`; this port implements `Kbd.Content` only. |

## API Reference

### Spinner

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `"sm" \| "md" \| "lg" \| "xl"` | `"md"` | Size of the spinner |
| `color` | `"current" \| "accent" \| "success" \| "warning" \| "danger"` | `"accent"` | Color variant of the spinner |
| `class` | `string` | - | Additional CSS classes |

## Related Components

<RelatedComponents component="spinner" />

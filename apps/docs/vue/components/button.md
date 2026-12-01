---
title: Button
description: A clickable button component with multiple variants and states
---

## Usage

<Demo name="button/Basic" />


## Examples

### Variants

<Demo name="button/Variants" />


### Sizes

<Demo name="button/Sizes" />


### With Icons

<Demo name="button/WithIcons" />


### Icon Only

<Demo name="button/IconOnly" />


### Loading

<Demo name="button/Loading" />


### Loading State

<Demo name="button/LoadingState" />


### Full Width

<Demo name="button/FullWidth" />


### Disabled State

<Demo name="button/Disabled" />


### Social Buttons

<Demo name="button/Social" />


### Render Function

<Demo name="button/RenderFunction" />


### Adding custom variants

You can extend HeroUI components by wrapping them and adding your own custom variants.

<Demo name="button/CustomVariants" />


### Adding Ripple Effect

The Button component supports ripple effects through composition, by nesting a ripple as a child. The official React example uses [m3-ripple](https://github.com/saltyaom/m3-ripple). That package is React-only, so this demo nests an equivalent Vue ripple with the same Material 3 hover wash and press animation.

<Demo name="button/RippleEffect" />


## Customization

### Tailwind CSS

<Demo name="button/CustomStyles" />


### Global CSS

To customize the Button component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .button {
    @apply bg-purple-500 text-white hover:bg-purple-600;
  }

  .button--icon-only {
    @apply rounded-lg bg-blue-500;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Button component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/button.css)):

#### Base & Size Classes
- `.button` - Base button styles
- `.button--sm` - Small size variant
- `.button--md` - Medium size variant
- `.button--lg` - Large size variant

#### Variant Classes
- `.button--primary`
- `.button--secondary`
- `.button--tertiary`
- `.button--outline`
- `.button--ghost`
- `.button--danger`
- `.button--danger-soft`

#### Modifier Classes
- `.button--icon-only`
- `.button--icon-only.button--sm`
- `.button--icon-only.button--lg`

### Interactive States

The button supports both CSS pseudo-classes and data attributes for flexibility:

- **Hover**: `:hover` or `[data-hovered="true"]`
- **Active/Pressed**: `:active` or `[data-pressed="true"]` (includes scale transform)
- **Focus**: `:focus-visible` or `[data-focus-visible="true"]` (shows focus ring)
- **Disabled**: `:disabled` or `[aria-disabled="true"]` (reduced opacity, no pointer events)
- **Pending**: `[data-pending]` (no pointer events during loading)

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/button) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `onPress` | `@press` |
| `onChange` (ToggleButton) | `v-model:is-selected` / `@change` |
| `onSelectionChange` | `v-model:selected-keys` / `@selection-change` (emits a `Set`) |
| `onVisibilityChange` | `@visibility-change` |
| `children` scoped slot | default scoped slot (`#default="{ isPending, isPressed, ... }"` ) |
| `render` | `as` when the component implements it (Button, Typography, Separator, Link). |
| Avatar.Image `asChild` | `Avatar.Image` default slot |
| `className` | `class` |
| `Kbd.Key` in the official API table | Official source and examples use `Kbd.Content`; this port implements `Kbd.Content` only. |

## API Reference

### Button

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'outline' \| 'ghost' \| 'danger' \| 'danger-soft'` | `'primary'` | Visual style variant |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size of the button |
| `fullWidth` | `boolean` | `false` | Whether the button should take full width of its container |
| `isDisabled` | `boolean` | `false` | Whether the button is disabled |
| `isPending` | `boolean` | `false` | Whether the button is in a loading state |
| `isIconOnly` | `boolean` | `false` | Whether the button contains only an icon |
| `@press` | `(e: PressEvent) => void` | - | Handler called when the button is pressed |
| `children` | `slot content / scoped slot (ButtonRenderProps)` | - | Button content (default slot) or scoped slot |
| `render` | `as` prop (element or component) | - | Overrides the default rendered element via the `as` prop.|

### Render Props

When using the scoped slot pattern, these values are provided:

| Prop | Type | Description |
|------|------|-------------|
| `isPending` | `boolean` | Whether the button is in a loading state |
| `isPressed` | `boolean` | Whether the button is currently pressed |
| `isHovered` | `boolean` | Whether the button is hovered |
| `isFocused` | `boolean` | Whether the button is focused |
| `isFocusVisible` | `boolean` | Whether the button should show focus indicator |
| `isDisabled` | `boolean` | Whether the button is disabled |

## Related Components

<RelatedComponents component="button" />

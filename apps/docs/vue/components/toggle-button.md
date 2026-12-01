---
title: ToggleButton
description: An interactive toggle control for on/off or selected/unselected states
---

## Usage

<Demo name="toggle-button/Basic" />


## Examples

### Variants

<Demo name="toggle-button/Variants" />


### Icon Only

<Demo name="toggle-button/IconOnly" />


### Sizes

<Demo name="toggle-button/Sizes" />


### Disabled

<Demo name="toggle-button/Disabled" />


### Controlled

<Demo name="toggle-button/Controlled" />


## Customization

### Tailwind CSS

<Demo name="toggle-button/CustomStyles" />


### Global CSS

To customize the ToggleButton component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .toggle-button {
    @apply bg-purple-500 text-white;
  }

  .toggle-button--icon-only {
    @apply rounded-lg;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The ToggleButton component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/toggle-button.css)):

#### Base & Size Classes [!toc]
- `.toggle-button` - Base toggle button styles
- `.toggle-button--sm` - Small size variant
- `.toggle-button--md` - Medium size variant (default)
- `.toggle-button--lg` - Large size variant

#### Variant Classes [!toc]
- `.toggle-button--default` - Default variant with filled background
- `.toggle-button--ghost` - Ghost variant with transparent background

#### Modifier Classes [!toc]
- `.toggle-button--icon-only` - Icon-only toggle button
- `.toggle-button--icon-only.toggle-button--sm` - Small icon-only
- `.toggle-button--icon-only.toggle-button--lg` - Large icon-only
- `.toggle-button--full-width` - Full width toggle button

### Interactive States

The toggle button supports both CSS pseudo-classes and data attributes for flexibility:

- **Selected**: `[data-selected="true"]` (accent background and foreground)
- **Hover**: `:hover` or `[data-hovered="true"]`
- **Active/Pressed**: `:active` or `[data-pressed="true"]` (includes scale transform)
- **Focus**: `:focus-visible` or `[data-focus-visible="true"]` (shows focus ring)
- **Disabled**: `:disabled` or `[aria-disabled="true"]` (reduced opacity, no pointer events)

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/toggle-button) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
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

### ToggleButton

Inherits from [React Aria ToggleButton](https://react-spectrum.adobe.com/react-aria/ToggleButton.html).

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'default' \| 'ghost'` | `'default'` | Visual style variant |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size of the toggle button |
| `isIconOnly` | `boolean` | `false` | Whether the button contains only an icon |
| `fullWidth` | `boolean` | `false` | Whether the button should take the full width of its container |
| `isSelected` | `boolean` | - | Controlled selected state |
| `defaultSelected` | `boolean` | `false` | Default selected state (uncontrolled) |
| `isDisabled` | `boolean` | `false` | Whether the toggle button is disabled |
| `onChange` | `(isSelected: boolean) => void` | - | Handler called when selection changes |
| `@press` | `(e: PressEvent) => void` | - | Handler called when the button is pressed |
| `children` | `slot content / scoped slot (ToggleButtonRenderProps)` | - | Button content (default slot) or scoped slot |

### Render Props

When using the scoped slot pattern, these values are provided:

| Prop | Type | Description |
|------|------|-------------|
| `isSelected` | `boolean` | Whether the button is currently selected |
| `isPressed` | `boolean` | Whether the button is currently pressed |
| `isHovered` | `boolean` | Whether the button is hovered |
| `isFocused` | `boolean` | Whether the button is focused |
| `isFocusVisible` | `boolean` | Whether the button should show focus indicator |
| `isDisabled` | `boolean` | Whether the button is disabled |

## Related Components

<RelatedComponents component="toggle-button" />

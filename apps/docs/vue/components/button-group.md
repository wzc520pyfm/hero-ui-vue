---
title: ButtonGroup
description: Group related buttons together with consistent styling and spacing
---

## Usage

<Demo name="button-group/Basic" />


## Anatomy

```tsx
import { ButtonGroup, Button } from "@hero-ui-vue/vue";

export default () => (
  <ButtonGroup>
    <Button>First</Button>
    <Button>
      <ButtonGroup.Separator />
      Second
    </Button>
    <Button>
      <ButtonGroup.Separator />
      Third
    </Button>
  </ButtonGroup>
);
```

> **ButtonGroup** wraps multiple Button components together, applying consistent styling, spacing, and automatic border radius handling. It uses React Context to pass `size`, `variant`, and `isDisabled` props to all child buttons.

## Examples

### Variants

<Demo name="button-group/Variants" />


### Sizes

<Demo name="button-group/Sizes" />


### Orientation

Use the `orientation` prop to arrange buttons horizontally or vertically.

<Demo name="button-group/Orientation" />


### With Icons

<Demo name="button-group/WithIcons" />


### Full Width

<Demo name="button-group/FullWidth" />


### Disabled State

<Demo name="button-group/Disabled" />


### Without Separator

Simply omit the `<ButtonGroup.Separator />` component from your buttons.

<Demo name="button-group/WithoutSeparator" />


## Customization

### Tailwind CSS

<Demo name="button-group/CustomStyles" />


### Global CSS

To customize the ButtonGroup component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .button-group {
    @apply gap-2 rounded-lg;
  }

  .button-group__separator {
    @apply opacity-25;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The ButtonGroup component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/button-group.css)):

#### Base Classes [!toc]
- `.button-group` - Base button group container
- `.button-group--full-width` - Full width modifier
- `.button-group__separator` - Separator element between buttons

The ButtonGroup component automatically applies border radius to buttons:
- First button gets rounded left/start edge
- Last button gets rounded right/end edge
- Middle buttons have no border radius
- Single button gets full border radius on all edges

Add `<ButtonGroup.Separator />` inside each Button (except the first) to show dividers between buttons.

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/button-group) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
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

### ButtonGroup

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'ghost' \| 'danger'` | - | Visual style variant applied to all buttons in the group |
| `size` | `'sm' \| 'md' \| 'lg'` | - | Size applied to all buttons in the group |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | The orientation of the button group |
| `fullWidth` | `boolean` | `false` | Whether the button group should take full width of its container |
| `isDisabled` | `boolean` | `false` | Whether all buttons in the group are disabled (can be overridden on individual buttons) |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `slot content` | - | Button components to group together |

### ButtonGroup.Separator

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Additional CSS classes |

## Note

- ButtonGroup uses React Context to pass `size`, `variant`, and `isDisabled` props to all child Button components
- **Only direct child buttons receive the ButtonGroup props** - Buttons nested inside other components (like Modal, Dropdown, etc.) will not inherit the group's props even if they are descendants of the ButtonGroup
- Individual Button components can override the group's `isDisabled` prop by setting `isDisabled={false}`
- The component automatically handles border radius between buttons
- Add `<ButtonGroup.Separator />` inside each Button (except the first) to show dividers between buttons
- Buttons in a group have their active/pressed scale transform removed for a more cohesive appearance

## Related Components

<RelatedComponents component="button-group" />

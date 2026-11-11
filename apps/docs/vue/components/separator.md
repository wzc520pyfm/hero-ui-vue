---
title: Separator
description: Visually divide content sections
---

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/separator) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `onPress` | `@press` |
| `onChange` (ToggleButton) | `v-model:is-selected` / `@change` |
| `onSelectionChange` | `v-model:selected-keys` / `@selection-change` (emits a `Set`) |
| `onVisibilityChange` | `@visibility-change` |
| `children` render prop | default scoped slot (`#default="{ isPending, isPressed, ... }"` ) |
| `render` | `as` when the component implements it (Button, Typography, Separator). Link `render` is not implemented in this batch. |
| Avatar.Image `asChild` | `Avatar.Image` default slot |
| `className` | `class` |
| `Kbd.Key` in the official API table | Official source and examples use `Kbd.Content`; this port implements `Kbd.Content` only. |


## Usage

```tsx
```

<Demo name="separator/Basic" />


## Examples

### Variants

<Demo name="separator/Variants" />


### With Surface

The Separator component adapts to different surface backgrounds for better visibility.

<Demo name="separator/WithSurface" />


### Vertical

<Demo name="separator/Vertical" />


### With Content

<Demo name="separator/WithContent" />


### Decorative

Use `isDecorative` when the divider is purely visual, such as between listbox sections. It renders an `aria-hidden` div by default with presentational semantics, while preserving its visual styles. Custom render functions receive the decorative props and ref.

```tsx
<Separator isDecorative />
```

### Render Function

<Demo name="separator/RenderFunction" />


## Customization

### Tailwind CSS

<Demo name="separator/CustomStyles" />


### Global CSS

To customize the Separator component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .separator {
    @apply bg-accent h-[2px];
  }

  .separator--vertical {
    @apply bg-accent w-[2px];
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Separator component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/separator.css)):

#### Base & Orientation Classes
- `.separator` - Base separator styles with default horizontal orientation
- `.separator--horizontal` - Horizontal orientation (full width, 1px height)
- `.separator--vertical` - Vertical orientation (full height, 1px width)

#### Variant Classes
- `.separator--default` - Default variant with standard contrast
- `.separator--secondary` - Secondary variant with medium contrast
- `.separator--tertiary` - Tertiary variant with subtle contrast

## API Reference

### Separator

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isDecorative` | `boolean` | `false` | Hides a purely visual divider from assistive technology and removes separator semantics |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | The orientation of the separator |
| `variant` | `'default' \| 'secondary' \| 'tertiary'` | `'default'` | The visual variant of the separator |
| `className` | `string` | - | Additional CSS classes |
| `render` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, undefined>` | - | Overrides the default DOM element with a custom render function.|


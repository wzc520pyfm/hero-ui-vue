---
title: Toolbar
description: A container for interactive controls with arrow key navigation.
---

## Usage

<Demo name="toolbar/Basic" />

## Examples

### Vertical

<Demo name="toolbar/Vertical" />

### Attached

<Demo name="toolbar/Attached" />

### With ButtonGroup

<Demo name="toolbar/WithButtonGroup" />

## Customization

### Tailwind CSS

<Demo name="toolbar/CustomStyles" />

### Global CSS

To customize the Toolbar component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .toolbar {
    @apply gap-4 rounded-lg bg-surface p-3;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

- `.toolbar` - Base container
- `.toolbar--horizontal` - Horizontal orientation (default)
- `.toolbar--vertical` - Vertical orientation
- `.toolbar--attached` - Attached variant with surface background and full rounding

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/toolbar) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue. Chinese source: [heroui.com/cn/...](https://heroui.com/cn/docs/react/components/toolbar).
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `orientation` | `orientation` (default `"horizontal"`) |
| `isAttached` | `is-attached` (default `false`) |
| `aria-label` / `aria-labelledby` | same attributes |
| children / render props | default slot (scoped `{ orientation }`) |

`Separator` inside a Toolbar uses the inverted orientation when `orientation` is omitted (horizontal toolbar → vertical separator). `ToggleButtonGroup` inside a Toolbar inherits the toolbar orientation when its own `orientation` is omitted. Arrow keys move focus (`ArrowRight`/`ArrowLeft` when horizontal, `ArrowDown`/`ArrowUp` when vertical, plus `Home`/`End`). In a horizontal toolbar, Left/Right are flipped when the toolbar (or an ancestor) is `direction: rtl`, matching official RTL behavior.

Official Iconify icons in toolbar demos are replaced with short text labels (`B` / `I` / `U`, `Copy` / `Cut`, `Undo` / `Redo`) so examples only import symbols exported from `@hero-ui-vue/vue`.

## API Reference

### Toolbar

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isAttached` | `boolean` | `false` | Whether the toolbar has a surface background with full rounding |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The orientation of the toolbar |
| `aria-label` | `string` | - | An accessible label for the toolbar |
| `aria-labelledby` | `string` | - | The id of an element that labels the toolbar |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `VNode` | - | Content or render prop |
| `as` | `string \| object` | `"div"` | Host element |

Official Toolbar has no `render` row. `as` replaces the host element and is not an official-`render` mapping.

### Render Props

When using the render prop pattern, these values are provided:

| Prop | Type | Description |
| --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | The current orientation of the toolbar |

## Related Components

<RelatedComponents component="toolbar" />

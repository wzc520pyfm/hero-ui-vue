---
title: Typography
description: A semantic typography primitive for headings, body copy, and inline code built on React Aria Components Text.
---

## Usage

<Demo name="typography/Default" />


## Anatomy

`Typography` maps visual `type` values to semantic elements by default.

```tsx
import { Typography } from "@hero-ui-vue/vue";

export default () => (
  <Typography type="h1">Heading</Typography>
);
```

## Examples

### Scale

<Demo name="typography/TypographyScale" />


### Primitives

<Demo name="typography/Primitives" />


- `Typography.Heading` maps `level={1..6}` to `type="h1"` through `type="h6"`.
- `Typography.Paragraph` maps `size="base" | "sm" | "xs"` to body text styles.
- `Typography.Code` maps to the inline code style.
- `Typography.Prose` styles rich content passed as regular HTML children.

### Prose

<Demo name="typography/Prose" />


### Render Props

<Demo name="typography/RenderProps" />


Use the `as` prop when you need to customize the rendered element.

## Customization

### Tailwind CSS

<Demo name="typography/CustomStyles" />


### Global CSS

To customize the Typography component classes, you can use the `@layer components` directive. [Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .typography--h1 {
    @apply font-extrabold tracking-tight;
  }

  .typography--code {
    @apply rounded-md bg-default-100 font-mono dark:bg-default-50/20;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Typography component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/typography.css)):

#### Base Classes [!toc]

- `.typography` - Base typography primitive
- `.typography-prose` - Rich prose container

#### Type Classes [!toc]

- `.typography--h1` through `.typography--h6`
- `.typography--body`, `.typography--body-sm`, `.typography--body-xs`
- `.typography--code`

#### Modifier Classes [!toc]

- `.typography--align-start`, `.typography--align-center`, `.typography--align-end`, `.typography--align-justify`
- `.typography--color-default`, `.typography--color-muted`
- `.typography--truncate`
- `.typography--weight-normal`, `.typography--weight-medium`, `.typography--weight-semibold`, `.typography--weight-bold`

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/typography) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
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

### Typography

| Prop       | Type                                                                                           | Default     | Description                                    |
| ---------- | ---------------------------------------------------------------------------------------------- | ----------- | ---------------------------------------------- |
| `type`     | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6' \| 'body' \| 'body-sm' \| 'body-xs' \| 'code'` | `'body'`    | Semantic typography style.                     |
| `align`    | `'start' \| 'center' \| 'end' \| 'justify'`                                                 | `'start'`   | Text alignment.                                |
| `color`    | `'default' \| 'muted'`                                                                        | `'default'` | Text color.                                    |
| `weight`   | `'normal' \| 'medium' \| 'semibold' \| 'bold'`                                              | -           | Font weight override.                          |
| `truncate` | `boolean`                                                                                      | -           | Truncates the text to one line with ellipsis.  |
| `render`   | `as` prop                                                                            | -           | Custom rendered element via the `as` prop.        |
| `children` | `slot content`                                                                                    | -           | Text content.                                  |

## Related Components

<RelatedComponents component="typography" />

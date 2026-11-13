---
title: Description
description: Provides supplementary text for form fields and other components
---

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/description) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `className` | `class` |
| `htmlFor` | `for` or `htmlFor` |
| `children` render prop | default scoped slot (`#default="{ ... }"`) |
| `render` | `as` when implemented; extra DOM attrs allowed |

## Usage

```tsx
import { Description } from "@hero-ui-vue/vue";
```

<Demo name="description/Basic" />

## Examples

### With Form Fields

<Demo name="description/WithFormFields" />

### Integration with TextField

<Demo name="description/WithTextField" />

When using the [TextField](./text-field) component, accessibility attributes are automatically applied to the label and description.

## Customization

### Tailwind CSS

<Demo name="description/CustomStyles" />

### Global CSS

To customize the Description component classes, you can use the `@layer components` directive. [Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .description {
    @apply text-muted;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Description component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/description.css)):

#### Base Classes [!toc]

- `.description` - Base description styles with `muted` text color

## API Reference

### Description

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | - | Additional CSS classes |
| `children` | `slot content` | - | The content of the description |

## Accessibility

The Description component enhances accessibility by:

- Using semantic HTML that screen readers can identify
- Providing the `slot="description"` attribute for React Aria integration
- Supporting proper text contrast ratios

## Related Components

## Related Components

- [Label](/vue/components/label)
- [TextField](/vue/components/text-field)
- [FieldError](/vue/components/field-error)
- [ErrorMessage](/vue/components/error-message)

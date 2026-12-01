---
title: Description
description: Provides supplementary text for form fields and other components
---

## Usage

<Demo name="description/Basic" />

## Examples

### With Form Fields

```vue
<template>
  <div class="flex flex-col gap-1">
    <Label for="password">Password</Label>
    <Input id="password" type="password" aria-describedby="password-description" />
    <Description id="password-description">
      Must be at least 8 characters with one uppercase letter
    </Description>
  </div>
</template>
```

### Integration with TextField

```vue
<script setup lang="ts">
import { TextField, Label, Input, Description } from "@hero-ui-vue/vue";
</script>

<template>
  <TextField type="email">
    <Label>Email</Label>
    <Input placeholder="Enter your email" />
    <Description>We'll never share your email</Description>
  </TextField>
</template>
```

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

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/description) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `className` | `class` |
| `elementType` | `elementType` or `as` (default `span`) |
| `children` | default slot |
| `render` | `as` when implemented; extra DOM attrs allowed |

## API Reference

### Description

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Additional CSS classes |
| `children` | `slot content` | - | The content of the description |

## Accessibility

The Description component enhances accessibility by:

- Using semantic HTML that screen readers can identify
- Providing the `slot="description"` attribute for React Aria integration
- Supporting proper text contrast ratios

## Related Components

<RelatedComponents component="description" />

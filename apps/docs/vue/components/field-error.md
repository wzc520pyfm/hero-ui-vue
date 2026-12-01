---
title: FieldError
description: Displays validation error messages for form fields
---

## Usage

<Demo name="field-error/Basic" />

The FieldError component displays validation error messages for form fields. It automatically appears when the parent field is marked as invalid and provides smooth opacity transitions.

## Examples

### Basic Validation

```vue
<script setup lang="ts">
import { computed, ref } from "vue";
import { FieldError, Input, Label, TextField } from "@hero-ui-vue/vue";

const value = ref("");
const isInvalid = computed(() => value.value.length > 0 && value.value.length < 3);
</script>

<template>
  <TextField v-model="value" class="w-64" :is-invalid="isInvalid">
    <Label for="username">Username</Label>
    <Input id="username" placeholder="Enter username" />
    <FieldError>Username must be at least 3 characters</FieldError>
  </TextField>
</template>
```

### With Dynamic Messages

```vue
<template>
  <TextField :is-invalid="errors.length > 0">
    <Label>Password</Label>
    <Input type="password" />
    <FieldError v-slot="validation">
      {{ validation.validationErrors.join(", ") }}
    </FieldError>
  </TextField>
</template>
```

### Custom Validation Logic

```vue
<script setup lang="ts">
import { computed, ref } from "vue";
import { FieldError, Input, Label, TextField } from "@hero-ui-vue/vue";

const email = ref("");
const isInvalid = computed(() => email.value.length > 0 && !email.value.includes("@"));
</script>

<template>
  <TextField v-model="email" :is-invalid="isInvalid">
    <Label>Email</Label>
    <Input type="email" />
    <FieldError>Email must include @ symbol</FieldError>
  </TextField>
</template>
```

### Multiple Error Messages

```vue
<template>
  <TextField :is-invalid="hasErrors">
    <Label>Username</Label>
    <Input />
    <FieldError>
      <div v-for="(error, i) in errors" :key="i">{{ error }}</div>
    </FieldError>
  </TextField>
</template>
```

Block children such as `<div>` need `element-type="div"`. The default host is a `<span>`, matching React Aria `FieldError`.

## Customization

### Tailwind CSS

<Demo name="field-error/CustomStyles" />

### Global CSS

To customize the FieldError component classes, you can use the `@layer components` directive. [Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .field-error {
    @apply font-medium text-danger;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The FieldError component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/field-error.css)):

#### Base Classes [!toc]

- `.field-error` - Base error styles with danger color
- Only shows when the `data-visible` attribute is present
- Text is truncated with ellipsis for long messages

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/field-error) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| renders when invalid | same; `data-visible="true"` when shown |
| `className` | `class`, or `className` when it is a function |
| `elementType` | `elementType` or `as` (default `span`) |
| `style` function | `renderStyle` |
| `children` render prop | default scoped slot (`isInvalid`, `validationErrors`, `validationDetails`, `defaultChildren`) |
| `render` | `as` for a component. The React function that receives DOM props and a ref is not implemented |

`className` and `renderStyle` receive `FieldErrorSlotProps`. Vue drops a function passed as `class` or `style`. React Aria also passes `defaultClassName` (`react-aria-FieldError`) into a `className` function; Hero UI replaces that class with `field-error`, so the Vue function does not receive it. The empty `data-rac` attribute from React Aria render props is omitted.

A slot that returns `null` or `undefined` falls back to `defaultChildren` (the validation errors joined with a space). If that is also missing, nothing is rendered.

## API Reference

### FieldError

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Additional CSS classes |
| `className` | `string \| ((state: FieldErrorSlotProps) => string)` | - | Official `className`, including a render-prop function |
| `elementType` | `string` | `span` | Host element. `as` is an alias and may be a component |
| `renderStyle` | `(state: FieldErrorSlotProps) => StyleValue` | - | Official function `style` |
| `children` | `slot content / scoped slot (FieldErrorSlotProps)` | - | Error message content or render function |

## Accessibility

The FieldError component ensures accessibility by:

- Using proper ARIA attributes for error announcement
- Supporting screen readers with semantic HTML
- Providing visual and programmatic error indication
- Automatically managing visibility based on validation state

The host is a `<span>` with `slot="errorMessage"`. It does not set `role="alert"`. While the message is mounted, its id is included in the field's `aria-describedby`. When the field is valid, or the message is empty, the element is removed and that id is left out. [`ErrorMessage`](./error-message) is the other way around: its id stays in `aria-describedby` for as long as the element is mounted, including while the field is valid.

## Related Components

<RelatedComponents component="field-error" />

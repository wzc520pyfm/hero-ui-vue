---
title: FieldError
description: Displays validation error messages for form fields
---

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/field-error) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| renders when invalid | same; `data-visible="true"` when shown |
| `className` | `class` |
| `htmlFor` | `for` or `htmlFor` |
| `children` render prop | default scoped slot (`#default="{ ... }"`) |
| `render` | `as` when implemented; extra DOM attrs allowed |

## Usage

```tsx
import { FieldError } from "@hero-ui-vue/vue";
```

<Demo name="field-error/Basic" />

The FieldError component displays validation error messages for form fields. It automatically appears when the parent field is marked as invalid and provides smooth opacity transitions.

## Examples

### Basic Validation

```tsx
export function Basic() {
  const [value, setValue] = useState("");
  const isInvalid = value.length > 0 && value.length < 3;

  return (
    <TextField className="w-64" isInvalid={isInvalid}>
      <Label htmlFor="username">Username</Label>
      <Input
        id="username"
        placeholder="Enter username"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <FieldError>Username must be at least 3 characters</FieldError>
    </TextField>
  );
}
```

### With Dynamic Messages

<Demo name="field-error/WithDynamicMessages" />

### Custom Validation Logic

<Demo name="field-error/CustomValidationLogic" />

### Multiple Error Messages

<Demo name="field-error/MultipleErrorMessages" />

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

## API Reference

### FieldError

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | - | Additional CSS classes |
| `children` | `ReactNode \| ((validation: ValidationResult) => ReactNode)` | - | Error message content or render function |

## Accessibility

The FieldError component ensures accessibility by:

- Using proper ARIA attributes for error announcement
- Supporting screen readers with semantic HTML
- Providing visual and programmatic error indication
- Automatically managing visibility based on validation state

## Related Components

## Related Components

- [ErrorMessage](/vue/components/error-message)
- [TextField](/vue/components/text-field)
- [Form](/vue/components/form)
- [Label](/vue/components/label)

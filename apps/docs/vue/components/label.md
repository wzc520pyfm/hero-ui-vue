---
title: Label
description: Renders an accessible label associated with form controls
---

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/label) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `htmlFor` | `for` or `htmlFor` |
| `className` | `class` |
| `children` render prop | default scoped slot (`#default="{ ... }"`) |
| `render` | `as` when implemented; extra DOM attrs allowed |

## Usage

```tsx
import { Label } from "@hero-ui-vue/vue";
```

<Demo name="label/Basic" />

## Examples

### With Required Indicator

<Demo name="label/WithRequired" />

### With Disabled State

<Demo name="label/WithDisabled" />

### With Invalid State

<Demo name="label/WithInvalid" />

## Customization

### Tailwind CSS

<Demo name="label/CustomStyles" />

### Global CSS

To customize the Label component classes, you can use the `@layer components` directive. [Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .label {
    @apply font-semibold text-foreground;
  }

  .label--required::after {
    @apply text-accent;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Label component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/label.css)):

#### Base Classes [!toc]

- `.label` - Base label styles with text styling

#### State Modifier Classes [!toc]

- `.label--required` or `[data-required="true"] > .label` - Shows required asterisk indicator
- `.label--disabled` or `[data-disabled="true"] .label` - Disabled state styling
- `.label--invalid` or `[data-invalid="true"] .label` or `[aria-invalid="true"] .label` - Invalid state styling (danger/red text color)

**Note**: The required asterisk is smartly applied using role and data-slot detection. It excludes:
- Elements with `role="group"`, `role="radiogroup"`, or `role="checkboxgroup"`
- Elements with `data-slot="radio"` or `data-slot="checkbox"`

This prevents duplicate asterisks when using group components with required fields.

## API Reference

### Label

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `htmlFor` | `string` | - | The id of the element the label is associated with |
| `isRequired` | `boolean` | `false` | Whether to display a required indicator |
| `isDisabled` | `boolean` | `false` | Whether the label is in a disabled state |
| `isInvalid` | `boolean` | `false` | Whether the label is in an invalid state |
| `className` | `string` | - | Additional CSS classes |
| `children` | `slot content` | - | The content of the label |

## Accessibility

The Label component is built on the native HTML `<label>` element ([MDN Reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/label)) and follows WAI-ARIA best practices:

- Associates with form controls using the `htmlFor` attribute
- Provides semantic HTML `<label>` element
- Supports keyboard navigation when associated with form controls
- Communicates required and invalid states to screen readers
- Clicking the label focuses/activates the associated form control

## Related Components

## Related Components

- [Description](/vue/components/description)
- [TextField](/vue/components/text-field)
- [Input](/vue/components/input)
- [FieldError](/vue/components/field-error)

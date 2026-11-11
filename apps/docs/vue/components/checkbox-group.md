---
title: CheckboxGroup
description: A checkbox group component for managing multiple checkbox selections
---

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/checkbox-group) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` (`string[]`) | `v-model` + `@change` (not `selected-keys`) |
| `className` | `class` |
| `htmlFor` | `for` or `htmlFor` |
| `children` render prop | default scoped slot (`#default="{ ... }"`) |
| `render` | `as` when implemented; extra DOM attrs allowed |

## Usage

```tsx
import { CheckboxGroup, Checkbox, Label, Description } from "@hero-ui-vue/vue";
```

<Demo name="checkbox-group/Basic" />

## Anatomy

```tsx
import {CheckboxGroup, Checkbox, Label, Description, FieldError} from "@hero-ui-vue/vue";

export default () => (
  <CheckboxGroup name="interests">
    <Label />
    <Description /> {/* Optional */}
    <Checkbox value="option1">
      <Checkbox.Content>
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
        Label {/* plain text — the clickable label */}
      </Checkbox.Content>
      <Description /> {/* Optional per-checkbox help text */}
    </Checkbox>
    <FieldError /> {/* Optional */}
  </CheckboxGroup>
);
```

## Examples

### In Surface

When used inside a [Surface](/docs/react/components/surface) component, use `variant="secondary"` to apply the lower emphasis variant suitable for surface backgrounds.

<Demo name="checkbox-group/OnSurface" />

### Disabled

<Demo name="checkbox-group/Disabled" />

### Indeterminate

<Demo name="checkbox-group/Indeterminate" />

### Controlled

<Demo name="checkbox-group/Controlled" />

### Validation

<Demo name="checkbox-group/Validation" />

### Features and Add-ons Example

<Demo name="checkbox-group/FeaturesAndAddOns" />

### With Custom Indicator

<Demo name="checkbox-group/WithCustomIndicator" />

### Render Function

<Demo name="checkbox-group/RenderFunction" />

## Customization

### Tailwind CSS

<Demo name="checkbox-group/CustomStyles" />

### Global CSS

To customize the CheckboxGroup component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .checkbox-group {
    @apply flex flex-col gap-2;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The CheckboxGroup component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/checkbox-group.css)):

#### Base Classes [!toc]

- `.checkbox-group` - Base checkbox group container

## API Reference

### CheckboxGroup

Inherits from [React Aria CheckboxGroup](https://react-spectrum.adobe.com/react-aria/CheckboxGroup.html).

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string[]` | - | The current selected values (controlled) |
| `defaultValue` | `string[]` | - | The default selected values (uncontrolled) |
| `onChange` | `(value: string[]) => void` | - | Handler called when the selected values change |
| `isDisabled` | `boolean` | `false` | Whether the checkbox group is disabled |
| `isRequired` | `boolean` | `false` | Whether the checkbox group is required |
| `isReadOnly` | `boolean` | `false` | Whether the checkbox group is read only |
| `isInvalid` | `boolean` | `false` | Whether the checkbox group is in an invalid state |
| `name` | `string` | - | The name of the checkbox group, used when submitting an HTML form |
| `children` | `React.ReactNode \| (values: CheckboxGroupRenderProps) => React.ReactNode` | - | Checkbox group content or render prop |
| `render` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, CheckboxGroupRenderProps>` | - | Overrides the default DOM element with a custom render function.|

### Render Props

When using the render prop pattern, these values are provided:

| Prop | Type | Description |
|------|------|-------------|
| `value` | `string[]` | The currently selected values |
| `isDisabled` | `boolean` | Whether the checkbox group is disabled |
| `isReadOnly` | `boolean` | Whether the checkbox group is read only |
| `isInvalid` | `boolean` | Whether the checkbox group is in an invalid state |
| `isRequired` | `boolean` | Whether the checkbox group is required |

## Related Components

## Related Components

- [Checkbox](/vue/components/checkbox)
- [RadioGroup](/vue/components/radio-group)

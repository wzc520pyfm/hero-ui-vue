---
title: Fieldset
description: Group related form controls with legends, descriptions, and actions
---

## Usage

<Demo name="fieldset/Basic" />

## Anatomy

```tsx
import { Fieldset } from "@hero-ui-vue/vue";

export default () => (
  <Fieldset>
    <Fieldset.Legend />
    <Fieldset.Group>
      {/* form fields go here */}
    </Fieldset.Group>
    <Fieldset.Actions>
      {/* action buttons go here */}
    </Fieldset.Actions>
  </Fieldset>
)
```

## Examples

### In Surface

When used inside a [Surface](/vue/components/surface) component, use `variant="secondary"` on form controls (Input, TextArea, etc.) to apply the lower emphasis variant suitable for surface backgrounds.

<Demo name="fieldset/OnSurface" />

## Customization

### Tailwind CSS

<Demo name="fieldset/CustomStyles" />

### Global CSS

Use the `@layer components` directive to target Fieldset [BEM](https://bem.info/en/methodology/)-style classes.

```css
@layer components {
  .fieldset {
    @apply gap-5 rounded-xl border border-border/60 bg-surface p-6 shadow-field;
  }

  .fieldset__legend {
    @apply text-lg font-semibold;
  }

  .fieldset__field-group {
    @apply gap-3 md:grid md:grid-cols-2;
  }

  .fieldset__actions {
    @apply flex justify-end gap-2 pt-2;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Fieldset compound component exposes these CSS selectors:

#### Base Classes [!toc]

- `.fieldset` – Root container
- `.fieldset__legend` – Legend element
- `.fieldset__field-group` – Wrapper for grouped fields
- `.fieldset__actions` – Action bar below the fields

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/fieldset) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `className` | `class` |
| `htmlFor` | `for` or `htmlFor` |
| `children` scoped slot | default scoped slot (`#default="{ ... }"`) |
| `render` | `as` when implemented; extra DOM attrs allowed |

## API Reference

### Fieldset

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Tailwind CSS classes applied to the root element. |
| `default slot` | `slot content` | - | Fieldset content (legend, groups, descriptions, actions). |
| `disabled` | `boolean` | `false` | Disables every control in the fieldset, including controls that render as a `div` (RadioGroup, CheckboxGroup, Slider). |
| `as` | `string \| object` | `"fieldset"` | Host element. Vue stand-in for official `render`. |
| `nativeProps` | `Record<string, unknown>` | Supports native fieldset attributes and events. |

### Fieldset.Legend

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Tailwind classes for the legend element. |
| `default slot` | `slot content` | - | Legend content, usually plain text. |
| `as` | `string \| object` | `"legend"` | Host element. Vue stand-in for official `render`. |
| `nativeProps` | `Record<string, unknown>` |  - | Native legend attributes. |

### Fieldset.Group

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Layout and spacing classes for grouped fields. |
| `default slot` | `slot content` | - | Form controls to group inside the fieldset. |
| `as` | `string \| object` | `"div"` | Host element. Vue stand-in for official `render`. |
| `nativeProps` | `Record<string, unknown>` | - | Native div attributes. |

### Fieldset.Actions

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Tailwind classes to align action buttons or text. |
| `default slot` | `slot content` | - | Action buttons or helper text. |
| `as` | `string \| object` | `"div"` | Host element. Vue stand-in for official `render`. |
| `nativeProps` | `Record<string, unknown>` | - | Native div attributes. |

## Related Components

<RelatedComponents component="fieldset" />

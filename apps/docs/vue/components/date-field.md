---
title: DateField
description: A date field allows a user to enter and edit a date value using segmented input
---

## Usage

<Demo name="date-field/Basic" />

## Anatomy

```tsx
import { DateField, Description, FieldError, Label } from "@hero-ui-vue/vue";

export default () => (
  <DateField>
    <Label />
    <DateField.Group>
      <DateField.Input>
        {({ segment }) => <DateField.Segment segment={segment} />}
      </DateField.Input>
    </DateField.Group>
    <Description />
    <FieldError />
  </DateField>
)
```

## Examples

### Controlled

<Demo name="date-field/Controlled" />

## Customization

### Tailwind CSS

<Demo name="date-field/CustomStyles" />

### Global CSS

DateField has minimal default styling. Override the `.date-field` class to customize the container styling.

```css
@layer components {
  .date-field {
    @apply flex flex-col gap-1;

    &[data-invalid="true"],
    &[aria-invalid="true"] {
      [data-slot="description"] {
        @apply hidden;
      }
    }

    [data-slot="label"] {
      @apply w-fit;
    }

    [data-slot="description"] {
      @apply px-1;
    }
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([date-field.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/date-field.css), [date-input-group.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/date-input-group.css))

- `.date-field`, `.date-field--full-width`
- `.date-input-group`, `.date-input-group__input`, `.date-input-group__segment`, `.date-input-group--primary`, `.date-input-group--secondary`

## Related Components

<RelatedComponents component="date-field" />
::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/date-field) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` + `@change` |
| `DateField.Input` children `{(segment) => …}` | default scoped slot `{ segment }` (`v-slot="{ segment }"`). Legacy `v-slot="segment"` still works because the payload also spreads segment fields |
| `name` (ISO 8601) | same, renders a hidden input |
| `granularity` | default `"day"` |
| `hourCycle` | `12 \| 24`, otherwise from the locale |

Works with already-shipped [Label](/vue/components/label), [Description](/vue/components/description), and [FieldError](/vue/components/field-error). Arrow keys increment a segment; typing digits fills it; Left / Right move between segments. `hideTimeZone` defaults to `false`, matching official DateField / TimeField docs. `minValue`, `maxValue`, and `validate` are supported. When `locale` is omitted, the field inherits [I18nProvider](/vue/components/calendar).

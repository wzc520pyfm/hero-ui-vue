---
title: TimeField
description: A time field allows a user to enter and edit a time value using segmented input
---

## Usage

<Demo name="time-field/Basic" />

## Anatomy

```tsx
import { Description, FieldError, Label, TimeField } from "@hero-ui-vue/vue";

export default () => (
  <TimeField>
    <Label />
    <TimeField.Group>
      <TimeField.Input>
        {({ segment }) => <TimeField.Segment segment={segment} />}
      </TimeField.Input>
    </TimeField.Group>
    <Description />
    <FieldError />
  </TimeField>
)
```

## Examples

### With Icons

Add prefix or suffix icons to enhance the time field.

The clock and chevron are Gravity UI paths (MIT), inlined in the docs.

<Demo name="time-field/WithPrefixIcon" />

<Demo name="time-field/WithSuffixIcon" />

<Demo name="time-field/WithPrefixAndSuffix" />

### On Surface

When used inside a [Surface](https://heroui.com/docs/react/components/surface) component, use `variant="secondary"` on TimeField.Group to apply the lower emphasis variant suitable for surface backgrounds.

<Demo name="time-field/OnSurface" />

### With Description

<Demo name="time-field/WithDescription" />

### Required Field

<Demo name="time-field/Required" />

### Disabled State

<Demo name="time-field/Disabled" />

### Full Width

<Demo name="time-field/FullWidth" />

### Validation

Use `isInvalid` together with `FieldError` to surface validation messages.

<Demo name="time-field/Invalid" />

### Seconds

<Demo name="time-field/Seconds" />

### Controlled

Control the value to synchronize with other components or state management.

<Demo name="time-field/Controlled" />

### Form Example

Complete form example with validation and submission handling.

<Demo name="time-field/FormExample" />

### With Validation

TimeField supports validation with `minValue`, `maxValue`, and custom validation logic.

<Demo name="time-field/WithValidation" />

### Render Function

Official `render` keeps the default `div` and adds `data-custom`. TimeField has no `as` prop, so the attribute falls through.

<Demo name="time-field/RenderFunction" />

## Customization

### Tailwind CSS

<Demo name="time-field/CustomStyles" />

### Global CSS

TimeField has minimal default styling. Override the `.time-field` class to customize the container styling.

```css
@layer components {
  .time-field {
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

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([time-field.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/time-field.css), [date-input-group.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/date-input-group.css))

- `.time-field`, `.time-field--full-width`
- Shared group classes: `.date-input-group`, `.date-input-group__segment`

## Related Components

<RelatedComponents component="time-field" />
::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/time-field) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` (`TimeValue`) | `v-model` + `@change` |
| `TimeField.Input` children `{(segment) => …}` | default scoped slot `{ segment }` (`v-slot="{ segment }"`). Legacy `v-slot="segment"` still works because the payload also spreads segment fields |
| `granularity` | default `"minute"`; `"second"` shows a seconds segment |
| `hourCycle` | `12 \| 24`, otherwise from the locale |

`Time`, `CalendarDateTime`, `ZonedDateTime`, and `parseTime` are valid time helpers and are re-exported from `@hero-ui-vue/vue`. Official `minValue`, `maxValue`, and `validate` are supported. `hideTimeZone` defaults to `false`. When `locale` is omitted, the field inherits `I18nProvider`.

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

### With Icons

The calendar and chevron are Gravity UI paths (MIT), inlined in the docs.

<Demo name="date-field/WithPrefixIcon" />

<Demo name="date-field/WithSuffixIcon" />

<Demo name="date-field/WithPrefixAndSuffix" />

### Variants

`DateField.Group` `variant` is `"primary"` (default) or `"secondary"`.

<Demo name="date-field/Variants" />

### In Surface

Inside a [Surface](/vue/components/surface), use `variant="secondary"` on `DateField.Group`.

<Demo name="date-field/OnSurface" />

### With Description

<Demo name="date-field/WithDescription" />

### Required Field

<Demo name="date-field/Required" />

### Disabled State

<Demo name="date-field/Disabled" />

### Full Width

<Demo name="date-field/FullWidth" />

### Validation

<Demo name="date-field/Invalid" />

### Granularity

`parseDate` and `parseZonedDateTime` are re-exported from `@hero-ui-vue/vue`. `CalendarDate` remains a public date value.

<Demo name="date-field/Granularity" />

### Controlled

<Demo name="date-field/Controlled" />

### Form Example

<Demo name="date-field/FormExample" />

### With Validation

<Demo name="date-field/WithValidation" />

### Render Function

Official `render` maps to `as` on `DateField` and `Label`. `DateField.Group` and `DateField.Input` stay `div`s, so `data-custom` falls through.

<Demo name="date-field/RenderFunction" />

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

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

- `.date-field` – Root container with minimal styling (`flex flex-col gap-1`)

> **Note:** Child components ([Label](https://heroui.com/docs/react/components/label), [Description](https://heroui.com/docs/react/components/description), [FieldError](https://heroui.com/docs/react/components/field-error)) have their own CSS classes and styling. See their respective documentation for customization options. DateField.Group styling is documented below in the API Reference section.

### Interactive States

DateField automatically manages these data attributes based on its state:

- **Invalid**: `[data-invalid="true"]` or `[aria-invalid="true"]` - Automatically hides the description slot when invalid
- **Required**: `[data-required="true"]` - Applied when `isRequired` is true
- **Disabled**: `[data-disabled="true"]` - Applied when `isDisabled` is true
- **Focus Within**: `[data-focus-within="true"]` - Applied when any child input is focused

## API Reference

### DateField

DateField inherits all props from React Aria's [DateField](https://react-aria.adobe.com/DateField.md) component.

#### Base Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `default slot` | `React.ReactNode \| (values: DateFieldRenderProps) => React.ReactNode` | - | Child components (Label, DateField.Group, etc.) or render function. |
| `class` | `string \| (values: DateFieldRenderProps) => string` | - | CSS classes for styling, supports render props. |
| `fullWidth` | `boolean` | `false` | Whether the date field should take full width of its container |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, DateFieldRenderProps>` | - | Overrides the default DOM element with a custom render function.|
| `name` | `string` | - | Name of the input element, for HTML form submission. Submits as ISO 8601 string. |

#### Value Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `DateValue \| null` | - | Current value (controlled). Uses [`@internationalized/date`](https://react-aria.adobe.com/internationalized/date/) types. |
| `defaultValue` | `DateValue \| null` | - | Default value (uncontrolled). Uses [`@internationalized/date`](https://react-aria.adobe.com/internationalized/date/) types. |
| `@change` | `(value: DateValue \| null) => void` | - | Handler called when the value changes. |
| `placeholderValue` | `DateValue \| null` | - | Placeholder date that influences the format of the placeholder. |

#### Validation Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isRequired` | `boolean` | `false` | Whether user input is required before form submission. |
| `isInvalid` | `boolean` | - | Whether the value is invalid. |
| `minValue` | `DateValue \| null` | - | The minimum allowed date that a user may select. Uses [`@internationalized/date`](https://react-aria.adobe.com/internationalized/date/) types. |
| `maxValue` | `DateValue \| null` | - | The maximum allowed date that a user may select. Uses [`@internationalized/date`](https://react-aria.adobe.com/internationalized/date/) types. |
| `isDateUnavailable` | `(date: DateValue) => boolean` | - | Callback that is called for each date. If it returns true, the date is unavailable. |
| `validate` | `(value: DateValue) => ValidationError \| true \| null \| undefined` | - | Custom validation function. |
| `validationBehavior` | `'native' \| 'aria'` | `'native'` | Whether to use native HTML form validation or ARIA attributes. |

#### Format Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `granularity` | `Granularity` | - | Determines the smallest unit displayed. Defaults to `"day"` for dates, `"minute"` for times. |
| `hourCycle` | `12 \| 24` | - | Whether to display time in 12 or 24 hour format. By default, determined by locale. |
| `hideTimeZone` | `boolean` | `false` | Whether to hide the time zone abbreviation. |
| `shouldForceLeadingZeros` | `boolean` | - | Whether to always show leading zeros in month, day, and hour fields. |

#### State Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isDisabled` | `boolean` | - | Whether the input is disabled. |
| `isReadOnly` | `boolean` | - | Whether the input can be selected but not changed. |

#### Form Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `autoFocus` | `boolean` | - | Whether the element should receive focus on render. |
| `autoComplete` | `string` | - | Type of autocomplete functionality the input should provide. |

#### Accessibility Props

### Composition Components

DateField works with these separate components that should be imported and used directly:

- **Label** - Field label component from `@heroui/react`
- **DateField.Group** - Date input group component (documented below)
- **DateField.Input** - Input component with segmented editing from `@heroui/react`
- **DateField.InputContainer** - Scrollable container for grouping multiple inputs (e.g. start/end range inputs) with horizontal overflow
- **DateField.Segment** - Individual date segment (year, month, day, etc.)
- **DateField.Prefix** / **DateField.Suffix** - Prefix and suffix slots for the input group
- **Description** - Helper text component from `@heroui/react`
- **FieldError** - Validation error message from `@heroui/react`

Each of these components has its own props API. Use them directly within DateField for composition:

```tsx
import {parseDate} from '@internationalized/date';
import {DateField, Label, Description, FieldError} from '@heroui/react';

<DateField
  isRequired
  isInvalid={hasError}
  minValue={today(getLocalTimeZone())}
  value={date}
  onChange={setDate}
>
  <Label>Appointment Date</Label>
  <DateField.Group>
    <DateField.Input>
      {(segment) => <DateField.Segment segment={segment} />}
    </DateField.Input>
  </DateField.Group>
  <Description>Select a date from today onwards.</Description>
  <FieldError>Please select a valid date.</FieldError>
</DateField>
```

### DateValue Types

DateField uses types from [`@internationalized/date`](https://react-aria.adobe.com/internationalized/date/):

- `CalendarDate` - Date without time or timezone
- `CalendarDateTime` - Date with time but no timezone
- `ZonedDateTime` - Date with time and timezone
- `Time` - Time only

Example:

```tsx
import {parseDate, today, getLocalTimeZone} from '@internationalized/date';

// Parse from string
const date = parseDate('2024-01-15');

// Today's date
const todayDate = today(getLocalTimeZone());

// Use in DateField
<DateField value={date} onChange={setDate}>
  {/* ... */}
</DateField>
```

> **Note:** DateField uses the [`@internationalized/date`](https://react-aria.adobe.com/internationalized/date/) package for date manipulation, parsing, and type definitions. See the [Internationalized Date documentation](https://react-aria.adobe.com/internationalized/date/) for more information about available types and functions.

### Render Props

When using render props with `className`, `style`, or `children`, these values are available:

| Prop | Type | Description |
|------|------|-------------|
| `isDisabled` | `boolean` | Whether the field is disabled. |
| `isInvalid` | `boolean` | Whether the field is currently invalid. |
| `isReadOnly` | `boolean` | Whether the field is read-only. |
| `isRequired` | `boolean` | Whether the field is required. |

### DateField.Group

DateField.Group accepts all props from React Aria's `Group` component plus the following:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Tailwind classes merged with the component styles. |
| `fullWidth` | `boolean` | `false` | Whether the date input group should take full width of its container |
| `variant` | `"primary" \| "secondary"` | `"primary"` | Visual variant of the component. `primary` is the default style with shadow. `secondary` is a lower emphasis variant without shadow, suitable for use in surfaces. |

### DateField.Input

DateField.Input accepts all props from React Aria's `DateInput` component plus the following:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Tailwind classes merged with the component styles. |
| `variant` | `"primary" \| "secondary"` | `"primary"` | Visual variant of the input. `primary` is the default style with shadow. `secondary` is a lower emphasis variant without shadow, suitable for use in surfaces. |

The `DateField.Input` component accepts a render prop function that receives date segments. Each segment represents a part of the date (year, month, day, etc.).

### DateField.Segment

DateField.Segment accepts all props from React Aria's `DateSegment` component:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `segment` | `DateSegment` | - | The date segment object from the DateField.Input render prop. |
| `class` | `string` | - | Tailwind classes merged with the component styles. |

### DateField.InputContainer

DateField.InputContainer accepts standard HTML `div` attributes:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Tailwind classes merged with the component styles. |
| `default slot` | `ReactNode` | - | Content to display inside the scrollable container (typically multiple `DateField.Input` components). |

### DateField.Prefix

DateField.Prefix accepts standard HTML `div` attributes:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Tailwind classes merged with the component styles. |
| `default slot` | `ReactNode` | - | Content to display in the prefix slot. |

### DateField.Suffix

DateField.Suffix accepts standard HTML `div` attributes:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | - | Tailwind classes merged with the component styles. |
| `default slot` | `ReactNode` | - | Content to display in the suffix slot. |

## DateField.Group Styling

### Customizing the component classes

The base classes power every instance. Override them once with `@layer components`.

```css
@layer components {
  .date-input-group {
    @apply inline-flex h-9 items-center overflow-hidden rounded-field border bg-field text-sm text-field-foreground shadow-field outline-none;

    &:hover,
    &[data-hovered="true"] {
      @apply bg-field-hover;
    }

    &[data-focus-within="true"],
    &:focus-within {
      @apply status-focused-field;
    }

    &[data-invalid="true"] {
      @apply status-invalid-field;
    }

    &[data-disabled="true"],
    &[aria-disabled="true"] {
      @apply status-disabled;
    }
  }

  .date-input-group__input {
    @apply flex flex-1 items-center gap-px rounded-none border-0 bg-transparent px-3 py-2 shadow-none outline-none;
  }

  .date-input-group__segment {
    @apply inline-block rounded-md px-0.5 text-end tabular-nums outline-none;

    &:focus,
    &[data-focused="true"] {
      @apply bg-accent-soft text-accent-soft-foreground;
    }
  }

  .date-input-group__input-container {
    @apply flex flex-1 items-center;
    overflow-x: auto;
    overflow-y: clip;
    scrollbar-width: none;
  }

  .date-input-group__prefix,
  .date-input-group__suffix {
    @apply pointer-events-none shrink-0 text-field-placeholder flex items-center;
  }
}
```

### DateField.Group CSS Classes

- `.date-input-group` – Root container styling
- `.date-input-group__input` – Input wrapper styling
- `.date-input-group__input-container` – Scrollable container for grouping multiple inputs
- `.date-input-group__segment` – Individual date segment styling
- `.date-input-group__prefix` – Prefix element styling
- `.date-input-group__suffix` – Suffix element styling

### DateField.Group Interactive States

- **Hover**: `:hover` or `[data-hovered="true"]`
- **Focus Within**: `[data-focus-within="true"]` or `:focus-within`
- **Invalid**: `[data-invalid="true"]` (also syncs with `aria-invalid`)
- **Disabled**: `[data-disabled="true"]` or `[aria-disabled="true"]`
- **Segment Focus**: `:focus` or `[data-focused="true"]` on segment elements
- **Segment Placeholder**: `[data-placeholder="true"]` on segment elements

These official rows are omitted because the Vue public API does not expose that prop, event, or part: `style`, `id`, `aria-label`, `aria-labelledby`, `aria-describedby`, `aria-details`, `isFocused`, `isFocusWithin`, `isFocusVisible`.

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
| `render` | `as` (default `"div"`) plus fallthrough attributes |
| `hourCycle` | `12 \| 24`, otherwise from the locale |

Works with already-shipped [Label](/vue/components/label), [Description](/vue/components/description), and [FieldError](/vue/components/field-error). Arrow keys increment a segment; typing digits fills it; Left / Right move between segments. `hideTimeZone` defaults to `false`, matching official DateField / TimeField docs. `minValue`, `maxValue`, and `validate` are supported. When `locale` is omitted, the field inherits [I18nProvider](/vue/components/calendar).

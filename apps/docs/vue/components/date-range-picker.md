---
title: DateRangePicker
description: A composable date range picker that combines DateField, RangeCalendar, and a popover
---

## Usage

<Demo name="date-range-picker/Basic" />

## Anatomy

```tsx
import { DateField, DateRangePicker, Label, RangeCalendar } from "@hero-ui-vue/vue";

export default () => (
  <DateRangePicker>
    <Label />
    <DateField.Group>
      <DateField.InputContainer>
        <DateField.Input slot="start">
          {({ segment }) => <DateField.Segment segment={segment} />}
        </DateField.Input>
        <DateRangePicker.RangeSeparator />
        <DateField.Input slot="end">
          {({ segment }) => <DateField.Segment segment={segment} />}
        </DateField.Input>
      </DateField.InputContainer>
      <DateField.Suffix>
        <DateRangePicker.Trigger>
          <DateRangePicker.TriggerIndicator />
        </DateRangePicker.Trigger>
      </DateField.Suffix>
    </DateField.Group>
    <DateRangePicker.Popover>
      <RangeCalendar aria-label="Choose trip dates">
        <RangeCalendar.Header>
          <RangeCalendar.Heading />
          <RangeCalendar.NavButton slot="previous" />
          <RangeCalendar.NavButton slot="next" />
        </RangeCalendar.Header>
        <RangeCalendar.Grid>
          <RangeCalendar.GridHeader>
            {({ day }) => <RangeCalendar.HeaderCell>{day}</RangeCalendar.HeaderCell>}
          </RangeCalendar.GridHeader>
          <RangeCalendar.GridBody>
            {({ date }) => <RangeCalendar.Cell date={date} />}
          </RangeCalendar.GridBody>
        </RangeCalendar.Grid>
      </RangeCalendar>
    </DateRangePicker.Popover>
  </DateRangePicker>
)
```

## Examples

### Disabled

<Demo name="date-range-picker/Disabled" />

### Controlled

<Demo name="date-range-picker/Controlled" />

### Validation

<Demo name="date-range-picker/WithValidation" />

### Form Example

<Demo name="date-range-picker/FormExample" />

### Custom Indicator

`DateRangePicker.TriggerIndicator` renders the default `IconCalendar` when no children are provided. Pass children to replace it.

<Demo name="date-range-picker/WithCustomIndicator" />

### Render Function

Official `render` keeps the default `div` and adds `data-custom`. DateRangePicker has no `as` prop.

<Demo name="date-range-picker/RenderFunction" />

### International Calendar

By default, DateRangePicker displays dates using the calendar system for the user's locale. You can override this by wrapping your DateRangePicker with `I18nProvider` and setting the [Unicode calendar locale extension](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/calendar#adding_a_calendar_in_the_locale_string).

The example below shows the Indian calendar system:

<Demo name="date-range-picker/InternationalCalendar" />

The scoped slot exposes `{ state: { value } }`. It does not expose official `state.timeRange` / `state.setTimeRange`, so the Format Options example stays omitted.

## Customization

### Tailwind CSS

<Demo name="date-range-picker/CustomStyles" />

### Global CSS

To customize DateRangePicker base classes, use `@layer components`.

```css
@layer components {
  .date-range-picker {
    @apply inline-flex flex-col gap-1;
  }

  .date-range-picker__trigger {
    @apply inline-flex items-center justify-between;
  }

  .date-range-picker__trigger-indicator {
    @apply text-muted;
  }

  .date-range-picker__range-separator {
    @apply px-2 text-default;
  }

  .date-range-picker__popover {
    @apply min-w-[var(--trigger-width)] p-0;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([date-range-picker.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/date-range-picker.css))

- `.date-range-picker`, `.date-range-picker__trigger`, `.date-range-picker__range-separator`, `.date-range-picker__popover`

## Related Components

<RelatedComponents component="date-range-picker" />
::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/date-range-picker) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` (`{ start, end } \| null`) | `v-model` + `@change` |
| `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` |
| `DateField.Input slot="start" \| "end"` | same `slot` prop |
| `startName` / `endName` | same, hidden form inputs |
| `RangeSeparator` | default text ` - ` |

The popover `RangeCalendar` binds to the picker value automatically and closes once both ends of the range are selected, including when the start and end are the same day (matching official RAC DateRangePicker behavior). `hideTimeZone` defaults to `false`. Pass `locale`, or wrap the tree in `I18nProvider`. DateField.Input uses the official `{ segment }` scoped slot (legacy `v-slot="segment"` remains compatible).

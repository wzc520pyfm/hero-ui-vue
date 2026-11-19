---
title: DatePicker
description: A composable date picker that combines DateField, Calendar, and a popover
---

## Usage

<Demo name="date-picker/Basic" />

## Anatomy

```tsx
import { Calendar, DateField, DatePicker, Label } from "@hero-ui-vue/vue";

export default () => (
  <DatePicker>
    <Label />
    <DateField.Group>
      <DateField.Input>
        {({ segment }) => <DateField.Segment segment={segment} />}
      </DateField.Input>
      <DateField.Suffix>
        <DatePicker.Trigger>
          <DatePicker.TriggerIndicator />
        </DatePicker.Trigger>
      </DateField.Suffix>
    </DateField.Group>
    <DatePicker.Popover>
      <Calendar aria-label="Choose date">
        <Calendar.Header>
          <Calendar.YearPickerTrigger>
            <Calendar.YearPickerTriggerHeading />
            <Calendar.YearPickerTriggerIndicator />
          </Calendar.YearPickerTrigger>
          <Calendar.NavButton slot="previous" />
          <Calendar.NavButton slot="next" />
        </Calendar.Header>
        <Calendar.Grid>
          <Calendar.GridHeader>
            {({ day }) => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}
          </Calendar.GridHeader>
          <Calendar.GridBody>
            {({ date }) => <Calendar.Cell date={date} />}
          </Calendar.GridBody>
        </Calendar.Grid>
        <Calendar.YearPickerGrid>
          <Calendar.YearPickerGridBody>
            {({ year }) => <Calendar.YearPickerCell year={year} />}
          </Calendar.YearPickerGridBody>
        </Calendar.YearPickerGrid>
      </Calendar>
    </DatePicker.Popover>
  </DatePicker>
)
```

## Examples

### Disabled

<Demo name="date-picker/Disabled" />

### Controlled

<Demo name="date-picker/Controlled" />

### Validation

<Demo name="date-picker/WithValidation" />

### Form Example

<Demo name="date-picker/FormExample" />

### Custom Indicator

`DatePicker.TriggerIndicator` renders the default `IconCalendar` when no children are provided. Pass children to replace it.

The chevron is a Gravity UI path (MIT), inlined in the docs.

<Demo name="date-picker/WithCustomIndicator" />

### Render Function

Official `render` keeps the default elements and adds `data-custom`. `Label` uses `as`. DatePicker has no `as` prop.

<Demo name="date-picker/RenderFunction" />

### International Calendar

By default, DatePicker displays dates using the calendar system for the user's locale. You can override this by wrapping your DatePicker with `I18nProvider` and setting the [Unicode calendar locale extension](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/calendar#adding_a_calendar_in_the_locale_string).

The example below shows the Indian calendar system:

<Demo name="date-picker/InternationalCalendar" />

DatePicker's scoped slot exposes `{ state: { value } }`. It does not expose official `state.timeValue` / `state.setTimeValue`, so the Format Options example stays omitted.

## Customization

### Tailwind CSS

<Demo name="date-picker/CustomStyles" />

### Global CSS

To customize DatePicker base classes, use `@layer components`.

```css
@layer components {
  .date-picker {
    @apply inline-flex flex-col gap-1;
  }

  .date-picker__trigger {
    @apply inline-flex items-center justify-between;
  }

  .date-picker__trigger-indicator {
    @apply text-muted;
  }

  .date-picker__popover {
    @apply min-w-[var(--trigger-width)] p-0;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([date-picker.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/date-picker.css))

- `.date-picker`, `.date-picker__trigger`, `.date-picker__trigger-indicator`, `.date-picker__popover`

## Related Components

<RelatedComponents component="date-picker" />
::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/date-picker) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` + `@change` |
| `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` |
| `DatePicker.TriggerIndicator` | default official calendar icon when no children are provided |

`DatePicker` owns the field and overlay state. Compose `DateField.Group` / `DateField.Input` / `DateField.Suffix` and put a `Calendar` inside `DatePicker.Popover` — the calendar binds to the picker value automatically and closes the popover after a date is selected. `DatePicker.Popover` reuses the already-shipped overlay positioning (default placement `bottom`). `hideTimeZone` defaults to `false`. Pass `locale`, or wrap the tree in `I18nProvider`. DateField.Input uses the official `{ segment }` scoped slot (legacy `v-slot="segment"` remains compatible).

---
title: Calendar
description: A calendar displays one or more date grids and allows a user to select a date or multiple dates
---

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/calendar) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` (also accepts official `value`) + `@change` |
| `focusedValue` / `onFocusChange` | `v-model:focused-value` + `@focus-change` |
| `isYearPickerOpen` / `onYearPickerOpenChange` | `v-model:is-year-picker-open` + `@year-picker-open-change` |
| GridHeader / GridBody children `(day) =>` / `(date) =>` | scoped slots `{ day }` / `{ date }` |
| `NavButton slot="previous" \| "next"` | same `slot` prop |

`selectionMode` is `"single"` (default, value `DateValue | null`) or `"multiple"` (`DateValue[]`). Date math uses `@internationalized/date`; `CalendarDate`, `today`, and `getLocalTimeZone` are re-exported from `@hero-ui-vue/vue`. There is no `I18nProvider` in this port — pass `locale` (and `firstDayOfWeek` if needed). `visibleDuration` supports `{ months }`, `{ weeks }`, and `{ days }`. YearPicker parts are optional and are not in the default anatomy.

## Usage

```tsx
import { Calendar } from "@hero-ui-vue/vue";
```

<Demo name="calendar/Basic" />

## Anatomy

```tsx
import { Calendar } from "@hero-ui-vue/vue";

export default () => (
  <Calendar>
    <Calendar.Header>
      <Calendar.Heading />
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
  </Calendar>
)
```

## Examples

### Controlled

<Demo name="calendar/Controlled" />

### Multiple Selection

<Demo name="calendar/Multiple" />

### Year Picker

The default anatomy does not include a year picker. Compose `YearPickerTrigger` in the header and `YearPickerGrid` / `YearPickerGridBody` / `YearPickerCell` when you need it.

<Demo name="calendar/YearPicker" />

### Multiple Months

Use `visible-duration="{ months: 2 }"` and a second `Calendar.Grid` with `offset="{ months: 1 }"`.

<Demo name="calendar/MultiMonth" />

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([calendar.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/calendar.css))

- `.calendar`, `.calendar__header`, `.calendar__heading`, `.calendar__nav-button`, `.calendar__grid`, `.calendar__cell`, `.calendar__cell-indicator`
- Year picker: `.calendar-year-picker__trigger`, `.calendar-year-picker__year-grid`, `.calendar-year-picker__year-cell`

Related: [RangeCalendar](/vue/components/range-calendar), [DatePicker](/vue/components/date-picker), [DateField](/vue/components/date-field).

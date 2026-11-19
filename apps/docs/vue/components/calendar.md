---
title: Calendar
description: A calendar displays one or more date grids and allows a user to select a date or multiple dates
---

## Usage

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

### Disabled

<Demo name="calendar/Disabled" />

### Read Only

<Demo name="calendar/ReadOnly" />

### Default Value

<Demo name="calendar/DefaultValue" />

### Year Picker

The default anatomy does not include a year picker. Compose `YearPickerTrigger` in the header and `YearPickerGrid` / `YearPickerGridBody` / `YearPickerCell` when you need it.

<Demo name="calendar/YearPicker" />

### Controlled

<Demo name="calendar/Controlled" />

### Min and Max Dates

<Demo name="calendar/MinMaxDates" />

### Unavailable Dates

Use `isDateUnavailable` to block dates such as weekends, holidays, or booked slots.

<Demo name="calendar/UnavailableDates" />

### Weeks in Month

Set `weeksInMonth` to a fixed value (for example, `6`) to keep the grid height stable when navigating between months. Use with care in non-Gregorian locales, similar to `firstDayOfWeek`.

<Demo name="calendar/WeeksInMonth" />

### Week View

Set <code v-pre>visibleDuration={{ weeks: n }}</code> to show one or more weeks at a time. Navigation advances by the visible week range. Use `pageBehavior="single"` to move one week at a time when showing multiple weeks.

<Demo name="calendar/WeekView" />

### Day View

Set <code v-pre>visibleDuration={{ days: n }}</code> to show a rolling window of consecutive days. Navigation advances by the visible day range. Use `pageBehavior="single"` to move one day at a time when showing multiple days.

<Demo name="calendar/DayView" />

### Multiple Selection

<Demo name="calendar/Multiple" />

### Focused Value

Programmatically control which date is focused using `focusedValue` and `onFocusChange`.

<Demo name="calendar/FocusedValue" />

### Cell Indicators

You can customize `Calendar.Cell` children and use `Calendar.CellIndicator` to display metadata like events.

<Demo name="calendar/WithIndicators" />

### Custom Navigation Icons

Pass children to `Calendar.NavButton` to replace the default chevron icons.

<Demo name="calendar/CustomIcons" />

### Multiple Months

Use `visible-duration="{ months: 2 }"` and a second `Calendar.Grid` with `offset="{ months: 1 }"`.

<Demo name="calendar/MultiMonth" />

### Real-World Example

<Demo name="calendar/BookingCalendar" />

### International Calendars

By default, Calendar displays dates using the calendar system for the user's locale. You can override this by wrapping your Calendar with `I18nProvider` and setting the [Unicode calendar locale extension](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/calendar#adding_a_calendar_in_the_locale_string).

The example below shows the Indian calendar system:

<Demo name="calendar/InternationalCalendar" />

## Customization

### Tailwind CSS

<Demo name="calendar/CustomStyles" />

### Global CSS

```css
@layer components {
  .calendar {
    @apply w-72 rounded-2xl border border-border bg-surface p-3 shadow-sm;
  }

  .calendar__heading {
    @apply text-sm font-semibold text-default-700;
  }

  .calendar__cell[data-selected="true"] {
    @apply bg-accent text-accent-foreground;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([calendar.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/calendar.css))

- `.calendar`, `.calendar--week-view`, `.calendar--day-view`, `.calendar__header`, `.calendar__heading`, `.calendar__nav-button`, `.calendar__grid`, `.calendar__cell`, `.calendar__cell-indicator`
- Year picker: `.calendar-year-picker__trigger`, `.calendar-year-picker__year-grid`, `.calendar-year-picker__year-cell`

## Related Components

<RelatedComponents component="calendar" />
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

`selectionMode` is `"single"` (default, value `DateValue | null`) or `"multiple"` (`DateValue[]`). Date math uses `@internationalized/date`; `CalendarDate`, `today`, `getLocalTimeZone`, `parseDate`, `isToday`, `isWeekend`, and `useLocale` are re-exported from `@hero-ui-vue/vue`. Wrap a subtree in `I18nProvider` (Vue provide/inject, not React) to set `locale`, including Unicode calendar extensions such as `hi-IN-u-ca-indian`. A component `locale` prop still wins. `firstDayOfWeek` remains a Calendar prop, as in official docs. `visibleDuration` supports `{ months }`, `{ weeks }`, and `{ days }`; week and day views also apply official `.calendar--week-view` / `.calendar--day-view` classes from `@heroui/styles`. `YearPickerGrid` `visibleYears` follows official v3: the prop if set, otherwise the inclusive year span when both `minValue` and `maxValue` are set, otherwise `20`. Pass `format` (for example `{ year: "2-digit" }`) to change year labels. YearPicker parts are optional and are not in the default anatomy.

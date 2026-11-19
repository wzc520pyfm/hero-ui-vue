---
title: RangeCalendar
description: A range calendar displays one or more date grids and allows a user to select a contiguous range of dates
---

## Usage

<Demo name="range-calendar/Basic" />

## Anatomy

```tsx
import { RangeCalendar } from "@hero-ui-vue/vue";

export default () => (
  <RangeCalendar>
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
)
```

## Examples

### Controlled

<Demo name="range-calendar/Controlled" />

## Customization

### Tailwind CSS

<Demo name="range-calendar/CustomStyles" />

### Global CSS

```css
@layer components {
  .range-calendar {
    @apply w-80 rounded-2xl border border-border bg-surface p-3 shadow-sm;
  }

  .range-calendar__heading {
    @apply text-sm font-semibold text-default;
  }

  .range-calendar__cell[data-selected="true"] .range-calendar__cell-button {
    @apply bg-accent text-accent-foreground;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([range-calendar.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/range-calendar.css))

- `.range-calendar`, `.range-calendar--week-view`, `.range-calendar--day-view`, `.range-calendar__cell`, `.range-calendar__cell-button`

## Related Components

<RelatedComponents component="range-calendar" />
::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/range-calendar) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` (`{ start, end } \| null`) | `v-model` + `@change` |
| `focusedValue` / `onFocusChange` | `v-model:focused-value` + `@focus-change` |
| `isYearPickerOpen` / `onYearPickerOpenChange` | `v-model:is-year-picker-open` + `@year-picker-open-change` |
| GridHeader / GridBody children | scoped slots `{ day }` / `{ date }` |
| `allowsNonContiguousRanges` | `allows-non-contiguous-ranges` |

Range cells use the official inner `range-calendar__cell-button`. `data-selection-start` / `data-selection-end` are set on the cell; `data-selected` on the inner button is applied only at the start and end. Week and day views apply official `.range-calendar--week-view` / `.range-calendar--day-view` classes. Locale can be set with `locale` or inherited from `I18nProvider`. `YearPickerGrid` `visibleYears` follows the same official default as Calendar.

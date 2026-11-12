---
title: DatePicker
description: A composable date picker that combines DateField, Calendar, and a popover
---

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

## Usage

```tsx
import { Calendar, DateField, DatePicker, Label } from "@hero-ui-vue/vue";
```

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

### Controlled

<Demo name="date-picker/Controlled" />

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology. ([date-picker.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/date-picker.css))

- `.date-picker`, `.date-picker__trigger`, `.date-picker__trigger-indicator`, `.date-picker__popover`

Related: [DateField](/vue/components/date-field), [Calendar](/vue/components/calendar), [DateRangePicker](/vue/components/date-range-picker), [Popover](/vue/components/popover).

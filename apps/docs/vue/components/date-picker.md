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

### Format Options

Control how DatePicker values are displayed with props such as `granularity`, `hourCycle`, `hideTimeZone`, and `shouldForceLeadingZeros`.

<Demo name="date-picker/FormatOptions" />

### Form Example

<Demo name="date-picker/FormExample" />

### Custom Indicator

`DatePicker.TriggerIndicator` renders the default `IconCalendar` when no children are provided. Pass children to replace it.

The chevron is a Gravity UI path (MIT), inlined in the docs.

<Demo name="date-picker/WithCustomIndicator" />

### Render Function

Official `render` maps to `as` on DatePicker (default `div`) plus `data-custom`. `Label` uses `as`. Group, input, and trigger keep their default elements, so `data-custom` falls through there.

<Demo name="date-picker/RenderFunction" />

### International Calendar

By default, DatePicker displays dates using the calendar system for the user's locale. You can override this by wrapping your DatePicker with `I18nProvider` and setting the [Unicode calendar locale extension](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/calendar#adding_a_calendar_in_the_locale_string).

The example below shows the Indian calendar system:

<Demo name="date-picker/InternationalCalendar" />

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

HeroUI follows [BEM](https://bem.info/en/methodology/) naming for reusable customization.

### CSS Classes

DatePicker uses these classes in `packages/styles/components/date-picker.css`:

- `.date-picker` - Root wrapper.
- `.date-picker__trigger` - Trigger part that opens the popover.
- `.date-picker__trigger-indicator` - Default/custom indicator slot.
- `.date-picker__popover` - Popover content wrapper.

### Interactive States

DatePicker supports React Aria data attributes and pseudo states:

- **Open**: `[data-open="true"]` on trigger.
- **Disabled**: `[data-disabled="true"]` or `[aria-disabled="true"]` on trigger.
- **Focus visible**: `:focus-visible` or `[data-focus-visible="true"]` on trigger.
- **Hover**: `:hover` or `[data-hovered="true"]` on trigger.

## API Reference

### DatePicker

DatePicker inherits all props from React Aria [DatePicker](https://react-aria.adobe.com/DatePicker.md).

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `DateValue \| null` | - | Controlled selected date value. |
| `defaultValue` | `DateValue \| null` | - | Default selected value in uncontrolled mode. |
| `@change` | `(value: DateValue \| null) => void` | - | Called when selected date changes. |
| `isOpen` | `boolean` | - | Controlled popover open state. |
| `defaultOpen` | `boolean` | `false` | Initial popover open state. |
| `@open-change` | `(isOpen: boolean) => void` | - | Called when popover open state changes. |
| `isDisabled` | `boolean` | `false` | Disables date selection and trigger interactions. |
| `isInvalid` | `boolean` | - | Marks the field as invalid for validation state. |
| `minValue` | `DateValue` | - | Minimum selectable date. |
| `maxValue` | `DateValue` | - | Maximum selectable date. |
| `default slot` | `ReactNode \| (values: DatePickerRenderProps) => ReactNode` | - | Composed content or render function. |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, DatePickerRenderProps>` | - | Overrides the default DOM element with a custom render function.|
| `name` | `string` | - | Name used for HTML form submission. |

### Composition Parts

| Component | Description |
|-----------|-------------|
| `DatePicker.Root` | Root date picker container and state owner. |
| `DatePicker.Trigger` | Trigger button, usually rendered inside `DateField.Suffix`. |
| `DatePicker.TriggerIndicator` | Indicator slot with default calendar icon. |
| `DatePicker.Popover` | Popover wrapper for `Calendar` content. |

### Related packages
- [`@internationalized/date`](https://react-aria.adobe.com/internationalized/date/) — date types (`CalendarDate`, `CalendarDateTime`, `ZonedDateTime`) and utilities used by all date components
- [`I18nProvider`](https://react-aria.adobe.com/I18nProvider) — override locale for a subtree
- [`useLocale`](https://react-aria.adobe.com/useLocale) — read the current locale and layout direction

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
| `state.timeValue` / `state.setTimeValue` | scoped slot `state.timeValue` / `state.setTimeValue` |

`DatePicker` owns the field and overlay state. Compose `DateField.Group` / `DateField.Input` / `DateField.Suffix` and put a `Calendar` inside `DatePicker.Popover` — the calendar binds to the picker value automatically and closes the popover after a date is selected. `DatePicker.Popover` reuses the already-shipped overlay positioning (default placement `bottom`). `hideTimeZone` defaults to `false`. Pass `locale`, or wrap the tree in `I18nProvider`. DateField.Input uses the official `{ segment }` scoped slot (legacy `v-slot="segment"` remains compatible).

---
title: Calendar
description: 日历展示一个或多个日期网格，并允许用户选择一个或多个日期
---

## 用法

<Demo name="calendar/Basic" />

## 解剖结构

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

## 示例

### 禁用

<Demo name="calendar/DisabledZh" />

### 只读

<Demo name="calendar/ReadOnlyZh" />

### 默认值

<Demo name="calendar/DefaultValueZh" />

### 年份选择器

默认解剖不含年份选择器。需要时在页眉中组合 `YearPickerTrigger`，并加上 `YearPickerGrid` / `YearPickerGridBody` / `YearPickerCell`。

<Demo name="calendar/YearPicker" />

### 受控组件

<Demo name="calendar/Controlled" />

### 日期范围限制

<Demo name="calendar/MinMaxDatesZh" />

### 不可用日期

使用 `isDateUnavailable` 阻止周末、节假日或已预订时段等日期。

<Demo name="calendar/UnavailableDatesZh" />

### 月份周数

将 `weeksInMonth` 设为固定值（如 `6`）可在月份切换时保持网格高度稳定。在非公历 locale 中请谨慎使用，类似 `firstDayOfWeek`。

<Demo name="calendar/WeeksInMonthZh" />

### 周视图

设置 <code v-pre>visibleDuration={{ weeks: n }}</code> 可一次显示一周或多周。导航按可见周范围前进。显示多周时使用 `pageBehavior="single"` 可每次移动一周。

<Demo name="calendar/WeekViewZh" />

### 日视图

设置 <code v-pre>visibleDuration={{ days: n }}</code> 可显示连续日期的滚动窗口。导航按可见日范围前进。显示多天时使用 `pageBehavior="single"` 可每次移动一天。

<Demo name="calendar/DayViewZh" />

### 多选

<Demo name="calendar/Multiple" />

### 聚焦值

使用 `focusedValue` 与 `onFocusChange` 以编程方式控制聚焦日期。

<Demo name="calendar/FocusedValueZh" />

### 单元格标记

可自定义 `Calendar.Cell` 子节点，并使用 `Calendar.CellIndicator` 显示事件等元数据。

<Demo name="calendar/WithIndicatorsZh" />

### 自定义导航图标

向 `Calendar.NavButton` 传入子节点以替换默认 chevron 图标。

<Demo name="calendar/CustomIconsZh" />

### 多月份展示

使用 `visible-duration="{ months: 2 }"`，并为第二个月的 `Calendar.Grid` 传入 `offset="{ months: 1 }"`。

<Demo name="calendar/MultiMonth" />

### 典型场景

<Demo name="calendar/BookingCalendarZh" />

### 国际化日历

默认情况下，Calendar 使用用户 locale 的历法系统显示日期。可用 `I18nProvider` 包裹 Calendar 并设置 [Unicode 历法 locale 扩展](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/calendar#adding_a_calendar_in_the_locale_string) 来覆盖。

以下示例展示印度历法系统：

<Demo name="calendar/InternationalCalendarZh" />

## 自定义样式

### Tailwind CSS

<Demo name="calendar/CustomStylesZh" />

### 全局 CSS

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

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法。（[calendar.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/calendar.css)）

- `.calendar`、`.calendar--week-view`、`.calendar--day-view`、`.calendar__header`、`.calendar__heading`、`.calendar__nav-button`、`.calendar__grid`、`.calendar__cell`、`.calendar__cell-indicator`
- 年份选择器：`.calendar-year-picker__trigger`、`.calendar-year-picker__year-grid`、`.calendar-year-picker__year-cell`

相关：[RangeCalendar](/zh/vue/components/range-calendar)、[DatePicker](/zh/vue/components/date-picker)、[DateField](/zh/vue/components/date-field)。
::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/calendar)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。
:::

## Vue API 映射

| 官方 React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model`（同时接受官方 `value`）+ `@change` |
| `focusedValue` / `onFocusChange` | `v-model:focused-value` + `@focus-change` |
| `isYearPickerOpen` / `onYearPickerOpenChange` | `v-model:is-year-picker-open` + `@year-picker-open-change` |
| GridHeader / GridBody children `(day) =>` / `(date) =>` | 作用域插槽 `{ day }` / `{ date }` |
| `NavButton slot="previous" \| "next"` | 同名 `slot` prop |

`selectionMode` 为 `"single"`（默认，值是 `DateValue | null`）或 `"multiple"`（`DateValue[]`）。日期计算使用 `@internationalized/date`；`CalendarDate`、`today`、`getLocalTimeZone` 已从 `@hero-ui-vue/vue` 再导出。可用 `I18nProvider`（Vue provide/inject，而非 React）为子树设置 `locale`，包括 Unicode 历法扩展（如 `hi-IN-u-ca-indian`）。组件自身的 `locale` prop 优先。`firstDayOfWeek` 仍是 Calendar 的 prop，与官方文档一致。`visibleDuration` 支持 `{ months }`、`{ weeks }` 与 `{ days }`；周视图与日视图会加上官方 `@heroui/styles` 中的 `.calendar--week-view` / `.calendar--day-view` 类。`YearPickerGrid` 的 `visibleYears` 与官方 v3 一致：若传入该 prop 则用之，否则在同时设置了 `minValue` 与 `maxValue` 时使用完整年份跨度，再否则为 `20`。可通过 `format`（例如 `{ year: "2-digit" }`）自定义年份文案。YearPicker 为可选部件，默认解剖不含该面板。

## 相关组件

<RelatedComponents component="calendar" />

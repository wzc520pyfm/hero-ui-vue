---
title: RangeCalendar
description: 范围日历展示一个或多个日期网格，并允许用户选择一段连续日期
---

## 用法

<Demo name="range-calendar/BasicZh" />

## 解剖结构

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

## 示例

### 受控

<Demo name="range-calendar/Controlled" />

## 自定义样式

### Tailwind CSS

<Demo name="range-calendar/CustomStylesZh" />

### 全局 CSS

若要自定义组件类，可使用 `@layer components` 指令。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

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

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法。（[range-calendar.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/range-calendar.css)）

- `.range-calendar`、`.range-calendar--week-view`、`.range-calendar--day-view`、`.range-calendar__cell`、`.range-calendar__cell-button`

相关：[Calendar](/zh/vue/components/calendar)、[DateRangePicker](/zh/vue/components/date-range-picker)。
::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/range-calendar)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。
:::

## Vue API 映射

| 官方 React | Hero UI Vue |
| --- | --- |
| `value` / `onChange`（`{ start, end } \| null`） | `v-model` + `@change` |
| `focusedValue` / `onFocusChange` | `v-model:focused-value` + `@focus-change` |
| `isYearPickerOpen` / `onYearPickerOpenChange` | `v-model:is-year-picker-open` + `@year-picker-open-change` |
| GridHeader / GridBody children | 作用域插槽 `{ day }` / `{ date }` |
| `allowsNonContiguousRanges` | `allows-non-contiguous-ranges` |

范围单元格使用官方内部的 `range-calendar__cell-button`。`data-selection-start` / `data-selection-end` 位于单元格上；内部按钮仅在起止日期设置 `data-selected`。周视图与日视图会加上官方 `.range-calendar--week-view` / `.range-calendar--day-view` 类。可通过 `locale` 或继承自 `I18nProvider` 设置区域。`YearPickerGrid` 的 `visibleYears` 默认规则与 Calendar 官方行为一致。

## 相关组件

<RelatedComponents component="range-calendar" />

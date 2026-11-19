---
title: DateRangePicker
description: 组合 DateField、RangeCalendar 与弹出层的日期范围选择器
---

## 用法

<Demo name="date-range-picker/BasicZh" />

## 解剖结构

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

## 示例

### 禁用

<Demo name="date-range-picker/DisabledZh" />

### 受控组件

<Demo name="date-range-picker/ControlledZh" />

### 表单校验

<Demo name="date-range-picker/WithValidationZh" />

### 表单示例

<Demo name="date-range-picker/FormExampleZh" />

### 自定义指示器

未提供 children 时，`DateRangePicker.TriggerIndicator` 渲染默认 `IconCalendar`。传入 children 可替换。

<Demo name="date-range-picker/WithCustomIndicatorZh" />

### 渲染函数

官方 `render` 保持默认 `div` 并加上 `data-custom`。DateRangePicker 没有 `as`。

<Demo name="date-range-picker/RenderFunctionZh" />

### 国际化日历

默认情况下，DateRangePicker 使用用户 locale 的日历系统显示日期。可用 `I18nProvider` 包裹并设置 [Unicode 日历 locale 扩展](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/calendar#adding_a_calendar_in_the_locale_string) 覆盖。

以下示例展示印度日历系统：

<Demo name="date-range-picker/InternationalCalendarZh" />

作用域插槽是 `{ state: { value } }`，没有官方的 `state.timeRange` / `state.setTimeRange`，因此格式选项示例仍略过。

## 自定义样式

### Tailwind CSS

<Demo name="date-range-picker/CustomStylesZh" />

### 全局 CSS

使用 `@layer components` 自定义 DateRangePicker 基础类。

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

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法。（[date-range-picker.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/date-range-picker.css)）

- `.date-range-picker`、`.date-range-picker__trigger`、`.date-range-picker__range-separator`、`.date-range-picker__popover`

相关：[RangeCalendar](/zh/vue/components/range-calendar)、[DatePicker](/zh/vue/components/date-picker)、[DateField](/zh/vue/components/date-field)。
::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/date-range-picker)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。
:::

## Vue API 映射

| 官方 React | Hero UI Vue |
| --- | --- |
| `value` / `onChange`（`{ start, end } \| null`） | `v-model` + `@change` |
| `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` |
| `DateField.Input slot="start" \| "end"` | 同名 `slot` prop |
| `startName` / `endName` | 同名，隐藏表单字段 |
| `RangeSeparator` | 默认文本 ` - ` |

弹出层中的 `RangeCalendar` 会自动绑定选择器的值，并在起止日期都选定后关闭，包括起止为同一天的情况（与官方 RAC DateRangePicker 行为一致）。`hideTimeZone` 默认值为 `false`。可传入 `locale`，或用 `I18nProvider` 包裹。DateField.Input 使用官方 `{ segment }` 作用域插槽（旧的 `v-slot="segment"` 仍然兼容）。

## 相关组件

<RelatedComponents component="date-range-picker" />

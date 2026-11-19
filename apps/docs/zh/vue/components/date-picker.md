---
title: DatePicker
description: 组合 DateField、Calendar 与弹出层的日期选择器
---

## 用法

<Demo name="date-picker/Basic" />

## 解剖结构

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

## 示例

### 禁用

<Demo name="date-picker/DisabledZh" />

### 受控组件

<Demo name="date-picker/ControlledZh" />

### 表单校验

<Demo name="date-picker/WithValidationZh" />

### 表单示例

<Demo name="date-picker/FormExampleZh" />

### 自定义指示器

未提供 children 时，`DatePicker.TriggerIndicator` 渲染默认 `IconCalendar`。传入 children 可替换。

箭头是 Gravity UI 路径（MIT），内联在文档里。

<Demo name="date-picker/WithCustomIndicatorZh" />

### 渲染函数

官方 `render` 保持默认元素并加上 `data-custom`。`Label` 使用 `as`。DatePicker 没有 `as`。

<Demo name="date-picker/RenderFunctionZh" />

### 国际化日历

默认情况下，DatePicker 使用用户 locale 的日历系统显示日期。可用 `I18nProvider` 包裹并设置 [Unicode 日历 locale 扩展](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/calendar#adding_a_calendar_in_the_locale_string) 覆盖。

以下示例展示印度日历系统：

<Demo name="date-picker/InternationalCalendarZh" />

DatePicker 的作用域插槽是 `{ state: { value } }`，没有官方的 `state.timeValue` / `state.setTimeValue`，因此格式选项示例仍略过。

## 自定义样式

### Tailwind CSS

<Demo name="date-picker/CustomStylesZh" />

### 全局 CSS

使用 `@layer components` 自定义 DatePicker 基础类。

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

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法。（[date-picker.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/date-picker.css)）

- `.date-picker`、`.date-picker__trigger`、`.date-picker__trigger-indicator`、`.date-picker__popover`

相关：[DateField](/zh/vue/components/date-field)、[Calendar](/zh/vue/components/calendar)、[DateRangePicker](/zh/vue/components/date-range-picker)、[Popover](/zh/vue/components/popover)。
::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/date-picker)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。
:::

## Vue API 映射

| 官方 React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` + `@change` |
| `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` |
| `DatePicker.TriggerIndicator` | 无子节点时渲染官方日历图标 |

`DatePicker` 负责字段与弹出层状态。请组合 `DateField.Group` / `DateField.Input` / `DateField.Suffix`，并在 `DatePicker.Popover` 中放入 `Calendar` —— 日历会自动绑定选择器的值，并在选定日期后关闭弹出层。`DatePicker.Popover` 复用已有 overlay 定位（默认 `placement="bottom"`）。`hideTimeZone` 默认值为 `false`。可传入 `locale`，或用 `I18nProvider` 包裹。DateField.Input 使用官方 `{ segment }` 作用域插槽（旧的 `v-slot="segment"` 仍然兼容）。

## 相关组件

<RelatedComponents component="date-picker" />

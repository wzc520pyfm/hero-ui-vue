---
title: DatePicker
description: 组合 DateField、Calendar 与弹出层的日期选择器
---

## 用法

<Demo name="date-picker/BasicZh" />

## 组件结构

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

### 格式选项

使用 `granularity`、`hourCycle`、`hideTimeZone`、`shouldForceLeadingZeros` 等 props 控制 DatePicker 值的显示方式。

<Demo name="date-picker/FormatOptionsZh" />

### 表单示例

<Demo name="date-picker/FormExampleZh" />

### 自定义指示器

未提供 children 时，`DatePicker.TriggerIndicator` 渲染默认 `IconCalendar`。传入 children 可替换。

箭头是 Gravity UI 路径（MIT），内联在文档里。

<Demo name="date-picker/WithCustomIndicatorZh" />

### 渲染函数

官方 `render` 对应 DatePicker 的 `as`（默认 `div`）加上 `data-custom`。`Label` 使用 `as`。Group、Input 和 Trigger 保持默认元素，`data-custom` 透传到那些元素上。

<Demo name="date-picker/RenderFunctionZh" />

### 国际化日历

默认情况下，DatePicker 使用用户 locale 的日历系统显示日期。可用 `I18nProvider` 包裹并设置 [Unicode 日历 locale 扩展](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/calendar#adding_a_calendar_in_the_locale_string) 覆盖。

以下示例展示印度日历系统：

<Demo name="date-picker/InternationalCalendarZh" />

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

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 命名以便复用自定义。

### CSS 类

DatePicker 在 `packages/styles/components/date-picker.css` 中使用以下类：

- `.date-picker` - 根包裹层
- `.date-picker__trigger` - 打开 popover 的触发器部分
- `.date-picker__trigger-indicator` - 默认/自定义指示器 slot
- `.date-picker__popover` - Popover 内容包裹层

### 交互状态

DatePicker 支持 React Aria data 属性与伪状态：

- **Open**：触发器上 `[data-open="true"]`
- **Disabled**：触发器上 `[data-disabled="true"]` 或 `[aria-disabled="true"]`
- **Focus visible**：触发器上 `:focus-visible` 或 `[data-focus-visible="true"]`
- **Hover**：触发器上 `:hover` 或 `[data-hovered="true"]`

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/date-picker)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。
:::

## API 参考

### DatePicker

DatePicker 继承 React Aria [DatePicker](https://react-aria.adobe.com/DatePicker.md) 的所有 props。

| Prop | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `value` | `DateValue \| null` | - | 受控选中日期值 |
| `defaultValue` | `DateValue \| null` | - | 非受控模式下的默认选中值 |
| `@change` | `(value: DateValue \| null) => void` | - | 选中日期变化时调用 |
| `isOpen` | `boolean` | - | 受控 popover 打开状态 |
| `defaultOpen` | `boolean` | `false` | 初始 popover 打开状态 |
| `@open-change` | `(isOpen: boolean) => void` | - | popover 打开状态变化时调用 |
| `isDisabled` | `boolean` | `false` | 禁用日期选择与触发器交互 |
| `isInvalid` | `boolean` | - | 标记字段为无效以显示校验状态 |
| `minValue` | `DateValue` | - | 最小可选日期 |
| `maxValue` | `DateValue` | - | 最大可选日期 |
| `default slot` | `ReactNode \| (values: DatePickerRenderProps) => ReactNode` | - | 组合内容或 render 函数 |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, DatePickerRenderProps>` | - | 使用自定义 render 函数覆盖默认 DOM 元素 |
| `name` | `string` | - | HTML 表单提交时使用的 name |

### Composition Parts

| Component | Description |
|-----------|-------------|
| `DatePicker.Root` | 根 date picker 容器与状态所有者 |
| `DatePicker.Trigger` | 触发按钮，通常渲染在 `DateField.Suffix` 内 |
| `DatePicker.TriggerIndicator` | 带默认日历图标的指示器 slot |
| `DatePicker.Popover` | `Calendar` 内容的 Popover 包裹层 |

### Related packages
- [`@internationalized/date`](https://react-aria.adobe.com/internationalized/date/) — 所有日期组件使用的日期类型（`CalendarDate`、`CalendarDateTime`、`ZonedDateTime`）与工具
- [`I18nProvider`](https://react-aria.adobe.com/I18nProvider) — 为子树覆盖 locale
- [`useLocale`](https://react-aria.adobe.com/useLocale) — 读取当前 locale 与布局方向

## Vue API 映射

| 官方 React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` + `@change` |
| `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` |
| `DatePicker.TriggerIndicator` | 无子节点时渲染官方日历图标 |
| `state.timeValue` / `state.setTimeValue` | 作用域插槽 `state.timeValue` / `state.setTimeValue` |

`DatePicker` 负责字段与弹出层状态。请组合 `DateField.Group` / `DateField.Input` / `DateField.Suffix`，并在 `DatePicker.Popover` 中放入 `Calendar` —— 日历会自动绑定选择器的值，并在选定日期后关闭弹出层。`DatePicker.Popover` 复用已有 overlay 定位（默认 `placement="bottom"`）。`hideTimeZone` 默认值为 `false`。可传入 `locale`，或用 `I18nProvider` 包裹。DateField.Input 使用官方 `{ segment }` 作用域插槽（旧的 `v-slot="segment"` 仍然兼容）。

## 相关组件

<RelatedComponents component="date-picker" />

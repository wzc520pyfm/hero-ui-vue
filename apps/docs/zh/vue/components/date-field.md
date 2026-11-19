---
title: DateField
description: 日期字段允许用户通过分段输入来输入和编辑日期值
---

## 用法

<Demo name="date-field/Basic" />

## 解剖结构

```tsx
import { DateField, Description, FieldError, Label } from "@hero-ui-vue/vue";

export default () => (
  <DateField>
    <Label />
    <DateField.Group>
      <DateField.Input>
        {({ segment }) => <DateField.Segment segment={segment} />}
      </DateField.Input>
    </DateField.Group>
    <Description />
    <FieldError />
  </DateField>
)
```

## 示例

### 带图标

日历与箭头图标是 Gravity UI 的 MIT 路径，内联在文档里。

<Demo name="date-field/WithPrefixIconZh" />

<Demo name="date-field/WithSuffixIconZh" />

<Demo name="date-field/WithPrefixAndSuffixZh" />

### 变体

`DateField.Group` 的 `variant` 为 `"primary"`（默认）或 `"secondary"`。

<Demo name="date-field/VariantsZh" />

### 表面样式

放在 [Surface](/zh/vue/components/surface) 内时，给 `DateField.Group` 设置 `variant="secondary"`。

<Demo name="date-field/OnSurfaceZh" />

### 带描述

<Demo name="date-field/WithDescriptionZh" />

### 必填字段

<Demo name="date-field/RequiredZh" />

### 禁用

<Demo name="date-field/DisabledZh" />

### 宽度充满

<Demo name="date-field/FullWidthZh" />

### 表单校验

<Demo name="date-field/InvalidZh" />

### 受控组件

<Demo name="date-field/Controlled" />

### 表单示例

<Demo name="date-field/FormExampleZh" />

### 带校验

<Demo name="date-field/WithValidationZh" />

### 时间粒度

`parseDate` 和 `parseZonedDateTime` 已从 `@hero-ui-vue/vue` 再导出。公开的日期值仍包括 `CalendarDate`。

<Demo name="date-field/GranularityZh" />

### 渲染函数

官方 `render` 对应 `DateField` 与 `Label` 的 `as`。`DateField.Group` 和 `DateField.Input` 仍是 `div`，因此 `data-custom` 会透传。

<Demo name="date-field/RenderFunctionZh" />

## 自定义样式

### Tailwind CSS

<Demo name="date-field/CustomStylesZh" />

### 全局 CSS

DateField 默认样式较轻量。覆盖 `.date-field` 类可自定义容器样式。

```css
@layer components {
  .date-field {
    @apply flex flex-col gap-1;

    &[data-invalid="true"],
    &[aria-invalid="true"] {
      [data-slot="description"] {
        @apply hidden;
      }
    }

    [data-slot="label"] {
      @apply w-fit;
    }

    [data-slot="description"] {
      @apply px-1;
    }
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法。（[date-field.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/date-field.css)、[date-input-group.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/date-input-group.css)）

- `.date-field`、`.date-field--full-width`
- `.date-input-group`、`.date-input-group__input`、`.date-input-group__segment`、`.date-input-group--primary`、`.date-input-group--secondary`

相关：[TimeField](/zh/vue/components/time-field)、[DatePicker](/zh/vue/components/date-picker)、[Calendar](/zh/vue/components/calendar)。
::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/date-field)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。
:::

## Vue API 映射

| 官方 React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` + `@change` |
| `DateField.Input` children `{(segment) => …}` | 默认作用域插槽 `{ segment }`（`v-slot="{ segment }"`）。兼容旧的 `v-slot="segment"`（载荷同时展开了分段字段） |
| `name`（ISO 8601） | 同名，渲染隐藏 input |
| `granularity` | 默认 `"day"` |
| `render` | `as`（默认 `"div"`）以及会透传的属性 |
| `hourCycle` | `12 \| 24`，否则由 locale 决定 |

可与已提供的 [Label](/zh/vue/components/label)、[Description](/zh/vue/components/description)、[FieldError](/zh/vue/components/field-error) 组合。方向键增减当前分段，数字键输入，左右键在分段之间移动。`hideTimeZone` 默认值为 `false`，与官方 DateField / TimeField 文档一致。支持 `minValue`、`maxValue` 与 `validate`。未传入 `locale` 时会继承 `I18nProvider`。

## 相关组件

<RelatedComponents component="date-field" />

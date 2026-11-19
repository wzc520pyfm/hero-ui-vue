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

### 受控

<Demo name="date-field/Controlled" />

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
| `hourCycle` | `12 \| 24`，否则由 locale 决定 |

可与已提供的 [Label](/zh/vue/components/label)、[Description](/zh/vue/components/description)、[FieldError](/zh/vue/components/field-error) 组合。方向键增减当前分段，数字键输入，左右键在分段之间移动。`hideTimeZone` 默认值为 `false`，与官方 DateField / TimeField 文档一致。支持 `minValue`、`maxValue` 与 `validate`。未传入 `locale` 时会继承 `I18nProvider`。

## 相关组件

<RelatedComponents component="date-field" />

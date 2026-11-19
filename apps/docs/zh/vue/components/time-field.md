---
title: TimeField
description: 时间字段允许用户通过分段输入来输入和编辑时间值
---

## 用法

<Demo name="time-field/Basic" />

## 解剖结构

```tsx
import { Description, FieldError, Label, TimeField } from "@hero-ui-vue/vue";

export default () => (
  <TimeField>
    <Label />
    <TimeField.Group>
      <TimeField.Input>
        {({ segment }) => <TimeField.Segment segment={segment} />}
      </TimeField.Input>
    </TimeField.Group>
    <Description />
    <FieldError />
  </TimeField>
)
```

## 示例

### 带图标

添加前缀或后缀图标以增强时间字段。

时钟与箭头是 Gravity UI 路径（MIT），内联在文档里。

<Demo name="time-field/WithPrefixIconZh" />

<Demo name="time-field/WithSuffixIconZh" />

<Demo name="time-field/WithPrefixAndSuffixZh" />

### 表面样式

在 [Surface](https://heroui.com/docs/react/components/surface) 内使用时，请在 `TimeField.Group` 上使用 `variant="secondary"`，以应用适合表面背景的低强调变体。

<Demo name="time-field/OnSurfaceZh" />

### 带描述

<Demo name="time-field/WithDescriptionZh" />

### 必填字段

<Demo name="time-field/RequiredZh" />

### 禁用

<Demo name="time-field/DisabledZh" />

### 宽度充满

<Demo name="time-field/FullWidthZh" />

### 表单校验

将 `isInvalid` 与 `FieldError` 配合使用，以展示校验消息。

<Demo name="time-field/InvalidZh" />

### 秒

<Demo name="time-field/Seconds" />

### 受控组件

控制 value 以与其他组件或状态管理同步。

<Demo name="time-field/ControlledZh" />

### 表单示例

包含校验与提交处理的完整表单示例。

<Demo name="time-field/FormExampleZh" />

### 带校验

TimeField 支持通过 `minValue`、`maxValue` 及自定义校验逻辑进行验证。

<Demo name="time-field/WithValidationZh" />

### 渲染函数

官方 `render` 保持默认 `div` 并加上 `data-custom`。TimeField 没有 `as`，该属性会透传。

<Demo name="time-field/RenderFunctionZh" />

## 自定义样式

### Tailwind CSS

<Demo name="time-field/CustomStylesZh" />

### 全局 CSS

若要自定义组件类，可使用 `@layer components` 指令。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .time-field {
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

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法。（[time-field.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/time-field.css)、[date-input-group.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/date-input-group.css)）

- `.time-field`、`.time-field--full-width`
- 共享分组类：`.date-input-group`、`.date-input-group__segment`

相关：[DateField](/zh/vue/components/date-field)、[DatePicker](/zh/vue/components/date-picker)。
::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/time-field)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。
:::

## Vue API 映射

| 官方 React | Hero UI Vue |
| --- | --- |
| `value` / `onChange`（`TimeValue`） | `v-model` + `@change` |
| `TimeField.Input` children `{(segment) => …}` | 默认作用域插槽 `{ segment }`（`v-slot="{ segment }"`）。兼容旧的 `v-slot="segment"`（载荷同时展开了分段字段） |
| `granularity` | 默认 `"minute"`；`"second"` 会显示秒分段 |
| `hourCycle` | `12 \| 24`，否则由 locale 决定 |

`Time`、`CalendarDateTime` 与 `ZonedDateTime` 都是有效的 `TimeValue`，并从 `@hero-ui-vue/vue` 再导出。支持官方的 `minValue`、`maxValue` 与 `validate`。`hideTimeZone` 默认值为 `false`。未传入 `locale` 时会继承 `I18nProvider`。

## 相关组件

<RelatedComponents component="time-field" />

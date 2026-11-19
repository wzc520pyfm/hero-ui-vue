---
title: ColorField
description: 颜色输入字段，支持标签、描述与验证
---

## 用法

<Demo name="color-field/BasicZh" />

## 解剖结构

```tsx
import { ColorField, ColorSwatch, Description, FieldError, Label, parseColor } from "@hero-ui-vue/vue";

export default () => (
  <ColorField>
    <Label />
    <ColorField.Group>
      <ColorField.Prefix>
        <ColorSwatch color="#000000" />
      </ColorField.Prefix>
      <ColorField.Input />
    </ColorField.Group>
    <Description />
    <FieldError />
  </ColorField>
);
```

## 示例

### 变体

<Demo name="color-field/VariantsZh" />

### 在 Surface 上

<Demo name="color-field/OnSurfaceZh" />

### 带描述

<Demo name="color-field/WithDescriptionZh" />

### 必填

<Demo name="color-field/RequiredZh" />

### 禁用

<Demo name="color-field/DisabledZh" />

### 全宽

<Demo name="color-field/FullWidthZh" />

### 校验

<Demo name="color-field/InvalidZh" />

### 通道编辑

<Demo name="color-field/ChannelEditingZh" />

### 受控

<Demo name="color-field/ControlledZh" />

### 表单示例

包含验证与提交处理的完整表单示例。

<Demo name="color-field/FormExampleZh" />

### 渲染函数

React 的 `render={(props) => <div {...props} data-custom="foo" />}`（`ColorField` 与 `ColorField.Group`）对应 `as` 加上透传属性。`as` 替换元素（默认 `"div"`）。字段行为与类名仍在该宿主上。标签使用线上中文示例的「颜色」。

<Demo name="color-field/RenderFunctionZh" />

## 自定义样式

### Tailwind CSS

<Demo name="color-field/CustomStylesZh" />

### 全局 CSS

ColorField 默认样式较少。覆盖 `.color-field` 类以自定义容器样式。

```css
@layer components {
  .color-field {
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

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法。（[color-field.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-field.css)、[color-input-group.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/color-input-group.css)）

- `.color-field`、`.color-field--full-width`
- `.color-input-group`、`.color-input-group__input`、`.color-input-group__prefix`、`.color-input-group__suffix`
- `.color-input-group--primary`、`.color-input-group--secondary`、`.color-input-group--full-width`

相关：[ColorSwatch](/zh/vue/components/color-swatch)、[ColorPicker](/zh/vue/components/color-picker)、[Label](/zh/vue/components/label)。
::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/color-field)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。英文原文：[heroui.com/docs/...](https://heroui.com/docs/react/components/color-field)。
:::

## Vue API 映射

| 官方 React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` + `@change`（`Color \| null`） |
| `channel` / `colorSpace` | `channel` / `color-space`。未设置 `channel` 时编辑十六进制 |
| `isRequired` / `isDisabled` / `isReadOnly` / `isInvalid` | `is-required` / `is-disabled` / `is-read-only` / `is-invalid` |
| `isWheelDisabled` | `is-wheel-disabled`（仅通道模式） |
| `validate` | `validate` |
| `fullWidth` | `full-width` |
| `ColorField.Group` `variant` | `"primary"`（默认）或 `"secondary"` |
| `render` | `as`（默认 `"div"`）加上透传属性，例如 `ColorField` 与 `ColorField.Group` 上的 `data-custom` |

可与已提供的 [Label](/zh/vue/components/label)、[Description](/zh/vue/components/description)、[FieldError](/zh/vue/components/field-error) 和 [ColorSwatch](/zh/vue/components/color-swatch) 组合。前缀色块未传 `color` 时继承字段值。在 [ColorPicker](/zh/vue/components/color-picker) 内未传入本地值时继承共享颜色。

`color.toString("hex")` 为小写，与官方示例 `const hex = color.toString('hex'); // "#3b82f6"` 一致。

## 相关组件

<RelatedComponents component="color-field" />

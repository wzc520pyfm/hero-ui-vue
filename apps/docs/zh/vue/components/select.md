---
title: Select
description: 选择器展示可折叠的选项列表，并允许用户选择其中一项
---

## 用法

<Demo name="select/BasicZh" />

## 组件结构

```tsx
import { Description, Header, Label, ListBox, Select } from "@hero-ui-vue/vue";

export default () => (
  <Select>
    <Label />
    <Select.Trigger>
      <Select.Value />
      <Select.ClearButton />
      <Select.Indicator />
    </Select.Trigger>
    <Description />
    <Select.Popover>
      <ListBox>
        <ListBox.Item>
          <Label />
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Section>
          <Header />
          <ListBox.Item />
        </ListBox.Section>
      </ListBox>
    </Select.Popover>
  </Select>
)
```

## 示例

### 变体

Select 支持两种视觉变体：

- **`primary`**（默认）— 带阴影的标准样式
- **`secondary`** — 无阴影的低强调样式，适合放在 Surface 里

<Demo name="select/VariantsZh" />

### 宽度充满

<Demo name="select/FullWidthZh" />

### 带描述

<Demo name="select/WithDescriptionZh" />

### 必填

<Demo name="select/RequiredZh" />

### 禁用

<Demo name="select/DisabledZh" />

### 含禁用选项

<Demo name="select/DisabledOptions" />

### 多选

<Demo name="select/Multiple" />

### 分组选项

<Demo name="select/Sections" />

### 受控组件

<Demo name="select/ControlledZh" />

### 受控多选

<Demo name="select/ControlledMultipleZh" />

### 受控展开状态

<Demo name="select/ControlledOpen" />

### 异步加载

`useAsyncList` 对应 React Stately 的 `useAsyncList`。`ListBox.Collection` 对应 React Aria 的 `Collection`（默认插槽参数为 `{ item, index }`）。`ListBox.LoadMoreItem` 对应 `ListBoxLoadMoreItem`，用 `@load-more` 监听。

<Demo name="select/AsynchronousLoadingZh" />

### 自定义指示器

<Demo name="select/CustomIndicatorZh" />

### 带清除按钮

由于 ARIA 将触发器子级视为表现性内容，`Select.ClearButton` 是指针辅助（`span`，`aria-hidden`）。组合该按钮后，关闭状态下的 Backspace / Delete 也会清空选择。

<Demo name="select/ClearButton" />

### 自定义展示值

`Select.Value` 的作用域插槽包含 `state.selectedItems`，每一项都有 `key` 与 `textValue`。

<Demo name="select/CustomValueZh" />

### 渲染函数

React 的 `render={(props) => <div {...props} data-custom="foo" />}` 对应 `as` 属性加上透传属性。`as` 替换根元素（默认 `"div"`）。

<Demo name="select/RenderFunctionZh" />

### 表面样式

放在 [Surface](/zh/vue/components/surface) 里时，使用 `variant="secondary"`，这是适合表面背景的低强调变体。

<Demo name="select/OnSurfaceZh" />

### 集合虚拟化

当前线上 Select 页面没有虚拟化小节，也没有把虚拟化和异步加载放在同一个示例里。把 `ListBox.Collection` 放进 `Virtualizer` 与 `ListLayout` 后，只会挂载滚动窗口内的行（`rowHeight` 为 50）。这与 Autocomplete、Table 一样是固定行高窗口，不是 React Aria 的绝对定位 `Virtualizer`。Select 弹出层在当前样式 pin 里没有最大高度，因此列表本身作为滚动容器。

<Demo name="select/Virtualization" />

## 自定义样式

### Tailwind CSS

<Demo name="select/CustomStylesZh" />

### 全局 CSS

若要自定义组件类，可使用 `@layer components` 指令。[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .select {
    @apply flex flex-col gap-1;
  }

  .select__trigger {
    @apply rounded-lg border border-border bg-surface p-2;
  }

  .select__value {
    @apply text-current;
  }

  .select__indicator {
    @apply text-muted;
  }

  .select__popover {
    @apply rounded-lg border border-border bg-surface p-2;
  }
}
```

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Select 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/select.css)）：

#### 基础类 [!toc]

- `.select` - Select 根容器
- `.select__trigger` - 打开下拉的触发按钮
- `.select__value` - 当前显示的值或占位符
- `.select__clear-button` - 触发器内的可选清除控件
- `.select__indicator` - 下拉指示图标
- `.select__popover` - 弹出层容器

#### 变体类 [!toc]

- `.select--primary` - Primary 变体，带阴影（默认）
- `.select--secondary` - Secondary 变体，无阴影，适合在 Surface 上使用

#### 状态类 [!toc]

- `.select[data-invalid="true"]` - 无效状态
- `.select__trigger[data-focus-visible="true"]` - 触发器聚焦状态
- `.select__trigger[data-disabled="true"]` - 触发器禁用状态
- `.select__value[data-placeholder="true"]` - 占位符状态
- `.select__clear-button[data-empty="true"]` - 无选中项时隐藏清除控件
- `.select__indicator[data-open="true"]` - 展开时的指示器状态

### 交互状态

该组件同时支持 CSS 伪类与 data 属性，以提供更灵活的状态控制：

- **悬停**：触发器上的 `:hover` 或 `[data-hovered="true"]`
- **聚焦**：触发器上的 `:focus-visible` 或 `[data-focus-visible="true"]`
- **禁用**：Select 上的 `:disabled` 或 `[data-disabled="true"]`
- **展开**：指示器上的 `[data-open="true"]`

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/select)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。
:::

## Vue API 映射

官方 Select 使用 **value** 模型（`value` / `onChange`，类型为 `Key | Key[] | null`），不是 `selectedKeys`。

| 官方 React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model`（同时接受官方 `value`）+ `@change` |
| `defaultValue` | `default-value` |
| `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` |
| `onClear` | `onClear` + `@clear` |
| `selectionMode` | `selection-mode`（默认 `"single"`） |
| `placeholder` | 默认 `"Select an item"` |

`Select.Popover` 复用已有 overlay 定位。嵌套的 `ListBox` 会继承 Select 的 value、`selectionMode` 与 `disabledKeys`。

React 的 `render` 对应 `as`（默认 `"div"`）加上透传属性。`Select.Value` 插槽提供 `defaultChildren`、`isPlaceholder`、`selectedItems`、`selectedText` 与 `state.selectedItems`。关闭的触发器会从选项集合读取这段文本（`textValue` 或选项文本），不必先打开弹出层。虚拟列表只登记已挂载窗口里的选项，窗口外的选中 key 仍显示 key 本身。

### 尚未移植

异步加载、自定义指示器、自定义展示值、渲染函数（`as`）、表面样式、Tailwind 和集合虚拟化已对齐当前 HeroUI 页面中确实存在的示例。线上 Select 页面没有单独的 EmptyState 示例，也没有自己的虚拟化示例。上面的集合虚拟化把 `ListBox.Collection` 放进 `Virtualizer` 与 `ListLayout`。线上 ListBox 与 Autocomplete 示例使用同一对 `Virtualizer` / `ListLayout`，数据来自 `items` 而不是 `Collection`。线上 Select 页面没有仍留在这份清单里的示例。

## API 参考

根组件支持 `v-model`、`v-model:is-open`、`selectionMode`、`placeholder`、`disabledKeys`、`isDisabled` / `isInvalid` / `isRequired`、`fullWidth`、`variant`、`name`、`as`。`Select.Value` 的 render props：`defaultChildren`、`isPlaceholder`、`selectedItems`、`selectedText`、`state.selectedItems`。自定义指示器把子节点包在 `data-slot="select-indicator"` 里。
`Virtualizer` 接受 `layout`（`ListLayout` 或 `TableLayout`）和 `layout-options`（`rowHeight`、`estimatedRowHeight`、`headingHeight`、`estimatedHeadingHeight`、`loaderHeight`、`gap`、`padding`）。`ListLayout` 激活时，`ListBox.Collection` 和 `ListBox` 的 `items` 只渲染可见窗口。`dropIndicatorThickness` 是 `TableLayout` 的选项。

### Select
| Prop            | 类型                                    | 默认值            | 描述                                              |
| --------------- | --------------------------------------- | ----------------- | ------------------------------------------------- |
| `placeholder` | `string`                                | `'Select an item'` | Select 为空时显示的占位符文本。                   |
| `selectionMode` | `"single" \| "multiple"`                | `"single"`         | 启用单选或多选。                                  |
| `isOpen` | `boolean`                               | -                 | 设置菜单是否打开（受控）。                        |
| `defaultOpen` | `boolean`                               | -                 | 设置菜单默认是否打开（非受控）。                  |
| `@open-change` | `(isOpen: boolean) => void`             | -                 | 展开状态变化时的事件处理函数。                    |
| `disabledKeys` | `Iterable<Key>`                         | -                 | 禁用条目的 key。                                  |
| `isDisabled` | `boolean`                               | -                 | Select 是否禁用。                                 |
| `value` | `Key \| Key[] \| null`                  | -                 | 当前值（受控）。                                  |
| `defaultValue` | `Key \| Key[] \| null`                  | -                 | 默认值（非受控）。                                |
| `@change` | `(value: Key \| Key[] \| null) => void` | -                 | 值变化时的事件处理函数。                          |
| `@clear` | `() => void`                            | -                 | 清除选择时的事件处理函数。                        |
| `isRequired` | `boolean`                               | -                 | 用户输入是否必填。                                |
| `isInvalid` | `boolean`                               | -                 | Select 的值是否无效。                             |
| `autoComplete` | `string`                                | -                 | 描述自动完成行为类型。                            |
| `fullWidth` | `boolean`                               | `false`            | Select 是否占满容器宽度。                         |
| `variant` | `"primary" \| "secondary"`             | `"primary"`        | 视觉变体。`primary` 为默认带阴影样式。`secondary` 为低强调、无阴影变体，适合在 Surface 上使用。 |
| `class` | `string`                                | -                 | 额外的 CSS 类。                                   |
| `default slot` | `ReactNode \| RenderFunction`           | -                 | Select 内容或渲染函数。                           |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, SelectRenderProps>` | - | 使用自定义渲染函数覆盖默认 DOM 元素。|
| `name` | `string` | - | 输入框名称，用于提交 HTML 表单。 |

### Select.Trigger
| Prop        | 类型                          | 默认值 | 描述                        |
| ----------- | ----------------------------- | ------ | --------------------------- |
| `class` | `string`                      | -      | 额外的 CSS 类。             |
| `default slot` | `ReactNode \| RenderFunction` | -      | 触发器内容或渲染函数。      |

### Select.Value
| Prop        | 类型                          | 默认值 | 描述                      |
| ----------- | ----------------------------- | ------ | ------------------------- |
| `class` | `string`                      | -      | 额外的 CSS 类。           |
| `default slot` | `ReactNode \| RenderFunction` | -      | 值区域内容或渲染函数。    |
| `as` | `DOMRenderFunction<keyof React.JSX.IntrinsicElements, SelectValueRenderProps>` | - | 使用自定义渲染函数覆盖默认 DOM 元素。|

### Select.Indicator
| Prop        | 类型        | 默认值 | 描述              |
| ----------- | ----------- | ------ | ----------------- |
| `class` | `string`    | -      | 额外的 CSS 类。   |
| `default slot` | `ReactNode` | -      | 自定义指示器内容。 |

### Select.ClearButton
| Prop        | 类型                      | 默认值 | 描述                            |
| ----------- | ------------------------- | ------ | ------------------------------- |
| `class` | `string`                  | -      | 额外的 CSS 类。                 |
| `default slot` | `ReactNode`               | -      | 自定义内容，替代默认图标。      |
| `@click` | `(event: MouseEvent) => void` | -      | 点击清除控件时的事件处理函数。  |

`Select.ClearButton` 渲染为 `span`，因此可以放在 `Select.Trigger`（button）内部而不会形成嵌套 button。选择为空时会自动隐藏。

### Select.Popover
| Prop        | 类型                                                                                                                                                                                                                                                                                                                     | 默认值    | 描述                                      |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------- | ----------------------------------------- |
| `placement` | `"bottom" \| "bottom left" \| "bottom right" \| "bottom start" \| "bottom end" \| "top" \| "top left" \| "top right" \| "top start" \| "top end" \| "left" \| "left top" \| "left bottom" \| "start" \| "start top" \| "start bottom" \| "right" \| "right top" \| "right bottom" \| "end" \| "end top" \| "end bottom"` | `"bottom"` | 弹出层相对触发器的位置。                  |
| `class` | `string`                                                                                                                                                                                                                                                                                                                 | -         | 额外的 CSS 类。                           |
| `default slot` | `ReactNode`                                                                                                                                                                                                                                                                                                              | -         | 子内容。                                  |

### RenderProps

对 `Select.Value` 使用渲染函数时，会提供以下值：

| Prop              | 类型          | 描述                        |
| ----------------- | ------------- | --------------------------- |
| `defaultChildren` | `string` | 默认渲染的值。              |
| `isPlaceholder` | `boolean` | 是否为占位符状态。          |
| `state` | `SelectState` | Select 的状态。            |
| `selectedItems` | `Node[]`      | 当前已选中的条目。          |
| `selectedText` | `string` | 选中项的 `textValue`，以 `", "` 连接。占位时为空。 |

## 无障碍

Select 组件实现 ARIA 列表框模式，并提供：

- 完整的键盘导航支持
- 选择变化时的屏幕阅读器播报
- 合理的焦点管理
- 禁用状态支持
- 输入首字母快速定位（typeahead）
- 与 HTML 表单的集成

更多信息见 [React Aria Select 文档](https://react-spectrum.adobe.com/react-aria/Select.html)。

`defaultChildren` 与 `selectedText` 将各选中项的 `textValue` 以 `", "` 连接。

## 相关组件

<RelatedComponents component="select" />

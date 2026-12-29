---
title: Autocomplete 自动完成
description: 结合选择与过滤，让用户从选项列表中搜索并选择
---

## 用法

<Demo name="autocomplete/BasicZh" />

## 组件结构

```tsx
import { Autocomplete, Label, Description, ListBox, SearchField } from "@hero-ui-vue/vue";

export default () => (
  <Autocomplete>
    <Label />
    <Autocomplete.Trigger>
      <Autocomplete.Value />
      <Autocomplete.ClearButton />
      <Autocomplete.Indicator />
    </Autocomplete.Trigger>
    <Description />
    <Autocomplete.Popover>
      <Autocomplete.Filter>
        <SearchField>
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input />
          </SearchField.Group>
        </SearchField>
        <ListBox>
          <ListBox.Item>
            <Label />
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Autocomplete.Filter>
    </Autocomplete.Popover>
  </Autocomplete>
)
```

## 示例

### 变体

Autocomplete 组件支持两种视觉变体：

- **`primary`**（默认）- 标准样式带阴影，适用于大多数场景
- **`secondary`** - 低强调变体无阴影，适用于 Surface 组件内

<Demo name="autocomplete/VariantsZh" />

### 宽度充满

<Demo name="autocomplete/FullWidthZh" />

### 带描述

<Demo name="autocomplete/WithDescriptionZh" />

### 必填

<Demo name="autocomplete/RequiredZh" />

### 禁用

<Demo name="autocomplete/DisabledZh" />

### 含禁用选项

<Demo name="autocomplete/DisabledOptionsZh" />

### 允许空选项

`allowsEmptyCollection` 属性允许集合为空时仍可使用自动完成，适用于列表初始为空或全部被过滤掉的场景。

<Demo name="autocomplete/AllowsEmptyZh" />

### 分组选项

<Demo name="autocomplete/SectionsZh" />

### 多选

<Demo name="autocomplete/MultipleZh" />

<Callout type="warning">
  在多选模式下，直接使用 `<Autocomplete.Value />` 会将每个选中项在 `ListBox.Item` 中的 children 复制到触发器中，并以符合当前语言环境的分隔符连接。仅包含文本的选项会显示为纯文本，但复选框、头像等可见内容会随每个选中项各出现一次；函数形式的 children 也始终以 `isSelected: false` 调用。
</Callout>

如需以纯文本显示选中值，请使用 `selectedText` 渲染属性，它会将每个选中项的 `textValue` 连接为一个字符串：

```vue
<Autocomplete.Value>
  <template #default="{ isPlaceholder, defaultChildren, selectedText }">
    {{ isPlaceholder ? defaultChildren : selectedText }}
  </template>
</Autocomplete.Value>
```

如需可移除标签等更丰富的布局，请参考上方示例，基于 `state.selectedItems` 自行渲染内容。

### 受控组件

<Demo name="autocomplete/ControlledZh" />

### 受控多选

<Demo name="autocomplete/ControlledMultipleZh" />

### 受控展开状态

<Demo name="autocomplete/ControlledOpenZh" />

### 异步搜索

<Demo name="autocomplete/AsynchronousFilteringZh" />

### 自定义指示器

<Demo name="autocomplete/CustomIndicatorZh" />

### 自定义展示值

可使用 render props 自定义显示值：

<Demo name="autocomplete/CustomValueZh" />

### 表面样式

在 [Surface](/zh/vue/components/surface) 组件内使用时，请使用 `variant="secondary"` 以应用适合 Surface 背景的低强调变体。

<Demo name="autocomplete/OnSurfaceZh" />

### 虚拟滚动

Autocomplete 通过 [Virtualizer](https://react-aria.adobe.com/Virtualizer) 支持虚拟化，仅渲染视口内可见行以高效处理大数据集。

<Demo name="autocomplete/VirtualizationZh" />

## 高级示例

### 用户选择

<Demo name="autocomplete/UserSelectionZh" />

### 用户多选

<Demo name="autocomplete/UserSelectionMultipleZh" />

### 地点搜索

<Demo name="autocomplete/LocationSearchZh" />

### 标签组选择

<Demo name="autocomplete/TagGroupSelectionZh" />

### 邮件收件人

<Demo name="autocomplete/EmailRecipientsZh" />

## 自定义样式

### Tailwind CSS

<Demo name="autocomplete/CustomStylesZh" />

### 全局 CSS

可使用 `@layer components` 指令自定义 Autocomplete 组件类。

[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .autocomplete {
    @apply flex flex-col gap-1;
  }

  .autocomplete__trigger {
    @apply rounded-lg border border-border bg-surface p-2;
  }

  .autocomplete__value {
    @apply text-current;
  }

  .autocomplete__clear-button {
    @apply text-muted hover:text-foreground;
  }

  .autocomplete__indicator {
    @apply text-muted;
  }

  .autocomplete__popover {
    @apply rounded-lg border border-border bg-surface p-2;
  }
}
```

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/autocomplete)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。
:::

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Autocomplete 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/autocomplete.css)）：

#### 基础类 [!toc]

- `.autocomplete` - 自动完成根容器
- `.autocomplete__trigger` - 触发自动完成的按钮
- `.autocomplete__value` - 显示的值或占位符
- `.autocomplete__clear-button` - 清除已选值的按钮
- `.autocomplete__indicator` - 下拉指示图标
- `.autocomplete__indicator-button` - 指示器的按钮点击区域与键盘触发器
- `.autocomplete__popover` - 弹出层容器
- `.autocomplete__filter` - 过滤包装器

#### 变体类 [!toc]

- `.autocomplete--primary` - 带阴影的主变体（默认）
- `.autocomplete--secondary` - 无阴影的次变体，适用于 Surface 内

#### 状态类 [!toc]

- `.autocomplete[data-invalid="true"]` - 无效状态
- `.autocomplete__trigger[data-focus-visible="true"]` - 触发器聚焦状态
- `.autocomplete__trigger[data-disabled="true"]` - 触发器禁用状态
- `.autocomplete__value[data-placeholder="true"]` - 占位符状态
- `.autocomplete__clear-button[data-empty="true"]` - 无选择时隐藏清除按钮
- `.autocomplete__indicator[data-open="true"]` - 打开时的指示器状态

### 交互状态

组件同时支持 CSS 伪类与 data 属性：

- **Hover**：触发器上的 `:hover` 或 `[data-hovered="true"]`
- **Focus**：触发器上的 `:focus-visible` 或 `[data-focus-visible="true"]`
- **Disabled**：Autocomplete 上的 `:disabled` 或 `[data-disabled="true"]`
- **Open**：指示器上的 `[data-open="true"]`

## API 参考

### Autocomplete

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `placeholder` | `string` | `'Select an item'` | 为空时显示的占位文本 |
| `selectionMode` | `"single" \| "multiple"` | `"single"` | 启用单选或多选 |
| `allowsEmptyCollection` | `boolean` | `false` | 是否允许空集合；为 true 时无选项也可使用 |
| `isOpen` | `boolean` | - | 弹出层打开状态（受控） |
| `defaultOpen` | `boolean` | - | 弹出层默认打开状态（非受控） |
| `@open-change` | `(isOpen: boolean) => void` | - | 打开状态变化时的回调 |
| `disabledKeys` | `Iterable<Key>` | - | 禁用项的 key |
| `isDisabled` | `boolean` | - | 是否禁用 |
| `value` | `Key \| Key[] \| null` | - | 当前值（受控） |
| `defaultValue` | `Key \| Key[] \| null` | - | 默认值（非受控） |
| `@change` | `(value: Key \| Key[] \| null) => void` | - | 值变化时的回调 |
| `isRequired` | `boolean` | - | 是否必填 |
| `isInvalid` | `boolean` | - | 值是否无效 |
| `fullWidth` | `boolean` | `false` | 是否占满容器宽度 |
| `variant` | `"primary" \| "secondary"` | `"primary"` | 视觉变体。`primary` 为默认带阴影样式；`secondary` 为低强调无阴影，适用于 Surface 内 |
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `ReactNode \| RenderFunction` | - | 内容或 render 函数 |
| `name` | `string` | - | 提交 HTML 表单时使用的名称 |

### Autocomplete.Trigger

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `ReactNode \| RenderFunction` | - | 触发器内容或 render 函数 |

### Autocomplete.Value

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `ReactNode \| RenderFunction` | - | 值内容或 render 函数 |

### Autocomplete.Indicator

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `ReactNode` | - | 自定义指示器内容 |

### Autocomplete.ClearButton

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `class` | `string` | - | 附加 CSS 类 |
| `@click` | `(event: MouseEvent) => void` | - | 点击按钮时的回调 |

### Autocomplete.Popover

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `placement` | `"bottom" \| "bottom left" \| "bottom right" \| "bottom start" \| "bottom end" \| "top" \| "top left" \| "top right" \| "top start" \| "top end" \| "left" \| "left top" \| "left bottom" \| "start" \| "start top" \| "start bottom" \| "right" \| "right top" \| "right bottom" \| "end" \| "end top" \| "end bottom"` | `"bottom"` | 弹出层相对触发器的位置 |
| `class` | `string` | - | 附加 CSS 类 |
| `default slot` | `ReactNode` | - | 子内容 |

### Autocomplete.Filter

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `filter` | `(text: string, input: string) => boolean` | - | 自定义过滤函数 |
| `inputValue` | `string` | - | 受控输入值 |
| `@input-change` | `(value: string) => void` | - | 输入值变化时的回调 |
| `default slot` | `ReactNode` | - | 过滤内容（SearchField 与 ListBox） |

### useFilter Hook

React Aria 的 `useFilter` hook 提供自动完成过滤函数。

```tsx
import {useFilter} from "@heroui/react";

const {contains} = useFilter({sensitivity: "base"});

<Autocomplete.Filter filter={contains}>
  <SearchField>...</SearchField>
  <ListBox>...</ListBox>
</Autocomplete.Filter>
```

**Options:**

| Option | 类型 | 默认值 | 描述 |
|--------|------|--------|------|
| `sensitivity` | `"base" \| "accent" \| "case" \| "variant"` | `"base"` | 匹配的 locale 敏感度 |

**Returns:**

| Function | 类型 | 描述 |
|----------|------|------|
| `contains` | `(string: string, substring: string) => boolean` | 判断字符串是否包含子串 |
| `startsWith` | `(string: string, substring: string) => boolean` | 判断字符串是否以子串开头 |
| `endsWith` | `(string: string, substring: string) => boolean` | 判断字符串是否以子串结尾 |

### Render Props

使用 Autocomplete.Value 的 render 函数时，提供以下值：

| Prop | 类型 | 描述 |
| --- | --- | --- |
| `defaultChildren` | `string` | 默认渲染的值。未选中时为占位内容；否则为各选中项的 `textValue`，以 `", "` 连接 |
| `isPlaceholder` | `boolean` | 是否为占位符 |
| `state` | `SelectState` | 自动完成的状态。如需获取选中的集合节点，请使用 `state.selectedItems` |
| `selectedItems` | `(T \| null)[]` | 当前选中项的值 |
| `selectedText` | `string` | 选中项的 `textValue`，以 `", "` 连接。占位时为空 |

## 无障碍

Autocomplete 组件实现带过滤的 ARIA select 模式，提供：

- 完整键盘导航支持
- 选择变化的屏幕阅读器播报
- 正确的焦点管理
- 禁用状态支持
- 带过滤的搜索功能
- HTML 表单集成

更多信息请参阅 [React Aria Select 文档](https://react-spectrum.adobe.com/react-aria/Select.html)。

`ref` 不写入此表：清除控件暴露的是组件实例，不是按钮元素。`defaultChildren` 与 `selectedText` 将各选中项的 `textValue` 以 `", "` 连接。

## Vue API 映射

Autocomplete 的触发器更接近 Select（`Trigger` / `Value` / `ClearButton` / `Indicator`）。过滤发生在弹出层内的 `Autocomplete.Filter`，通常组合已导出的 `SearchField` 与 `ListBox`。

| 官方 React | Hero UI Vue |
| --- | --- |
| `value` / `onChange` | `v-model` + `@change` |
| `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` |
| `placeholder` | 默认 `"Select an item"` |
| `Autocomplete.Filter` 的 `filter` / `inputValue` / `onInputChange` | `filter` + `v-model:input-value` + `@input-change` |
| `useFilter`（`@heroui/react`） | `useFilter`（`@hero-ui-vue/vue`，提供 `contains` / `startsWith` / `endsWith`，`sensitivity` 默认 `"base"`）。使用 `Intl.Collator({ usage: "search" })`，因此 `"base"` 与 `"accent"` 会区分开（仅 `"base"` 忽略重音）。 |
| `onClear` | `@clear` |

`Autocomplete.Trigger` 渲染为 `div`（对应官方 Group），以便 `ClearButton` 和标签移除按钮使用真正的 `button`。从 `[data-slot="autocomplete-clear-button"]` 或 `[data-slot="tag-remove-button"]` 开始的按下不会切换菜单。

关闭的 `Autocomplete.Value` 会从选项集合读取选中文案（`textValue` 或选项文本），不必先打开弹出层。这段集合渲染留在文档之外，因此页面上不会出现第二个列表框。搜索框位于弹出层内。React Aria 在隐藏模板里构建这个集合，并跳过可隐藏字段，因此关闭时的集合渲染不会挂载 `SearchField`、`TextField` 或 `Input`。它们的 `name` 和 `autoFocus` 只在弹出层打开之后生效。SSR 期间不会构建集合，文案在水合之后出现。虚拟列表只登记已挂载窗口里的选项，窗口外的选中 key 仍显示 key 本身。

`EmptyState` 是公开组件（`emptyStateVariants`，`data-slot="empty-state"`）。当前线上文档从 `@heroui/react` 导出它；样式 pin 里已经包含 `.empty-state`。

### 尚未移植

异步搜索、自定义指示器、自定义展示值、表面样式、Tailwind、`EmptyState`、虚拟化，以及用户、地点、标签和邮件展示已对齐当前 HeroUI 页面。该页面没有仍留在这份清单里的示例。

## 相关组件

<RelatedComponents component="autocomplete" />

---
title: Dropdown
description: 下拉菜单展示一组用户可选择的操作或选项
---

## 用法

<Demo name="dropdown/BasicZh" />

## 组件结构

```tsx
import { Button, Description, Dropdown, Header, Kbd, Label, Separator } from "@hero-ui-vue/vue";

export default () => (
  <Dropdown>
    <Dropdown.Trigger>
      <Button />
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu>
        <Dropdown.Item>
          <Label />
          <Description />
          <Kbd />
          <Dropdown.ItemIndicator />
        </Dropdown.Item>
        <Separator />
        <Dropdown.Section>
          <Header />
          <Dropdown.Item />
        </Dropdown.Section>
        <Dropdown.SubmenuTrigger>
          <Dropdown.Item>
            <Label />
            <Dropdown.SubmenuIndicator />
          </Dropdown.Item>
          <Dropdown.Popover>
            <Dropdown.Menu>
              <Dropdown.Item />
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown.SubmenuTrigger>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
)
```

## 示例

### 带图标

图标路径与官方 Gravity UI 字形一致。Vue 保留显式的 `Dropdown.Trigger`。官方的 `slot="keyboard"` 在这里不是 Vue 具名插槽，`Kbd` 作为菜单项的普通子节点渲染。

<Demo name="dropdown/WithIconsZh" />

### 带描述

<Demo name="dropdown/WithDescriptionsZh" />

### 含禁用项

<Demo name="dropdown/WithDisabledItemsZh" />

### 分组选项

<Demo name="dropdown/WithSectionsZh" />

### 多选

<Demo name="dropdown/MultipleZh" />

### 受控组件

<Demo name="dropdown/ControlledZh" />

### 受控展开状态

<Demo name="dropdown/ControlledOpenZh" />

### 单选

<Demo name="dropdown/SelectionZh" />

### 单选自定义指示器

`Dropdown.ItemIndicator` 的作用域插槽提供 `{ isSelected, isIndeterminate }`。`isIndeterminate` 始终为 `false`。

<Demo name="dropdown/SingleWithCustomIndicatorZh" />

### 分组级选择

`Dropdown.Section` 的 `selection-mode` 与 `v-model:selected-keys` 独立于 `Dropdown.Menu`。一个分组里的选择不会改另一个分组，菜单保持打开。

<Demo name="dropdown/WithSectionLevelSelectionZh" />

### 带快捷键

官方的 `slot="keyboard"` 是 React Aria 的集合槽，不是 Vue 插槽。把 `Kbd` 作为菜单项的普通子节点渲染。`class="ms-auto"` 把它放到行尾。

<Demo name="dropdown/WithKeyboardShortcutsZh" />

### 含子菜单

<Demo name="dropdown/SubmenuZh" />

### 自定义子菜单指示器

<Demo name="dropdown/WithCustomSubmenuIndicatorZh" />

### 自定义触发器

当触发器里不是单个 `Button` 时，触发器本身是可聚焦的盒子（`role="button"`、`tabindex="0"`），这样头像也能打开菜单。图标路径是内联的 Gravity UI 字形。

<Demo name="dropdown/CustomTriggerZh" />

### 长按触发

<Demo name="dropdown/LongPressZh" />

## 自定义样式

### Tailwind CSS

<Demo name="dropdown/CustomStylesZh" />

### 全局 CSS

可使用 `@layer components` 指令自定义 Dropdown 组件类。
[了解更多](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)。

```css
@layer components {
  .dropdown {
    @apply flex flex-col gap-1;
  }

  .dropdown__trigger {
    @apply outline-none;
  }

  .dropdown__popover {
    @apply rounded-lg border border-border bg-overlay p-2;
  }

  .dropdown__menu {
    @apply flex flex-col gap-1;
  }
}
```

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/dropdown)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。
:::

## 样式参考

HeroUI 遵循 [BEM](https://bem.info/en/methodology/) 方法论，确保组件变体与状态可复用且易于自定义。

### CSS 类

Dropdown 组件使用以下 CSS 类（[查看源码样式](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/dropdown.css)）：

#### 基础类 [!toc]
- `.dropdown` - Dropdown 根容器
- `.dropdown__trigger` - 触发 Dropdown 的按钮或元素
- `.dropdown__popover` - Popover 容器
- `.dropdown__menu` - Popover 内的菜单容器

#### 状态类 [!toc]
- `.dropdown__trigger[data-focus-visible="true"]` - 触发器聚焦状态
- `.dropdown__trigger[data-disabled="true"]` - 触发器禁用状态
- `.dropdown__trigger[data-pressed="true"]` - 触发器按下状态
- `.dropdown__popover[data-entering]` - 进入动画状态
- `.dropdown__popover[data-exiting]` - 退出动画状态
- `.dropdown__menu[data-selection-mode="single"]` - 单选模式
- `.dropdown__menu[data-selection-mode="multiple"]` - 多选模式

### 菜单组件类

Dropdown 使用 Menu、MenuItem 与 MenuSection 作为底层组件。以下类名也可用于自定义：

#### 菜单类 [!toc]
- `.menu` - 菜单容器（[menu.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/menu.css)）
  - `[data-slot="separator"]` - 菜单内的分隔线元素

#### 菜单项类 [!toc]
- `.menu-item` - 菜单项容器（[menu-item.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/menu-item.css)）
- `.menu-item__indicator` - 选中指示器（对勾或圆点）
  - `[data-slot="menu-item-indicator--checkmark"]` - 对勾指示器 SVG
  - `[data-slot="menu-item-indicator--dot"]` - 圆点指示器 SVG
- `.menu-item__indicator--submenu` - 子菜单指示器（箭头）
- `.menu-item--default` - 默认样式变体
- `.menu-item--danger` - 危险样式变体

#### 菜单项状态类 [!toc]
- `.menu-item[data-focus-visible="true"]` - 聚焦状态（键盘焦点）
- `.menu-item[data-focus="true"]` - 聚焦状态
- `.menu-item[data-pressed]` - 按下状态
- `.menu-item[data-hovered]` - 悬停状态
- `.menu-item[data-selected="true"]` - 选中状态
- `.menu-item[data-disabled]` - 禁用状态
- `.menu-item[data-has-submenu="true"]` - 带子菜单的项
- `.menu-item[data-selection-mode="single"]` - 单选模式
- `.menu-item[data-selection-mode="multiple"]` - 多选模式
- `.menu-item[aria-checked="true"]` - 已勾选（ARIA）
- `.menu-item[aria-selected="true"]` - 已选中（ARIA）

#### 菜单分区类 [!toc]
- `.menu-section` - 菜单分区容器（[menu-section.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/menu-section.css)）

### 交互状态

组件同时支持 CSS 伪类与 data 属性：

- **Hover**：触发器与菜单项上 `:hover` 或 `[data-hovered="true"]`
- **Focus**：触发器与菜单项上 `:focus-visible` 或 `[data-focus-visible="true"]`
- **Disabled**：触发器与菜单项上 `:disabled` 或 `[data-disabled="true"]`
- **Pressed**：触发器与菜单项上 `:active` 或 `[data-pressed="true"]`
- **Selected**：菜单项上 `[data-selected="true"]` 或 `[aria-selected="true"]`

## API 参考

### Dropdown

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `isOpen` | `boolean` | - | 设置菜单展开状态（受控）。 |
| `defaultOpen` | `boolean` | - | 设置菜单默认展开状态（非受控）。 |
| `@open-change` | `(isOpen: boolean) => void` | - | 展开状态变化时调用的事件处理函数。 |
| `trigger` | `"press" \| "longPress"` | `"press"` | 触发菜单的交互类型。 |
| `class` | `string` | - | 额外的 Tailwind CSS 类。 |
| `default slot` | `ReactNode` | - | Dropdown 内容。 |

### Dropdown.Trigger

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `class` | `string` | - | 额外的 Tailwind CSS 类。 |
| `default slot` | `ReactNode \| RenderFunction` | - | 触发器内容或渲染函数。 |

使用 Button 作为触发器时，同样支持所有 [Button](https://react-spectrum.adobe.com/react-aria/Button.html) props。

### Dropdown.Popover

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `placement` | `"bottom" \| "bottom left" \| "bottom right" \| "bottom start" \| "bottom end" \| "top" \| "top left" \| "top right" \| "top start" \| "top end" \| "left" \| "left top" \| "left bottom" \| "start" \| "start top" \| "start bottom" \| "right" \| "right top" \| "right bottom" \| "end" \| "end top" \| "end bottom"` | `"bottom"` | 相对于触发器的 Popover 位置。 |
| `class` | `string` | - | 额外的 Tailwind CSS 类。 |
| `default slot` | `ReactNode` | - | 子内容。 |

同样支持所有 [Popover](https://react-spectrum.adobe.com/react-aria/Popover.html) props。

### Dropdown.Menu

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `selectionMode` | `"single" \| "multiple" \| "none"` | `"none"` | 是否启用单选、多选或不启用选择。 |
| `selectedKeys` | `Iterable<Key>` | - | 当前选中的 key（受控）。 |
| `defaultSelectedKeys` | `Iterable<Key>` | - | 初始选中的 key（非受控）。 |
| `@selection-change` | `(keys: Selection) => void` | - | 选中变化时调用的事件处理函数。 |
| `disabledKeys` | `Iterable<Key>` | - | 禁用项的 key。 |
| `@action` | `(key: Key) => void` | - | 激活菜单项时调用的事件处理函数。 |
| `class` | `string` | - | 额外的 Tailwind CSS 类。 |
| `default slot` | `ReactNode` | - | 菜单内容。 |

同样支持所有 [Menu](https://react-spectrum.adobe.com/react-aria/Menu.html#menu) props。

### Dropdown.Section

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `selectionMode` | `"single" \| "multiple"` | - | 该分组内菜单项的选择模式。 |
| `selectedKeys` | `Iterable<Key>` | - | 当前选中的 key（受控）。 |
| `defaultSelectedKeys` | `Iterable<Key>` | - | 初始选中的 key（非受控）。 |
| `@selection-change` | `(keys: Selection) => void` | - | 选中变化时调用的事件处理函数。 |
| `disabledKeys` | `Iterable<Key>` | - | 禁用项的 key。 |
| `class` | `string` | - | 额外的 Tailwind CSS 类。 |
| `default slot` | `ReactNode` | - | 分组内容。 |

同样支持所有 [MenuSection](https://react-spectrum.adobe.com/react-aria/Menu.html#menusection) props。

### Dropdown.Item

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `id` | `Key` | - | 菜单项唯一标识。 |
| `textValue` | `string` | - | 用于首字母导航的文本内容。 |
| `variant` | `"default" \| "danger"` | `"default"` | 菜单项视觉变体。 |
| `class` | `string` | - | 额外的 Tailwind CSS 类。 |
| `default slot` | `ReactNode \| RenderFunction` | - | 菜单项内容或渲染函数。 |

同样支持所有 [MenuItem](https://react-spectrum.adobe.com/react-aria/Menu.html#menuitem) props。

### Dropdown.ItemIndicator

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `class` | `string` | - | 额外的 Tailwind CSS 类。 |
| `type` | `"checkmark" \| "dot"` | `"checkmark"` | 指示器类型。 |
| `default slot` | `ReactNode \| RenderFunction` | - | 自定义指示器内容或渲染函数。 |

使用渲染函数时，会传入以下值：

| Prop | 类型 | 描述 |
|------|------|------|
| `isSelected` | `boolean` | 该项是否选中。 |
| `isIndeterminate` | `boolean` | 该项是否处于不确定状态。 |

本移植传入的 `isIndeterminate` 始终为 `false`。

### Dropdown.SubmenuIndicator

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `class` | `string` | - | 额外的 Tailwind CSS 类。 |
| `default slot` | `ReactNode` | - | 自定义指示器内容。 |

### Dropdown.SubmenuTrigger

| Prop | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `class` | `string` | - | 额外的 Tailwind CSS 类。 |
| `default slot` | `ReactNode` | - | 子菜单触发器内容。 |

同样支持所有 [SubmenuTrigger](https://react-spectrum.adobe.com/react-aria/Menu.html#submenutrigger) props。

### Render Props

在 Dropdown.Item 中使用渲染函数时，会传入以下值：

| Prop | 类型 | 描述 |
|------|------|------|
| `isSelected` | `boolean` | 该项是否选中。 |
| `isFocused` | `boolean` | 该项是否聚焦。 |
| `isDisabled` | `boolean` | 该项是否禁用。 |
| `isPressed` | `boolean` | 该项是否处于按下状态。 |

## 无障碍

Dropdown 组件实现 ARIA 菜单模式，并提供：

- 完整键盘导航（方向键、Home/End、首字母导航）
- 屏幕阅读器对操作与选中变化的播报
- 合理的焦点管理
- 禁用态支持
- 长按交互支持
- 子菜单导航

更多信息见 [React Aria Menu 文档](https://react-spectrum.adobe.com/react-aria/Menu.html#menu)。

## Vue API 映射

根组件只管理打开状态。选择与动作在 `Dropdown.Menu` 上，官方 API 为 **key-based**。`selectionMode` 默认 `"none"`（动作菜单，而不是选择器）。

| 官方 React | Hero UI Vue |
| --- | --- |
| `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` |
| `trigger` | `"press" \| "longPress"`（默认 `"press"`） |
| Menu `selectedKeys` / `onSelectionChange` | `v-model:selected-keys` + `@selection-change` |
| Menu `onAction` | `@action` |
| `Dropdown.ItemIndicator` `type` | `"checkmark" \| "dot"`（默认 `"checkmark"`） |

`longPress` 为约 500ms 的简化长按，本页包含长按示例。`Dropdown.Section` 可以拥有自己的 `selectionMode` 与 `selectedKeys`，不必写到 `Dropdown.Menu` 上。不增加 Iconify 依赖，图标示例内联 Gravity UI 路径。

`Dropdown.Trigger` 保持显式。当它只包一个 `Button` 时，触发器宿主使用 `display: contents`，这样画出的控件只有按钮本身（官方用法把该按钮直接放进菜单触发器）。按钮上会带 `aria-haspopup="menu"` 与 `aria-expanded`。

### 尚未移植

自定义指示器、分组级选择、快捷键、自定义子菜单指示器、自定义触发器和 Tailwind 示例已对齐当前 HeroUI 页面。仍然不引入 Iconify，这些图标是内联的 Gravity UI 路径。

当前 HeroUI 下拉菜单页面上的示例都已移植。

官方 `Dropdown.Popover` 的 `placement` 默认为 `"bottom"`（Vue 先前默认为 `"bottom start"`）。官方 React 可以把非 Item 子节点当作隐式 Trigger；由于 Vue 默认插槽无法区分触发器与菜单内容，本移植保留显式的 `Dropdown.Trigger`，请不要省略。

`Dropdown.Menu` 在选择模式不是 `"none"` 时会输出官方的 `data-selection-mode`。菜单项也会输出 `data-selection-mode`（`@heroui/styles` 的 `.menu-item[data-selection-mode="multiple"]` 需要）以及存在子菜单时的 `data-has-submenu="true"`。

## 相关组件

<RelatedComponents component="dropdown" />

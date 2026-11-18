---
title: Dropdown
description: 下拉菜单展示一组用户可选择的操作或选项
---

## 用法

```tsx
import { Button, Dropdown } from "@hero-ui-vue/vue";
```

<Demo name="dropdown/Basic" />

## 解剖结构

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

<Demo name="dropdown/WithIcons" />

### 带描述

<Demo name="dropdown/WithDescriptions" />

### 禁用项

<Demo name="dropdown/WithDisabledItems" />

### 分组

<Demo name="dropdown/WithSections" />

### 多选

<Demo name="dropdown/Multiple" />

### 受控

<Demo name="dropdown/Controlled" />

### 受控打开

<Demo name="dropdown/ControlledOpen" />

### 选择

<Demo name="dropdown/Selection" />

### 子菜单

<Demo name="dropdown/Submenu" />

### 长按触发

<Demo name="dropdown/LongPress" />

### 单选自定义指示器

`Dropdown.ItemIndicator` 的作用域插槽提供 `{ isSelected }`。

<Demo name="dropdown/SingleWithCustomIndicator" />

### 分组级选择

`Dropdown.Section` 的 `selection-mode` 与 `v-model:selected-keys` 独立于 `Dropdown.Menu`。一个分组里的选择不会改另一个分组，菜单保持打开。

<Demo name="dropdown/WithSectionLevelSelection" />

### 带快捷键

官方的 `slot="keyboard"` 是 React Aria 的集合槽，不是 Vue 插槽。把 `Kbd` 作为菜单项的普通子节点渲染。`class="ms-auto"` 把它放到行尾。

<Demo name="dropdown/WithKeyboardShortcuts" />

### 自定义子菜单指示器

<Demo name="dropdown/WithCustomSubmenuIndicator" />

### 自定义触发器

当触发器里不是单个 `Button` 时，触发器本身是可聚焦的盒子（`role="button"`、`tabindex="0"`），这样头像也能打开菜单。图标路径是内联的 Gravity UI 字形。

<Demo name="dropdown/CustomTrigger" />

## 自定义样式

### Tailwind CSS

<Demo name="dropdown/CustomStyles" />

::: info
本页结构对照官方 [Hero UI React v3 文档](https://heroui.com/cn/docs/react/components/dropdown)（Apache License 2.0，Copyright HeroUI / heroui-inc），并按 Vue 改写。
:::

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

- [Button](/zh/vue/components/button)
- [Popover](/zh/vue/components/popover)
- [ListBox](/zh/vue/components/list-box)

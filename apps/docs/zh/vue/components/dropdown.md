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
import { Button, Dropdown, Header, Kbd, Label, Separator } from "@hero-ui-vue/vue";

export default () => (
  <Dropdown>
    <Dropdown.Trigger>
      <Button />
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu>
        <Dropdown.Item>
          <Label />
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

### 选择

<Demo name="dropdown/Selection" />

### 子菜单

<Demo name="dropdown/Submenu" />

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

`longPress` 为约 500ms 的简化长按。官方 Gravity / Iconify 图标示例已改写为文本项。Section 级独立受控的 `selectedKeys` 未做成完全独立的模型。

官方 `Dropdown.Popover` 的 `placement` 默认为 `"bottom"`（Vue 先前默认为 `"bottom start"`）。官方 React 可以把非 Item 子节点当作隐式 Trigger；由于 Vue 默认插槽无法区分触发器与菜单内容，本移植保留显式的 `Dropdown.Trigger`，请不要省略。

`Dropdown.Menu` 在选择模式不是 `"none"` 时会输出官方的 `data-selection-mode`。菜单项也会输出 `data-selection-mode`（`@heroui/styles` 的 `.menu-item[data-selection-mode="multiple"]` 需要）以及存在子菜单时的 `data-has-submenu="true"`。

## 相关组件

- [Button](/zh/vue/components/button)
- [Popover](/zh/vue/components/popover)
- [ListBox](/zh/vue/components/list-box)

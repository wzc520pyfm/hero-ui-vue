# Hero UI Vue

[![@hero-ui-vue/vue](https://img.shields.io/npm/v/@hero-ui-vue/vue)](https://www.npmjs.com/package/@hero-ui-vue/vue)
[![@hero-ui-vue/behavior](https://img.shields.io/npm/v/@hero-ui-vue/behavior)](https://www.npmjs.com/package/@hero-ui-vue/behavior)

Vue 3 + TypeScript 移植 Hero UI 的 **MVP**。样式只用官方 [`@heroui/styles`](https://www.npmjs.com/package/@heroui/styles)（BEM 类与 `buttonVariants` 等 variant 函数），行为层当前由 [Reka UI](https://reka-ui.com/) 作为**内部实现**驱动，并预留日后替换为 [`vue-aria`](https://github.com/wzc520pyfm/vue-aria) 的接口。

> 本仓库保持 **private**。不要改仓库可见性。

## 本轮范围

已实现公开组件（API 尽量靠近 [Hero UI React v3](https://heroui.com/docs/react/components/button)）：

| 组件 | 说明 |
| --- | --- |
| `Button` | `variant` / `size` / `fullWidth` / `isDisabled` / `isPending` / `isIconOnly` / `@press`，作用域插槽暴露交互状态。作为 `ButtonGroup` 的直接子级时会继承组上的 `variant` / `size` / `fullWidth` / `isDisabled`（可用按钮自身 props 覆盖，含 `:is-disabled="false"`） |
| `ButtonGroup` + `ButtonGroup.Separator` | `variant` / `size` / `orientation` / `fullWidth` / `isDisabled`；分隔线放在按钮内部 |
| `CloseButton` | `variant` / `isDisabled` / `@press`，默认关闭图标与 `aria-label="Close"` |
| `ToggleButton` | `variant` / `size` / `isIconOnly` / `fullWidth` / `isSelected` / `defaultSelected` / `@press` / `v-model:is-selected`（官方 `onChange`） |
| `ToggleButtonGroup` + `ToggleButtonGroup.Separator` | `selectionMode` / `selectedKeys` / `defaultSelectedKeys` / `disallowEmptySelection` / `orientation` / `size` / `isDetached` / `fullWidth` / `isDisabled` / `v-model:selected-keys` |
| `Chip` + `Chip.Label` | `color` / `variant` / `size`；纯文本子节点会自动包进 `Chip.Label` |
| `Card` 复合组件 | `Card.Header` / `Title` / `Description` / `Content` / `Footer`，`variant` 控制层级 |
| `Skeleton` | `animationType`: `shimmer` \| `pulse` \| `none` |
| `Badge` + `Badge.Anchor` / `Badge.Label` | `color` / `variant` / `size` / `placement`；无子节点时为圆点 |
| `Spinner` | `color` / `size`，`role="status"` |
| `Alert` 复合组件 | `status`；`Alert.Indicator` 默认使用官方状态图标 |
| `Separator` | `orientation` / `variant` / `isDecorative`；官方 `render` 映射为 `as` |
| `Surface` | `variant`，并通过 `useSurfaceContext()` 提供上下文 |
| `ScrollShadow` | `orientation` / `variant` / `size` / `offset` / `hideScrollBar` / `isEnabled` / `visibility` / `@visibility-change` |
| `Link` + `Link.Icon` | `href` / `isDisabled` / `@press`；自定义图标用插槽（官方 `asChild`/`render` 的 Vue 写法） |
| `Kbd` + `Kbd.Abbr` / `Kbd.Content` | `variant`；`Kbd.Abbr` 的 `keyValue` 使用官方符号表 |
| `Typography` + `Heading` / `Paragraph` / `Code` / `Prose` | `type` / `align` / `color` / `weight` / `truncate`；官方 `render` 映射为 `as` |
| `Avatar` + `Avatar.Image` / `Avatar.Fallback` | `size` / `color` / `variant`；`Fallback` 支持 `delayMs`。Image 默认插槽用于自定义图片元素 |
| `AvatarGroup` + `AvatarGroup.Count` | `size` / `color` / `variant` / `max` / `isGrid` / `overlap`；无显式 Count 且超出 `max` 时自动计数 |
| `Label` | `htmlFor` / `isRequired` / `isDisabled` / `isInvalid`；在字段内会继承上下文并关联 `for` |
| `Description` | 补充说明文本，字段内会登记到 `aria-describedby` |
| `ErrorMessage` | 始终渲染的底层错误文本 |
| `FieldError` | 仅在关联字段无效时显示；默认插槽可拿到 `validationErrors` |
| `Fieldset` + `Legend` / `Group` / `Actions` | 原生 `disabled` 会输出 `data-disabled="true"` 并向子孙提供禁用上下文 |
| `Form` | `validationBehavior` (`native` \| `aria`) / `validationErrors` / `@submit` / `@invalid` / `@reset` |
| `Input` | 原语单行输入；`variant` / `fullWidth`；`v-model`；在 `TextField` 内继承值与校验 |
| `TextArea` | 原语多行输入；默认 `rows=3`；`v-model` |
| `TextField` | 字段壳：`variant` / `fullWidth` / `v-model` + `@change(string)` / `isDisabled` / `isInvalid` / `isRequired` / `isReadOnly` / `validate` |
| `InputGroup` + `Input` / `TextArea` / `Prefix` / `Suffix` | 点击组会聚焦内部输入；可组合在 `TextField` 内 |
| `SearchField` + `Group` / `Input` / `SearchIcon` / `ClearButton` | `v-model` + `@change` / `@submit` / `@clear`；空值时发 `data-empty` |
| `NumberField` + `Group` / `Input` / `IncrementButton` / `DecrementButton` | `v-model` (`number \| undefined`)；`locale` + `formatOptions` 走 `Intl.NumberFormat`（未移植 I18nProvider） |
| `InputOTP` + `Group` / `Slot` / `Separator` | `maxLength` / `v-model` / `@complete`；Vue 原生实现，不依赖 React 的 `input-otp` 包 |
| `Checkbox` + `Content` / `Control` / `Indicator` | `v-model:is-selected` + `@change`；`isIndeterminate` |
| `CheckboxGroup` | 官方 `value` / `onChange` → `v-model` + `@change`（`string[]`） |
| `RadioGroup` + `Radio`（`Content` / `Control` / `Indicator`） | `v-model` + `@change`；`orientation` |
| `Switch` + `Content` / `Control` / `Thumb` / `Icon` | `v-model:is-selected` + `@change`；`size` |
| `SwitchGroup` | 官方 Switch 页记录的布局容器（`orientation`），不管理选中状态 |
| `Slider` + `Output` / `Track` / `Fill` / `Thumb` / `Steps` / `Marks` / `Mark` | `v-model` + `@change` / `@change-end`；`locale` + `formatOptions` 走 `Intl.NumberFormat`；方向读 `document.dir`（未移植 I18nProvider） |

Select、Autocomplete、Dropdown、日期时间、颜色、浮层和 Table 已有后续实现。本批表单控件的中英文档见 `/docs/vue/components/` 与 `/docs/zh/vue/components/`。

Wave 16（Input、TextField、Select、Autocomplete、Dropdown）对照的是 live [heroui.com](https://heroui.com/docs/react/components/input) 页面，样式/文档结构参考 `heroui-inc/heroui` `c4b045c36fc6fd7e052eca1142e55c96eebcadc5`（其后的 `e195c930` 只有依赖变更）。live 站点不是那个 SHA。各组件页的 “Not yet ported” 列出了还没做的官方能力和示例。

文档壳已尽量对齐官方 docs chrome，并保持 VitePress。下面这些不是本站的产品，只做了诚实的近似：

- 版本菜单显示本移植所跟踪的 HeroUI 样式 `v3.2.8`，并链到官方 React v3 / v2 文档。这里没有第二套 Vue 版本。
- Web 是当前表面。Native 不会切到一个空的 Vue Native 产品；它说明本仓库没有 Native 表面，并链到官方 HeroUI Native 文档。
- Copy prompt 复制的是面向本 Vue 移植的提示词。Ask AI 不托管 HeroUI 文档助手，只提供复制提示词，或在 ChatGPT / Claude 中打开本页。不安装 `@heroui/react-mcp`。
- GitHub 星标指向本仓库。仓库保持 private 时，公开 API 读不到星标，按钮只显示图标，不编造数字。
- Pro 卡片和搜索里的 Pro 筛选都链到官方 HeroUI Pro / React 文档，本站不提供结账、注册或邮件收集。
- 资源芯片里的 Figma、Storybook、React Aria、样式源码链到官方；Source 链到本仓库的 Vue 实现。
- 设计主题使用官方预设的 CSS 变量。鲜艳调色板是提高饱和度的近似；完整主题编辑器在 heroui.com。
- 带 props 面板的示例与官方注册了 controls 的示例一致。Usage 里单独的 import 代码块已收进预览框。

社区移植（[rysinal/hero-ui-vue](https://github.com/rysinal/hero-ui-vue)、[heroui-vue/heroui-vue](https://github.com/heroui-vue/heroui-vue)）仅作参考，不是本仓基线。

## 架构（类似 shadcn-ui）

```
apps/playground          可部署的站点（Vite）。`/` 是营销首页，`/playground` 是组件演练场
apps/docs                中英双语文档站（VitePress），部署在同一 Vercel 项目的 /docs/
packages/vue             公开组件 API（不把 Reka 类型/props 当成稳定合约）
packages/behavior        无样式行为层：composables + data-* 约定 + 可替换适配器
                         └── adapters/reka   当前实现（Reka Primitive，内部）
```

三层职责：

1. **样式层**：只使用官方 `@heroui/styles`。不要另起一套“长得像 Hero UI”的样式包。公开组件通过 `buttonVariants`、`chipVariants`、`cardVariants`、`skeletonVariants` 生成 BEM 类。
2. **公开组件 API**：贴近 Hero UI React，方便从 React 迁移，也方便以后只换行为层、不改调用方。
3. **无样式行为层**：负责指针/键盘 press、hover、focus-visible 等，并把状态映射成 Hero UI CSS 认识的 `data-*`。Reka 只出现在 `packages/behavior/src/adapters/reka`，**不是**对外稳定合约。

### 可替换行为层接口

公开组件只依赖 `@hero-ui-vue/behavior` 的稳定入口：

- `usePress` / `useHover` / `useFocusVisible` / `useSelectable` / `usePresenceState` / `useInvalid` / `usePlacement`
- `toHeroDataAttrs(state)` — 把布尔状态编译成只在为真时出现的 `data-*`
- `BehaviorElement` — 渲染宿主元素的适配器组件（当前实现用 Reka `Primitive`，调用方不要依赖 Reka 的 `asChild` / `data-state`）
- `behaviorAdapter.name`（当前为 `"reka"`）

日后接入 `vue-aria` 时，在 `packages/behavior` 增加 `adapters/vue-aria` 并实现同一套 composable 签名即可，无需改 Button / Chip / Card / Skeleton 的公开 API。本 MVP **不依赖**尚未发布的 vue-aria 包，也不等待其 PR。

## `data-*` 约定

Hero UI 官方样式同时识别伪类（`:hover`、`:active`、`:focus-visible`、`:disabled`）和 RAC 风格的数据属性。行为层在状态为真时输出值为 `"true"` 的属性（`data-slot`、`data-placement` 除外，它们是字符串）：

| 属性 | 本轮谁会发出 | 说明 |
| --- | --- | --- |
| `data-slot` | Button / Chip / Chip.Label / Card 各槽 / Skeleton | 槽名，例如 `button`、`card-title` |
| `data-pressed` | Button | 指针或空格/回车按下期间 |
| `data-hovered` | Button | 指针悬停 |
| `data-focused` | Button | 元素聚焦 |
| `data-focus-visible` | Button | 键盘（或非指针）聚焦，驱动 focus ring |
| `data-disabled` | Button（`isDisabled`） | 同时设置 `disabled` 与 `aria-disabled` |
| `data-pending` | Button（`isPending`） | 同时设置 `aria-busy`；不锁死 `disabled`，避免丢失焦点 |
| `data-selected` | `toHeroDataAttrs({ selected })`；Select / ListBox / Table 等 | 选中时为 `"true"`，仅在为真时出现 |
| `data-entering` / `data-exiting` | `usePresenceState` / overlay 动画 | 进入或退出过渡期间为 `"true"` |
| `data-placement` | `usePlacement`；Popover / Tooltip / Dropdown | 字符串值，例如 `bottom` |
| `data-invalid` | `useInvalid`；表单控件 | 校验失败时为 `"true"` |
| `data-open` | `toHeroDataAttrs({ open })`；Popover / Dialog / Dropdown 等 | 打开时为 `"true"`，仅在为真时出现 |
| `data-expanded` | `toHeroDataAttrs({ expanded })` | 展开时为 `"true"`；官方样式使用 `[data-expanded="true"]` |

不要为了“看起来齐”而在 Button 上写空的 `data-selected` / `data-placement`。官方选择器认的是存在且（多为）`="true"`。

## 本地开发

```bash
pnpm install
pnpm test
pnpm dev
```

营销首页默认 http://localhost:5173/ ，演练场 http://localhost:5173/playground 。文档站：

```bash
pnpm docs:dev
```

文档开发服务器默认 http://localhost:5173/docs/（若端口被占用会顺延）。构建 playground 与文档，并把文档拷到 `apps/playground/dist/docs`：

```bash
pnpm build
```

只构建文档：`pnpm docs:build`（输出在 `apps/docs/.vitepress/dist`）。

## 演示与文档站点

两者部署在**同一个**已有 Vercel 项目 `hero-ui-vue`（`prj_YXeaeO8NKbGYNG38nPq3pR0fAOAf`，团队 `wzc520pyfms-projects`）上，没有新开付费方案：

- 营销首页（站点根路径）：https://hero-ui-vue.vercel.app/
- Playground：https://hero-ui-vue.vercel.app/playground
- 文档（`/docs/`）：https://hero-ui-vue.vercel.app/docs/ ，英文 `/docs/vue/...`，中文 `/docs/zh/vue/...`

GitHub 仓库保持 **private**。生产域名 `hero-ui-vue.vercel.app` 当前可直接打开，不要收紧其保护。同项目的 `*.vercel.app` 预览别名启用了 Vercel Authentication，需用有权限的 Vercel 账号（wzc520pyfm）登录后访问。不要为了分享演示而把 GitHub 仓库改成 public。文档站要等本 PR 合入 `main` 后才会出现在生产域名上。

## 许可证

本仓库源码为 MIT。依赖 `@heroui/styles` 为 Apache-2.0，`reka-ui` 为 MIT。`apps/docs` 对照官方 Hero UI React 文档结构改写（Apache-2.0），详见 [NOTICE](./NOTICE)。

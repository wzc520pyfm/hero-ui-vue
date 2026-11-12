---
title: Design Principles
description: Core principles that guide Hero UI v3, rewritten for the Vue port
---

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/getting-started/design-principles) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue. Chinese source attribution: [heroui.com/cn/...](https://heroui.com/cn/docs/react/getting-started/design-principles).
:::


These official Hero UI v3 principles still apply. The Vue port follows them with Vue-native mappings (props / `v-model` / scoped slots) instead of React render props.

## Core Principles

### 1. Semantic Intent Over Visual Style

Prefer names like `isInvalid`, `isDisabled`, and `variant` over one-off visual class names. Official `@heroui/styles` classes (`button`, `button--primary`, `data-pressed`) stay the styling contract.

### 2. Accessibility as Foundation

Keyboard support, focus visibility, and ARIA come from the component, not as an afterthought. Vue uses the same official style selectors (`data-focus-visible`, `aria-*`).

### 3. Composition Over Configuration

Prefer compound parts (`Dialog.Trigger`, `DateField.Input`, `Table.Column`) over a single mega-prop component. Official React render props map to Vue scoped slots (`v-slot="{ segment }"`, `v-slot="{ date }"`).

### 4. Progressive Disclosure

Default anatomies stay small. Optional parts (year picker, `Select.ClearButton`, table virtualization) are composed when you need them.

### 5. Predictable Behavior

Controlled / uncontrolled props follow existing Hero UI Vue mappings: `v-model`, `v-model:is-open`, `@change`. Defaults match official docs where this batch has already aligned them (`hideTimeZone` is `false`, Dropdown `placement` is `"bottom"`).

### 6. Type Safety First

Public types are exported from `@hero-ui-vue/vue` (`Color`, `DateValue`, `TimeValue`, and so on).

### 7. Separation of Styles and Logic

Styles come only from official `@heroui/styles`. Behavior lives in `@hero-ui-vue/behavior` (Reka is an internal host, not the public contract). There is no React / RAC runtime.

### 8. Developer Experience Excellence

Copyable demos only import symbols already exported from `@hero-ui-vue/vue`. Internal links use `/vue/components/...`.

### 9. Complete Customization

Override official BEM classes or CSS variables as documented on [Styling](/vue/getting-started/styling) and [Theming](/vue/getting-started/theming).

### 10. Open and Extensible

This Vue port is open in structure but the repository is **private** and packages remain unpublished. Extend in-tree; do not assume a public npm install path.

## Comparison with HeroUI v2

Official v2→v3 React migration docs are out of scope for this Vue site. Use the current v3 Vue component pages, not a React v2 migration guide.

## Next Steps

- [Composition](/vue/getting-started/composition)
- [Styling](/vue/getting-started/styling)
- [Quick Start](/vue/getting-started/quick-start)

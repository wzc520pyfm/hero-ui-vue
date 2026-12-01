---
layout: home
title: Hero UI Vue
hero:
  name: Hero UI Vue
  text: 官方样式，Vue 组件
  tagline: 使用官方 @heroui/styles 的 Hero UI v3 Vue 3 移植。本仓库保持私有，不会发布到 npm。
  actions:
    - theme: brand
      text: 快速开始
      link: /zh/vue/getting-started/quick-start
    - theme: alt
      text: 组件
      link: /zh/vue/components/button
    - theme: alt
      text: 演练场
      link: https://hero-ui-vue.vercel.app/playground
features:
  - title: 只用官方样式
    details: 组件使用 @heroui/styles（BEM 与 variant 函数），不会另做一套仿制样式包。
  - title: Vue 惯用法
    details: onPress 对应 @press。复合组件与作用域插槽替代 React 的 render props。
  - title: 可替换行为层
    details: 公开组件只依赖无头行为层，日后可以用 vue-aria 替换 Reka，而不改公开 API。
---

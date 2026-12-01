---
layout: home
title: Hero UI Vue
hero:
  name: Hero UI Vue
  text: Official styles, Vue components
  tagline: A Vue 3 port of Hero UI v3 using @heroui/styles. This repository stays private and is not published to npm.
  actions:
    - theme: brand
      text: Quick Start
      link: /vue/getting-started/quick-start
    - theme: alt
      text: Components
      link: /vue/components/button
    - theme: alt
      text: Playground
      link: https://hero-ui-vue.vercel.app/playground
features:
  - title: Official styles only
    details: Components use @heroui/styles (BEM and variant functions). There is no lookalike style package.
  - title: Vue idioms
    details: onPress becomes @press. Compound components and scoped slots replace React render props.
  - title: Swappable behavior
    details: Public components talk to a headless behavior layer so vue-aria can replace Reka later without changing the public API.
---

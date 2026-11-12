---
title: Animation
description: Add smooth animations and transitions to Hero UI Vue components
---

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/getting-started/animation) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue. Chinese source attribution: [heroui.com/cn/...](https://heroui.com/cn/docs/react/getting-started/animation).
:::


Hero UI Vue uses the same official `@heroui/styles` state attributes as React, so entrance, exit, press, and hover motion can be styled with CSS or Tailwind. This port does not depend on Framer Motion (a React library).

## Built-in Animations

Components expose official data attributes for animation:

```css
/* Popover entrance/exit — already used by overlay components in this port */
.popover[data-entering] {
  @apply animate-in zoom-in-90 fade-in-0 duration-200;
}

.popover[data-exiting] {
  @apply animate-out zoom-out-95 fade-out duration-150;
}

.button:active,
.button[data-pressed="true"] {
  transform: scale(0.97);
}
```

**State attributes for styling** (boolean flags are emitted only when active, value `"true"`):

- `[data-hovered="true"]`
- `[data-pressed="true"]`
- `[data-focus-visible="true"]`
- `[data-disabled="true"]`
- `[data-open="true"]` / `[data-expanded="true"]`
- `[data-entering]` / `[data-exiting]`
- `[aria-expanded="true"]`

`toHeroDataAttrs` in `@hero-ui-vue/behavior` is the Vue helper that emits these flags.

## CSS Animations

Use Tailwind utilities or custom CSS on official class names (`button`, `alert`, `card`, `accordion__panel`, and so on):

```vue
<script setup>
import { Alert, Button, Card } from "@hero-ui-vue/vue";
</script>

<template>
  <Button class="hover:animate-pulse">Hover me</Button>
  <Alert class="animate-fade-in">Welcome message</Alert>
  <Card class="animate-fade-in">Item</Card>
</template>
```

```css
.accordion__panel {
  @apply transition-all duration-500;
}
```

## JavaScript motion libraries

Official React docs show [Framer Motion](https://www.framer.com/motion/). That library is React-specific and is **not** a dependency of `@hero-ui-vue/vue`. In Vue you can keep using official CSS/`data-*` hooks, or a Vue-oriented motion library of your own choosing. Do not wrap Hero UI Vue parts in React `motion.*` components.

## Render props

Official React animation examples that use RAC render props are omitted. Vue scoped slots already expose state such as `{ isOpen }` or `{ isPressed }` on the parts that document them.

## Accessibility

Respect `prefers-reduced-motion`. Official styles already include `motion-reduce:transition-none` in many places. Do not rely on animation alone to convey state — keep `data-*` and ARIA attributes.

## Performance Tips

Animate `transform` and `opacity` where possible. Overlay exit animations in this port already hold the element until `data-exiting` finishes.

## Next Steps

- [Styling](/vue/getting-started/styling)
- [Composition](/vue/getting-started/composition)
- [Theming](/vue/getting-started/theming)

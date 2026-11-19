---
title: Link
description: A styled anchor component for navigation with built-in icon support
---

## Usage

<Demo name="link/Basic" />


## Anatomy

```vue
<template>
  <Link href="#">
    Call to action
    <Link.Icon />
  </Link>
</template>
```

## Examples

### Icon Placement

<Demo name="link/IconPlacement" />


### Text Decoration with Tailwind CSS

Link is underlined on hover by default. Use Tailwind CSS text-decoration utilities to make the underline always visible, remove it entirely, or customize its color, style, thickness, and offset.

<Demo name="link/UnderlineAndOffset" />


**Text Decoration Line:**
- `underline` - Always visible underline
- `no-underline` - Remove underline
- default `Link` styles - Underline appears on hover

**Text Decoration Color:**
- `decoration-accent`, `decoration-muted`, etc. - Set underline color using theme colors
- `decoration-muted/50` - Use opacity modifiers for semi-transparent underlines

**Text Decoration Style:**
- `decoration-solid` - Solid line (default)
- `decoration-double` - Double line
- `decoration-dotted` - Dotted line
- `decoration-dashed` - Dashed line
- `decoration-wavy` - Wavy line

**Text Decoration Thickness:**
- `decoration-1`, `decoration-2`, `decoration-4`, etc. - Control underline thickness

**Underline Offset:**
- `underline-offset-1`, `underline-offset-2`, `underline-offset-4`, etc. - Adjust spacing between text and underline

For more details, see the Tailwind CSS documentation:
- [text-decoration-line](https://tailwindcss.com/docs/text-decoration-line)
- [text-decoration-color](https://tailwindcss.com/docs/text-decoration-color)
- [text-decoration-style](https://tailwindcss.com/docs/text-decoration-style)
- [text-decoration-thickness](https://tailwindcss.com/docs/text-decoration-thickness)
- [text-underline-offset](https://tailwindcss.com/docs/text-underline-offset)

Available BEM classes:
- Base: `link`
- Icon: `link__icon`

### Custom Icon

<Demo name="link/CustomIcon" />


### Render Function

<Demo name="link/RenderFunction" />


## Customization

### Tailwind CSS

<Demo name="link/CustomStyles" />


### Global CSS

To customize the Link component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .link {
    @apply font-semibold no-underline hover:underline;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Link component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/link.css)):

#### Base Classes
- `.link` - Base link styles
- `.link__icon` - Link icon styles

### Interactive States

The component supports both CSS pseudo-classes and data attributes for flexibility:

- **Focus**: `:focus-visible` or `[data-focus-visible="true"]`
- **Hover**: `:hover` or `[data-hovered="true"]`
- **Pressed**: `:active` or `[data-pressed="true"]`
- **Disabled**: `:disabled` or `[aria-disabled="true"]`

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/link) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `onPress` | `@press` |
| `onChange` (ToggleButton) | `v-model:is-selected` / `@change` |
| `onSelectionChange` | `v-model:selected-keys` / `@selection-change` (emits a `Set`) |
| `onVisibilityChange` | `@visibility-change` |
| `children` scoped slot | default scoped slot (`#default="{ isPending, isPressed, ... }"` ) |
| `render` | `as` when the component implements it (Button, Typography, Separator, Link). |
| Avatar.Image `asChild` | `Avatar.Image` default slot |
| `className` | `class` |
| `Kbd.Key` in the official API table | Official source and examples use `Kbd.Content`; this port implements `Kbd.Content` only. |

## API Reference

### Link

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `href` | `string` | - | Destination URL for the anchor |
| `target` | `string` | `"_self"` | Controls where to open the linked document |
| `rel` | `string` | - | Relationship between the current and linked documents |
| `download` | `boolean \| string` | - | Prompts file download instead of navigation |
| `isDisabled` | `boolean` | `false` | Disables pointer and keyboard interaction |
| `class` | `string` | - | Custom classes merged with the default styles |
| `default slot` | `slot content / scoped slot (LinkSlotState)` | - | Content rendered inside the link |
| `@press` | `(e: PressEvent) => void` | - | Fired when the link is activated |
| `autoFocus` | `boolean` | - | Whether the element should receive focus on render |
| `as` | `element or component` | `"a"` | Overrides the default rendered element. Maps the official React `render`. |

### Link.Icon

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `default slot` | `slot content` | - | Custom icon element; defaults to the built-in arrow icon when omitted |
| `class` | `string` | - | Additional CSS classes |

### Using with Routing Libraries

Pass Vue Router's `RouterLink` through `as`, and forward `to` instead of `href`. Variant classes still come from `linkVariants()`.

```vue
<script setup lang="ts">
import { Link, linkVariants } from "@hero-ui-vue/vue";
import { RouterLink } from "vue-router";

const slots = linkVariants();
</script>

<template>
  <Link :as="RouterLink" :class="slots.base()" to="/about">
    About Page
    <Link.Icon :class="slots.icon()" />
  </Link>
</template>
```

### Direct Class Application

Since HeroUI uses [BEM](https://bem.info/en/methodology/) classes, you can apply Link styles directly to a router link or a native anchor:

```vue
<script setup lang="ts">
import { Link } from "@hero-ui-vue/vue";
import { RouterLink } from "vue-router";
</script>

<template>
  <RouterLink to="/about" class="link hover:underline underline-offset-2">
    About Page
  </RouterLink>

  <a href="/about" class="link underline decoration-accent underline-offset-4">
    About Page
    <Link.Icon class="link__icon" />
  </a>
</template>
```

## Related Components

<RelatedComponents component="link" />

---
title: Drawer
description: Slide-out panel for supplementary content and actions
---

## Usage

<Demo name="drawer/Basic" />

## Anatomy

```tsx
import { Button, Drawer } from "@hero-ui-vue/vue";

export default () => (
  <Drawer>
    <Button>Open Drawer</Button>
    <Drawer.Backdrop>
      <Drawer.Content>
        <Drawer.Dialog>
          <Drawer.Handle />
          <Drawer.CloseTrigger />
          <Drawer.Header>
            <Drawer.Heading />
          </Drawer.Header>
          <Drawer.Body />
          <Drawer.Footer />
        </Drawer.Dialog>
      </Drawer.Content>
    </Drawer.Backdrop>
  </Drawer>
)
```

## Examples

### Placement

<Demo name="drawer/Placements" />

### Non-Dismissable

<Demo name="drawer/NonDismissable" />

### Scrollable Content

<Demo name="drawer/ScrollableContent" />

### Controlled State

<Demo name="drawer/Controlled" />

### With Form

<Demo name="drawer/WithForm" />

### Navigation Drawer

<Demo name="drawer/Navigation" />

### Backdrop Variants

<Demo name="drawer/BackdropVariants" />

## Customization

### Tailwind CSS

<Demo name="drawer/CustomStyles" />

### Global CSS

To customize the Drawer component classes, you can use the `@layer components` directive.

[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .drawer__backdrop {
    @apply bg-gradient-to-br from-black/50 to-black/70;
  }

  .drawer__dialog {
    @apply rounded-2xl border border-white/10 shadow-2xl;
  }

  .drawer__header {
    @apply text-center;
  }

  .drawer__close-trigger {
    @apply rounded-full bg-white/10 hover:bg-white/20;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology.

### CSS Classes

The Drawer component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/drawer.css)):

#### Base Classes

- `.drawer__trigger`, `.drawer__backdrop`, `.drawer__content`, `.drawer__dialog`
- `.drawer__header`, `.drawer__heading`, `.drawer__body`, `.drawer__footer`
- `.drawer__handle`, `.drawer__close-trigger`

#### Backdrop Variants

- `.drawer__backdrop--opaque` (default), `--blur`, `--transparent`

#### Placement Variants

- `.drawer__content--bottom` (default), `--top`, `--left`, `--right`
- `.drawer__dialog--bottom`, `--top`, `--left`, `--right`

### Interactive States

Focus, hover, pressed, `[data-entering]`, `[data-exiting]`, and `[data-placement="*"]`.

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/drawer) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` on Root or Backdrop |
| `useOverlayState` / `state` | already exported / same |
| `Drawer.Content` `placement` | same (`top` \| `bottom` \| `left` \| `right`, default `bottom`) |
| `onPress` | `@press` |
| `Button slot="close"` | same; implicit Button trigger under Root |
| `className` | `class` |

Drag-to-dismiss starts from the handle, header, or footer (not the Body), matching official thresholds. Official Gravity UI icons are replaced with docs demo icons. Anatomy and copy-pasteable samples only import symbols exported from `@hero-ui-vue/vue`.

## API Reference

### Drawer

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Trigger and backdrop |
| `state` | `UseOverlayStateReturn` | - | Shared overlay state |
| `isOpen` / `defaultOpen` | `boolean` | - / `false` | Open state (`v-model:is-open`) |

### Drawer.Backdrop

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"opaque" \| "blur" \| "transparent"` | `"opaque"` | Backdrop style |
| `isDismissable` | `boolean` | `true` | Close on backdrop click |
| `isKeyboardDismissDisabled` | `boolean` | `false` | Disable Escape to close |
| `isOpen` | `boolean` | - | Controlled open state; Backdrop may be standalone |
| `portalContainer` | `HTMLElement` | - | Custom portal container |

### Drawer.Content

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placement` | `"top" \| "bottom" \| "left" \| "right"` | `"bottom"` | Edge the drawer slides from |

Trigger, Dialog (`role="dialog"`), Header, Heading, Body, Footer, Handle, and CloseTrigger accept `class` and the default slot.

### useOverlayState Hook

Same hook as [Modal](/vue/components/modal#useoverlaystate-hook).

## Accessibility

Implements the [WAI-ARIA Dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/):

- Focus trap and scroll lock while open
- Escape closes when dismissable; Tab cycles elements
- Drag to dismiss on handle, header, and footer

## Related Components

<RelatedComponents component="drawer" />

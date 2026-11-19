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

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Drawer component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/drawer.css)):

#### Base Classes [!toc]

- `.drawer__trigger` - Trigger element that opens the drawer
- `.drawer__backdrop` - Overlay backdrop behind the drawer
- `.drawer__content` - Positioning wrapper for the drawer panel
- `.drawer__dialog` - The drawer panel itself
- `.drawer__header` - Header section for titles
- `.drawer__heading` - Main title text
- `.drawer__body` - Main scrollable content area
- `.drawer__footer` - Footer section for actions
- `.drawer__handle` - Visual drag handle indicator
- `.drawer__close-trigger` - Close button element

#### Backdrop Variants [!toc]

- `.drawer__backdrop--opaque` - Opaque colored backdrop (default)
- `.drawer__backdrop--blur` - Blurred backdrop with glass effect
- `.drawer__backdrop--transparent` - Transparent backdrop (no overlay)

#### Placement Variants [!toc]

- `.drawer__content--bottom` - Slides up from the bottom edge (default)
- `.drawer__content--top` - Slides down from the top edge
- `.drawer__content--left` - Slides in from the left edge
- `.drawer__content--right` - Slides in from the right edge

#### Dialog Variants [!toc]

- `.drawer__dialog--top` - Slides down from the top edge
- `.drawer__dialog--bottom` - Slides up from the bottom edge
- `.drawer__dialog--left` - Slides in from the left edge
- `.drawer__dialog--right` - Slides in from the right edge

### Interactive States

The component supports these interactive states:

- **Focus**: `:focus-visible` or `[data-focus-visible="true"]` - Applied to trigger and close button
- **Hover**: `:hover` or `[data-hovered="true"]` - Applied to close button on hover
- **Active**: `:active` or `[data-pressed="true"]` - Applied to trigger and close button when pressed
- **Entering**: `[data-entering]` - Applied during drawer opening animation
- **Exiting**: `[data-exiting]` - Applied during drawer closing animation
- **Placement**: `[data-placement="*"]` - Applied based on drawer position (top, bottom, left, right)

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
| `@open-change` | `(isOpen: boolean) => void` | - | Open state change handler |
| `class` | `string` | - | Backdrop CSS classes |
| `portalContainer` | `HTMLElement` | - | Custom portal container |

Also emits `update:isOpen` and `openChange`.

### Drawer.Content

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placement` | `"top" \| "bottom" \| "left" \| "right"` | `"bottom"` | Edge the drawer slides from |
| `class` | `string` | - | Content CSS classes |

### Drawer.Trigger

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Custom trigger content |
| `class` | `string` | - | CSS classes |

### Drawer.Dialog

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Dialog content |
| `class` | `string` | - | CSS classes |
| `role` | `string` | `"dialog"` | ARIA role |
| `aria-label` | `string` | - | Accessibility label |
| `aria-labelledby` | `string` | - | ID of label element |

The default slot receives `{ close }`.

### Drawer.Header

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Header content |
| `class` | `string` | - | CSS classes |

### Drawer.Heading

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Title text |
| `class` | `string` | - | CSS classes |

### Drawer.Body

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Body content |
| `class` | `string` | - | CSS classes |

### Drawer.Footer

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Footer content |
| `class` | `string` | - | CSS classes |

### Drawer.Handle

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `class` | `string` | - | CSS classes |
| `children` | slot | default bar | Custom grip. The default bar renders when the slot is omitted |

### Drawer.CloseTrigger

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Custom close button |
| `class` | `string` | - | CSS classes |

### useOverlayState Hook

Same hook as [Modal](/vue/components/modal#useoverlaystate-hook).

## Accessibility

Implements the [WAI-ARIA Dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/):

- **Focus trap**: Focus is locked within the drawer when open
- **Keyboard**: Escape closes when dismissable, and Tab cycles elements
- **Screen readers**: ARIA attributes on the dialog
- **Scroll lock**: Body scroll is disabled when open
- **Drag to dismiss**: Pointer drag on the handle, header, and footer

## Related Components

<RelatedComponents component="drawer" />

---
title: AlertDialog
description: Modal dialog for critical confirmations requiring user attention and explicit action
---

## Usage

<Demo name="alert-dialog/Default" />

## Anatomy

```tsx
import { AlertDialog, Button } from "@hero-ui-vue/vue";

export default () => (
  <AlertDialog>
    <Button>Open Alert Dialog</Button>
    <AlertDialog.Backdrop>
      <AlertDialog.Container>
        <AlertDialog.Dialog>
          <AlertDialog.CloseTrigger />
          <AlertDialog.Header>
            <AlertDialog.Icon />
            <AlertDialog.Heading />
          </AlertDialog.Header>
          <AlertDialog.Body />
          <AlertDialog.Footer />
        </AlertDialog.Dialog>
      </AlertDialog.Container>
    </AlertDialog.Backdrop>
  </AlertDialog>
)
```

## Examples

### Statuses

<Demo name="alert-dialog/Statuses" />

### Placements

<Demo name="alert-dialog/Placements" />

### Sizes

<Demo name="alert-dialog/Sizes" />

### Controlled State

<Demo name="alert-dialog/Controlled" />

### Custom Icon

<Demo name="alert-dialog/CustomIcon" />

### Custom Trigger

<Demo name="alert-dialog/CustomTrigger" />

### Backdrop Variants

<Demo name="alert-dialog/BackdropVariants" />

### Custom Backdrop

<Demo name="alert-dialog/CustomBackdrop" />

### Dismiss Behavior

<Demo name="alert-dialog/DismissBehavior" />

### Close Methods

<Demo name="alert-dialog/CloseMethods" />

### Custom Animations

<Demo name="alert-dialog/CustomAnimations" />

### Custom Portal

<Demo name="alert-dialog/CustomPortal" />

## Customization

### Tailwind CSS

<Demo name="alert-dialog/CustomStyles" />

### Global CSS

To customize the AlertDialog component classes, you can use the `@layer components` directive.

[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .alert-dialog__backdrop {
    @apply bg-gradient-to-br from-black/60 to-black/80;
  }

  .alert-dialog__dialog {
    @apply rounded-2xl border border-red-500/20 shadow-2xl;
  }

  .alert-dialog__header {
    @apply gap-4;
  }

  .alert-dialog__icon {
    @apply size-16;
  }

  .alert-dialog__close-trigger {
    @apply rounded-full bg-white/10 hover:bg-white/20;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The AlertDialog component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/alert-dialog.css)):

#### Base Classes [!toc]

- `.alert-dialog__trigger` - Trigger element that opens the alert dialog
- `.alert-dialog__backdrop` - Overlay backdrop behind the dialog
- `.alert-dialog__container` - Positioning wrapper with placement support
- `.alert-dialog__dialog` - Dialog content container
- `.alert-dialog__header` - Header section for icon and title
- `.alert-dialog__heading` - Heading text styles
- `.alert-dialog__body` - Main content area
- `.alert-dialog__footer` - Footer section for actions
- `.alert-dialog__icon` - Icon container with status colors
- `.alert-dialog__close-trigger` - Close button element

#### Backdrop Variants [!toc]

- `.alert-dialog__backdrop--opaque` - Opaque colored backdrop (default)
- `.alert-dialog__backdrop--blur` - Blurred backdrop with glass effect
- `.alert-dialog__backdrop--transparent` - Transparent backdrop (no overlay)

#### Status Variants (Icon) [!toc]

- `.alert-dialog__icon--default` - Default gray status
- `.alert-dialog__icon--accent` - Accent blue status
- `.alert-dialog__icon--success` - Success green status
- `.alert-dialog__icon--warning` - Warning orange status
- `.alert-dialog__icon--danger` - Danger red status

### Interactive States

The component supports these interactive states:

- **Focus**: `:focus-visible` or `[data-focus-visible="true"]` - Applied to trigger, dialog, and close button
- **Hover**: `:hover` or `[data-hovered="true"]` - Applied to close button on hover
- **Active**: `:active` or `[data-pressed="true"]` - Applied to close button when pressed
- **Entering**: `[data-entering]` - Applied during dialog opening animation
- **Exiting**: `[data-exiting]` - Applied during dialog closing animation
- **Placement**: `[data-placement="*"]` - Applied based on dialog position (auto, top, center, bottom)

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/alert-dialog) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` (also emits `openChange`) on Root or Backdrop |
| `useOverlayState` / `state` | already exported / same |
| `onPress` | `@press` |
| `Button slot="close"` | same; implicit Button trigger under Root |
| Dialog `children({ close })` | Dialog scoped slot `{ close }` |
| `UNSTABLE_portalContainer` | `portalContainer` |
| `AlertDialog.Icon` `status` | same, default `"danger"` |
| `className` | `class` |
| `render` | `as` plus extra DOM attributes (not ported) |

Unlike Modal, AlertDialog defaults to `isDismissable=false`, `isKeyboardDismissDisabled=true`, and `role="alertdialog"`. Official Gravity UI icons are replaced with docs demo icons. Anatomy and copy-pasteable samples only import symbols exported from `@hero-ui-vue/vue`.

## API Reference

### AlertDialog

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Trigger and container elements |
| `state` | `UseOverlayStateReturn` | - | Shared overlay state |
| `isOpen` / `defaultOpen` | `boolean` | - / `false` | Open state (`v-model:is-open`) |

### AlertDialog.Backdrop

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"opaque" \| "blur" \| "transparent"` | `"opaque"` | Backdrop style |
| `isDismissable` | `boolean` | `false` | Close on backdrop click |
| `isKeyboardDismissDisabled` | `boolean` | `true` | Disable Escape to close |
| `isOpen` | `boolean` | - | Controlled open state; Backdrop may be standalone |
| `@open-change` | `(isOpen: boolean) => void` | - | Open state change handler |
| `class` | `string` | - | Backdrop CSS classes |
| `portalContainer` | `HTMLElement` | - | Custom portal container |

Also emits `update:isOpen` and `openChange`.

### AlertDialog.Container

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placement` | `"auto" \| "center" \| "top" \| "bottom"` | `"auto"` | Dialog position on screen |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "cover"` | `"md"` | Alert Dialog size variant |
| `class` | `string` | - | Container CSS classes |

### AlertDialog.Dialog

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| default slot | `() => VNode` or scoped `{ close }` | - | Content or scoped slot with `close()` |
| `class` | `string` | - | CSS classes |
| `role` | `string` | `"alertdialog"` | ARIA role |
| `aria-label` | `string` | - | Accessibility label |
| `aria-labelledby` | `string` | - | ID of label element |
| `aria-describedby` | `string` | - | ID of description element |

### AlertDialog.Trigger

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Custom trigger content |
| `class` | `string` | - | CSS classes |

### AlertDialog.Header

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Header content (typically Icon and Heading) |
| `class` | `string` | - | CSS classes |

### AlertDialog.Heading

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Heading text |
| `class` | `string` | - | CSS classes |

### AlertDialog.Body

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Body content |
| `class` | `string` | - | CSS classes |

### AlertDialog.Footer

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Footer content (typically action buttons) |
| `class` | `string` | - | CSS classes |

### AlertDialog.Icon

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | default status icon | Custom icon element |
| `status` | `"default" \| "accent" \| "success" \| "warning" \| "danger"` | `"danger"` | Status color variant |
| `class` | `string` | - | CSS classes |

### AlertDialog.CloseTrigger

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Custom close button |
| `class` | `string` | - | CSS classes |

### useOverlayState Hook

Same hook as [Modal](/vue/components/modal#useoverlaystate-hook).

## Accessibility

Implements the [WAI-ARIA AlertDialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/):

- **Focus trap**: Focus is locked within the alert dialog
- **Keyboard**: Escape closes when enabled, and Tab cycles elements
- **Screen readers**: ARIA attributes with `role="alertdialog"`
- **Scroll lock**: Body scroll is disabled when open
- **Required action**: Defaults require an explicit user action (no backdrop or Escape dismiss)

## Related Components

<RelatedComponents component="alert-dialog" />

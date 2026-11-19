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

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology.

### CSS Classes

The AlertDialog component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/alert-dialog.css)):

#### Base Classes

- `.alert-dialog__trigger`, `.alert-dialog__backdrop`, `.alert-dialog__container`, `.alert-dialog__dialog`
- `.alert-dialog__header`, `.alert-dialog__heading`, `.alert-dialog__body`, `.alert-dialog__footer`
- `.alert-dialog__icon`, `.alert-dialog__close-trigger`

#### Backdrop Variants

- `.alert-dialog__backdrop--opaque` (default), `.alert-dialog__backdrop--blur`, `.alert-dialog__backdrop--transparent`

#### Status Variants (Icon)

- `.alert-dialog__icon--default`, `--accent`, `--success`, `--warning`, `--danger`

### Interactive States

Focus, hover, pressed, `[data-entering]`, `[data-exiting]`, and `[data-placement="*"]` match the official reference.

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
| `portalContainer` | `HTMLElement` | - | Custom portal container |

### AlertDialog.Container

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placement` | `"auto" \| "center" \| "top" \| "bottom"` | `"auto"` | Dialog position on screen |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "cover"` | `"md"` | Size variant |

### AlertDialog.Dialog

Default or scoped slot `{ close }`. Default `role` is `"alertdialog"`.

### AlertDialog.Icon

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `"default" \| "accent" \| "success" \| "warning" \| "danger"` | `"danger"` | Status color and default icon |
| `children` | slot | default status icon | Custom icon |

Header, Heading, Body, Footer, Trigger, and CloseTrigger accept `class` and the default slot.

### useOverlayState Hook

Same hook as [Modal](/vue/components/modal#useoverlaystate-hook).

## Accessibility

Implements the [WAI-ARIA AlertDialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/):

- Focus trap and scroll lock while open
- `role="alertdialog"`
- Defaults require an explicit user action (no backdrop or Escape dismiss)

## Related Components

<RelatedComponents component="alert-dialog" />

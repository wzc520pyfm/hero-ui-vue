---
title: Modal
description: Dialog overlay for focused user interactions and important content
---

## Usage

<Demo name="modal/Default" />

## Anatomy

```tsx
import { Button, Modal } from "@hero-ui-vue/vue";

export default () => (
  <Modal>
    <Button>Open Modal</Button>
    <Modal.Backdrop>
      <Modal.Container>
        <Modal.Dialog>
          <Modal.CloseTrigger />
          <Modal.Header>
            <Modal.Icon />
            <Modal.Heading />
          </Modal.Header>
          <Modal.Body />
          <Modal.Footer />
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  </Modal>
)
```

`Modal` Root renders a fragment (no wrapper DOM node), matching the official non-DOM trigger root. Backdrop may also be used standalone with `v-model:is-open`.

## Examples

### Sizes

<Demo name="modal/Sizes" />

### Placement

<Demo name="modal/Placements" />

### Scroll Behavior

<Demo name="modal/ScrollComparison" />

### Controlled State

<Demo name="modal/Controlled" />

### With Form

<Demo name="modal/WithForm" />

### Custom Trigger

<Demo name="modal/CustomTrigger" />

### Backdrop Variants

<Demo name="modal/BackdropVariants" />

### Custom Backdrop

<Demo name="modal/CustomBackdrop" />

### Dismiss Behavior

<Demo name="modal/DismissBehavior" />

### Close Methods

<Demo name="modal/CloseMethods" />

### Custom Animations

<Demo name="modal/CustomAnimations" />

### Custom Portal

<Demo name="modal/CustomPortal" />

## Customization

### Tailwind CSS

<Demo name="modal/CustomStyles" />

### Global CSS

To customize the Modal component classes, you can use the `@layer components` directive.

[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .modal__backdrop {
    @apply bg-gradient-to-br from-black/50 to-black/70;
  }

  .modal__dialog {
    @apply rounded-2xl border border-white/10 shadow-2xl;
  }

  .modal__header {
    @apply text-center;
  }

  .modal__close-trigger {
    @apply rounded-full bg-white/10 hover:bg-white/20;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Modal component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/modal.css)):

#### Base Classes [!toc]

- `.modal__trigger` - Trigger element that opens the modal
- `.modal__backdrop` - Overlay backdrop behind the modal
- `.modal__container` - Positioning wrapper with placement support
- `.modal__dialog` - Modal content container
- `.modal__header` - Header section for titles and icons
- `.modal__body` - Main content area
- `.modal__footer` - Footer section for actions
- `.modal__close-trigger` - Close button element

#### Backdrop Variants [!toc]

- `.modal__backdrop--opaque` - Opaque colored backdrop (default)
- `.modal__backdrop--blur` - Blurred backdrop with glass effect
- `.modal__backdrop--transparent` - Transparent backdrop (no overlay)

#### Scroll Variants [!toc]

- `.modal__container--scroll-outside` - Enables scrolling the entire modal
- `.modal__dialog--scroll-inside` - Constrains modal height for body scrolling
- `.modal__body--scroll-inside` - Makes only the body scrollable
- `.modal__body--scroll-outside` - Allows full-page scrolling

### Interactive States

The component supports these interactive states:

- **Focus**: `:focus-visible` or `[data-focus-visible="true"]` - Applied to trigger, dialog, and close button
- **Hover**: `:hover` or `[data-hovered="true"]` - Applied to close button on hover
- **Active**: `:active` or `[data-pressed="true"]` - Applied to close button when pressed
- **Entering**: `[data-entering]` - Applied during modal opening animation
- **Exiting**: `[data-exiting]` - Applied during modal closing animation
- **Placement**: `[data-placement="*"]` - Applied based on modal position (auto, top, center, bottom)

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/modal) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` (also emits `openChange`) on Root or Backdrop |
| `useOverlayState` | already exported from `@hero-ui-vue/vue` |
| `state` | same (`UseOverlayStateReturn`) |
| `onPress` | `@press` |
| `Button slot="close"` | same; a Button under Root but outside content is an implicit open trigger |
| Dialog `children({ close })` | Dialog scoped slot `{ close }` |
| `UNSTABLE_portalContainer` | `portalContainer` |
| `className` | `class` |
| `render` | `as` plus extra DOM attributes (the official render callback is not ported) |

Official Gravity UI icons in the React demos are replaced with docs demo icons. Anatomy and copy-pasteable samples only import symbols exported from `@hero-ui-vue/vue`.

## API Reference

### Modal

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Trigger and container elements |
| `state` | `UseOverlayStateReturn` | - | Shared overlay state from `useOverlayState()` |
| `isOpen` | `boolean` | - | Controlled open state (`v-model:is-open`) |
| `defaultOpen` | `boolean` | `false` | Initial open state |

Emits: `update:isOpen`, `open-change`, `openChange`.

### Modal.Trigger

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Custom trigger content |
| `class` | `string` | - | CSS classes |

### Modal.Backdrop

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"opaque" \| "blur" \| "transparent"` | `"opaque"` | Backdrop overlay style |
| `isDismissable` | `boolean` | `true` | Close on backdrop click |
| `isKeyboardDismissDisabled` | `boolean` | `false` | Disable Escape to close |
| `isOpen` | `boolean` | - | Controlled open state (`v-model:is-open`); Backdrop may be used standalone |
| `@open-change` | `(isOpen: boolean) => void` | - | Open state change handler |
| `portalContainer` | `HTMLElement` | - | Custom portal container (official `UNSTABLE_portalContainer`) |
| `class` | `string` | - | Backdrop CSS classes |

Also emits `update:isOpen` and `openChange`.

### Modal.Container

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placement` | `"auto" \| "center" \| "top" \| "bottom"` | `"auto"` | Dialog position on screen |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "cover" \| "full"` | `"md"` | Size variant |
| `scroll` | `"inside" \| "outside"` | `"inside"` | Scroll behavior |
| `class` | `string` | - | Container CSS classes |

### Modal.Dialog

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| default slot | `() => VNode` or scoped `{ close }` | - | Content or scoped slot with `close()` |
| `class` | `string` | - | CSS classes |
| `role` | `string` | `"dialog"` | ARIA role |
| `aria-label` | `string` | - | Accessibility label |
| `aria-labelledby` | `string` | - | ID of label element |
| `aria-describedby` | `string` | - | ID of description element |

Heading automatically associates `aria-labelledby` when present.

### Modal.Header

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Header content |
| `class` | `string` | - | CSS classes |

### Modal.Body

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Body content |
| `class` | `string` | - | CSS classes |

### Modal.Footer

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Footer content |
| `class` | `string` | - | CSS classes |

### Modal.CloseTrigger

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Custom close button |
| `class` | `string` | - | CSS classes |

### Modal.Heading

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Heading content |
| `class` | `string` | - | CSS classes |

### Modal.Icon

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Custom icon |
| `class` | `string` | - | CSS classes |

### useOverlayState Hook

```tsx
import { useOverlayState } from "@hero-ui-vue/vue";

const state = useOverlayState({
  defaultOpen: false,
  onOpenChange: (isOpen) => console.log(isOpen),
});

state.isOpen;
state.open();
state.close();
state.toggle();
state.setOpen(true);
```

## Accessibility

Implements the [WAI-ARIA Dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/):

- **Focus trap**: Focus is locked within the modal
- **Keyboard**: Escape closes (when enabled), Tab cycles elements
- **Screen readers**: Proper ARIA attributes; `role="dialog"`
- **Scroll lock**: Body scroll is disabled when open

## Related Components

<RelatedComponents component="modal" />

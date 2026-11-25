---
title: Sheet
description: Swipeable overlay with native scroll snapping, partial positions, and nested sheets
---

## Usage

<Demo name="sheet/Basic" />

## Anatomy

```tsx
import { Button, Sheet } from "@hero-ui-vue/vue";

export default () => (
  <Sheet>
    <Sheet.Trigger>
      <Button>Open sheet</Button>
    </Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content>
        <Sheet.Dialog>
          <Sheet.Handle />
          <Sheet.CloseTrigger />
          <Sheet.Header>
            <Sheet.Heading>Details</Sheet.Heading>
          </Sheet.Header>
          <Sheet.Body>Sheet content</Sheet.Body>
          <Sheet.Footer>
            <Sheet.Close>
              <Button>Done</Button>
            </Sheet.Close>
          </Sheet.Footer>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
)
```

`Sheet.Root` is an alias for `Sheet`. `Sheet.Trigger` wraps a pressable child and is placed directly inside the root. Provide a `Sheet.Heading`, `aria-label`, or `aria-labelledby` for the dialog's accessible name. Use `Sheet.Close`, `Sheet.CloseTrigger`, or a button with `slot="close"` for keyboard-accessible dismissal; the handle is decorative to assistive technology.

## Examples

### Placements

<Demo name="sheet/Placements" />

### Snap Points

<Demo name="sheet/SnapPoints" />

### Snap Points (Sequential)

<Demo name="sheet/SnapPointsSequential" />

### Snap Points (Custom Fade)

<Demo name="sheet/SnapPointsCustomFade" />

### Backdrop Variants

<Demo name="sheet/BackdropVariants" />

### Non-Dismissable

<Demo name="sheet/NonDismissable" />

### Scrollable Content

<Demo name="sheet/ScrollableContent" />

### With Form

<Demo name="sheet/WithForm" />

### Detached

<Demo name="sheet/Detached" />

### Controlled State

<Demo name="sheet/Controlled" />

### Handle Only

<Demo name="sheet/HandleOnly" />

### Nested Sheets

<Demo name="sheet/Nested" />

### Professions Picker

Combine a search field and a virtualized list inside a sheet with a 355px initial snap point. Selecting an occupation updates the value and closes the sheet.

<Demo name="sheet/ProfessionsPicker" />

## Customization

Use `class` on compound parts or override the `sheet__*` BEM classes in `@layer components`. Preserve scroll positioning rather than adding a separate translate-based entrance animation.

### Tailwind CSS

Apply Tailwind CSS utilities to individual parts with `class`.

<Demo name="sheet/CustomStyles" />

### Global CSS

Use `@layer components` to customize the Sheet BEM classes.

```css
@layer components {
  .sheet__dialog {
    @apply border border-border;
  }

  .sheet__header {
    @apply text-center;
  }

  .sheet__body {
    @apply px-6 pb-6;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to keep component styles reusable and easy to customize.

### CSS Classes

#### Base Classes [!toc]

- `.sheet__overlay` - Modal overlay container
- `.sheet__backdrop` - Backdrop behind the sheet
- `.sheet__content` - Sheet sizing and stacking wrapper
- `.sheet__dialog` - Dialog surface
- `.sheet__header` - Header section
- `.sheet__heading` - Dialog title
- `.sheet__body` - Content area that scrolls after full expansion
- `.sheet__footer` - Footer actions
- `.sheet__handle` - Draggable handle area
- `.sheet__handle-bar` - Default visual grip
- `.sheet__close-trigger` - Close button

#### Backdrop Variants [!toc]

- `.sheet__backdrop--opaque` - Dimmed backdrop (default)
- `.sheet__backdrop--blur` - Blurred backdrop
- `.sheet__backdrop--transparent` - Transparent backdrop

Only the bottom-most sheet in a nested stack dims the page. That sheet is `data-stack-index="0"`. `@heroui/styles` applies the opaque and blur backdrops only on that attribute; blur is `backdrop-blur-sm`, with no touch enter or exit exception.

#### Placement Variants [!toc]

- `.sheet__content--bottom`, `.sheet__dialog--bottom` - Bottom edge (default)
- `.sheet__content--top`, `.sheet__dialog--top` - Top edge
- `.sheet__content--left`, `.sheet__dialog--left` - Left edge
- `.sheet__content--right`, `.sheet__dialog--right` - Right edge

### Interactive States

- `[data-focus-visible="true"]` - Keyboard focus on the close button; native fallback uses `:focus-visible:not([data-focused])`
- `:hover`, `[data-hovered="true"]` - Close button hover
- `:disabled`, `[aria-disabled="true"]` - Disabled close button
- `[data-has-descendants]` - Parent sheet with an open nested sheet
- `[data-detached]` - Inset spacing and rounded corners
- `[data-snap-points]` - Sheet configured with partial snap points
- `[data-entering]`, `[data-exiting]` - Opening and closing lifecycle states on the overlay and backdrop
- `[data-closed]` - Retained closed overlay; pointer interaction is disabled

With `snapPoints`, dragging the handle with a mouse moves between those detents and then to the full sheet. A touch or pen swipe on the panel does the same. A mouse drag on the body does not move the sheet. `[data-dragging]` is set on the handle only while that handle drag is in progress, and `[data-expanded="true"]` is set on the content at the full detent. A sheet without snap points opens already revealed, so its content has `[data-expanded="true"]` immediately. `Sheet.Body` scrolls only in that state. A sheet without snap points still dismisses from the handle only after a 48px move toward its edge. A swipe on the body does not dismiss that sheet.

### Data Attributes

The rendered parts expose `data-slot`: `sheet-overlay`, `sheet-backdrop`, `sheet-content`, `sheet-dialog`, `sheet-header`, `sheet-heading`, `sheet-body`, `sheet-footer`, `sheet-handle`, `sheet-handle-bar`, and `sheet-close-trigger`. The root, trigger, and close wrappers do not add DOM elements.

`Sheet.Content` exposes `data-placement`, `data-position`, `data-detached`, `data-snap-points`, `data-has-descendants`, and `data-stack-index`. It exposes `data-expanded="true"` when the sheet is fully revealed: as soon as a sheet without snap points opens, and at the full detent of a snap sheet. The handle exposes `data-dragging` during a drag. The overlay and backdrop expose `data-position`, `data-entering`, `data-exiting`, and `data-stack-index`; the overlay also exposes `data-closed`. `data-position` is the physical edge (`bottom`, `top`, `left`, or `right`), the same value React Aria receives as `position`. Overlays that are open or still exiting are numbered from the bottom of the stack. A sheet retained with `isExiting` after the exit hold stays in the document and leaves that stack. `.sheet__overlay` carries `z-index: var(--z-index-overlay)`, the same level as other modal overlays, and stays `position: fixed`.

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/sheet) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| Root `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` on Root (not Backdrop) |
| `onClose` | `@close` |
| `snapPoints` / `isDetached` / `isDismissable` | same, on Root |
| `Sheet.Trigger` | DOM-less wrapper; wrap a pressable child such as `Button` |
| `Sheet.Close` | DOM-less wrapper that composes child `@press` with close |
| `Sheet.NestedRoot` | same; must be inside a parent Sheet |
| `onPress` | `@press` |
| `Button slot="close"` | same |
| `className` | `class` |

Numeric snap points are pixels. Strings are CSS lengths, and percentages resolve against the sheet viewport. A trailing `1` / `"1"` / `"100%"` sentinel is dropped. The sheet opens at the first snap. A mouse drag on the handle, or a touch/pen swipe on the panel while it is only partly revealed, settles on the nearest detent. A flick faster than 0.4px/ms moves one detent in that direction. A vertical wheel on a top or bottom snap sheet adds its delta to the visible size and settles on the nearest detent when the wheel pauses. Full height is implicit. The backdrop stays clear through the partial snaps and fades in past the last one.

Official Hero UI expands a snap sheet by scrolling a React Aria scrollport. Partial positions are scroll-snap stops, so a touch swipe or wheel on the body moves the sheet, while a mouse drag on the body selects text. The body stays `overflow: hidden` until the sheet is fully revealed, and `overscroll-behavior: auto` chains a swipe back to the sheet only at the body's scroll edge. The handle is the mouse path and scrolls that same scrollport. This port does not run React Aria. Touch and pen on the panel, and the wheel on a vertical snap sheet, use the same detent settle as the handle. The dialog sets `touch-action: none` only while a snap sheet is partly revealed so the browser does not treat that touch as a pan. At the full detent the body scrolls, and a touch swipe or wheel toward the edge moves the sheet only when the body cannot scroll further that way. A press that turns into a swipe does not also activate the control under the pointer. Remaining gap: there is no native scroll-snap scrollport, so there is no rubber-band overscroll padding and no view-timeline backdrop. The content box is the visible detent rather than a full-height sheet clipped by the scrollport. The backdrop still fades from the visible size. `isExiting` keeps the closed sheet mounted after the exit hold and hides it; React Aria keeps that node and scrolls it out of the scrollport.

Official Gravity UI / Iconify icons are replaced with docs demo icons. Anatomy and copy-pasteable samples only import symbols exported from `@hero-ui-vue/vue`.

The Professions Picker demo uses the exported `SearchField`, `ListBox`, `Virtualizer`, `ListLayout`, and `EmptyState`. The empty-state magnifier is the Gravity UI MIT path inlined in the docs icons, not an Iconify dependency. That example still opens at the official `355px` snap.

## API Reference

### Sheet / Sheet.Root / Sheet.NestedRoot

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` / `defaultOpen` | `boolean` | - / `false` | Open state (`v-model:is-open`) |
| `snapPoints` | `Array<number \| string>` | - | Partial snap positions; trailing full-height sentinels are dropped |
| `isDetached` | `boolean` | `false` | Inset spacing and rounded corners |
| `isDismissable` | `boolean` | `true` | Allow backdrop / Escape dismiss |
| `placement` | `"bottom" \| "top" \| "left" \| "right"` | `"bottom"` | Physical screen edge |
| `@open-change` | `(open: boolean) => void` | - | Called when a visibility change is requested |
| `onClose` / `@close` | `() => void` | - | Called when the sheet closes |
| `default slot` | `VNode` | - | Compound parts |

`Sheet.NestedRoot` must be rendered inside a parent Sheet. The parent gets `data-has-descendants` when the nested sheet is open. Nested sheets do not re-lock body scroll.

### Sheet.Trigger / Sheet.Close

DOM-less wrappers. Trigger opens the nearest sheet (including when composed with `Button` inside a parent body). Close composes the child's press handler with close.

### Sheet.Backdrop / Sheet.Content / Sheet.Dialog / parts

Backdrop `variant` is `"opaque" | "blur" | "transparent"`. `isExiting` retains the closed sheet after the exit hold until the flag is cleared. The retained overlay stays in the document with `hidden`, `inert`, and `data-closed`, leaves the stack, and does not keep the page scroll lock. Clearing `isExiting` unmounts it. Opening it again reuses the same DOM. The root `placement` prop sets `data-placement` on Content and Dialog, and `data-position` on the overlay, backdrop, and content. Dialog default `role` is `"dialog"`. Header, Heading, Body, Footer, Handle, and CloseTrigger accept `class` and the default slot. Handle renders the default bar when no children are passed. CloseTrigger `@press` runs together with close.

## Sheet and Drawer

Sheet is designed for swipeable, snapping, and nested stacks. Drawer remains available with its existing API and behavior. Adding Sheet does not migrate or deprecate Drawer. This Vue port keeps both public surfaces. Snap-point dragging follows the documented detents from the handle, from a touch or pen swipe on the panel, and from the wheel on a vertical snap sheet. Sheets without snap points still use the handle's 48px dismiss threshold rather than a scroll-snap sheet.

## Accessibility

- **Accessible name**: Label the dialog with `Sheet.Heading`, `aria-label`, or `aria-labelledby`.
- **Focus management**: Opening moves focus into the sheet and contains it within the active modal. Closing restores focus to the trigger; closing a nested sheet restores focus within its parent.
- **Keyboard**: Use `Tab` and `Shift+Tab` to move between controls. `Escape` closes the sheet when dismissal is enabled.
- **Close controls**: `Sheet.Close` and `Sheet.CloseTrigger` support keyboard activation, including when `isDismissable` is `false`.
- **Scroll locking**: Page scrolling is locked while the modal is open. Retained closed content does not keep the page locked. Nested sheets do not re-lock. `Sheet.Body` scrolls when the content has `[data-expanded="true"]`. A sheet without snap points opens in that state. A snap sheet reaches it only at the full detent; partial detents keep the body from scrolling.
- **Drag handle**: The handle is hidden from assistive technology and does not support keyboard dragging. Provide accessible close controls instead of relying solely on swipe gestures.

## Related Components

<RelatedComponents component="sheet" />

---
title: Popover
description: Displays rich content in a portal triggered by a button or any custom element
---

## Usage

<Demo name="popover/Basic" />

## Anatomy

```tsx
import { Popover } from "@hero-ui-vue/vue";

export default () => (
  <Popover>
    <Popover.Trigger />
    <Popover.Content>
      <Popover.Dialog>
        <Popover.Arrow />
        <Popover.Heading />
      </Popover.Dialog>
    </Popover.Content>
  </Popover>
)
```

## Examples

### With Arrow

<Demo name="popover/WithArrow" />

### Interactive Content

<Demo name="popover/Interactive" />

### Placement

<Demo name="popover/Placement" />

### Render Function

The official `render` callback is not ported. The demo uses `class` and extra DOM attributes instead.

<Demo name="popover/RenderFunction" />

## Customization

### Tailwind CSS

<Demo name="popover/CustomStyles" />

### Global CSS

To customize the Popover component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .popover {
    @apply rounded-xl shadow-2xl;
  }

  .popover__dialog {
    @apply p-4;
  }

  .popover__heading {
    @apply text-lg font-bold;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Popover component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/popover.css)):

#### Base Classes [!toc]

- `.popover` - Base popover container styles
- `.popover__dialog` - Dialog content wrapper
- `.popover__heading` - Heading text styles
- `.popover__trigger` - Trigger element styles

### Interactive States

The component supports animation states:

- **Entering**: `[data-entering]` - Applied during popover appearance
- **Exiting**: `[data-exiting]` - Applied during popover disappearance
- **Placement**: `[data-placement="*"]` - Applied based on popover position
- **Focus**: `:focus-visible` or `[data-focus-visible="true"]`

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/popover) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `isOpen` / `onOpenChange` | `v-model:is-open` + `@open-change` on Root or Content |
| `Popover.Content` `placement` / `offset` / `shouldFlip` | same (default placement `bottom`, offset `8`, `shouldFlip` true) |
| `onPress` | `@press` |
| implicit Button trigger | a Button under Root but outside Content opens the popover |
| `className` | `class` |
| `render` | `as` plus extra DOM attributes (the official render callback is not ported) |

Popover is non-modal: it does not lock body scroll. Escape and outside pointer dismiss it. Official Gravity UI icons are replaced with docs demo icons. Anatomy and copy-pasteable samples only import symbols exported from `@hero-ui-vue/vue`.

## API Reference

### Popover

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Trigger and content elements |
| `isOpen` | `boolean` | - | Controls popover visibility (controlled, `v-model:is-open`) |
| `defaultOpen` | `boolean` | `false` | Initial open state (uncontrolled) |
| `@open-change` | `(isOpen: boolean) => void` | - | Called when open state changes |
| `state` | `UseOverlayStateReturn` | - | Shared overlay state |

### Popover.Content

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Content to display in the popover |
| `placement` | `"top" \| "bottom" \| "left" \| "right"` (and variants) | `"bottom"` | Placement of the popover |
| `offset` | `number` | `8` | Distance from the trigger element |
| `shouldFlip` | `boolean` | `true` | Whether popover can change orientation to fit |
| `portalContainer` | `HTMLElement` | - | Custom portal container |
| `class` | `string` | - | Additional CSS classes |

`isOpen`, `defaultOpen`, and `@open-change` can also be set on Content.

### Popover.Dialog

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Dialog content |
| `class` | `string` | - | Additional CSS classes |

### Popover.Trigger

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Element that triggers the popover |
| `class` | `string` | - | Additional CSS classes |

### Popover.Arrow

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Custom arrow element |
| `class` | `string` | - | Additional CSS classes |

When no children are passed, Arrow renders the official path.

### Popover.Heading

Heading accepts `class` and the default slot.

## Related Components

<RelatedComponents component="popover" />

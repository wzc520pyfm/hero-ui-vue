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
| `children` | slot | - | Trigger and content |
| `isOpen` / `defaultOpen` | `boolean` | - / `false` | Open state (`v-model:is-open`) |
| `state` | `UseOverlayStateReturn` | - | Shared overlay state |

### Popover.Content

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placement` | `"top" \| "bottom" \| "left" \| "right"` (and variants) | `"bottom"` | Placement relative to the trigger |
| `offset` | `number` | `8` | Distance from the trigger |
| `shouldFlip` | `boolean` | `true` | Whether popover can change orientation to fit |
| `portalContainer` | `HTMLElement` | - | Custom portal container |
| `class` | `string` | - | CSS classes |

### Popover.Dialog / Popover.Trigger / Popover.Arrow / Popover.Heading

These parts accept `class` and the default slot. Arrow renders the official path when no children are passed.

## Related Components

<RelatedComponents component="popover" />

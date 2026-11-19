---
title: Disclosure
description: A disclosure is a collapsible section with a header containing a heading and a trigger button, and a panel that wraps the content.
---

## Usage

<Demo name="disclosure/Basic" />

## Anatomy

```tsx
import { Disclosure } from "@hero-ui-vue/vue";

export default () => (
  <Disclosure>
    <Disclosure.Heading>
      <Disclosure.Trigger>
        <Disclosure.Indicator />
      </Disclosure.Trigger>
    </Disclosure.Heading>
    <Disclosure.Content>
      <Disclosure.Body />
    </Disclosure.Content>
  </Disclosure>
)
```

## Examples

### Render Function

The official `render` callback is not ported. Attach extra attributes or pass `as` to change the host element.

<Demo name="disclosure/RenderFunction" />

## Customization

### Tailwind CSS

<Demo name="disclosure/CustomStyles" />

### Global CSS

To customize the Disclosure component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .disclosure {
    @apply relative;
  }

  .disclosure__trigger {
    @apply cursor-pointer;
  }

  .disclosure__indicator {
    @apply transition-transform duration-300;
  }

  .disclosure__content {
    @apply overflow-hidden transition-all;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Disclosure component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/disclosure.css)):

#### Base Classes

- `.disclosure` - Base container styles
- `.disclosure__heading` - Heading wrapper
- `.disclosure__trigger` - Trigger button styles
- `.disclosure__indicator` - Chevron indicator styles
- `.disclosure__content` - Content container with animations
- `.disclosure__body` - Body padding wrapper

### Interactive States

The component supports both CSS pseudo-classes and data attributes for flexibility:

- **Expanded**: `[data-expanded="true"]` on the indicator for rotation, and on the content
- **Focus**: `:focus-visible` or `[data-focus-visible="true"]` on trigger
- **Disabled**: `:disabled` or `[aria-disabled="true"]` on trigger
- **Hidden**: `[aria-hidden="false"]` on content for visibility

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/disclosure) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `isExpanded` / `onExpandedChange` | `v-model:is-expanded` + `@expanded-change` |
| `defaultExpanded` (RAC) | same name, uncontrolled initial state |
| `onPress` | `@press` |
| `Button slot="trigger"` inside `Disclosure.Heading` | same; `slot` is declared on `Button`. You can also put the Button in the heading `#trigger` slot |
| `children` render prop | default scoped slot (`#default="{ isExpanded, isDisabled }"` ) |
| `render` | `as` plus extra DOM attributes (the official render-function callback is not ported) |
| `className` | `class` |

Official examples that use `@gravity-ui/icons` or `@iconify/react` are rewritten with the docs demo icons. All symbols in Anatomy and copy-pasteable samples are exported from `@hero-ui-vue/vue`.

## API Reference

### Disclosure

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isExpanded` | `boolean` | `false` | Controls the expanded state (`v-model:is-expanded`) |
| `defaultExpanded` | `boolean` | `false` | Uncontrolled initial expanded state |
| `isDisabled` | `boolean` | `false` | Whether the disclosure is disabled |
| `id` | `string \| number` | - | Item key when used inside `DisclosureGroup` |
| `class` | `string` | - | Additional CSS classes |
| `as` | `string \| object` | `"div"` | Host element |
| default slot | `VNode` | - | Content to render |

Emits: `update:isExpanded`, `expanded-change`.

### Disclosure.Heading

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| object` | `"h3"` | Host element |
| `class` | `string` | - | Additional CSS classes |

### Disclosure.Trigger

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isDisabled` | `boolean` | - | Whether the trigger is disabled |
| `class` | `string` | - | Additional CSS classes |
| `@press` | `(e: PressEvent) => void` | - | Additional press handler |
| default slot | `VNode` | - | Trigger content |

### Disclosure.Content

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `class` | `string` | - | Additional CSS classes |
| `as` | `string \| object` | `"div"` | Host element |
| default slot | `VNode` | - | Content to show/hide |

### Disclosure.Body

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `class` | `string` | - | Additional CSS classes |
| `as` | `string \| object` | `"div"` | Host element |

### Disclosure.Indicator

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `class` | `string` | - | Additional CSS classes |
| default slot | `VNode` | chevron | Custom indicator icon. It receives `data-expanded` and the official rotation styles |

### Render / slot props

| Prop | Type | Description |
| --- | --- | --- |
| `isExpanded` | `boolean` | Current expanded state |
| `isDisabled` | `boolean` | Whether disclosure is disabled |

## Related Components

<RelatedComponents component="disclosure" />

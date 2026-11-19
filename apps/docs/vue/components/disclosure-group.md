---
title: DisclosureGroup
description: Container that manages multiple Disclosure items with coordinated expanded states
---

## Usage

<Demo name="disclosure-group/Basic" />

## Anatomy

```tsx
import { Disclosure, DisclosureGroup } from "@hero-ui-vue/vue";

export default () => (
  <DisclosureGroup>
    <Disclosure id="item1">
      <Disclosure.Heading>
        <Disclosure.Trigger>
          <Disclosure.Indicator />
        </Disclosure.Trigger>
      </Disclosure.Heading>
      <Disclosure.Content />
    </Disclosure>
  </DisclosureGroup>
)
```

## Examples

### Controlled

You can control which disclosures are expanded with external navigation controls using `v-model:expanded-keys` and `useDisclosureGroupNavigation`.

<Demo name="disclosure-group/Controlled" />

## Customization

### Tailwind CSS

<Demo name="disclosure-group/CustomStyles" />

### Global CSS

To customize the DisclosureGroup component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .disclosure-group {
    @apply w-full;

    /* Performance optimization */
    contain: layout style;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The DisclosureGroup component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/disclosure-group.css)):

#### Base Classes [!toc]

- `.disclosure-group` - Base container styles with layout containment

### Interactive States

The component supports both CSS pseudo-classes and data attributes for flexibility:

- **Disabled**: `:disabled` or `[aria-disabled="true"]` on entire group
- **Expanded Management**: Automatically manages `[data-expanded]` states on child Disclosure items

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/disclosure-group) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `expandedKeys` / `defaultExpandedKeys` / `onExpandedChange` | `v-model:expanded-keys` + `@expanded-change` (value is a `Set`, input also accepts `Iterable`) |
| `allowsMultipleExpanded` | same, default `false` (exclusive expansion) |
| `useDisclosureGroupNavigation` | same composable; returns computed refs plus `onPrevious` / `onNext` |
| `onPress` | `@press` |
| `className` | `class` |

## API Reference

### DisclosureGroup

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `expandedKeys` | `Set \| Iterable` | - | The currently expanded items (controlled, `v-model:expanded-keys`) |
| `defaultExpandedKeys` | `Iterable` | - | The initially expanded items (uncontrolled) |
| `allowsMultipleExpanded` | `boolean` | `false` | Whether multiple items can be expanded simultaneously |
| `isDisabled` | `boolean` | `false` | Whether all disclosures in the group are disabled |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `VNode` | - | Disclosure items to render |
| `as` | `string \| object` | `"div"` | Host element |
| `@expanded-change` | `(keys: Set) => void` | - | Handler called when expanded items change |

Official DisclosureGroup has no `render` row. `as` replaces the host element and is not an official-`render` mapping.

Emits: `update:expandedKeys`, `expanded-change` (`Set`).

### Render Props

When using the render prop pattern, these values are provided:

| Prop | Type | Description |
| --- | --- | --- |
| `expandedKeys` | `Set` | Currently expanded item keys |
| `isDisabled` | `boolean` | Whether the group is disabled |

### useDisclosureGroupNavigation

| Input | Type | Description |
| --- | --- | --- |
| `expandedKeys` | `MaybeRefOrGetter<Set>` | Currently expanded keys |
| `itemIds` | `MaybeRefOrGetter<string[]>` | Item ids in order |
| `onExpandedChange` | `(keys: Set) => void` | Called when navigation changes the set |
| `allowsMultipleExpanded` | `MaybeRefOrGetter<boolean>` | When true, next/prev adds a key instead of replacing |

| Return | Type | Description |
| --- | --- | --- |
| `currentIndex` | `ComputedRef<number>` | Index of the current item |
| `isPrevDisabled` | `ComputedRef<boolean>` | Whether previous is unavailable |
| `isNextDisabled` | `ComputedRef<boolean>` | Whether next is unavailable |
| `onPrevious` / `onNext` | `() => void` | Navigation handlers |

## Related Components

<RelatedComponents component="disclosure-group" />

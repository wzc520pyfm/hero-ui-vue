---
title: Accordion
description: A collapsible content panel for organizing information in a compact space
---

## Usage

<Demo name="accordion/Basic" />

## Anatomy

```tsx
import { Accordion } from "@hero-ui-vue/vue";

export default () => (
  <Accordion>
    <Accordion.Item>
      <Accordion.Heading>
        <Accordion.Trigger>
          <Accordion.Indicator />
        </Accordion.Trigger>
      </Accordion.Heading>
      <Accordion.Panel>
        <Accordion.Body />
      </Accordion.Panel>
    </Accordion.Item>
  </Accordion>
)
```

## Examples

### Surface

<Demo name="accordion/Surface" />

### Without Separator

<Demo name="accordion/WithoutSeparator" />

### Multiple Expanded

<Demo name="accordion/Multiple" />

### Disabled State

<Demo name="accordion/Disabled" />

### Controlled

The official controlled example also uses `useDisclosureGroupNavigation` for previous/next controls.

<Demo name="accordion/Controlled" />

### Custom Indicator

<Demo name="accordion/CustomIndicator" />

### Render Function

Official `render` maps to `as` plus fallthrough attributes such as `data-custom`. The Gravity UI icons are inlined MIT paths.

<Demo name="accordion/RenderFunction" />

### FAQ Layout

<Demo name="accordion/FAQ" />

## Customization

### Tailwind CSS

<Demo name="accordion/CustomStyles" />

### Global CSS

To customize the Accordion component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .accordion {
    @apply rounded-xl bg-gray-50;
  }

  .accordion__trigger {
    @apply font-semibold text-lg;
  }

  .accordion--surface {
    @apply shadow-lg border-2;
  }
}
```

The live page still names `.accordion--outline` in this example. The public variant is `surface`, which emits `.accordion--surface`.

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Accordion component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/accordion.css)):

#### Base Classes [!toc]

- `.accordion` - Base accordion container
- `.accordion__body` - Content body container
- `.accordion__heading` - Heading wrapper
- `.accordion__indicator` - Expand/collapse indicator icon
- `.accordion__item` - Individual accordion item
- `.accordion__panel` - Collapsible panel container
- `.accordion__trigger` - Clickable trigger button

#### Variant Classes [!toc]

- `.accordion--surface` - Surface variant with background and rounding

#### State Classes [!toc]

- `.accordion__trigger[aria-expanded="true"]` - Expanded state
- `.accordion__panel[aria-hidden="false"]` - Panel visible state
- `.accordion__item[data-hide-separator="true"]` - Hides the item separator

### Interactive States

The component supports both CSS pseudo-classes and data attributes for flexibility:

- **Hover**: `:hover` or `[data-hovered="true"]` on trigger
- **Focus**: `:focus-visible` or `[data-focus-visible="true"]` on trigger
- **Disabled**: `:disabled` or `[aria-disabled="true"]` on trigger
- **Expanded**: `[aria-expanded="true"]` on trigger

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/accordion) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `expandedKeys` / `defaultExpandedKeys` / `onExpandedChange` | `v-model:expanded-keys` + `@expanded-change` (`Set`, also accepts `Iterable`) |
| `Accordion.Item` `isExpanded` / `onExpandedChange` | `v-model:is-expanded` + `@expanded-change` |
| `allowsMultipleExpanded` | same, default `false` |
| `hideSeparator` | `hide-separator` / `hideSeparator` |
| `onPress` | `@press` |
| `useDisclosureGroupNavigation` | already exported from `@hero-ui-vue/vue` |
| `render` | `as` plus extra DOM attributes (`data-custom` and the rest fall through) |
| `className` | `class` |

Official Gravity UI icons in the React demos are replaced with docs demo icons. Anatomy and copy-pasteable samples only import symbols exported from `@hero-ui-vue/vue`.

## API Reference

### Accordion

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `allowsMultipleExpanded` | `boolean` | `false` | Whether multiple items can be expanded at once |
| `defaultExpandedKeys` | `Iterable` | - | The initial expanded keys |
| `expandedKeys` | `Iterable` | - | The controlled expanded keys (`v-model:expanded-keys`) |
| `isDisabled` | `boolean` | `false` | Whether the entire accordion is disabled |
| `variant` | `"default" \| "surface"` | `"default"` | The visual variant of the accordion |
| `hideSeparator` | `boolean` | `false` | Hide separator lines between accordion items |
| `class` | `string` | - | Additional CSS classes |

Emits: `update:expandedKeys`, `expanded-change`.

### Accordion.Item

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string \| number` | auto | Unique identifier for the item |
| `isDisabled` | `boolean` | `false` | Whether this item is disabled |
| `defaultExpanded` | `boolean` | `false` | Whether the item is initially expanded |
| `isExpanded` | `boolean` | - | Controlled expanded state (`v-model:is-expanded`) |
| `class` | `string` | - | Additional CSS classes |

### Accordion.Trigger

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `class` | `string` | - | Additional CSS classes |
| `isDisabled` | `boolean` | - | Whether the trigger is disabled |
| `@press` | `(e: PressEvent) => void` | - | Additional press handler |

### Accordion.Panel / Accordion.Body / Accordion.Indicator / Accordion.Heading

These parts accept `class` and the default slot. `Indicator` can take a custom icon child (it receives `data-expanded` and the official rotation styles).

## Related Components

<RelatedComponents component="accordion" />

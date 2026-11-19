---
title: Breadcrumbs
description: Navigation breadcrumbs showing the current page's location within a hierarchy
---

## Usage

<Demo name="breadcrumbs/Basic" />

## Anatomy

```tsx
import { Breadcrumbs } from "@hero-ui-vue/vue";

export default () => (
  <Breadcrumbs>
    <Breadcrumbs.Item href="#">Home</Breadcrumbs.Item>
    <Breadcrumbs.Item href="#">Category</Breadcrumbs.Item>
    <Breadcrumbs.Item>Current Page</Breadcrumbs.Item>
  </Breadcrumbs>
)
```

## Examples

### Navigation Levels

<Demo name="breadcrumbs/Level2" />

<Demo name="breadcrumbs/Level3" />

### Disabled State

<Demo name="breadcrumbs/Disabled" />

### Custom Separator

<Demo name="breadcrumbs/CustomSeparator" />

### Render Function

React `render={(props) => <ol {...props} data-custom="foo" />}` maps to `as` plus fallthrough attributes. The list defaults to `"ol"` and each item defaults to `"li"`.

<Demo name="breadcrumbs/RenderFunction" />

## Customization

### Tailwind CSS

<Demo name="breadcrumbs/CustomStyles" />

### Global CSS

To customize the Breadcrumbs component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .breadcrumbs {
    @apply gap-4 text-lg;
  }

  .breadcrumbs__link {
    @apply font-semibold;
  }

  .breadcrumbs__separator {
    @apply text-blue-500;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Breadcrumbs component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/breadcrumbs.css)):

#### Base Classes [!toc]

- `.breadcrumbs` - Base breadcrumbs container
- `.breadcrumbs__item` - Individual breadcrumb item wrapper
- `.breadcrumbs__link` - Breadcrumb link element
- `.breadcrumbs__separator` - Separator icon between items

#### State Classes [!toc]

- `.breadcrumbs__link[data-current="true"]` - Current page indicator (not a link)

### Interactive States

The component supports both CSS pseudo-classes and data attributes for flexibility:

- **Current**: `[data-current="true"]` on link (indicates current page)
- **Hover**: Link elements support standard hover states
- **Disabled**: `isDisabled` prop disables all links

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/breadcrumbs) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `separator` | same prop; Vue templates can also use the `#separator` slot |
| `isDisabled` | `is-disabled` / `isDisabled` |
| `render` | `as` plus fallthrough attributes such as `data-custom` (list default `"ol"`, item default `"li"`) |
| `className` | `class` |

The last `Breadcrumbs.Item` is the current page (`data-current="true"`, `aria-current="page"`). Omit `href` on that item, matching the official examples.

## API Reference

### Breadcrumbs

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `separator` | `string \| VNode` | chevron-right icon | Custom separator between breadcrumb items |
| `isDisabled` | `boolean` | `false` | Whether all breadcrumb links are disabled |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `VNode` | - | The breadcrumb items |
| `as` | `string \| object` | `"ol"` | Host element. Vue stand-in for official `render` |

The `#separator` slot is an additional Vue way to pass a custom separator.

### Breadcrumbs.Item

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | - | The URL to link to (omit for the current page) |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `VNode` | - | Item content or render function. The scoped slot receives `{ isCurrent }` |
| `as` | `string \| object` | `"li"` | Host element. Vue stand-in for official `render` |

Items compose the already-shipped [Link](/vue/components/link) component. Link itself was not restyled in this batch.

## Accessibility

- Current page indication via `aria-current="page"`
- The last breadcrumb item automatically becomes the current page indicator
- `isDisabled` is forwarded to every link

## Related Components

<RelatedComponents component="breadcrumbs" />

---
title: Pagination
description: Page navigation with composable page links, previous/next buttons, and ellipsis indicators
---

## Usage

<Demo name="pagination/Basic" />

## Anatomy

```tsx
import { Pagination } from "@hero-ui-vue/vue";

export default () => (
  <Pagination>
    <Pagination.Summary>Showing 1-10 of 100 results</Pagination.Summary>
    <Pagination.Content>
      <Pagination.Item>
        <Pagination.Previous>
          <Pagination.PreviousIcon />
          <span>Previous</span>
        </Pagination.Previous>
      </Pagination.Item>
      <Pagination.Item>
        <Pagination.Link isActive>1</Pagination.Link>
      </Pagination.Item>
      <Pagination.Item>
        <Pagination.Ellipsis />
      </Pagination.Item>
      <Pagination.Item>
        <Pagination.Link>10</Pagination.Link>
      </Pagination.Item>
      <Pagination.Item>
        <Pagination.Next>
          <span>Next</span>
          <Pagination.NextIcon />
        </Pagination.Next>
      </Pagination.Item>
    </Pagination.Content>
  </Pagination>
)
```

## Examples

### Sizes

<Demo name="pagination/Sizes" />

### Disabled

<Demo name="pagination/Disabled" />

### Simple (Previous / Next)

<Demo name="pagination/SimplePrevNext" />

### Controlled

<Demo name="pagination/Controlled" />

### With Ellipsis

<Demo name="pagination/WithEllipsis" />

### With Summary

<Demo name="pagination/WithSummary" />

### Custom Icons

You can replace the default chevron icons by passing custom children to `PreviousIcon` and `NextIcon`.

<Demo name="pagination/CustomIcons" />

## Customization

### Tailwind CSS

<Demo name="pagination/CustomStyles" />

### Global CSS

To customize the Pagination component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .pagination {
    @apply gap-8;
  }

  .pagination__link {
    @apply rounded-md;
  }

  .pagination__summary {
    @apply text-xs font-semibold;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Pagination component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/pagination.css)):

#### Base & Layout Classes

- `.pagination` - Root navigation container with flex layout
- `.pagination__summary` - Left-side info text container
- `.pagination__content` - Container for pagination items
- `.pagination__item` - Individual item wrapper
- `.pagination__link` - Page number button (ghost button style)
- `.pagination__link--nav` - Navigation button modifier (Previous/Next)
- `.pagination__ellipsis` - Ellipsis indicator

#### Size Classes

- `.pagination--sm` - Small size variant
- `.pagination--md` - Medium size variant (default)
- `.pagination--lg` - Large size variant

### Interactive States

The component supports both CSS pseudo-classes and data attributes for flexibility:

- **Active page**: `[data-active="true"]` or `[aria-current="page"]`
- **Hover**: `:hover` or `[data-hovered="true"]`
- **Focus**: `:focus-visible` or `[data-focus-visible="true"]`
- **Disabled**: `:disabled` or `[aria-disabled="true"]`
- **Pressed**: `:active` or `[data-pressed="true"]`

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/pagination) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

Official Pagination is a **composable** control: the root does not own the current page. Callers keep the page in local state and pass `isActive` / `isDisabled` / `@press`.

| Official React | Hero UI Vue |
| --- | --- |
| `onPress` | `@press` |
| `isActive` / `isDisabled` / `size` | same names |
| `className` | `class` |

There is no `v-model` on `Pagination` itself, matching the official API.

Official Iconify custom-icon examples are rewritten with docs demo icons. Anatomy and copy-pasteable samples only import symbols exported from `@hero-ui-vue/vue`.

## API Reference

### Pagination

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Size of the pagination items |
| `class` | `string` | - | Additional CSS classes |
| default slot | `VNode` | - | Pagination parts (Summary, Content) |

### Pagination.Summary

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `class` | `string` | - | Additional CSS classes |
| default slot | `VNode` | - | Summary content (e.g., "Showing 1-10 of 120") |

### Pagination.Content

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `class` | `string` | - | Additional CSS classes |
| default slot | `VNode` | - | Pagination items |

### Pagination.Item

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `class` | `string` | - | Additional CSS classes |
| default slot | `VNode` | - | Item content (Link, Previous, Next, or Ellipsis) |

### Pagination.Link

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isActive` | `boolean` | `false` | Whether this is the current page |
| `isDisabled` | `boolean` | `false` | Whether the link is disabled |
| `@press` | `(e: PressEvent) => void` | - | Press handler |
| `class` | `string` | - | Additional CSS classes |
| default slot | `VNode` | - | Page number content |

### Pagination.Previous / Pagination.Next

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isDisabled` | `boolean` | `false` | Whether the button is disabled |
| `@press` | `(e: PressEvent) => void` | - | Press handler |
| `class` | `string` | - | Additional CSS classes |
| default slot | `VNode` | - | Button content (compose with PreviousIcon/NextIcon) |

### Pagination.PreviousIcon / Pagination.NextIcon

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `class` | `string` | - | Additional CSS classes |
| default slot | `VNode` | Default chevron SVG | Custom icon to replace the default chevron |

### Pagination.Ellipsis

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `class` | `string` | - | Additional CSS classes |

## Note

Pagination buttons use `@press` instead of `@click`. The press handler normalizes pointer and keyboard activation and matches the official `onPress` contract.

## Accessibility

- Semantic `<nav>` element with `aria-label="pagination"` and `role="navigation"`
- Active page indicated via `aria-current="page"` on the current link
- Keyboard navigation via Tab key through all interactive elements
- Press events are handled across mouse, touch, and keyboard interactions
- Focus ring on keyboard navigation via `:focus-visible`
- Ellipsis marked with `aria-hidden="true"` to avoid screen reader confusion
- Disabled states properly communicated to assistive technology via `isDisabled`

## Related Components

<RelatedComponents component="pagination" />

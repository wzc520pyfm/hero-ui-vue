---
title: Tabs
description: Tabs organize content into multiple sections and allow users to navigate between them.
---

## Usage

<Demo name="tabs/Basic" />

## Anatomy

```tsx
import { Tabs } from "@hero-ui-vue/vue";

export default () => (
  <Tabs>
    <Tabs.ListContainer>
      <Tabs.List aria-label="Options">
        <Tabs.Tab>
          <Tabs.Separator />
          <Tabs.Indicator />
        </Tabs.Tab>
      </Tabs.List>
    </Tabs.ListContainer>
    <Tabs.Panel />
  </Tabs>
)
```

`Tabs.Separator` is optional. Add it inside each `Tabs.Tab` except the first to display separator lines.

## Examples

### Vertical

<Demo name="tabs/Vertical" />

### Overflow

When the tab list exceeds the available space, `Tabs.ListContainer` automatically renders scroll chevrons and fading edges so users can navigate the hidden tabs. This works the same way for both horizontal and vertical orientations.

<Demo name="tabs/Overflow" />

### Disabled Tab

<Demo name="tabs/Disabled" />

### With Separator

Add `<Tabs.Separator />` inside each `<Tabs.Tab>` (except the first) to display separator lines between tabs.

<Demo name="tabs/WithSeparator" />

### Secondary Variant

<Demo name="tabs/Secondary" />

### Secondary Variant Vertical

<Demo name="tabs/SecondaryVertical" />

### Alignment

Tab content is centered by default. Use `align` to align it to the `start` or `end` instead, which is especially useful for vertical, sidebar-style navigation. Individual tabs can still be overridden with `class` on `Tabs.Tab`.

<Demo name="tabs/VerticalAlignment" />

### Render Function

The official example uses Next.js `Link` through a `render` callback. That integration is deferred. The Vue demo keeps the same composition and uses `href` on `Tabs.Tab` instead. Extra DOM attributes (such as `data-custom`) can be set directly on the root.

<Demo name="tabs/RenderFunction" />

## Customization

### Tailwind CSS

<Demo name="tabs/CustomStyles" />

### Global CSS

To customize the Tabs component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .tabs__list {
    @apply rounded-xl border border-border bg-surface p-1;
  }

  .tabs__tab {
    @apply rounded-lg font-medium;
  }

  .tabs__indicator {
    @apply rounded-lg bg-foreground shadow-sm;
  }

  .tabs--secondary > .tabs__list-container > .tabs__list {
    @apply border-b border-border bg-transparent p-0;
  }

  .tabs--secondary > .tabs__list-container .tabs__indicator {
    @apply rounded-none bg-accent;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Tabs component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/tabs.css)):

#### Base Classes [!toc]

- `.tabs` - Base tabs container
- `.tabs__list-container` - Tab list container wrapper
- `.tabs__list-container__scroller` - Scrollable wrapper around the tab list (handles overflow and fading edges)
- `.tabs__list-container__scroll-prev` - Scroll chevron button for the previous (left / up) direction
- `.tabs__list-container__scroll-next` - Scroll chevron button for the next (right / down) direction
- `.tabs__list` - Tab list container
- `.tabs__tab` - Individual tab button
- `.tabs__separator` - Separator between tabs
- `.tabs__panel` - Tab panel content
- `.tabs__indicator` - Tab indicator

#### Orientation Attributes [!toc]

- `.tabs[data-orientation="horizontal"]` - Horizontal tab layout (default)
- `.tabs[data-orientation="vertical"]` - Vertical tab layout

#### Variant Classes [!toc]

- `.tabs--secondary` - Secondary variant with underline indicator

#### Alignment Classes [!toc]

- `.tabs--align-start` - Aligns tab content to the start
- `.tabs--align-end` - Aligns tab content to the end

### Interactive States

The component supports both CSS pseudo-classes and data attributes:

- **Selected**: `[aria-selected="true"]` or `[data-selected="true"]`
- **Hover**: `:hover` or `[data-hovered="true"]`
- **Focus**: `:focus-visible` or `[data-focus-visible="true"]`
- **Disabled**: `[aria-disabled="true"]`

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/tabs) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `selectedKey` / `defaultSelectedKey` / `onSelectionChange` | `v-model:selected-key` + `@selection-change` |
| `variant` / `orientation` / `align` | same names |
| `onPress` | `@press` |
| `render` | `as` on `Tabs` (default `"div"`), `Tabs.Tab` (default `"button"`, or `"a"` when `href` is set), and `Tabs.Panel` (default `"div"`). `Tabs.List` does not declare `as`. The Next.js `Link` render example is deferred; this port does not depend on Next.js |
| `className` | `class` |

## API Reference

### Tabs

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"primary" \| "secondary"` | `"primary"` | Visual style variant. Primary uses a filled indicator, secondary uses an underline indicator |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Tab layout orientation |
| `align` | `"start" \| "center" \| "end"` | `"center"` | Alignment of the content inside each tab |
| `selectedKey` | `string \| number` | - | Controlled selected tab key (`v-model:selected-key`) |
| `defaultSelectedKey` | `string \| number` | first enabled tab | Default selected tab key |
| `class` | `string` | - | Additional CSS classes |
| `as` | `string \| object` | `"div"` | Host element. Vue stand-in for official `render` |

Emits: `update:selectedKey`, `selection-change`.

### Tabs.List

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-label` | `string` | - | Accessibility label for the tab list |
| `class` | `string` | - | Additional CSS classes |

### Tabs.Tab

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string \| number` | required | Unique tab identifier, must match the panel `id` |
| `isDisabled` | `boolean` | `false` | Whether the tab is disabled |
| `href` | `string` | - | When set, the tab is rendered as an anchor |
| `class` | `string` | - | Additional CSS classes |
| `as` | `string \| object` | `"button"` | Host element. Defaults to `"a"` when `href` is set. Vue stand-in for official `render` |

### Tabs.Separator

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `class` | `string` | - | Additional CSS classes |

### Tabs.Panel

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string \| number` | - | Panel identifier matching the tab id |
| `class` | `string` | - | Additional CSS classes |
| `default slot` | `VNode` | - | Panel content |
| `as` | `string \| object` | `"div"` | Host element. Vue stand-in for official `render` |

### Tabs.Indicator / Tabs.ListContainer

`Indicator` accepts `class`. `ListContainer` enables overflow scrolling (ScrollShadow + chevrons); without it, `Tabs.List` is a plain tab list. Official `Tabs.List` `render` stays omitted: `Tabs.List` does not declare `as`.

Keyboard: Left/Right (or Up/Down when vertical), Home, and End move selection and skip disabled tabs.

## Related Components

<RelatedComponents component="tabs" />

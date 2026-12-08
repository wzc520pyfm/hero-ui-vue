---
title: Kbd
description: Display keyboard shortcuts and key combinations
---

## Usage

<Demo name="kbd/Basic" />


## Anatomy

```tsx
import { Kbd } from "@hero-ui-vue/vue";

export default () => (
  <Kbd>
    <Kbd.Abbr title="Command">⌘</Kbd.Abbr>
    <Kbd.Content>K</Kbd.Content>
  </Kbd>
);
```

## Examples

### Variants

<Demo name="kbd/Variants" />


### Navigation Keys

<Demo name="kbd/Navigation" />


### Inline Usage

<Demo name="kbd/Inline" />


### Instructional Text

<Demo name="kbd/Instructional" />


### Special Keys

<Demo name="kbd/Special" />


## Customization

### Tailwind CSS

<Demo name="kbd/CustomStyles" />


### Global CSS

To customize the Kbd component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .kbd {
    @apply bg-gray-100 dark:bg-gray-800 border-gray-300;
  }

  .kbd__abbr {
    @apply font-bold;
  }

  .kbd__content {
    @apply text-sm;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Kbd component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/kbd.css)):

#### Base Classes [!toc]

- `.kbd` - Base keyboard key styles with background, border, and spacing
- `.kbd__abbr` - Abbreviation element for modifier keys
- `.kbd__content` - Content wrapper for key text

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/kbd) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `onPress` | `@press` |
| `onChange` (ToggleButton) | `v-model:is-selected` / `@change` |
| `onSelectionChange` | `v-model:selected-keys` / `@selection-change` (emits a `Set`) |
| `onVisibilityChange` | `@visibility-change` |
| `children` scoped slot | default scoped slot (`#default="{ isPending, isPressed, ... }"` ) |
| `render` | `as` when the component implements it (Button, Typography, Separator, Link). |
| Avatar.Image `asChild` | `Avatar.Image` default slot |
| `className` | `class` |
| `Kbd.Key` in the official API table | Official source and examples use `Kbd.Content`; this port implements `Kbd.Content` only. |

## API Reference

### Kbd

| Prop        | Type              | Default | Description            |
| ----------- | ----------------- | ------- | ---------------------- |
| `children`  | `slot content` | -       | Content of the key     |
| `variant`   | `"default" | "light"` | `default`       | Variant of the keyboard key |
| `class` | `string`          | -       | Custom CSS classes     |

### Kbd.Abbr

| Prop        | Type     | Default | Description                                                                                                                               |
| ----------- | -------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `title`     | `string` | -       | Title attribute for accessibility (e.g., "Command" for ⌘)                                                                               |
| `children`  | `slot content` | -       | The symbol or text to display (e.g., ⌘, ⌥, ⇧)                                                                                          |
| `class` | `string` | -       | Custom CSS classes                                                                                                                       |

### Kbd.Content

This port implements `Kbd.Content` only (official source and examples also use `Content`). There is no `Kbd.Key` export.

| Prop        | Type              | Default | Description                        |
| ----------- | ----------------- | ------- | ---------------------------------- |
| `children`  | `slot content` | -       | Text content of the key            |
| `class` | `string`          | -       | Custom CSS classes                 |

### Kbd.Content Type

Available key values for the `keyValue` prop:

| Modifier Keys | Special Keys | Navigation Keys | Function Keys |
| ------------- | ------------ | --------------- | ------------- |
| `command`     | `enter`      | `up`            | `fn`          |
| `shift`       | `delete`     | `down`          |               |
| `ctrl`        | `escape`     | `left`          |               |
| `option`      | `tab`        | `right`         |               |
| `alt`         | `space`      | `pageup`        |               |
| `win`         | `capslock`   | `pagedown`      |               |
|               | `help`       | `home`          |               |
|               |              | `end`           |               |

## Related Components

<RelatedComponents component="kbd" />

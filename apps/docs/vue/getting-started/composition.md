---
title: Composition
description: Build flexible UI with component composition patterns
---

::: info
Adapted from the official [Hero UI React v3 getting started guides](https://heroui.com/docs/react/getting-started/quick-start) (Apache License 2.0, Copyright HeroUI / heroui-inc) and rewritten for Vue.
:::

::: tip
Compound components in this port use Vue components such as `Card.Header` and default / scoped slots rather than React `cloneElement` or render props.
:::


HeroUI uses composition patterns to create flexible, customizable components. Change the rendered element, compose components together, and maintain full control over markup.

## Framework-Agnostic Styles

HeroUI's variant functions are available in the `@heroui/styles` package, which can be used independently of React. This enables Vue, Svelte, and other frameworks to use HeroUI's design system:

```vue
// Import directly from @heroui/styles (framework-agnostic)

// Or import from @hero-ui-vue/vue (re-exports the same functions)
```

In Vue, prefer importing variant functions from `@hero-ui-vue/vue`. `@heroui/styles` remains the underlying style package.

## Polymorphic Styling

Apply HeroUI styles to any element using variant functions or BEM classes. Extend component styles to framework components, native HTML elements, or custom components with full type safety.

**Example: Styling a Link as a Button**

You can use `buttonVariants` to style a Link component with button styles:

```vue
<script setup lang="ts">
import { Link, buttonVariants } from "@hero-ui-vue/vue";
import { RouterLink } from "vue-router";
</script>

<template>
  <!-- Style a Vue Router RouterLink as a primary button -->
  <Link :as="RouterLink" :class="buttonVariants({ variant: 'primary' })" to="/about">
    About
  </Link>

  <!-- Style a native anchor as a secondary button with a custom size -->
  <a :class="buttonVariants({ variant: 'secondary', size: 'lg' })" href="https://example.com">
    External Link
  </a>
</template>
```

**Using BEM classes directly:**

```vue

// Apply button styles directly using BEM classes
<Link class="button button--primary" href="/about">
  About
</Link>
```

**Working with Compound Components**

When using a custom root element instead of HeroUI's Root component, child components cannot access context slots. You can manually pass `class` to child components using variant functions or BEM classes:

```vue
<script setup lang="ts">
import { Link, linkVariants } from "@hero-ui-vue/vue";
import { RouterLink } from "vue-router";

const slots = linkVariants();
</script>

<template>
  <RouterLink :class="slots.base()" to="/about">
    About Page
    <Link.Icon :class="slots.icon()" />
  </RouterLink>

  <RouterLink class="link" to="/about">
    About Page
    <Link.Icon class="link__icon" />
  </RouterLink>
</template>
```

This approach works because HeroUI's variant functions and BEM classes can be applied to any element, giving you complete flexibility to style framework components, native elements, or custom components with HeroUI's design system.

## Direct Class Application

The simplest way to style links or other elements is to apply HeroUI's [BEM](https://bem.info/en/methodology/) classes directly. This approach is straightforward and works with any framework or vanilla HTML.

**With Vue Router's `RouterLink`:**
```vue
<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<template>
  <RouterLink class="button button--tertiary" to="/">
    Return Home
  </RouterLink>
</template>
```

**With native anchor:**
```vue
<a class="button button--primary" href="/dashboard">
  Go to Dashboard
</a>
```

**Available button classes:**
- `.button` — Base button styles
- `.button--primary`, `.button--secondary`, `.button--tertiary`, `.button--danger`, `.button--ghost` — Variants
- `.button--sm`, `.button--md`, `.button--lg` — Sizes
- `.button--icon-only` — Icon-only button

This approach works because HeroUI uses [BEM](https://bem.info/en/methodology/) classes that can be applied to any element. It's perfect when you don't need the component's interactive features (like `onPress` handlers) and just want the visual styling.

## Using Variant Functions

For more control and type safety, use variant functions to apply HeroUI styles to framework-specific components or custom elements. Variant functions are re-exported from `@hero-ui-vue/vue` for Vue consumers.

**With Vue Router's `RouterLink`:**

```vue
<script setup lang="ts">
import { Link, linkVariants } from "@hero-ui-vue/vue";
import { RouterLink } from "vue-router";

const slots = linkVariants();
</script>

<template>
  <RouterLink :class="slots.base()" to="/about">
    About Page
    <Link.Icon :class="slots.icon()" />
  </RouterLink>
</template>
```

**With Button styles:**

```vue
<script setup lang="ts">
import { Link, buttonVariants } from "@hero-ui-vue/vue";
</script>

<template>
  <Link :class="buttonVariants({ variant: 'primary', size: 'md' })" href="/dashboard">
    Dashboard
  </Link>
</template>
```

**Available variant functions:** Each Vue component exports its variant function (for example `buttonVariants`, `chipVariants`, `linkVariants`) from `@hero-ui-vue/vue`. Use them to apply HeroUI's design system to any element while maintaining type safety.

## Compound Components

HeroUI components are built as compound components—they export multiple parts that work together. Use them in three flexible ways:

**Option 1: Compound pattern (recommended)** — Use the main component directly without `.Root` suffix:

```vue

<Alert>
  <Alert.Icon />
  <Alert.Content>
    <Alert.Title>Success</Alert.Title>
    <Alert.Description>Your changes have been saved.</Alert.Description>
  </Alert.Content>
  <Alert.Close />
</Alert>
```

**Option 2: Compound pattern with .Root** — Use the `.Root` suffix if you prefer explicit naming:

```vue

<Alert.Root>
  <Alert.Icon />
  <Alert.Content>
    <Alert.Title>Success</Alert.Title>
    <Alert.Description>Your changes have been saved.</Alert.Description>
  </Alert.Content>
  <Alert.Close />
</Alert.Root>
```

**Option 3: Named exports** — Import each part separately:

```vue
  AlertRoot,
  AlertIcon,
  AlertContent,
  AlertTitle,
  AlertDescription,
  AlertClose
} from '@hero-ui-vue/vue';

<AlertRoot>
  <AlertIcon />
  <AlertContent>
    <AlertTitle>Success</AlertTitle>
    <AlertDescription>Your changes have been saved.</AlertDescription>
  </AlertContent>
  <AlertClose />
</AlertRoot>
```

**Mixed syntax:** Mix compound and named exports in the same component:

```vue

<Alert>
  <Alert.Icon />
  <Alert.Content>
    <AlertTitle>Success</AlertTitle>
    <AlertDescription>Your changes have been saved.</AlertDescription>
  </Alert.Content>
  <Alert.Close />
</Alert>
```

**Simple components:** Simple components like `Button` work the same way—no `.Root` needed:

```vue

// Recommended - no .Root needed
<Button>Click me</Button>

// Or with .Root
<Button.Root>Click me</Button.Root>

// Or named export
<ButtonRoot>Click me</ButtonRoot>
```

**Benefits:** All three patterns provide flexibility, customization, control, and consistency. Choose the pattern that fits your codebase.

## Mixing Variant Functions

You can combine variant functions from different components to create unique styles:

```vue
<script setup lang="ts">
import { Link, buttonVariants } from "@hero-ui-vue/vue";

const buttonStyles = buttonVariants({ variant: "tertiary", size: "md" });
</script>

<template>
  <Link :class="buttonStyles" href="https://heroui.com">
    HeroUI
  </Link>
</template>
```

## Custom Components

Create your own components by composing HeroUI primitives:

```vue
<script setup lang="ts">
import { Button, Tooltip, buttonVariants } from "@hero-ui-vue/vue";

defineProps<{
  href: string;
  variant?: string;
  label: string;
}>();
</script>

<template>
  <a :href="href" :class="buttonVariants({ variant })">
    <slot />
  </a>

  <Tooltip>
    <Tooltip.Trigger>
      <Button is-icon-only :aria-label="label">
        <slot name="icon" />
      </Button>
    </Tooltip.Trigger>
    <Tooltip.Content>{{ label }}</Tooltip.Content>
  </Tooltip>
</template>
```

## Custom Variants

Create custom variants by extending the component's variant function:

```vue
<script setup lang="ts">
import type { VariantProps } from "tailwind-variants";
import { Button, buttonVariants, tv } from "@hero-ui-vue/vue";

const myButtonVariants = tv({
  extend: buttonVariants,
  base: "text-md text-shadow-lg font-semibold shadow-md data-[pending=true]:opacity-40",
  variants: {
    radius: {
      lg: "rounded-lg",
      md: "rounded-md",
      sm: "rounded-sm",
      full: "rounded-full",
    },
    size: {
      sm: "h-10 px-4",
      md: "h-11 px-6",
      lg: "h-12 px-8",
      xl: "h-13 px-10",
    },
    variant: {
      primary: "text-white dark:bg-white/10 dark:text-white dark:hover:bg-white/15",
    },
  },
  defaultVariants: {
    radius: "full",
    variant: "primary",
  },
});

type MyButtonVariants = VariantProps<typeof myButtonVariants>;
</script>

<template>
  <Button :class="myButtonVariants({ radius: 'full', variant: 'primary' })">
    Custom Button
  </Button>
</template>
```

**Type references:** When working with component types, use named type imports or object-style syntax.

**Recommended — Named type imports:**
```vue

type MyButtonProps = ButtonRootProps;
type MyAvatarProps = AvatarRootProps;
```

**Alternative — Object-style syntax:**
```vue

type MyButtonProps = Button["RootProps"];
type MyAvatarProps = Avatar["RootProps"];
```

**Note:** The namespace syntax `Button.RootProps` is no longer supported. Use `Button["RootProps"]` or named imports instead.

## Custom Element

Use the `as` prop on components that implement it (Button, Typography, Separator, Link) to render a custom component or element in place of the default DOM element.

For example, you can render a client-side router link as a button-styled element while keeping Button's behavior and state:

```vue
<Button :as="RouterLink" to="/privacy-policy" #default="{ isPressed }">
  Privacy Policy
</Button>
```

The `as` prop is also useful for reusing existing presentational components. If you need per-render state, use the default scoped slot (for example `#default="{ isPressed }"`) instead of a render prop. The `Link` component also implements `as` (its rendered element defaults to `<a>`).

Follow these rules to avoid breaking the behavior and accessibility of the component:
- Always render the expected element type (e.g. if `<button>` is expected, do not render an `<a>`). You will see a warning in development if a mismatch is detected.
- Only render a single root DOM element.
- Always pass the provided props and attributes through to the underlying DOM element, merging with your own props as needed.


## Framework Integration

**With Vue Router:**

Use variant functions for type-safe styling:
```vue
<script setup lang="ts">
import { buttonVariants } from "@hero-ui-vue/vue";
import { RouterLink } from "vue-router";
</script>

<template>
  <RouterLink :class="buttonVariants({ variant: 'primary' })" to="/dashboard">
    Dashboard
  </RouterLink>
</template>
```

Or apply BEM classes directly (simplest):
```vue

<RouterLink class="button button--primary" to="/dashboard">
  Dashboard
</RouterLink>
```

**With other router libraries (e.g. TanStack Router):**

Use variant functions:
```vue
<script setup lang="ts">
import { buttonVariants } from "@hero-ui-vue/vue";
import { RouterLink } from "vue-router";
</script>

<template>
  <RouterLink :class="buttonVariants({ variant: 'primary' })" to="/dashboard">
    Dashboard
  </RouterLink>
</template>
```

Or apply BEM classes directly (simplest):
```vue

<RouterLink class="button button--primary" to="/dashboard">
  Dashboard
</RouterLink>
```

**With Vue, Svelte, or Other Frameworks:**

Since `@heroui/styles` has no React dependencies, you can use it directly in any framework:
```vue
<script setup>

const primaryButton = buttonVariants({ variant: "primary" });
</script>

<template>
  <button :class="primaryButton">Click me</button>
</template>
```


## Next Steps

- Learn about [Styling](/vue/getting-started/styling) components
- Explore [Animation](/vue/getting-started/animation) options
- Browse [Components](/vue/components/button) for more examples


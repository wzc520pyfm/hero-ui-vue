---
title: Colors
description: Color palette and theming system for HeroUI v3
---

::: info
Adapted from the official [Hero UI React v3 getting started guides](https://heroui.com/docs/react/getting-started/quick-start) (Apache License 2.0, Copyright HeroUI / heroui-inc) and rewritten for Vue.
:::


HeroUI's color system is built around semantic intent, not visual abundance. Instead of exposing large raw palettes, the system defines a small, meaningful set of color roles that cover the majority of interface needs.

Most colors in the system are derived automatically from a limited number of base values. This allows HeroUI to maintain consistent contrast, hierarchy, and theming behavior while keeping the system easy to reason about and modify.

Colors should communicate purpose and state first. Visual variation comes from scale, emphasis, and context.

::: info
**Want to create your own theme?** Try the [Theme Builder](/themes) to visually customize colors, radius, fonts, and more — then export the CSS to use in your project.
:::


## Accent

The accent color represents the primary brand or product identity. It is used to draw attention to key actions, highlights, and moments of emphasis.

Accent should be used intentionally and sparingly. Overuse reduces its impact and can harm visual hierarchy. In most cases, components derive multiple accent-related values (hover, subtle backgrounds, focus states) automatically from the base accent color.

**Accent tokens** (visual swatches: [official colors page](https://heroui.com/docs/react/getting-started/colors)):

- `--accent`
- `--accent-foreground`
- `--color-accent-hover`
- `--color-accent-soft`
- `--color-accent-soft-foreground`
- `--color-accent-soft-hover`
- `--snow`


## Default (neutrals)

Default colors form the neutral backbone of the system. They are used for most non-emphasized UI elements.

**Default tokens** (visual swatches: [official colors page](https://heroui.com/docs/react/getting-started/colors)):

- `--color-default-hover`
- `--default`
- `--default-foreground`
- `--eclipse`


## Success

Success colors communicate positive outcomes, confirmations, and completed states. They are typically used in feedback components, status indicators, and validation states.

**Success tokens** (visual swatches: [official colors page](https://heroui.com/docs/react/getting-started/colors)):

- `--color-success-hover`
- `--color-success-soft`
- `--color-success-soft-foreground`
- `--color-success-soft-hover`
- `--eclipse`
- `--success`
- `--success-foreground`


## Warning

Warning colors indicate caution, risk, or actions that require attention but are not destructive. They are commonly used for alerts, messages, and transitional states where the user should pause or review information.

**Warning tokens** (visual swatches: [official colors page](https://heroui.com/docs/react/getting-started/colors)):

- `--color-warning-hover`
- `--color-warning-soft`
- `--color-warning-soft-foreground`
- `--color-warning-soft-hover`
- `--eclipse`
- `--warning`
- `--warning-foreground`


## Danger

Danger colors represent destructive, irreversible, or critical actions and states. They should be immediately recognizable and used consistently for errors, destructive buttons, and critical alerts.

**Danger tokens** (visual swatches: [official colors page](https://heroui.com/docs/react/getting-started/colors)):

- `--color-danger-hover`
- `--color-danger-soft`
- `--color-danger-soft-foreground`
- `--color-danger-soft-hover`
- `--danger`
- `--danger-foreground`
- `--snow`


## Foreground

Foreground colors are used for primary content such as text and icons. These colors are optimized for readability and accessibility and adapt automatically to background and surface contexts. Foreground colors should never be hard-coded at the component level.

**Tokens tokens** (visual swatches: [official colors page](https://heroui.com/docs/react/getting-started/colors)):

- `--eclipse`
- `--foreground`
- `--link`
- `--muted`
- `--overlay`
- `--segment`
- `--snow`
- `--white`


## Background

Background colors define the base canvas of the interface. They establish overall contrast and mood while staying visually quiet.

**Tokens tokens** (visual swatches: [official colors page](https://heroui.com/docs/react/getting-started/colors)):

- `--background`
- `--color-background-inverse`
- `--color-background-secondary`
- `--color-background-tertiary`
- `--foreground`


## Surface

Surface colors sit on top of backgrounds and are used for containers such as cards, panels, modals, and dropdown. Surfaces help create visual separation and hierarchy through elevation, contrast, and layering rather than strong color shifts.

**Tokens tokens** (visual swatches: [official colors page](https://heroui.com/docs/react/getting-started/colors)):

- `--surface`
- `--surface-secondary`
- `--surface-tertiary`
- `--white`


## Form field

Form field colors are specialized tokens used for inputs, controls, and interactive fields. They account for multiple states such as default, focus, and hover. Isolating them ensures form elements have a distinct visual language from buttons and the rest of the UI.

**Tokens tokens** (visual swatches: [official colors page](https://heroui.com/docs/react/getting-started/colors)):

- `--color-field-focus`
- `--color-field-hover`
- `--default`
- `--field-background`
- `--field-foreground`
- `--field-placeholder`
- `--foreground`
- `--muted`
- `--white`


## Separator

Separator colors are used for dividers, outlines, and subtle boundaries. They exist to structure content and guide the eye without adding noise. Separator colors should remain low contrast and unobtrusive.

**Tokens tokens** (visual swatches: [official colors page](https://heroui.com/docs/react/getting-started/colors)):

- `--color-separator-secondary`
- `--color-separator-tertiary`
- `--separator`
- `--surface`
- `--surface-foreground`


## Other

Other colors serve specific utility roles across the interface. They exist to structure content and guide the eye without adding noise.

**Tokens tokens** (visual swatches: [official colors page](https://heroui.com/docs/react/getting-started/colors)):

- `--backdrop`
- `--border`
- `--overlay`
- `--segment`
- `--white`


## Primitive

Primitive colors are mode agnostic values used as foundations for semantic color tokens. They do not change between light and dark themes.

**Tokens tokens** (visual swatches: [official colors page](https://heroui.com/docs/react/getting-started/colors)):

- `--black`
- `--eclipse`
- `--snow`
- `--white`


## How to Use Colors

**In your components:**
```vue
<div class="bg-background text-foreground">
  <button class="bg-accent text-accent-foreground hover:bg-accent-hover">
    Click me
  </button>
</div>
```

**In CSS files:**

```css title="global.css"
/* Direct CSS variables */
.my-component {
  background: var(--accent);
  color: var(--accent-foreground);
  border: 1px solid var(--border);
}

/* With @apply and @layer */
@layer components {
  .button {
    @apply bg-accent text-accent-foreground;

    &:hover,
    &[data-hovered="true"] {
      @apply bg-accent-hover;
    }

    &:active,
    &[data-pressed="true"] {
      @apply bg-accent-hover;
      transform: scale(0.97);
    }
  }
}
```

## Default Theme

The complete theme definition can be found in ([variables.css](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/themes/default/variables.css)). This theme automatically switches between light and dark modes based on the `class="dark"` or `data-theme="dark"` attributes.

```css
@layer base {
    /* HeroUI Default Theme */
    :root {
      color-scheme: light;

      /* == Common Variables == */

      /* Primitive Colors (Do not change between light and dark) */
      --white: oklch(100% 0 0);
      --black: oklch(0% 0 0);
      --snow: oklch(0.9911 0 0);
      --eclipse: oklch(0.2103 0.0059 285.89);

      /* Spacing scale */
      --spacing: 0.25rem;

      /* Border */
      --border-width: 1px;
      --field-border-width: 0px;
      --disabled-opacity: 0.5;

      /* Ring offset - Used for focus ring */
      --ring-offset-width: 2px;

      /* Cursor */
      --cursor-interactive: pointer;
      --cursor-disabled: not-allowed;

      /* Radius */
      --radius: 0.5rem;
      --field-radius: calc(var(--radius) * 1.5);

      /* == Light Theme Variables == */

      /* Base Colors */
      --background: oklch(0.9702 0 0);
      --foreground: var(--eclipse);

      /* Surface: Used for non-overlay components (cards, accordions, disclosure groups) */
      --surface: var(--white);
      --surface-foreground: var(--foreground);

      /* Overlay: Used for floating/overlay components (tooltips, popovers, modals, menus) */
      --overlay: var(--white);
      --overlay-foreground: var(--foreground);

      --muted: oklch(0.5517 0.0138 285.94);
      --scrollbar: oklch(87.1% 0.006 286.286);

      --default: oklch(94% 0.001 286.375);
      --default-foreground: var(--eclipse);

      --accent: oklch(0.6204 0.195 253.83);
      --accent-foreground: var(--snow);

      /* Form Field Defaults - Colors */
      --field-background: var(--white);
      --field-foreground: oklch(0.2103 0.0059 285.89);
      --field-placeholder: var(--muted);
      --field-border: transparent; /* no border by default on form fields */

      /* Status Colors */
      --success: oklch(0.7329 0.1935 150.81);
      --success-foreground: var(--eclipse);

      --warning: oklch(0.7819 0.1585 72.33);
      --warning-foreground: var(--eclipse);

      --danger: oklch(0.6532 0.2328 25.74);
      --danger-foreground: var(--snow);

      /* Component Colors */
      --segment: var(--white);
      --segment-foreground: var(--eclipse);

      /* Misc Colors */
      --border: oklch(92% 0.004 286.32);
      --separator: oklch(92% 0.004 286.32);
      --focus: var(--accent);
      --link: var(--foreground);

      /* Backdrop */
      --backdrop: rgba(0, 0, 0, 0.5);

      /* Shadows */
      --surface-shadow:
        0 2px 4px 0 rgba(0, 0, 0, 0.04), 0 1px 2px 0 rgba(0, 0, 0, 0.06),
        0 0 1px 0 rgba(0, 0, 0, 0.06);
      /* Overlay shadow */
      --overlay-shadow: 0 4px 16px 0 rgba(24, 24, 27, 0.08), 0 8px 24px 0 rgba(24, 24, 27, 0.09);
      --field-shadow:
        0 2px 4px 0 rgba(0, 0, 0, 0.04), 0 1px 2px 0 rgba(0, 0, 0, 0.06),
        0 0 1px 0 rgba(0, 0, 0, 0.06);
      /* Skeleton Default Global Animation */
      --skeleton-animation: shimmer; /* shimmer, pulse, none */

      /* Tooltip Default Delays */
      --tooltip-delay: 1500ms;
      --tooltip-close-delay: 500ms;
    }

    .dark,
    [data-theme="dark"] {
      color-scheme: dark;
      /* == Dark Theme Variables == */

      /* Base Colors */
      --background: oklch(12% 0.005 285.823);
      --foreground: var(--snow);

      /* Surface: Used for non-overlay components (cards, accordions, disclosure groups) */
      --surface: oklch(0.2103 0.0059 285.89);
      --surface-foreground: var(--foreground);

      /* Overlay: Used for floating/overlay components (tooltips, popovers, modals, menus) - lighter for contrast */
      --overlay: oklch(0.22 0.0059 285.89); /* A bit lighter than surface for visibility in dark mode */
      --overlay-foreground: var(--foreground);

      --muted: oklch(70.5% 0.015 286.067);
      --scrollbar: oklch(70.5% 0.015 286.067);

      --default: oklch(27.4% 0.006 286.033);
      --default-foreground: var(--snow);

      /* Form Field Defaults - Colors (only the ones that are different from light theme) */
      --field-background: var(--default);
      --field-foreground: var(--foreground);

      /* Status Colors */
      --warning: oklch(0.8203 0.1388 76.34);
      --warning-foreground: var(--eclipse);

      --danger: oklch(0.594 0.1967 24.63);
      --danger-foreground: var(--snow);

      /* Component Colors */
      --segment: oklch(0.3964 0.01 285.93);
      --segment-foreground: var(--foreground);

      /* Misc Colors */
      --border: oklch(22% 0.006 286.033);
      --separator: oklch(22% 0.006 286.033);
      --focus: var(--accent);
      --link: var(--foreground);

      /* Backdrop */
      --backdrop: rgba(0, 0, 0, 0.6);

      /* Shadows */
      --surface-shadow: 0 0 0 0 transparent inset; /* No shadow on dark mode */
      --overlay-shadow: 0 0 0 0 transparent inset; /* No shadow on dark mode */
      --field-shadow: 0 0 0 0 transparent inset; /* Transparent shadow to allow ring utilities to work */
    }
  }
```


## Customizing Colors

**Override existing colors:**

```css
:root {
  /* Override default colors */
  --accent: oklch(0.7 0.15 250);
  --success: oklch(0.65 0.15 155);
}

[data-theme="dark"] {
  /* Override dark theme colors */
  --accent: oklch(0.8 0.12 250);
  --success: oklch(0.75 0.12 155);
}
```

**Tip:** Convert colors at [oklch.com](https://oklch.com)

**Add your own colors:**

```css
:root,
[data-theme="light"] {
  --info: oklch(0.6 0.15 210);
  --info-foreground: oklch(0.98 0 0);
}

.dark,
[data-theme="dark"] {
  --info: oklch(0.7 0.12 210);
  --info-foreground: oklch(0.15 0 0);
}

/* Make the color available to Tailwind */
@theme inline {
  --color-info: var(--info);
  --color-info-foreground: var(--info-foreground);
}
```

Now you can use it:

```vue
<div class="bg-info text-info-foreground">Info message</div>
```

> **Note**: To learn more about theme variables and how they work in Tailwind CSS v4, see the [Tailwind CSS Theme documentation](https://tailwindcss.com/docs/theme).


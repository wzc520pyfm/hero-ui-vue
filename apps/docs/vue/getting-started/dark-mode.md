---
title: Dark Mode
description: Add light, dark, and system theme switching to HeroUI v3
---

::: info
Adapted from the official [Hero UI React v3 getting started guides](https://heroui.com/docs/react/getting-started/quick-start) (Apache License 2.0, Copyright HeroUI / heroui-inc) and rewritten for Vue.
:::

::: tip
Hero UI dark mode is CSS-driven. In Vue, toggle the `dark` class and `data-theme="dark"` on `<html>`. Official `useTheme` from `@heroui/react` and `next-themes` are React/Next.js APIs; this page shows the same CSS contract plus a Vue example. This docs site also syncs VitePress's `.dark` class to `data-theme`.
:::


HeroUI dark mode is CSS-driven. Components read theme variables from the root element, so you do not need a HeroUI provider. Add the `dark` class or `data-theme="dark"` to `<html>` and HeroUI will apply the dark theme.

```html
<html class="dark" data-theme="dark">
  <body class="bg-background text-foreground">
    <!-- Your app -->
  </body>
</html>
```

Keep the `bg-background` and `text-foreground` classes on your app shell so the page canvas changes with the active theme.

::: info
HeroUI's built-in light and dark themes respond to both `.light` / `.dark` classes and `data-theme="light"` / `data-theme="dark"` attributes. If you set both manually, keep the values in sync.
:::



## Vue example

Toggle the official CSS contract (`class="dark"` and `data-theme`) on `document.documentElement`. VitePress already applies `.dark`; this docs site also writes `data-theme`.

```vue
<script setup lang="ts">
import { onMounted, ref } from "vue";
import { Button } from "@hero-ui-vue/vue";

const theme = ref<"light" | "dark" | "system">("system");

function apply(next: "light" | "dark" | "system") {
  theme.value = next;
  const root = document.documentElement;
  const resolved =
    next === "system"
      ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      : next;
  root.classList.toggle("dark", resolved === "dark");
  root.classList.toggle("light", resolved === "light");
  root.setAttribute("data-theme", resolved);
  localStorage.setItem("theme", next);
}

onMounted(() => {
  const stored = localStorage.getItem("theme");
  if (stored === "light" || stored === "dark" || stored === "system") apply(stored);
});
</script>

<template>
  <div class="flex items-center gap-2">
    <Button :variant="theme === 'light' ? 'primary' : 'secondary'" @press="apply('light')">Light</Button>
    <Button :variant="theme === 'dark' ? 'primary' : 'secondary'" @press="apply('dark')">Dark</Button>
    <Button :variant="theme === 'system' ? 'primary' : 'secondary'" @press="apply('system')">System</Button>
  </div>
</template>
```


## Next.js with next-themes

Use [next-themes](https://github.com/pacocoursey/next-themes) when you need theme persistence, system preference support, and no flash before hydration in a Next.js app.

### Install next-themes

**npm**

```bash
    npm i next-themes
    ```

**pnpm**

```bash
    pnpm add next-themes
    ```

**yarn**

```bash
    yarn add next-themes
    ```

**bun**

```bash
    bun add next-themes
    ```


### App Router

Create a client provider for `next-themes`.

```tsx
// app/providers.tsx
"use client";


export function Providers({children}: {children: React.ReactNode}) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
```

Wrap your app with the provider from the root layout. Add `suppressHydrationWarning` to `<html>` because `next-themes` updates that element before hydration.

```tsx
// app/layout.tsx


export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body class="bg-background text-foreground">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

### Theme switcher

Use `useTheme` from `next-themes` inside a client component. Delay rendering until mount because the active theme is not known during SSR.

```tsx
// app/components/theme-switcher.tsx
"use client";


export function ThemeSwitcher() {
  const [mounted, setMounted] = useState(false);
  const {resolvedTheme, setTheme, theme} = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const activeTheme = theme === "system" ? resolvedTheme : theme;

  return (
    <div class="flex items-center gap-2">
      <Button
        variant={activeTheme === "light" ? "primary" : "secondary"}
        @press={() => setTheme("light")}
      >
        Light
      </Button>
      <Button
        variant={activeTheme === "dark" ? "primary" : "secondary"}
        @press={() => setTheme("dark")}
      >
        Dark
      </Button>
      <Button variant={theme === "system" ? "primary" : "secondary"} @press={() => setTheme("system")}>
        System
      </Button>
    </div>
  );
}
```

### Pages Router

For `pages/`, wrap your application in `pages/_app.tsx`.

```tsx
// pages/_app.tsx


export default function App({Component, pageProps}: AppProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <Component {...pageProps} />
    </NextThemesProvider>
  );
}
```

## Using custom theme names

The `attribute="class"` setup works well for the built-in `light` and `dark` themes. If your custom theme CSS is written with `data-theme` selectors, configure `next-themes` to write `data-theme` instead.

```tsx
<NextThemesProvider
  attribute="data-theme"
  defaultTheme="system"
  enableSystem
  themes={["light", "dark", "ocean", "ocean-dark"]}
>
  {children}
</NextThemesProvider>
```

When you pass a custom `themes` list, include `"light"` and `"dark"` if you still want the built-in themes available.

## React with useTheme

Use HeroUI's `useTheme` hook when you are building a plain React app, such as Vite or Create React App, and do not need `next-themes`.

The hook is exported from `@hero-ui-vue/vue`. It stores the selected theme in `localStorage`, resolves `"system"` from the user's OS preference, and applies both the class and `data-theme` attribute to `<html>`.

```tsx
// src/components/theme-switcher.tsx

export function ThemeSwitcher() {
  const {resolvedTheme, setTheme, theme} = useTheme("system");

  return (
    <div class="flex items-center gap-2">
      <Button
        variant={resolvedTheme === "light" ? "primary" : "secondary"}
        @press={() => setTheme("light")}
      >
        Light
      </Button>
      <Button
        variant={resolvedTheme === "dark" ? "primary" : "secondary"}
        @press={() => setTheme("dark")}
      >
        Dark
      </Button>
      <Button variant={theme === "system" ? "primary" : "secondary"} @press={() => setTheme("system")}>
        System
      </Button>
    </div>
  );
}
```

::: warning
Use one theme controller per app. In Next.js, prefer `next-themes` and its `useTheme` hook. In plain React apps, use `useTheme` from `@hero-ui-vue/vue`.
:::


## Styling for both themes

Theme-aware utilities work automatically because they read CSS variables:

```vue
<main class="min-h-screen bg-background text-foreground">
  <section class="bg-surface text-surface-foreground shadow-surface">
    Theme-aware content
  </section>
</main>
```

Use the `dark:` variant for one-off changes that only apply in dark mode:

```vue
<div class="bg-background text-foreground dark:border-default">
  Custom dark-mode adjustment
</div>
```


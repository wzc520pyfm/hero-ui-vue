---
title: Toast
description: Display temporary notifications and messages to users with automatic dismissal and customizable placement
---

## Usage

<Demo name="toast/Default" />

## Anatomy

```tsx
import { Toast } from "@hero-ui-vue/vue";

export default () => (
  <Toast.Provider>
    <Toast>
      <Toast.Indicator />
      <Toast.Content>
        <Toast.Title />
        <Toast.Description />
      </Toast.Content>
      <Toast.ActionButton />
      <Toast.CloseButton />
    </Toast>
  </Toast.Provider>
)
```

The default `toast()` helper writes to the shared `toastQueue`. Mount a single `<Toast.Provider />` at the application root (this documentation site does that in the VitePress layout). Demos that need a private stack pass their own `ToastQueue` to `queue`.

## Examples

### Variants

<Demo name="toast/Variants" />

### Placements

<Demo name="toast/Placements" />

### Expanded Stack

<Demo name="toast/Expanded" />

### Simple Toasts

<Demo name="toast/Simple" />

### Custom Indicators

<Demo name="toast/CustomIndicator" />

### Custom Toast Rendering

<Demo name="toast/CustomToast" />

### Promise & Loading

<Demo name="toast/Promise" />

### Callbacks

<Demo name="toast/Callbacks" />

### Custom Queues

<Demo name="toast/CustomQueue" />

### Setup

Add a provider once at the root of your app:

```tsx
import { Toast } from "@hero-ui-vue/vue";

export default {
  setup() {
    return () => (
      <>
        <Toast.Provider />
        {/* app */}
      </>
    );
  },
};
```

Then call `toast()` from anywhere. For isolated stacks (different placements or limits), construct a `ToastQueue` and pass it to a dedicated provider.

## Customization

### Tailwind CSS

<Demo name="toast/CustomStyles" />

### Global CSS

To customize the Toast component classes, you can use the `@layer components` directive.
[Learn more](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes).

```css
@layer components {
  .toast {
    @apply rounded-xl shadow-lg;
  }

  .toast__content {
    @apply gap-2;
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

The Toast component uses these CSS classes ([View source styles](https://github.com/heroui-inc/heroui/blob/v3/packages/styles/components/toast.css)):

#### Base Classes [!toc]

- `.toast` - Base toast container
- `.toast-region` - Toast region container
- `.toast__content` - Content wrapper for title and description
- `.toast__indicator` - Icon/indicator container
- `.toast__title` - Toast title text
- `.toast__description` - Toast description text
- `.toast__action` - Action button container
- `.toast__close-button` - Close button container

#### Variant Classes [!toc]

- `.toast--default` - Default gray variant
- `.toast--accent` - Accent blue variant
- `.toast--success` - Success green variant
- `.toast--warning` - Warning yellow/orange variant
- `.toast--danger` - Danger red variant

### Interactive States

The component supports various states:

- **Frontmost**: `[data-frontmost]` - Applied to the topmost visible toast
- **Index**: `[data-index]` - Applied based on toast position in stack
- **Placement**: `[data-placement="*"]` - Applied based on toast region placement
- **Entering**: `[data-entering]` - Applied on first paint of a new toast
- **Exiting**: `[data-exiting]` - Applied while a closing toast plays its exit transition
- **Expanded**: `[data-expanded]` - Applied to every toast while the stack is expanded
- **Hidden**: `[data-hidden]` - Applied to toasts beyond `maxVisibleToasts`

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/toast) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `toast()` / `toast.success` / `toast.info` / `toast.warning` / `toast.danger` | same; `toast.info` maps to the `accent` variant |
| `toast.promise` / `toast.update` / `toast.close` / `toast.clear` / `toast.pauseAll` / `toast.resumeAll` | same |
| `ToastQueue` | same (no React Aria runtime) |
| `Toast.Provider` `queue` / `placement` / `gap` / `maxVisibleToasts` / `hotkey` / `isExpanded` | same |
| Provider `children({ toast })` | scoped slot `{ toast, isLoading }` |
| `actionProps.onPress` | same (`onPress` on the action button, or `@press` in a custom render) |
| `className` | `class` |

Official Gravity UI icons are replaced with docs demo icons. Anatomy and copy-pasteable samples only import symbols exported from `@hero-ui-vue/vue`.

## API Reference

### Toast.Provider

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placement` | `"top start" \| "top" \| "top end" \| "bottom start" \| "bottom" \| "bottom end"` | `"bottom"` | Placement of the toast region |
| `gap` | `number` | `12` | The gap between toasts in pixels |
| `isExpanded` | `boolean` | `false` | Force the stack into its expanded layout (does not pause timers) |
| `maxVisibleToasts` | `number` | `3` | Maximum number of toasts to display at once |
| `hotkey` | `string[]` | `["altKey", "KeyT"]` | Hotkey that moves focus to the toast region and expands the stack. Modifiers match `KeyboardEvent` boolean properties (e.g. `"altKey"`), other keys match `event.code` (e.g. `"KeyT"`). Modifiers you leave out must be up, so `Alt`+`T` does not also fire on `Ctrl`+`Alt`+`T`. Pass `[]` to disable |
| `scaleFactor` | `number` | `0.05` | Scale factor for stacked toasts (0-1) |
| `width` | `number \| string` | `460` | Width of the toast in pixels or CSS value |
| `queue` | `ToastQueue` | the default `toastQueue` | Custom toast queue instance |
| default slot | `{ toast, isLoading }` | default layout | Custom render function or children |
| `class` | `string` | - | Additional CSS classes |

Hovering or focusing the region pauses auto-dismiss timers.

### Toast

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `toast` | `QueuedToast` | required | Toast data from queue (required) |
| `variant` | `"default" \| "accent" \| "success" \| "warning" \| "danger"` | `"default"` | Visual variant of the toast |
| `placement` | `ToastPlacement` | - | Placement (inherited from Provider) |
| `scaleFactor` | `number` | - | Scale factor (inherited from Provider) |
| `class` | `string` | - | Additional CSS classes |
| `children` | slot | - | Toast content (ToastContent, ToastIndicator, etc.) |

### Toast.Content

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Content (typically ToastTitle and ToastDescription) |
| `class` | `string` | - | Additional CSS classes |

### Toast.Indicator

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "accent" \| "success" \| "warning" \| "danger"` | - | Variant for default icon |
| `children` | slot | variant icon | Custom indicator icon (defaults to variant icon) |
| `class` | `string` | - | Additional CSS classes |

### Toast.Title

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Title text |
| `class` | `string` | - | Additional CSS classes |

### Toast.Description

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Description text |
| `class` | `string` | - | Additional CSS classes |

### Toast.ActionButton

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | slot | - | Action button content |
| `class` | `string` | - | Additional CSS classes |
| Button props | - | - | Accepts Button props, including `onPress` |

### Toast.CloseButton

`class`, `variant`, and `isDisabled` are forwarded. Press closes the toast.

`indicator: null` hides the indicator; `isLoading` shows a `Spinner`.

### ToastQueue

A `ToastQueue` stores state outside the component tree so you can trigger toasts from anywhere.

#### Constructor Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `exitDuration` | `number` | `300` | How long a closing toast stays mounted for its exit animation (0 removes immediately) |
| `maxVisibleToasts` | `number` | `3` | Maximum number of toasts to display at once (visual only) |
| `wrapUpdate` | `(fn: () => void) => void` | - | Function to wrap state updates (e.g. `document.startViewTransition`); by default updates are applied directly and animated with CSS transitions |

#### Methods

| Method | Parameters | Returns | Description |
| --- | --- | --- | --- |
| `add` | `(content, options?)` | `string` | Add a toast to the queue, returns toast key |
| `update` | `(key, content, options?)` | `boolean` | Update a toast in place, preserving its stack position; `timeout` restarts the countdown (0 keeps it open), omit it to keep the current countdown. Returns `false` if the toast no longer exists |
| `close` | `(key)` | `void` | Close a toast by its key |
| `pauseAll` | `()` | `void` | Pause all toast timers |
| `resumeAll` | `()` | `void` | Resume all toast timers |
| `clear` | `()` | `void` | Close all toasts (each toast animates out and fires its `onClose`) |
| `subscribe` | `(fn)` | `() => void` | Subscribe to queue changes, returns unsubscribe function |

### toast Function

```tsx
import { toast } from "@hero-ui-vue/vue";

toast("Event has been created");
toast.success("File saved");
toast.info("New update available"); // accent
toast.warning("Please check your settings");
toast.danger("Something went wrong");

const eventId = toast("Event has been created", {
  description: "Your event has been scheduled for tomorrow",
  timeout: 5000,
  onClose: () => {},
  actionProps: { children: "View", onPress: () => toast.close(eventId) },
});

toast.update(eventId, "Updated title", { timeout: 4000 });
toast.promise(upload(), {
  loading: "Uploading...",
  success: (data) => `Uploaded ${data.name}`,
  error: (err) => err.message,
});
```

Default timeout is `4000` ms. `timeout: 0` keeps the toast open. `toast.promise` adds a persistent loading toast, then `update`s it in place and starts the default countdown.

#### toast Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | content | - | Toast title (first parameter for variant methods) |
| `description` | content | - | Optional description text |
| `variant` | `"default" \| "accent" \| "success" \| "warning" \| "danger"` | `"default"` | Visual variant |
| `indicator` | content | - | Custom indicator icon (`null` to hide) |
| `actionProps` | `Button` props | - | Props for the action button |
| `isLoading` | `boolean` | `false` | Show a loading spinner instead of the indicator |
| `timeout` | `number` | `4000` | Auto-dismiss timeout in milliseconds. Defaults to 4000ms (4 seconds). Set to `0` for persistent toasts that don't auto-dismiss |
| `onClose` | `() => void` | - | Called when the toast is dismissed, as its exit animation starts |

#### toast.promise Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `loading` | content | - | Message shown while the promise is pending |
| `success` | content or `(data) => content` | - | Message shown on success (can be a function) |
| `error` | content or `(error) => content` | - | Message shown on error (can be a function) |

## Accessibility

Each toast implements the [WAI-ARIA alertdialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/), grouped inside a labeled landmark region:

- **Landmark region**: Toasts render in a labeled region; `Alt+T` (configurable via `hotkey`) moves focus to it. Override the label with `aria-label`.
- **Keyboard**: Tab reaches visible toast controls.
- **Screen readers**: Each toast uses `role="alertdialog"` with title and description.
- **Timers**: Auto-dismiss pauses while the stack is hovered or focused.

## Related Components

<RelatedComponents component="toast" />

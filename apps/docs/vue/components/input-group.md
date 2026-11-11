---
title: InputGroup
description: Group related input controls with prefix and suffix elements for enhanced form fields
---

::: info
This page follows the official [Hero UI React v3 documentation](https://heroui.com/docs/react/components/input-group) structure (Apache License 2.0, Copyright HeroUI / heroui-inc) and is rewritten for Vue.
:::

## Vue API mapping

| Official React | Hero UI Vue |
| --- | --- |
| `InputGroup.Input` / `TextArea` / `Prefix` / `Suffix` | same compound parts |
| `className` | `class` |
| `htmlFor` | `for` or `htmlFor` |
| `children` render prop | default scoped slot (`#default="{ ... }"`) |
| `render` | `as` when implemented; extra DOM attrs allowed |

::: tip
The official TextArea usage example wraps suffix actions in `Tooltip`. Tooltip is out of scope for this batch, so the Vue demo uses `title` plus a visible `Kbd` for the send shortcut.
:::

## Usage

```tsx
import { InputGroup } from "@hero-ui-vue/vue";
```

<Demo name="input-group/Default" />

## Anatomy

```tsx
import {InputGroup, TextField, Label} from "@hero-ui-vue/vue";

export default () => (
  <TextField>
    <Label />
    <InputGroup>
      <InputGroup.Prefix />
      <InputGroup.Input /> {/* Or use InputGroup.TextArea for multiline input */}
      <InputGroup.Suffix />
    </InputGroup>
  </TextField>
)
```

> **InputGroup** wraps an input field with optional prefix and suffix elements, creating a visually cohesive group. It's typically used within **[TextField](/docs/react/components/text-field)** to add icons, text, buttons, or other elements before or after the input. Use **InputGroup.Input** for single-line inputs or **InputGroup.TextArea** for multiline text inputs.

## Examples

### Variants

The InputGroup component supports two visual variants:

- **`primary`** (default) - Standard styling with shadow, suitable for most use cases
- **`secondary`** - Lower emphasis variant without shadow, suitable for use in Surface components

<Demo name="input-group/Variants" />

### In Surface

When used inside a [Surface](/docs/react/components/surface) component, use `variant="secondary"` to apply the lower emphasis variant suitable for surface backgrounds.

<Demo name="input-group/OnSurface" />

### Loading State

Show a loading spinner in the suffix to indicate processing.

<Demo name="input-group/WithLoadingSuffix" />

### Required Field

InputGroup respects the required state from its parent TextField.

<Demo name="input-group/Required" />

### Disabled State

InputGroup respects the disabled state from its parent TextField.

<Demo name="input-group/Disabled" />

### Full Width

<Demo name="input-group/FullWidth" />

### Text Prefix

Use text as a prefix, such as currency symbols or protocol prefixes.

<Demo name="input-group/WithTextPrefix" />

### Text Suffix

Use text as a suffix, such as domain extensions or units.

<Demo name="input-group/WithTextSuffix" />

### Icon Prefix and Text Suffix

Combine an icon prefix with a text suffix.

<Demo name="input-group/WithIconPrefixAndTextSuffix" />

### Copy Button Suffix

Add an interactive button in the suffix, such as a copy button.

<Demo name="input-group/WithCopySuffix" />

### Icon Prefix and Copy Button

Combine an icon prefix with an interactive button suffix.

<Demo name="input-group/WithIconPrefixAndCopySuffix" />

### Password Toggle

Use a button in the suffix to toggle password visibility.

<Demo name="input-group/PasswordWithToggle" />

### Keyboard Shortcut

Display keyboard shortcuts using the [Kbd](/docs/react/components/kbd) component.

<Demo name="input-group/WithKeyboardShortcut" />

### Badge Suffix

Add a badge or chip in the suffix to show status or labels.

<Demo name="input-group/WithBadgeSuffix" />

### Validation

InputGroup automatically reflects invalid state from its parent TextField.

<Demo name="input-group/Invalid" />

### With Prefix Icon

Add an icon before the input field.

<Demo name="input-group/WithPrefixIcon" />

### With Suffix Icon

Add an icon after the input field.

<Demo name="input-group/WithSuffixIcon" />

### With Prefix and Suffix

Combine both prefix and suffix elements.

<Demo name="input-group/WithPrefixAndSuffix" />

### With TextArea

Use **InputGroup.TextArea** for multiline text inputs with prefix and suffix elements. When a textarea is present, the container automatically adjusts its height to accommodate the content and aligns prefix/suffix elements to the top.

<Demo name="input-group/WithTextArea" />

### Usage Example

```tsx
import {InputGroup, TextField, Label, Button} from "@hero-ui-vue/vue";
import {Icon} from '@iconify/react';

function Example() {
  return (
    <TextField>
      <Label>Email</Label>
      <InputGroup>
        <InputGroup.Prefix>
          <Icon icon="gravity-ui:envelope" />
        </InputGroup.Prefix>
        <InputGroup.Input placeholder="name@email.com" />
        <InputGroup.Suffix>
          <Button isIconOnly aria-label="Confirm" size="sm" variant="ghost">
            <Icon icon="gravity-ui:check" />
          </Button>
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
  );
}
```

### TextArea Usage Example

```tsx
import {Envelope} from "@gravity-ui/icons";
import {Description, FieldError, InputGroup, Label, TextField} from "@hero-ui-vue/vue";
import {useState} from "react";

function TextAreaExample() {
  const [feedback, setFeedback] = useState("");

  return (
    <TextField fullWidth isInvalid={feedback.length > 500} name="feedback" onChange={setFeedback}>
      <Label>Your Feedback</Label>
      <InputGroup fullWidth>
        <InputGroup.Prefix>
          <Envelope className="size-4 text-muted" />
        </InputGroup.Prefix>
        <InputGroup.TextArea
          className="resize-none"
          placeholder="Share your thoughts, suggestions, or issues..."
          rows={5}
          value={feedback}
        />
      </InputGroup>
      <Description className="flex w-full items-center justify-between px-1">
        <span>Maximum 500 characters.</span>
        <span className="ml-auto">{feedback.length}/500</span>
      </Description>
      <FieldError>Feedback must be less than 500 characters</FieldError>
    </TextField>
  );
}
```

## Customization

### Tailwind CSS

<Demo name="input-group/CustomStyles" />

### Global CSS

InputGroup uses CSS classes that can be customized. Override the component classes to match your design system.

```css
@layer components {
  .input-group {
    @apply bg-field text-field-foreground shadow-field rounded-field inline-flex min-h-9 items-center overflow-hidden border text-sm outline-none;
  }

  .input-group__input {
    @apply flex-1 rounded-none border-0 bg-transparent px-3 py-2 shadow-none outline-none;
  }

  .input-group__prefix {
    @apply text-field-placeholder rounded-l-field flex h-full items-center justify-center rounded-r-none bg-transparent px-3;
  }

  .input-group__suffix {
    @apply text-field-placeholder rounded-r-field flex h-full items-center justify-center rounded-l-none bg-transparent px-3;
  }

  /* Secondary variant */
  .input-group--secondary {
    @apply shadow-none;
    background-color: var(--color-default);
  }
}
```

## Styling Reference

HeroUI follows the [BEM](https://bem.info/en/methodology/) methodology to ensure component variants and states are reusable and easy to customize.

### CSS Classes

#### Base Classes [!toc]

- `.input-group` – Root container with border, background, and flex layout. Uses `min-h-9` for flexible height and `items-center` by default, switching to `items-start` when a textarea is present.
- `.input-group__input` – Input element with transparent background and no border. Also used as the base class for textarea elements.
- `.input-group__prefix` – Prefix container with left border radius. Aligns to top when used with textarea.
- `.input-group__suffix` – Suffix container with right border radius. Aligns to top when used with textarea.

#### Variant Classes [!toc]

- `.input-group--primary` – Primary variant with shadow (default)
- `.input-group--secondary` – Secondary variant without shadow, suitable for use in surfaces

**Note**: When using `InputGroup.TextArea`, the container automatically switches from `items-center` to `items-start` alignment and uses `height: auto` instead of a fixed height. Prefix and suffix elements align to the top with additional padding to match the textarea's vertical padding. The textarea uses the same `.input-group__input` base class with textarea-specific styles (minimum height and vertical resize) applied via the `[data-slot="input-group-textarea"]` attribute selector.

### Interactive States

InputGroup automatically manages these data attributes based on its state:

- **Hover**: `[data-hovered]` - Applied when hovering over the group
- **Focus Within**: `[data-focus-within]` - Applied when the input is focused
- **Invalid**: `[data-invalid]` - Applied when parent TextField is invalid
- **Disabled**: `[data-disabled]` or `[aria-disabled]` - Applied when parent TextField is disabled

## API Reference

### InputGroup

InputGroup inherits all props from React Aria's [Group](https://react-spectrum.adobe.com/react-aria/Group.html) component.

#### Base Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `React.ReactNode \| (values: GroupRenderProps) => React.ReactNode` | - | Child components (Input, TextArea, Prefix, Suffix) or render function. |
| `className` | `string \| (values: GroupRenderProps) => string` | - | CSS classes for styling, supports render props. |
| `style` | `React.CSSProperties \| (values: GroupRenderProps) => React.CSSProperties` | - | Inline styles, supports render props. |
| `fullWidth` | `boolean` | `false` | Whether the input group should take full width of its container |
| `id` | `string` | - | The element's unique identifier. |

#### Variant Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `"primary" \| "secondary"` | `"primary"` | Visual variant of the component. `primary` is the default style with shadow. `secondary` is a lower emphasis variant without shadow, suitable for use in surfaces. |

#### Accessibility Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `aria-label` | `string` | - | Accessibility label when no visible label is present. |
| `aria-labelledby` | `string` | - | ID of elements that label this group. |
| `aria-describedby` | `string` | - | ID of elements that describe this group. |
| `aria-details` | `string` | - | ID of elements with additional details. |
| `role` | `'group' \| 'region' \| 'presentation'` | `'group'` | Accessibility role for the group. Use 'region' for important content, 'presentation' for visual-only grouping. |

### Composition Components

InputGroup works with these subcomponents:

- **InputGroup.Root** - Root container (also available as `InputGroup`)
- **InputGroup.Input** - Single-line input element component
- **InputGroup.TextArea** - Multiline textarea element component
- **InputGroup.Prefix** - Prefix container component
- **InputGroup.Suffix** - Suffix container component

#### InputGroup.Input Props

InputGroup.Input inherits all props from React Aria's [Input](https://react-spectrum.adobe.com/react-aria/Input.html) component.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | - | CSS classes for styling. |
| `variant` | `"primary" \| "secondary"` | `"primary"` | Visual variant of the input. `primary` is the default style with shadow. `secondary` is a lower emphasis variant without shadow, suitable for use in surfaces. |
| `type` | `string` | `'text'` | Input type (text, password, email, etc.). |
| `value` | `string` | - | Current value (controlled). |
| `defaultValue` | `string` | - | Default value (uncontrolled). |
| `placeholder` | `string` | - | Placeholder text. |
| `disabled` | `boolean` | - | Whether the input is disabled. |
| `readOnly` | `boolean` | - | Whether the input is read-only. |

#### InputGroup.TextArea Props

InputGroup.TextArea inherits all props from React Aria's [TextArea](https://react-spectrum.adobe.com/react-aria/TextArea.html) component.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | - | CSS classes for styling. |
| `variant` | `"primary" \| "secondary"` | `"primary"` | Visual variant of the textarea. `primary` is the default style with shadow. `secondary` is a lower emphasis variant without shadow, suitable for use in surfaces. |
| `value` | `string` | - | Current value (controlled). |
| `defaultValue` | `string` | - | Default value (uncontrolled). |
| `placeholder` | `string` | - | Placeholder text. |
| `rows` | `number` | - | Number of visible text lines. |
| `disabled` | `boolean` | - | Whether the textarea is disabled. |
| `readOnly` | `boolean` | - | Whether the textarea is read-only. |

#### InputGroup.Prefix Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `React.ReactNode` | - | Content to display in the prefix (icons, text, etc.). |
| `className` | `string` | - | CSS classes for styling. |

#### InputGroup.Suffix Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `React.ReactNode` | - | Content to display in the suffix (icons, buttons, badges, etc.). |
| `className` | `string` | - | CSS classes for styling. |

## Related Showcases

## Related Components

## Related Components

- [TextField](/vue/components/text-field)
- [Input](/vue/components/input)
- [TextArea](/vue/components/text-area)
- [SearchField](/vue/components/search-field)

A multi-line text field with label and helper/error message.

## Import Textarea

```jsx
import { Textarea } from "tavix";
```

## Component API

```jsx
<Textarea
  label="Message"
  placeholder="Write something..."
  rows={4}
  helperText="Max 500 characters"
  error=""
  required
  resize={false}
/>
```

### Props

- `label` (`ReactNode`): Label shown above the field and linked with `htmlFor`.
- `error` (`ReactNode`): Error message. Turns the field red and replaces `helperText`.
- `helperText` (`ReactNode`): Hint shown below the field when there is no `error`.
- `required` (`boolean`, default `false`): Adds a `*` to the label and sets `required` / `aria-required`.
- `resize` (`boolean`, default `false`): `true` allows vertical resizing (`resize-y`). `false` disables resizing. Resizing is always off when `disabled`.
- `id` (`string`): Custom id. A unique id is generated when omitted.
- `className` (`string`): Extra classes added to the `<textarea>`.
- `...props`: Any other native `<textarea>` attribute, such as `value`, `defaultValue`, `onChange`, `name`, `rows`, `placeholder`, `maxLength`, `disabled`, `readOnly`.

## Behavior

- Works controlled (`value` + `onChange`) or uncontrolled (`defaultValue`).
- `error` takes priority over `helperText`.

## Examples

### Resizable

```jsx
<Textarea label="Notes" rows={5} resize />
```

### Error

```jsx
<Textarea label="Bio" error="Bio is required" />
```

### Disabled

```jsx
<Textarea label="Comment" value="Read only" disabled />
```

## Accessibility

The message is linked with `aria-describedby`; errors use `role="alert"` and `aria-invalid`.
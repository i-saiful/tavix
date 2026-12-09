A single-line text field with label, helper/error message, icons and a built-in password toggle.

## Import Input

```jsx
import { Input } from "tavix";
```

## Component API

```jsx
<Input
  label="Email"
  type="email"
  placeholder="you@example.com"
  leadingIcon="mail"
  helperText="We never share your email."
  error=""
  required
/>
```

### Props

- `label` (`ReactNode`): Label shown above the field and linked with `htmlFor`.
- `type` (`string`, default `"text"`): Native input type, for example `"text"`, `"email"`, `"password"`, `"number"`, `"tel"`, `"url"`, `"search"`, `"date"`. `"password"` adds a show/hide button.
- `error` (`ReactNode`): Error message. Turns the field red, shows an alert icon, and replaces `helperText`.
- `helperText` (`ReactNode`): Hint shown below the field when there is no `error`.
- `leadingIcon` (`string`): Icon name shown inside the field on the left.
- `trailingIcon` (`string`): Icon name shown inside the field on the right. Ignored for `type="password"` and while `error` is set.
- `onTrailingIconClick` (`() => void`): Makes the trailing icon clickable.
- `required` (`boolean`, default `false`): Adds a `*` to the label and sets `required` / `aria-required`.
- `id` (`string`): Custom id. A unique id is generated when omitted.
- `className` (`string`): Extra classes added to the `<input>` element.
- `...props`: Any other native `<input>` attribute, such as `value`, `defaultValue`, `onChange`, `name`, `placeholder`, `disabled`, `readOnly`, `maxLength`, `min`, `max`.

## Behavior

- Works controlled (`value` + `onChange`) or uncontrolled (`defaultValue`).
- For `type="password"` the toggle button switches the input between `password` and `text`.
- `error` takes priority over `helperText`; only one message is shown.

## Examples

### With icons

```jsx
<Input label="Search" leadingIcon="search" placeholder="Search..." />
<Input label="Website" trailingIcon="link" onTrailingIconClick={openLink} />
```

### Password

```jsx
<Input label="Password" type="password" />
```

### Error and helper text

```jsx
<Input label="Username" helperText="At least 3 characters" />
<Input label="Username" error="Username is already taken" />
```

### Disabled

```jsx
<Input label="Name" value="Locked" disabled />
```

## Accessibility

- The message is linked with `aria-describedby`; errors use `role="alert"` and `aria-invalid`.
- The password toggle has a label ("Show password" / "Hide password") and `aria-pressed`.
- Decorative icons are `aria-hidden`.

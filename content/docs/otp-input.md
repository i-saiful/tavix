A row of single-digit boxes for one-time passwords and verification codes.

## Import OtpInput

```jsx
import { OtpInput } from "tavix";
```

## Component API

```jsx
<OtpInput
  length={6}
  value={code}
  onChange={setCode}
  onComplete={(code) => verify(code)}
  size="md"
  error={false}
  disabled={false}
  autoFocus
/>
```

### Props

- `length` (`number`, default `6`): Number of digit boxes.
- `value` (`string`): Current code for controlled use.
- `defaultValue` (`string`, default `""`): Initial code for uncontrolled use.
- `onChange` (`(value: string) => void`): Called with the full code string on every change.
- `onComplete` (`(value: string) => void`): Called when all `length` digits are filled.
- `size` (`"sm" | "md" | "lg"`, default `"md"`): Box size. Adds the class `otp-input-{size}`.
- `error` (`boolean`, default `false`): Shows the error style.
- `disabled` (`boolean`, default `false`): Disables all boxes.
- `autoFocus` (`boolean`, default `true`): Focuses the first box on mount.
- `className` (`string`): Extra classes added to the wrapper.
- `...props`: Any other attribute for the wrapper `<div>`, such as `id` or `data-*`.

## Behavior

- Accepts digits only; other characters are removed.
- Typing moves focus to the next box. Backspace clears the box, or the previous one when empty. Arrow keys move between boxes, and Delete clears the current box.
- Pasting a code fills the boxes from the start.
- The first box has `autoComplete="one-time-code"` for SMS autofill.

## Examples

### Four digits

```jsx
<OtpInput length={4} onComplete={(code) => console.log(code)} />
```

### Error

```jsx
<OtpInput value={code} onChange={setCode} error />
```

## Accessibility

- The wrapper has `role="group"` and `aria-label="One-time password"`.
- Each box is labelled "OTP digit N" and uses a numeric keyboard on mobile.

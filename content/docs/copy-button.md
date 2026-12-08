A button that copies a string to the clipboard while displaying custom content or the value being copied.

## Import Copy Button

Import `CopyButton` from Tavix:

```jsx
import { CopyButton } from "tavix";
```

## Component API

```jsx
<CopyButton
  value="Text to copy"
  className=""
  onCopy={(value) => {}}
>
  Optional content
</CopyButton>
```

### Props

- `value` (`string`, required): String written to the clipboard.
- `children` (`ReactNode`): Custom content displayed instead of `value`. The copied text still comes from `value`.
- `className` (`string`, default `""`): Additional classes applied to the component wrapper.
- `onCopy` (`(value: string) => void`): Optional callback called with `value` after copying succeeds.

## Behavior

- Uses the browser Clipboard API (`navigator.clipboard.writeText`).
- Does nothing when `value` is empty.
- Changes the action icon from copy to check after a successful copy.
- Shows `Copy` / `Copied` tooltip text and accessible button labels.
- Resets the copied state after one second.
- Logs an error to the console if the Clipboard API rejects the request.
- Requires a secure context (HTTPS or localhost).

## Examples

### Copy plain text

```jsx
<CopyButton value="npm install tavix" />
```

### Custom displayed content

```jsx
<CopyButton value="https://example.com/docs">
  Documentation URL
</CopyButton>
```

### Handle a successful copy

```jsx
<CopyButton
  value={inviteLink}
  onCopy={(copiedValue) => {
    showToast(`Copied ${copiedValue}`);
  }}
>
  Copy invite link
</CopyButton>
```

## Accessibility

- Renders a native `<button>` with an `aria-label` that changes from `Copy` to `Copied`.
- Provide meaningful visible content when using `children`.
- Keep the copy action near the value it copies.

## Notes

- The displayed content and the copied value are separate when `children` is provided.
- `onCopy` runs only after copying succeeds.
- Copied state is not persisted; it resets after one second.
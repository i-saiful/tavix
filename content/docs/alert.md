An inline message that shows success, information, warning, or error feedback, with an optional title, action, and close button.

## Import Alert

```jsx
import { Alert } from "tavix";
```

## Component API

```jsx
<Alert
  variant="success"
  title="Saved"
  closable
  onClose={() => {}}
  action={<button className="btn">Undo</button>}
>
  Your changes were saved.
</Alert>
```

### Props

- `variant` (`"info" | "success" | "warning" | "error"`, default `"info"`): Color and icon.
  - `info`: general information.
  - `success`: a completed action.
  - `warning`: something needs attention.
  - `error`: a failure or problem.
- `title` (`ReactNode`): Bold heading above the message.
- `children` (`ReactNode`): Message text.
- `icon` (`boolean`, default `true`): Shows the variant icon. Set `false` to hide it.
- `closable` (`boolean`, default `false`): Shows a close button.
- `onClose` (`() => void`): Called when the close button is clicked. The alert does not hide itself; remove it in this callback.
- `action` (`ReactNode`): Buttons or links shown under the message.
- `className` (`string`): Extra classes added to the alert.
- `...props`: Other props are passed to the root `<div>`.

## Behavior

- Each variant has its own icon.
- `error` uses `role="alert"`; the other variants use `role="status"`.
- Every part except the wrapper is optional.

## Examples

### Variants

```jsx
<Alert variant="info" title="Heads up">New version available.</Alert>
<Alert variant="success" title="Saved">Changes saved.</Alert>
<Alert variant="warning" title="Careful">Storage is almost full.</Alert>
<Alert variant="error" title="Failed">Could not save changes.</Alert>
```

### Dismissible

```jsx
const [open, setOpen] = useState(true);

{open && (
  <Alert closable onClose={() => setOpen(false)}>
    You can dismiss this message.
  </Alert>
)}
```

### Without icon

```jsx
<Alert icon={false}>Plain message.</Alert>
```

## Accessibility

- The icon is decorative and hidden from assistive technology.
- The close button is labelled "Close alert".
- Do not rely on color alone; use a clear title or message.

## Notes

- Unknown `variant` values are not handled and will have no icon.

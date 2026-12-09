An urgent dialog that asks the user to confirm or cancel, with a status icon.

## Import AlertDialog

```jsx
import { AlertDialog } from "tavix";
```

## Component API

```jsx
<AlertDialog
  open={open}
  onClose={() => setOpen(false)}
  onConfirm={handleDelete}
  title="Delete account?"
  description="This cannot be undone."
  confirmText="Delete"
  cancelText="Keep"
  variant="danger"
  icon="trash"
  loading={false}
  showClose={false}
  closeOnOverlay
  closeOnEscape
/>
```

### Props

- `open` (`boolean`, default `false`): Shows the dialog.
- `onClose` (`() => void`): Called on Cancel, the close button, overlay click or Escape.
- `onConfirm` (`() => void | Promise<void>`): Called when the confirm button is clicked. It can be async. The dialog does not close itself.
- `title` (`ReactNode`): Heading text.
- `description` (`ReactNode`): Text below the title.
- `confirmText` (`string`, default `"Confirm"`): Text of the confirm button.
- `cancelText` (`string`, default `"Cancel"`): Text of the cancel button.
- `variant` (`"default" | "warning" | "danger"`, default `"default"`): Icon color and default icon. `danger` also makes the confirm button red.
- `icon` (`string`): Icon name that replaces the default icon. Defaults: `default` is an info icon, `warning` is a triangle alert, `danger` is a circle alert.
- `loading` (`boolean`, default `false`): Shows a spinner in the confirm button and blocks all closing.
- `showClose` (`boolean`, default `false`): Shows a close (x) button. It is hidden while `loading`.
- `closeOnOverlay` (`boolean`, default `true`): Closes when the backdrop is clicked. Ignored while `loading`.
- `closeOnEscape` (`boolean`, default `true`): Closes on Escape. Ignored while `loading`.

## Behavior

- The component is controlled. Close it in `onClose` and after your action finishes.
- Page scrolling is locked while open.
- While `loading`, Cancel is disabled and the confirm button shows "Processing...".

## Examples

### Async confirm

```jsx
<AlertDialog
  open={open}
  loading={saving}
  variant="danger"
  title="Delete project?"
  onClose={() => setOpen(false)}
  onConfirm={async () => {
    setSaving(true);
    await remove();
    setSaving(false);
    setOpen(false);
  }}
/>
```

## Accessibility

Has `role="alertdialog"`, `aria-modal="true"`, and is linked to its title and description. It does not trap focus.
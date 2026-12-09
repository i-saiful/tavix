A centered dialog with a title, content and Cancel / Confirm buttons.

## Import Dialog

```jsx
import { Dialog } from "tavix";
```

## Component API

```jsx
<Dialog
  open={open}
  onClose={() => setOpen(false)}
  onConfirm={handleDelete}
  title="Delete file"
  size="md"
  closeOnOverlay
  closeOnEscape
  showClose
  showActions
  cancelLabel="Cancel"
  confirmLabel="Delete">
  This file will be removed.
</Dialog>
```

### Props

- `open` (`boolean`, default `false`): Shows the dialog. Nothing is rendered when `false`.
- `onClose` (`() => void`): Called when the dialog should close: Cancel button, close (x) button, overlay click or Escape.
- `onConfirm` (`() => void`): Called when the Confirm button is clicked. It does not close the dialog, so close it yourself.
- `title` (`ReactNode`): Heading at the top.
- `children` (`ReactNode`): Content of the dialog body.
- `size` (`"sm" | "md" | "lg" | "xl"`, default `"md"`): Width of the dialog.
- `closeOnOverlay` (`boolean`, default `true`): Closes when the dark backdrop is clicked.
- `closeOnEscape` (`boolean`, default `true`): Closes when Escape is pressed.
- `showClose` (`boolean`, default `true`): Shows the close (x) button in the header.
- `showActions` (`boolean`, default `true`): Shows the Cancel and Confirm buttons.
- `cancelLabel` (`string`, default `"Cancel"`): Text of the cancel button.
- `confirmLabel` (`string`, default `"Confirm"`): Text of the confirm button.

## Behavior

- The component is controlled. Keep `open` in your own state.
- The confirm button uses the danger style.
- The header is shown when there is a `title` or `showClose` is on.
- Page scrolling is not locked while the dialog is open.
- For a simple yes/no question with an icon, use [ConfirmationDialog](confirmation-dialog.md). For free-form content without buttons, use [Modal](modal.md).

## Examples

### Without buttons

```jsx
<Dialog open={open} onClose={close} title="Terms" showActions={false} size="lg">
  Long text here.
</Dialog>
```

## Accessibility

Has `role="dialog"` and `aria-modal="true"`. It is not linked to its title with `aria-labelledby`, and it does not trap focus.

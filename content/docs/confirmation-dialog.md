A small centered dialog that asks "Are you sure?" with an icon and two buttons.

## Import ConfirmationDialog

```jsx
import { ConfirmationDialog } from "tavix";
```

## Component API

```jsx
<ConfirmationDialog
  open={open}
  onClose={() => setOpen(false)}
  onConfirm={handleConfirm}
  title="Are you sure?"
  description="This action cannot be undone."
  confirmText="Yes, continue"
  cancelText="Cancel"
  variant="primary"
  icon="circle-question-mark"
  loading={false}
  loadingText="Processing..."
  showClose={false}
  closeOnOverlay
  closeOnEscape
/>
```

### Props

- `open` (`boolean`, default `false`): Shows the dialog.
- `onClose` (`() => void`): Called on Cancel, the close button, overlay click or Escape.
- `onConfirm` (`() => void | Promise<void>`): Called when the confirm button is clicked. It can be async. The dialog does not close itself.
- `title` (`ReactNode`, default `"Are you sure?"`): Heading text.
- `description` (`ReactNode`): Text below the title.
- `confirmText` (`string`, default `"Confirm"`): Text of the confirm button.
- `cancelText` (`string`, default `"Cancel"`): Text of the cancel button.
- `variant` (`"primary" | "danger"`, default `"primary"`): `primary` uses a question icon and a primary confirm button. `danger` uses an alert icon and a red confirm button.
- `icon` (`string`): Icon name that replaces the default icon.
- `loading` (`boolean`, default `false`): Shows a spinner in the confirm button and blocks closing.
- `loadingText` (`string`, default `"Processing..."`): Confirm button text while `loading`.
- `showClose` (`boolean`, default `false`): Shows a close (x) button in the corner. It is disabled while `loading`.
- `closeOnOverlay` (`boolean`, default `true`): Closes when the backdrop is clicked. Ignored while `loading`.
- `closeOnEscape` (`boolean`, default `true`): Closes on Escape. Ignored while `loading`.

## Behavior

- The component is controlled. Close it in `onClose` and after your action finishes.
- Page scrolling is locked while open.
- The content is centered and the two buttons share the width equally.
- It is similar to [AlertDialog](alert-dialog.md), but centered, with `primary` / `danger` variants and a customizable loading text.

## Examples

### Danger

```jsx
<ConfirmationDialog
  open={open}
  variant="danger"
  title="Delete this item?"
  confirmText="Delete"
  onClose={() => setOpen(false)}
  onConfirm={remove}
/>
```

## Accessibility

Has `role="dialog"`, `aria-modal="true"`, and is linked to its title and description. It does not trap focus.
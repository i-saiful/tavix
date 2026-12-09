A blank modal window for any content. You provide the layout inside it.

## Import Modal

```jsx
import { Modal } from "tavix";
```

## Component API

```jsx
<Modal
  open={open}
  onClose={() => setOpen(false)}
  size="md"
  position="center"
  closeOnOverlay
  closeOnEscape
  showClose>
  <div className="p-6">
    <h2>Edit profile</h2>
  </div>
</Modal>
```

### Props

- `open` (`boolean`, default `false`): Shows the modal.
- `onClose` (`() => void`): Called on the close button, overlay click or Escape.
- `children` (`ReactNode`): Content of the modal.
- `size` (`"sm" | "md" | "lg" | "xl"`, default `"md"`): Width of the modal.
- `position` (`"center" | "top" | "bottom"`, default `"center"`): Vertical position on the screen.
- `closeOnOverlay` (`boolean`, default `true`): Closes when the backdrop is clicked.
- `closeOnEscape` (`boolean`, default `true`): Closes on Escape.
- `showClose` (`boolean`, default `true`): Shows the close (x) button in the corner.

## Behavior

- The component is controlled. Keep `open` in your own state.
- Page scrolling is locked while open.
- It has no title, padding or buttons. Add your own inside `children`.
- Compared to [Dialog](dialog.md), it has no header or footer, and it does not call anything on confirm.

## Examples

### Top position

```jsx
<Modal open={open} onClose={close} position="top" size="lg">
  Content
</Modal>
```

## Accessibility

Has `role="dialog"` and `aria-modal="true"`. Add a heading inside and an `aria-label` through your content. It does not trap focus.
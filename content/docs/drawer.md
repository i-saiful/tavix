A panel that slides in from the edge of the screen.

## Import Drawer

```jsx
import { Drawer } from "tavix";
```

## Component API

```jsx
<Drawer
  open={open}
  onClose={() => setOpen(false)}
  side="right"
  size="md"
  closeOnOverlay
  closeOnEscape
  showClose>
  <div className="p-6">Filters</div>
</Drawer>
```

### Props

- `open` (`boolean`, default `false`): Shows the drawer.
- `onClose` (`() => void`): Called on the close button, overlay click or Escape.
- `children` (`ReactNode`): Content of the drawer.
- `side` (`"left" | "right" | "top" | "bottom"`, default `"right"`): Edge the drawer opens from.
- `size` (`"sm" | "md" | "lg" | "xl"`, default `"md"`): Width for `left` and `right`, height for `top` and `bottom`.
- `closeOnOverlay` (`boolean`, default `true`): Closes when the backdrop is clicked.
- `closeOnEscape` (`boolean`, default `true`): Closes on Escape.
- `showClose` (`boolean`, default `true`): Shows the close (x) button.

## Behavior

- The component is controlled. Keep `open` in your own state.
- Page scrolling is locked while open, and the drawer scrolls when its content is long.
- It has no padding or header. Add your own inside `children`.

## Examples

### Left menu

```jsx
<Drawer open={open} onClose={close} side="left" size="sm">
  <nav>Menu</nav>
</Drawer>
```

### Bottom sheet

```jsx
<Drawer open={open} onClose={close} side="bottom">
  Options
</Drawer>
```

## Accessibility

Has `role="dialog"` and `aria-modal="true"`. The close button is labelled "Close drawer". It does not trap focus.
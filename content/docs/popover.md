A button that opens a floating panel with any content.

## Import Popover

```jsx
import { Popover } from "tavix";
```

## Component API

```jsx
<Popover
  trigger="Share"
  placement="bottom-start"
  open={open}
  defaultOpen={false}
  onOpenChange={setOpen}
  closeOnOutside
  closeOnEscape
  triggerClassName="btn-outline">
  <p>Share this page with your team.</p>
</Popover>
```

### Props

- `trigger` (`ReactNode`): Content of the button that opens the popover.
- `children` (`ReactNode`): Content of the floating panel.
- `placement` (`"bottom-start" | "bottom" | "bottom-end" | "top-start" | "top" | "top-end" | "left-start" | "left" | "left-end" | "right-start" | "right" | "right-end"`, default `"bottom-start"`): Where the panel opens. The first word is the side of the button. `start` aligns to the first edge, `end` to the last edge, and no suffix centers.
- `open` (`boolean`): Open state for controlled use.
- `defaultOpen` (`boolean`, default `false`): Initial open state for uncontrolled use.
- `onOpenChange` (`(open: boolean) => void`): Called when the popover wants to open or close.
- `closeOnOutside` (`boolean`, default `true`): Closes on a click outside.
- `closeOnEscape` (`boolean`, default `true`): Closes on Escape.
- `triggerClassName` (`string`, default `""`): Extra classes added to the trigger button, such as `btn-primary`.

## Behavior

- Works controlled (`open` + `onOpenChange`) or uncontrolled (`defaultOpen`).
- Clicking the button toggles the popover.
- The panel has padding, a surface background and a shadow. It does not close when you click inside it.
- For a list of menu items, use [Dropdown](dropdown.md).

## Examples

### Controlled

```jsx
const [open, setOpen] = useState(false);

<Popover trigger="Info" open={open} onOpenChange={setOpen}>
  <Button onClick={() => setOpen(false)}>Close</Button>
</Popover>
```

### Open to the right

```jsx
<Popover trigger="Details" placement="right">
  More details
</Popover>
```

## Accessibility

The button has `aria-haspopup="dialog"`, `aria-expanded` and `aria-controls`. The panel has `role="dialog"`. It does not trap focus.

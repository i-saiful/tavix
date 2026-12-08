A short message that appears at the edge of the screen and disappears automatically. It is controlled through a `ref`.

## Import Toast

```jsx
import { Toast } from "tavix";
```

## Component API

```jsx
const toastRef = useRef(null);

<Toast
  ref={toastRef}
  position="bottom-center"
  duration={3000}
  width={30}
  onAction={(id) => {}}
  onClose={(id) => {}}
/>

toastRef.current.show("Saved", { actionLabel: "Undo" });
```

### Props

- `ref` (`Ref<{ show, dismiss }>`): Gives access to the methods below.
- `position` (`"top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"`, default `"bottom-center"`): Default position. Unknown values fall back to `bottom-center`.
- `duration` (`number`, default `3000`): Milliseconds before a toast closes. `0` keeps it open until dismissed.
- `width` (`number`): Toast width in `rem` (`30` is `30rem`). Uses the default width when omitted.
- `onAction` (`(id: number) => void`): Called when a toast's action button is clicked, unless that toast has its own `onAction`.
- `onClose` (`(id: number) => void`): Called when a toast closes, by timeout, action, or `dismiss`.

### Ref methods

- `show(message, options?)`: Shows a toast. Does nothing when `message` is empty.
- `dismiss(id)`: Closes the toast with that id.

### `show` options

- `actionLabel` (`string`): Shows an action button with this label.
- `onAction` (`(id: number) => void`): Called when this toast's action is clicked.
- `position` (same values as `position` above): Overrides the default position for this toast.
- `duration` (`number`): Overrides the default duration for this toast.

## Behavior

- Several toasts can be shown at once; they stack by position.
- Clicking the action button calls `onAction` and then closes the toast.
- The message does not wrap; keep it short.
- Toasts are removed from the page when closed.

## Examples

### Basic

```jsx
toastRef.current.show("Profile saved");
```

### Action

```jsx
toastRef.current.show("Item deleted", {
  actionLabel: "Undo",
  onAction: () => restoreItem(),
});
```

### Handle close (`onClose`)

`onClose` runs whenever a toast closes: when its duration ends, after its action is clicked, or after `dismiss(id)`. It receives the toast `id`.

```jsx
const toastRef = useRef(null);

<Toast
  ref={toastRef}
  onClose={(id) => {
    console.log(`Toast ${id} closed`);
  }}
/>

toastRef.current.show("Saved");
```

### Position and duration

```jsx
toastRef.current.show("Uploading…", { position: "top-right", duration: 0 });
```

## Accessibility

- Containers use `aria-live="polite"` and each toast has `role="status"`.
- Keep messages short, and do not use a toast as the only way to show important errors.

## Notes

- `show` does not return the toast id, so to call `dismiss` yourself, use the id passed to `onAction` or `onClose`.
- Render `Toast` once, for example near the app root.

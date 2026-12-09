A menu that opens at the pointer when the user right-clicks an area.

## Import ContextMenu

```jsx
import { ContextMenu } from "tavix";
```

## Component API

```jsx
<ContextMenu
  disabled={false}
  items={[
    { id: "copy", label: "Copy", icon: "copy", shortcut: "Ctrl+C", onClick: copy },
    { id: "sep", type: "separator" },
    { id: "delete", label: "Delete", icon: "trash", danger: true, onClick: remove },
  ]}>
  <div className="p-8">Right-click here</div>
</ContextMenu>
```

### Props

- `children` (`ReactNode`): The area that opens the menu on right-click.
- `items` (`ContextMenuItem[]`, default `[]`): The menu entries.
- `disabled` (`boolean`, default `false`): Turns the menu off. The browser's own menu is still blocked.

### ContextMenuItem

- `id` (`string`): Unique id. Used as the key.
- `label` (`ReactNode`): Item text.
- `icon` (`string`): Icon name shown before the label.
- `shortcut` (`string`): Shortcut text shown at the end. It is only a label and does not add the shortcut.
- `onClick` (`() => void`): Called when the item is clicked.
- `danger` (`boolean`): Uses the danger style.
- `disabled` (`boolean`): Disables the item.
- `type` (`"item" | "separator"`): `separator` draws a divider line.

## Behavior

- The browser's default right-click menu is replaced in the wrapped area.
- The menu opens at the pointer and is moved to stay inside the window.
- It closes after an item is clicked, on Escape, on a click outside, and on scroll.
- The wrapper takes the full width and height of its parent.
- Touch devices have no right-click, so provide another way to reach these actions.

## Examples

### Image card

```jsx
<ContextMenu items={items}>
  <img src="/photo.jpg" alt="Photo" />
</ContextMenu>
```

## Accessibility

The menu uses `role="menu"` and items use `role="menuitem"`. There is no keyboard way to open it or move between items.

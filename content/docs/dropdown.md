A button that opens a menu of items. Use it for choosing a value or running actions.

## Import Dropdown

```jsx
import { Dropdown } from "tavix";
```

## Component API

```jsx
<Dropdown
  trigger="Sort by"
  items={[
    { id: "newest", label: "Newest", icon: "clock" },
    { id: "oldest", label: "Oldest", value: "oldest" },
    { id: "sep", type: "separator" },
    { id: "export", label: "Export", type: "action", onClick: exportData },
  ]}
  value={sort}
  onChange={setSort}
  placement="bottom-start"
  disabled={false}
  textWeight="normal"
/>
```

### Props

- `trigger` (`ReactNode`): Content of the button. A chevron icon is added after it.
- `items` (`DropdownItem[]`, default `[]`): The menu entries.
- `value` (`any`): The selected value. The matching item shows a check mark and a selected style.
- `onChange` (`(value) => void`): Called with `item.value` (or `item.id`) when a non-action item is clicked.
- `placement` (`"bottom-start" | "bottom-end" | "bottom" | "top-start" | "top-end" | "top"`, default `"bottom-start"`): Where the menu opens and how it aligns with the button. `start` aligns to the left edge, `end` to the right edge, and no suffix centers.
- `disabled` (`boolean`, default `false`): Disables the button.
- `textWeight` (`"normal" | "bold"`, default `"normal"`): Font weight of the button text.

### DropdownItem

- `id` (`string`): Unique id. Used as the key, and as the value when `value` is missing.
- `label` (`ReactNode`): Item text.
- `icon` (`string`): Icon name shown before the label.
- `value` (`any`): Value sent to `onChange`. Defaults to `id`.
- `type` (`"item" | "action" | "separator"`): `separator` draws a divider line. `action` runs `onClick` but does not call `onChange`. Anything else is a normal item.
- `onClick` (`() => void`): Called when the item is clicked.
- `disabled` (`boolean`): Disables the item.

## Behavior

- Clicking an item closes the menu.
- The menu also closes on Escape and on a click outside.
- The button does not show the selected value by itself. Put it in `trigger` if you want that.
- There is no keyboard arrow navigation inside the menu.

## Examples

### Selected value in the button

```jsx
<Dropdown
  trigger={options.find((o) => o.id === value)?.label}
  items={options}
  value={value}
  onChange={setValue}
/>
```

### Actions

```jsx
<Dropdown
  trigger="Actions"
  placement="bottom-end"
  items={[
    { id: "edit", label: "Edit", type: "action", onClick: edit },
    { id: "delete", label: "Delete", type: "action", onClick: remove },
  ]}
/>
```

## Accessibility

The button has `aria-haspopup="menu"` and `aria-expanded`. The menu uses `role="menu"` and items use `role="menuitem"`.
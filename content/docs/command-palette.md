A searchable list of commands in a dialog, controlled by the keyboard.

## Import CommandPalette

```jsx
import { CommandPalette } from "tavix";
```

## Component API

```jsx
<CommandPalette
  open={open}
  onClose={() => setOpen(false)}
  placeholder="Search commands..."
  commands={[
    {
      id: "navigation",
      label: "Navigation",
      items: [
        {
          id: "home",
          label: "Go to Home",
          description: "Open the home page",
          icon: "home",
          keywords: ["start", "main"],
          onSelect: () => navigate("/"),
        },
      ],
    },
  ]}
/>
```

### Props

- `open` (`boolean`, default `false`): Shows the palette.
- `onClose` (`() => void`): Called on Escape, on a click on the backdrop, and after a command runs.
- `commands` (`CommandGroup[]`, default `[]`): Groups of commands.
- `placeholder` (`string`, default `"Search commands..."`): Placeholder of the search input.

### CommandGroup

- `id` (`string`): Unique id of the group.
- `label` (`string`): Heading shown above the group.
- `items` (`Command[]`): Commands in the group. `commands` is also accepted as the field name.

### Command

- `id` (`string`): Unique id.
- `label` (`string`): Command text.
- `description` (`string`): Small text under the label.
- `icon` (`string`): Icon name shown before the label.
- `keywords` (`string[]`): Extra words used for searching.
- `onSelect` (`(command) => void`): Called when the command is chosen.
- `disabled` (`boolean`): Shows the command but it cannot be chosen.
- `hidden` (`boolean`): Removes the command from the list.
- `closeOnSelect` (`boolean`, default `true`): Set to `false` to keep the palette open after the command runs.

## Behavior

- The component is controlled. It does not open itself, so add your own shortcut (for example Ctrl+K) that sets `open`.
- Search matches the label, description and keywords, ignoring case.
- Groups with no matching commands are hidden. "No commands found" is shown when nothing matches.
- Keyboard: Arrow Up and Down move the highlight and wrap around, Enter runs the highlighted command, Escape closes. The mouse pointer also sets the highlight.
- The search is cleared and focused each time the palette opens.
- Page scrolling is locked while open.

## Examples

### Open with Ctrl+K

```jsx
useEffect(() => {
  const onKeyDown = (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      setOpen(true);
    }
  };

  document.addEventListener("keydown", onKeyDown);
  return () => document.removeEventListener("keydown", onKeyDown);
}, []);
```

## Accessibility

Has `role="dialog"`, `aria-modal="true"` and the label "Command palette". The input has the label "Search commands".

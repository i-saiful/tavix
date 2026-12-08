An expandable hierarchical list for navigating nested items such as folders or categories.

## Import Tree View

```jsx
import { TreeView } from "tavix";
```

## Component API

```jsx
<TreeView
  items={items}
  defaultSelectedId="readme"
  defaultExpandedIds={["src"]}
  curved={false}
  showIcons={false}
  onSelect={(item) => {}}
/>
```

### Props

- `items` (`TreeItem | TreeItem[]`): Root item or list of root items.
- `defaultSelectedId` (`string | number`): Item selected initially.
- `defaultExpandedIds` (`(string | number)[]`): Items expanded initially. Defaults to all root items.
- `curved` (`boolean`, default `false`): Uses the curved connector style and hides the expand arrows.
- `showIcons` (`boolean`, default `false`): Shows each item's `icon` instead of the expand arrow.
- `onSelect` (`(item: TreeItem) => void`): Called with the clicked item.

### Item shape

```js
{
  id: "src",          // required, unique
  label: "src",       // text shown
  icon: "folder",     // optional icon name, used with showIcons
  children: [],       // optional nested items
}
```

## Behavior

- Clicking a row selects it and calls `onSelect`.
- Clicking a row that has children also expands or collapses it.
- Selection and expansion are managed internally; there is no controlled mode.

## Examples

### Basic

```jsx
<TreeView
  items={[
    {
      id: "src",
      label: "src",
      children: [{ id: "app", label: "App.jsx" }],
    },
    { id: "readme", label: "README.md" },
  ]}
  onSelect={(item) => console.log(item.id)}
/>
```

### With icons

```jsx
<TreeView items={items} showIcons />
```

## Accessibility

- Rows are click targets only; there are no tree roles or keyboard handlers yet, so add them if keyboard use is required.

## Notes

- Each item needs a unique `id`.
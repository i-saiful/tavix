A tab list that shows one content panel at a time.

## Import Tabs

```jsx
import { Tabs } from "tavix";
```

## Component API

```jsx
<Tabs
  items={[
    { value: "overview", label: "Overview", content: <p>Overview</p> },
    { value: "activity", label: "Activity", badge: 3, content: () => <p>Activity</p> },
    { value: "settings", label: "Settings", icon: <Icon name="settings" />, disabled: true },
  ]}
  value={tab}
  onChange={setTab}
  variant="line"
  size="md"
  orientation="horizontal"
  fullWidth={false}
  activation="automatic"
  className="my-4"
/>
```

### Props

- `items` (`TabItem[]`, default `[]`): The tabs and their content.
- `value` (`string`): Active tab for controlled use. Match it to an item `value`.
- `defaultValue` (`string`): Initial tab for uncontrolled use. The first enabled tab is used when it is missing.
- `onChange` (`(value: string) => void`): Called with the item `value` when a tab is chosen.
- `variant` (`"line" | "pill"`, default `"line"`): `line` shows an underline under the active tab. `pill` shows a filled rounded tab.
- `size` (`"sm" | "md" | "lg"`, default `"md"`): Tab size.
- `orientation` (`"horizontal" | "vertical"`, default `"horizontal"`): `horizontal` puts the tabs in a row above the panel. `vertical` stacks them in a column. It also sets which arrow keys move between tabs.
- `fullWidth` (`boolean`, default `false`): Makes the tabs fill the available width.
- `activation` (`"automatic" | "manual"`, default `"automatic"`): `automatic` selects a tab as soon as it gets focus from the arrow keys. `manual` only moves focus, and Enter or Space selects.
- `className` (`string`, default `""`): Extra classes added to the wrapper.

### TabItem

- `value` (`string`): Unique id of the tab. Required.
- `label` (`ReactNode`): Tab text.
- `content` (`ReactNode | () => ReactNode`): Panel content. A function is called only when the tab is active.
- `icon` (`ReactNode`): Element shown before the label, for example an `<Icon />`.
- `badge` (`string | number`): Small count or text shown after the label. `0` is shown too.
- `disabled` (`boolean`): Disables the tab. It is skipped by keyboard navigation.

## Behavior

- Works controlled (`value` + `onChange`) or uncontrolled (`defaultValue`).
- Only the active panel is rendered. Inactive panels are removed from the page.
- Arrow keys move between enabled tabs and wrap around. Left and Right are used for `horizontal`, Up and Down for `vertical`. Home and End jump to the first and last enabled tab.
- When the tabs do not fit, the list scrolls sideways.

## Examples

### Pill variant

```jsx
<Tabs items={items} variant="pill" size="sm" />
```

### Vertical

```jsx
<Tabs items={items} orientation="vertical" />
```

### Manual activation

```jsx
<Tabs items={items} activation="manual" />
```

## Accessibility

- Uses `role="tablist"`, `role="tab"` and `role="tabpanel"` with `aria-selected`, `aria-controls` and `aria-labelledby`.
- Only the active tab is in the tab order. Use the arrow keys to move between tabs.

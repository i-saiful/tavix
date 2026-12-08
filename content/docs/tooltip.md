A small text popup that appears when an element is hovered or focused.

## Import Tooltip

```jsx
import { Tooltip } from "tavix";
```

## Component API

```jsx
<Tooltip content="Copy to clipboard" position="top" width="max-content" disabled={false}>
  <button className="btn">Copy</button>
</Tooltip>
```

### Props

- `children` (`ReactNode`): The element that triggers the tooltip.
- `content` (`ReactNode`): Tooltip text. Nothing is shown when empty.
- `position` (`"top" | "bottom" | "left" | "right"`, default `"top"`): Where the tooltip appears relative to the trigger.
- `disabled` (`boolean`, default `false`): Prevents the tooltip from showing.
- `width` (`string`, default `"max-content"`): Tooltip width as a CSS value, for example `"200px"`. Set a width for long text so it wraps.

## Behavior

- Shows on mouse enter and on focus, and hides on mouse leave and on blur.
- Renders a wrapping `<span>` around `children`.
- Text wraps and is justified when it reaches the given `width`.

## Examples

### Positions

```jsx
<Tooltip content="Top" position="top"><button className="btn">Top</button></Tooltip>
<Tooltip content="Bottom" position="bottom"><button className="btn">Bottom</button></Tooltip>
<Tooltip content="Left" position="left"><button className="btn">Left</button></Tooltip>
<Tooltip content="Right" position="right"><button className="btn">Right</button></Tooltip>
```

### Fixed width

```jsx
<Tooltip content="A longer explanation that wraps onto several lines." width="220px">
  <button className="btn">Help</button>
</Tooltip>
```

### Disabled

```jsx
<Tooltip content="Hidden" disabled>
  <button className="btn">No tooltip</button>
</Tooltip>
```

## Accessibility

- The tooltip has `role="tooltip"` and also opens on keyboard focus.
- The trigger is not linked with `aria-describedby`, so keep an accessible name (for example `aria-label`) on icon-only triggers.
- Do not put essential information only in a tooltip.

## Notes

- Tooltips cannot contain interactive content because they close when the pointer leaves the trigger.

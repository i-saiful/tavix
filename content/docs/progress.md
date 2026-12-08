A horizontal bar that shows how much of a task is complete, or an unknown amount of work.

## Import Progress

```jsx
import { Progress } from "tavix";
```

## Component API

```jsx
<Progress
  value={60}
  max={100}
  size="md"
  variant="primary"
  label="Uploading"
  showValue
/>
```

### Props

- `value` (`number`, default `0`): Current progress.
- `max` (`number`, default `100`): Value that means complete. A `max` of 0 or less is treated as `100`.
- `size` (`"sm" | "md" | "lg"`, default `"md"`): Bar height: `sm` 4px, `md` 8px, `lg` 12px.
- `variant` (`"primary" | "success" | "warning" | "error" | "info"`, default `"primary"`): Bar color.
- `label` (`ReactNode`): Text shown above the bar.
- `showValue` (`boolean`, default `false`): Shows the rounded percentage. Hidden when `indeterminate`.
- `indeterminate` (`boolean`, default `false`): Shows an animated bar for work with unknown length.
- `className` (`string`): Extra classes added to the root.
- `...props`: Other props are passed to the root `<div>`.

## Behavior

- The percentage is `value / max` and is limited to 0–100%.
- When `indeterminate`, the bar width is not set and `aria-valuenow` is omitted.

## Examples

### Basic

```jsx
<Progress value={40} />
```

### Label and value

```jsx
<Progress value={75} label="Storage" showValue variant="warning" />
```

### Indeterminate

```jsx
<Progress indeterminate label="Loading" />
```

### Custom range

```jsx
<Progress value={3} max={5} showValue />
```

## Accessibility

- The bar uses `role="progressbar"` with `aria-valuemin`, `aria-valuemax`, and `aria-valuenow`.
- The progress bar has no accessible name by default; pass `aria-label` or use `label` text nearby.

## Notes

- `label` is not connected to the bar with `aria-labelledby`.

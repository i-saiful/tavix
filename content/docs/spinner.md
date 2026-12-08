A circular loading indicator.

## Import Spinner

```jsx
import { Spinner } from "tavix";
```

## Component API

```jsx
<Spinner size="md" variant="brand" label="Loading" className="" />
```

### Props

- `size` (`"sm" | "md" | "lg" | "xl" | "xxl"`, default `"md"`): Spinner size.
  - `sm`: 16px
  - `md`: 24px
  - `lg`: 32px
  - `xl`: 48px
  - `xxl`: 64px
- `variant` (`"brand" | "secondary" | "success" | "warning" | "error" | "info" | "inverse"`, default `"brand"`): Color. Use `inverse` on dark or colored backgrounds.
- `label` (`string`, default `"Loading"`): Accessible label.
- `className` (`string`, default `""`): Extra classes added to the spinner.

## Behavior

- Renders a `<span>` with `role="status"` and `aria-label`.
- The spinner is only the indicator; it does not hide or disable anything.

## Examples

### Sizes

```jsx
<Spinner size="sm" />
<Spinner size="md" />
<Spinner size="lg" />
<Spinner size="xl" />
<Spinner size="xxl" />
```

### Variants

```jsx
<Spinner variant="success" />
<Spinner variant="error" />
```

### Custom label

```jsx
<Spinner label="Saving changes" />
```

## Accessibility

- Use a specific `label` when the default "Loading" is not clear.

## Notes

- Sizes and variants are applied as `spinner--{size}` and `spinner--{variant}` classes.

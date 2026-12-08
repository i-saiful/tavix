A compact label for status, category, count, or other short information.

## Import Badge

```jsx
import { Badge } from "tavix";
```

## Component API

```jsx
<Badge variant="success" size="md" appearance="soft" icon="check-circle" className="">
  Active
</Badge>
```

### Props

- `children` (`ReactNode`): Badge content.
- `variant` (`"neutral" | "brand" | "success" | "warning" | "error" | "info"`, default `"neutral"`): Color treatment. Unknown values fall back to `neutral`.
- `size` (`"sm" | "md"`, default `"md"`): Badge size. Unknown values fall back to `md`.
- `appearance` (`"soft" | "solid"`, default `"soft"`): `soft` is a light tinted background; `solid` is a filled background. Unknown values fall back to `soft`.
- `radius` (`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`, default `"full"`): Corner radius: `none` 0, `xs` 2px, `sm` 4px, `md` 8px, `lg` 12px, `xl` 16px, `full` pill shape. Unknown values fall back to `full`.
- `icon` (`string`): Registered icon name shown before the content.
- `className` (`string`, default `""`): Extra classes added to the badge.
- `...props`: Other props are passed to the root `<span>`.

## Behavior

- Renders a non-interactive `<span>`.
- Long content is clipped inside the badge.
- The icon is hidden from assistive technology.

## Examples

### Variants

```jsx
<Badge variant="neutral">Draft</Badge>
<Badge variant="brand">Featured</Badge>
<Badge variant="success">Active</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="error">Failed</Badge>
<Badge variant="info">Info</Badge>
```

### Appearance and size

```jsx
<Badge appearance="soft" size="sm">Soft</Badge>
<Badge appearance="solid" size="md">Solid</Badge>
```

### Radius

```jsx
<Badge radius="none">None</Badge>
<Badge radius="sm">Small</Badge>
<Badge radius="full">Full</Badge>
```

### With icon

```jsx
<Badge variant="success" icon="check-circle">Verified</Badge>
```

## Accessibility

- Do not rely on color alone to communicate status.
- Use `aria-label` when a short badge, such as a count, needs more context.
- Badge is not interactive; use a button or link for actions.

## Notes

- Additional props such as `aria-label` or `title` go to the root `<span>`.

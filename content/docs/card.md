A bordered surface for grouping related content.

## Import Card

```jsx
import { Card } from "tavix";
```

## Component API

```jsx
<Card className="flex flex-col gap-3">
  <h3>Title</h3>
  <p>Card content</p>
</Card>
```

### Props

- `children` (`ReactNode`): Content inside the card.
- `className` (`string`, default `""`): Extra classes added after the base classes.
- `...props`: Any other native `<div>` attribute, such as `id`, `style`, `onClick`, `role`, `aria-label`.

## Behavior

- Renders a `<div>` that is full width, with a surface background, border, large radius and a small shadow.
- Padding is responsive: `p-4` by default, `p-5` from `md`, `p-6` from `lg`.
- The card has no header or footer slots. Lay out the inside yourself.

## Examples

### Card grid

```jsx
<Grid>
  <Card>One</Card>
  <Card>Two</Card>
  <Card>Three</Card>
</Grid>
```

### Clickable card

```jsx
<Card role="button" tabIndex={0} onClick={open}>Open details</Card>
```

## Accessibility

A plain `<div>` has no role. If the card is interactive, add a role, `tabIndex` and keyboard handling.
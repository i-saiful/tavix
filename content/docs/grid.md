A responsive CSS grid wrapper with a configurable gap and either fixed or auto-fitting columns.

## Import Grid

```jsx
import { Grid } from "tavix";
```

## Component API

```jsx
<Grid gap={4} columns={3} minWidth={250} className="items-start">
  <Card>One</Card>
  <Card>Two</Card>
  <Card>Three</Card>
</Grid>
```

### Props

- `children` (`ReactNode`): Grid items.
- `gap` (`0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 20 | 24`, default `4`): Space between items. Maps to the `gap-{n}` utility.
- `columns` (`1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12`): Fixed number of columns. Maps to `grid-cols-{n}`. When omitted, columns auto-fit using `minWidth`.
- `minWidth` (`number`, default `250`): Minimum column width in pixels for auto-fit. Ignored when `columns` is set.
- `className` (`string`, default `""`): Extra classes added after the base classes.
- `...props`: Any other native `<div>` attribute, such as `id`, `style`, `role`.

## Behavior

- Without `columns`, the grid uses `repeat(auto-fit, minmax(minWidth, 1fr))`, so columns wrap as the space shrinks.
- With `columns`, the column count is fixed at every screen size. It is not responsive.
- Only the values listed above have a matching utility class. Other `gap` or `columns` values add a class that has no style.
- `minWidth` is passed as the CSS variable `--grid-min-width`. A `style` prop you pass replaces it, so set `--grid-min-width` yourself if you also pass `style`.

## Examples

### Auto-fit

```jsx
<Grid minWidth={200}>
  <Card>A</Card>
  <Card>B</Card>
  <Card>C</Card>
</Grid>
```

### Fixed columns

```jsx
<Grid columns={2} gap={6}>
  <Card>A</Card>
  <Card>B</Card>
</Grid>
```

### Responsive columns

```jsx
<Grid className="grid-cols-1 md:grid-cols-3">
  <Card>A</Card>
  <Card>B</Card>
  <Card>C</Card>
</Grid>
```
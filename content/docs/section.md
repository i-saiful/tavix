# Section

A centered, width-limited block that groups a part of a page, rendered as a `<section>` element.

## Import Section

```jsx
import { Section } from "tavix";
```

## Component API

```jsx
<Section className="flex flex-col gap-6" aria-labelledby="features-title">
  <h2 id="features-title">Features</h2>
</Section>
```

### Props

- `children` (`ReactNode`): Section content.
- `className` (`string`, default `""`): Extra classes added after the base classes.
- `...props`: Any other native `<section>` attribute, such as `id`, `style`, `aria-labelledby`.

## Behavior

- Renders a full-width `<section>` centered with `mx-auto` and limited to a max width of `1440px`.
- Padding is responsive: `p-4` by default, `p-6` from `sm`, `p-8` from `md`, `p-10` from `lg`, and `3rem` (`--space-12`) from 1280px.

## Examples

### Page layout

```jsx
<Main>
  <Section>
    <Grid columns={3}>
      <Card>One</Card>
      <Card>Two</Card>
      <Card>Three</Card>
    </Grid>
  </Section>
</Main>
```

## Accessibility

A `<section>` is only exposed as a landmark when it has an accessible name. Add `aria-labelledby` or `aria-label` if it should be one.
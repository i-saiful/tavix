# Main

The main content area of a page, rendered as a `<main>` element.

## Import Main

```jsx
import { Main } from "tavix";
```

## Component API

```jsx
<Main className="flex flex-col gap-6">
  <h1>Dashboard</h1>
</Main>
```

### Props

- `children` (`ReactNode`): Page content.
- `className` (`string`, default `""`): Extra classes added after the base classes.
- `...props`: Any other native `<main>` attribute, such as `id`, `style`, `role`.

## Behavior

- Renders a full-width `<main>` with responsive padding: `p-6` by default, `p-8` from `md`, `p-10` from `lg`.
- It has no max width and does not center its content. Use [Section](section.md) inside it for that.

## Examples

### With sections

```jsx
<Main>
  <Section>
    <h1>Welcome</h1>
  </Section>
</Main>
```

## Accessibility

`<main>` is a landmark. Use only one per page.
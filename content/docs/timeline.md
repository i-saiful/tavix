A compound component for showing events in order, horizontally or vertically.

## Import Timeline

```jsx
import { Timeline } from "tavix";
```

## Component API

```jsx
<Timeline orientation="vertical" className="">
  <Timeline.Item
    title="Order placed"
    description="We received your order."
    time="10:00 AM"
    status="success"
  />
</Timeline>
```

### Timeline props

- `children` (`ReactNode`): `Timeline.Item` elements.
- `orientation` (`"horizontal" | "vertical"`, default `"horizontal"`): Layout direction. Any value other than `"horizontal"` is treated as `"vertical"`.
- `className` (`string`, default `""`): Extra classes added to the timeline.

### Timeline.Item props

- `title` (`ReactNode`): Event heading.
- `description` (`ReactNode`): Short text under the title.
- `time` (`ReactNode`): Time or date shown above the title.
- `icon` (`ReactNode`): Custom marker content. Shows a dot when omitted.
- `status` (`"default" | "success" | "warning" | "error" | "brand"`, default `"default"`): Marker color. `default` uses the neutral icon color, `success` is green, `warning` is amber, `error` is red, and `brand` uses the brand color.
- `children` (`ReactNode`): Extra content shown below the description.
- `className` (`string`, default `""`): Extra classes added to the item.

## Behavior

- Every part (`title`, `description`, `time`, `icon`) is optional and rendered only when provided.
- Items are purely presentational and have no interaction.

## Examples

### Vertical timeline

```jsx
<Timeline orientation="vertical">
  <Timeline.Item title="Placed" time="Mon" status="success" />
  <Timeline.Item title="Shipped" time="Tue" description="On the way." />
  <Timeline.Item title="Delivered" time="Thu" />
</Timeline>
```

### Custom icon and content

```jsx
<Timeline.Item title="Review" icon={<Icon name="check" />}>
  <a href="/review">View review</a>
</Timeline.Item>
```

## Accessibility

- Titles render as `<h3>`; keep heading levels consistent with the page.
- Do not rely on marker color alone to communicate status.

## Notes

- The default orientation is horizontal.

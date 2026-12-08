A placeholder shown while content is loading.

## Import Skeleton

```jsx
import { Skeleton } from "tavix";
```

## Component API

```jsx
<Skeleton variant="text" width="60%" height={16} radius={4} className="" />
```

### Props

- `variant` (`"text" | "title" | "avatar" | "thumbnail" | "button" | "input" | "card"`, default `"text"`): Shape preset.
  - `text`: full-width line with small radius.
  - `title`: 60%-width line with small radius.
  - `avatar`: fully rounded circle.
  - `thumbnail`: full-width image block.
  - `button`: button-shaped block.
  - `input`: full-width input-shaped block.
  - `card`: full-width block with a large radius.
- `width` (`number | string`): Overrides the preset width. Numbers are pixels.
- `height` (`number | string`): Overrides the preset height. Numbers are pixels.
- `radius` (`number | string`): Overrides the border radius.
- `className` (`string`, default `""`): Extra classes added to the skeleton.
- `...props`: Other props are passed to the root `<span>`.

## Behavior

- Renders a `<span>` with `aria-hidden="true"`.
- The skeleton has no content and is purely visual.

## Examples

### Text lines

```jsx
<Skeleton variant="title" />
<Skeleton />
<Skeleton width="80%" />
```

### Avatar

```jsx
<Skeleton variant="avatar" width={40} height={40} />
```

### Card

```jsx
<Skeleton variant="card" height={120} />
```

### Loading state

```jsx
{loading ? <Skeleton variant="thumbnail" height={180} /> : <img src={src} alt="" />}
```

## Accessibility

- Skeletons are hidden from assistive technology. Set `aria-busy` on the loading region so users know content is loading.

## Notes

- Set `width` and `height` for `avatar` and `button`, which have no preset width.
- Unknown `variant` values add no preset shape classes.

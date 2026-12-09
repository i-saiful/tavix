A grid of images where each image opens in a full-screen preview.

## Import ImageGallery

```jsx
import { ImageGallery } from "tavix";
```

## Component API

```jsx
<ImageGallery
  images={[
    { id: "a", content: <img src="/photos/a.jpg" alt="A" /> },
    { id: "b", content: <img src="/photos/b.jpg" alt="B" /> },
  ]}
  columns={3}
  gap="md"
  layout="grid"
  className="my-6"
/>
```

### Props

- `images` (`Array<{ id?, content }>`, default `[]`): Items to show. `content` is a React node, usually an `<img>`. `id` is used as the key; the index is used when it is missing. Renders nothing when the list is empty.
- `columns` (`1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12`, default `3`): Number of grid columns.
- `gap` (`"sm" | "md" | "lg"`, default `"md"`): Space between images. `sm` is `gap-2`, `md` is `gap-4`, `lg` is `gap-6`. Any other value gives no gap.
- `layout` (`"grid" | "masonry"`, default `"grid"`): `grid` uses equal cells. `masonry` makes some images span two columns (wide) or two rows (tall).
- `className` (`string`, default `""`): Extra classes added to the gallery wrapper.

## Behavior

- Each image is an [ImagePreview](image-preview.md), so clicking opens the overlay.
- In `masonry`, the size of each item (wide, tall or standard) is chosen from its `id`, so it stays the same between renders. Set stable `id` values.
- The column count is fixed at every screen size. For responsive columns, pass `className="grid-cols-1 md:grid-cols-3"` and set `columns` to match your smallest screen.

## Examples

### Masonry

```jsx
<ImageGallery images={photos} columns={4} gap="sm" layout="masonry" />
```

### Two columns, large gap

```jsx
<ImageGallery images={photos} columns={2} gap="lg" />
```

## Accessibility

- Give every `<img>` in `content` an `alt` text.
- Each trigger is a button labelled "Preview image".
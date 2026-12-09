Wraps an image (or any content) in a button that opens it in a full-screen overlay.

## Import ImagePreview

```jsx
import { ImagePreview } from "tavix";
```

## Component API

```jsx
<ImagePreview className="rounded">
  <img src="/photos/lake.jpg" alt="Lake at sunrise" />
</ImagePreview>
```

### Props

- `children` (`ReactNode`): The content to show and to enlarge, usually an `<img>`. Nothing is rendered when empty.
- `className` (`string`, default `""`): Extra classes added to the trigger button.

## Behavior

- The content is shown inside a button. Clicking it opens an overlay with the same content.
- The overlay closes on Escape, on a click on the dark backdrop, or with the close (x) button.
- While open, page scrolling is locked.
- The same `children` are rendered twice (thumbnail and overlay), so do not use `id` on them.
- It has no `src` prop and no zoom, caption or navigation.

## Examples

### Thumbnail

```jsx
<ImagePreview>
  <img src="/photos/lake.jpg" alt="Lake" width={160} />
</ImagePreview>
```

### Several images

Use [ImageGallery](image-gallery.md) to lay out many previews.

## Accessibility

- The trigger has `aria-label="Preview image"`. The close button has `aria-label="Close image preview"`.
- The overlay has `role="dialog"` and `aria-modal="true"`.
- Give the image an `alt` text. It does not trap focus inside the overlay.

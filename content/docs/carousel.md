A slider that shows one slide at a time, with arrows, optional indicators, keyboard navigation, and a loading state.

## Import Carousel

```jsx
import { Carousel } from "tavix";
```

## Component API

```jsx
<Carousel
  defaultIndex={0}
  loop
  showArrows
  showIndicators={false}
  loading={false}
  onChange={(index) => {}}
  className=""
>
  <div>Slide 1</div>
  <div>Slide 2</div>
</Carousel>
```

### Props

- `children` (`ReactNode`): Slides. Each child is one slide.
- `activeIndex` (`number`): Controlled active slide. When set, update it from `onChange`.
- `defaultIndex` (`number`, default `0`): Initial slide for uncontrolled use.
- `onChange` (`(index: number) => void`): Called with the new slide index.
- `loop` (`boolean`, default `true`): Wraps from last to first slide and back. When `false`, arrows disable at the ends.
- `showArrows` (`boolean`, default `true`): Shows previous/next arrows (only with more than one slide).
- `showIndicators` (`boolean`, default `false`): Shows clickable slide dots (only with more than one slide).
- `loading` (`boolean`, default `false`): Shows a skeleton instead of slides and hides controls.
- `className` (`string`, default `""`): Extra classes added to the carousel.

## Behavior

- Uncontrolled by default; pass `activeIndex` to control it.
- Left and right arrow keys change slides.
- The keyboard listener is attached to the window, so it reacts to arrow keys anywhere on the page.

## Examples

### Basic

```jsx
<Carousel>
  <img src="/a.jpg" alt="First" />
  <img src="/b.jpg" alt="Second" />
</Carousel>
```

### With indicators, no looping

```jsx
<Carousel showIndicators loop={false}>
  <div>One</div>
  <div>Two</div>
  <div>Three</div>
</Carousel>
```

### Controlled

```jsx
const [index, setIndex] = useState(0);

<Carousel activeIndex={index} onChange={setIndex}>
  <div>One</div>
  <div>Two</div>
</Carousel>
```

## Accessibility

- Root uses `role="region"` with `aria-roledescription="carousel"`.
- Each slide is a group labelled "N of total".
- Arrows and indicators are buttons with `aria-label`s; the active indicator sets `aria-current`.
- `aria-busy` reflects `loading`.

## Notes

- Arrow-key navigation is global, so avoid multiple carousels on one page if that is a problem.
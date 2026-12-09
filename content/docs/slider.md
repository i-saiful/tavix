A range slider with a filled progress track.

## Import Slider

```jsx
import { Slider } from "tavix";
```

## Component API

```jsx
<Slider
  min={0}
  max={100}
  step={5}
  value={volume}
  onChange={(e) => setVolume(Number(e.target.value))}
  disabled={false}
/>
```

### Props

- `min` (`number`, default `0`): Lowest value.
- `max` (`number`, default `100`): Highest value.
- `step` (`number`, default `1`): Increment between values.
- `value` (`number`): Current value for controlled use.
- `defaultValue` (`number`, default `0`): Initial value for uncontrolled use. Ignored when `value` is set.
- `onChange` (`(event) => void`): Called when the value changes. Read `event.target.value` (a string).
- `disabled` (`boolean`, default `false`): Disables the slider.
- `className` (`string`): Extra classes added to the wrapper.
- `...props`: Any other native `<input type="range">` attribute, such as `name`, `id`, `aria-label`.

## Behavior

- The filled portion of the track is computed from the current value, `min` and `max`.
- With `value` you must also pass `onChange`, or the slider is read-only.

## Examples

### Uncontrolled

```jsx
<Slider defaultValue={30} aria-label="Brightness" />
```

### Custom range

```jsx
<Slider min={10} max={50} step={10} defaultValue={20} />
```

## Accessibility

- Uses a native range input, so arrow keys, Home and End work.
- Add `aria-label` when there is no visible label.
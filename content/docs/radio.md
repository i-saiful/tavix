A styled radio input.

## Import Radio

```jsx
import { Radio } from "tavix";
```

## Component API

```jsx
<Radio
  name="plan"
  value="pro"
  checked={plan === "pro"}
  onChange={(e) => setPlan(e.target.value)}
  size="24px"
  disabled={false}
/>
```

### Props

- `disabled` (`boolean`, default `false`): Disables the radio.
- `size` (`string`): CSS size applied as `font-size` to the wrapper, for example `"20px"` or `"1.5rem"`. The icon scales with it.
- `className` (`string`): Extra classes added to the wrapper `<span>`.
- `...props`: Any other native `<input type="radio">` attribute, such as `id`, `name`, `value`, `checked`, `defaultChecked`, `onChange`, `required`, `aria-label`.

## Behavior

- Radios with the same `name` form a group; only one can be selected.
- Works controlled (`checked` + `onChange`) or uncontrolled (`defaultChecked`).
- The component renders only the radio. It has no `label` prop, so pair it with a `<label>`.

## Examples

### Group

```jsx
<label className="flex items-center gap-2">
  <Radio name="plan" value="free" defaultChecked /> Free
</label>
<label className="flex items-center gap-2">
  <Radio name="plan" value="pro" /> Pro
</label>
```

### Disabled

```jsx
<Radio name="plan" value="team" disabled />
```

## Accessibility

- Uses a native radio, so arrow keys move between radios in a group.
- Provide a `<label>` or `aria-label`.

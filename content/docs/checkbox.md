A styled checkbox input.

## Import Checkbox

```jsx
import { Checkbox } from "tavix";
```

## Component API

```jsx
<Checkbox
  id="terms"
  name="terms"
  checked={checked}
  onChange={(e) => setChecked(e.target.checked)}
  size="24px"
  disabled={false}
/>
```

### Props

- `disabled` (`boolean`, default `false`): Disables the checkbox.
- `size` (`string`): CSS size applied as `font-size` to the wrapper, for example `"20px"` or `"1.5rem"`. The icon scales with it.
- `className` (`string`): Extra classes added to the wrapper `<span>`.
- `...props`: Any other native `<input type="checkbox">` attribute, such as `id`, `name`, `value`, `checked`, `defaultChecked`, `onChange`, `required`, `aria-label`.

## Behavior

- Works controlled (`checked` + `onChange`) or uncontrolled (`defaultChecked`).
- The real `<input>` is stretched over a custom icon, so clicks and keyboard behave like a native checkbox.
- The component renders only the box. It has no `label` prop, so pair it with a `<label>`.

## Examples

### With a label

```jsx
<label htmlFor="news" className="flex items-center gap-2">
  <Checkbox id="news" defaultChecked />
  Subscribe to newsletter
</label>
```

### Size and disabled

```jsx
<Checkbox size="28px" />
<Checkbox disabled />
```

## Accessibility

- Uses a native checkbox, so keyboard (Space) and screen readers work as usual.
- Provide a `<label>` or `aria-label`.

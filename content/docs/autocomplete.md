A text field that filters a list of options as you type.

## Import Autocomplete

```jsx
import { Autocomplete } from "tavix";
```

## Component API

```jsx
<Autocomplete
  label="City"
  name="city"
  options={[
    { value: "dhaka", label: "Dhaka" },
    { value: "paris", label: "Paris", disabled: true },
  ]}
  value={city}
  onChange={(value, option) => setCity(value)}
  placeholder="Search..."
  menuPlacement="bottom"
  noOptionsText="No results"
  loading={false}
  helperText="Start typing"
  required
/>
```

### Props

- `label` (`ReactNode`): Label shown above the field.
- `options` (`Array<{ value, label, disabled? }>`, default `[]`): Choices. `label` must be a string because it is used for filtering. `value` must be unique. `disabled: true` makes one option unselectable.
- `value` (`any`, default `""`): Selected option value. Always controlled; keep it in state.
- `onChange` (`(value, option) => void`): Called with `(option.value, option)` on selection. Called with `("", null)` when the user types or clears the field.
- `placeholder` (`string`, default `"Search..."`): Placeholder text.
- `menuPlacement` (`"bottom" | "top"`, default `"bottom"`): Where the list opens relative to the field.
- `loading` (`boolean`, default `false`): Shows a spinner and a "Loading..." row instead of options.
- `noOptionsText` (`ReactNode`): Text shown when nothing matches. When omitted, the list is hidden if there are no matches.
- `renderOption` (`(option) => ReactNode`): Custom content for each option row.
- `error` (`ReactNode`): Error message. Turns the field red and replaces `helperText`.
- `helperText` (`ReactNode`): Hint shown below the field when there is no `error`.
- `required` (`boolean`, default `false`): Adds a `*` to the label.
- `disabled` (`boolean`, default `false`): Disables the field.
- `name` (`string`): Native input name.
- `className` (`string`): Extra classes added to the wrapper.
- `...props`: Any other native `<input>` attribute, such as `id`, `onBlur`, `aria-label`.

## Behavior

- Filtering is a case-insensitive "contains" match on `label`.
- Typing clears the selected value (`onChange("", null)`) until an option is picked again.
- Opens on focus. Arrow Up/Down move the highlight and wrap, Enter selects, Escape closes and restores the selected label.
- A clear (x) button appears when the field has text; a chevron button toggles the list.
- Filtering is done locally. For server search, update `options` and set `loading` yourself.

## Examples

### Custom option

```jsx
<Autocomplete
  options={users}
  value={userId}
  onChange={setUserId}
  renderOption={(o) => <span>{o.label} <small>{o.email}</small></span>}
/>
```

### Loading

```jsx
<Autocomplete options={[]} loading />
```

## Accessibility

The input has `role="combobox"`, `aria-expanded`, `aria-autocomplete="list"` and `aria-controls`; options use `role="option"` with `aria-selected`.

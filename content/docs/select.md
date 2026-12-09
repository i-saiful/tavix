A custom dropdown for choosing one option from a list.

## Import Select

```jsx
import { Select } from "tavix";
```

## Component API

```jsx
<Select
  label="Country"
  name="country"
  options={[
    { value: "bd", label: "Bangladesh" },
    { value: "us", label: "United States" },
    { value: "xx", label: "Unavailable", disabled: true },
  ]}
  value={country}
  onChange={(e) => setCountry(e.target.value)}
  placeholder="Select an option"
  menuPlacement="bottom"
  helperText="Pick your country"
  required
/>
```

### Props

- `label` (`ReactNode`): Label shown above the field.
- `options` (`Array<{ value, label, disabled? }>`, default `[]`): Choices. `value` must be unique and is compared with `===`. `label` is the shown text. `disabled: true` makes one option unselectable.
- `value` (`any`): Selected value for controlled use.
- `defaultValue` (`any`, default `""`): Initial value for uncontrolled use.
- `onChange` (`(event) => void`): Called with `{ target: { name, value } }` when an option is chosen.
- `placeholder` (`string`, default `"Select an option"`): Text shown when nothing is selected.
- `leadingIcon` (`string`): Icon name shown inside the field on the left.
- `menuPlacement` (`"bottom" | "top"`, default `"bottom"`): Where the menu opens relative to the field.
- `error` (`ReactNode`): Error message. Turns the field red and replaces `helperText`.
- `helperText` (`ReactNode`): Hint shown below the field when there is no `error`.
- `required` (`boolean`, default `false`): Adds a `*` to the label and sets `aria-required`.
- `disabled` (`boolean`, default `false`): Disables the field and prevents opening.
- `id` (`string`): Custom id. A unique id is generated when omitted.
- `name` (`string`): Passed back in `onChange` as `event.target.name`.
- `className` (`string`): Extra classes added to the trigger.

## Behavior

- Opens on click, Enter or Space. Closes on selection, outside click, Escape or Tab.
- Arrow Up/Down move the highlight and wrap around. Enter selects the highlighted option.
- This is not a native `<select>`, so it is not submitted with a `<form>`. Use `onChange` to store the value.
- The menu scrolls when there are many options.

## Examples

### Uncontrolled

```jsx
<Select label="Size" options={sizes} defaultValue="md" />
```

### Open upwards

```jsx
<Select label="Role" options={roles} menuPlacement="top" />
```

### Error

```jsx
<Select label="Country" options={countries} error="Country is required" />
```

## Accessibility

- The trigger has `role="combobox"`, `aria-expanded`, `aria-haspopup="listbox"`, and options use `role="option"` with `aria-selected`.
- Errors use `role="alert"` and `aria-invalid`.

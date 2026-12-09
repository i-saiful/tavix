A button that opens a panel for choosing hour, minute and AM/PM.

## Import TimePicker

```jsx
import { TimePicker } from "tavix";
```

## Component API

```jsx
<TimePicker
  label="Start time"
  name="start"
  value={time}
  onChange={setTime}
  format="12h"
  minuteStep={5}
  placeholder="Select time"
  clearable
  menuPlacement="bottom"
  helperText="Local time"
  required
/>
```

### Props

- `label` (`ReactNode`): Label shown above the field.
- `value` (`string`): Selected time for controlled use. Use `"3:05 PM"` for `12h` and `"15:05"` for `24h`. Empty string means no value.
- `defaultValue` (`string`, default `""`): Initial time for uncontrolled use.
- `onChange` (`(value: string) => void`): Called with the formatted time on each hour, minute or period change, and with `""` when cleared.
- `format` (`"12h" | "24h"`, default `"12h"`): `12h` shows hours 1–12 plus AM/PM. `24h` shows hours 00–23.
- `minuteStep` (`number`, default `1`): Gap between minute options, for example `5`, `10`, `15`, `30`.
- `placeholder` (`string`, default `"Select time"`): Text shown when empty.
- `clearable` (`boolean`, default `true`): Shows a clear button when a time is set.
- `menuPlacement` (`"bottom" | "top"`, default `"bottom"`): Where the panel opens.
- `error` (`ReactNode`): Error message. Turns the field red and replaces `helperText`.
- `helperText` (`ReactNode`): Hint shown below the field when there is no `error`.
- `required` (`boolean`, default `false`): Adds a `*` to the label.
- `disabled` (`boolean`, default `false`): Disables the field.
- `id` (`string`): Id for the trigger button; also linked to the label.
- `name` (`string`): Name attribute on the trigger button.
- `className` (`string`): Extra classes added to the wrapper.
- `...props`: Any other attribute for the trigger `<button>`.

## Behavior

- `onChange` fires immediately as you pick; "Done" only closes the panel.
- Closes on outside click, Escape or Done. Enter or Space toggles it.
- Invalid or empty values show as midnight (12:00 AM or 00:00) inside the panel.
- Out-of-range hours are clamped to the format's range.

## Examples

### 24-hour with step

```jsx
<TimePicker format="24h" minuteStep={15} defaultValue="09:30" />
```

### Not clearable

```jsx
<TimePicker clearable={false} />
```

## Accessibility

- The trigger has `aria-haspopup="dialog"`, `aria-expanded` and `aria-invalid`; the panel has `role="dialog"`.
- The clear button is labelled "Clear time".
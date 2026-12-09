A read-only date field that opens a calendar popup. Confirm to apply the date.

## Import DatePicker

```jsx
import { DatePicker } from "tavix";
```

## Component API

```jsx
<DatePicker
  label="Birth date"
  value={date}
  onChange={setDate}
  format="DD MMM YYYY"
  minDate="1990-01-01"
  maxDate="2030-12-31"
  disabledDates={["2026-12-25"]}
  weekStartsOn={1}
  calendarPlacement="bottom"
  helperText="Pick a date"
  required
/>
```

### Props

- `label` (`ReactNode`): Label shown above the field.
- `value` (`string | Date`, default `""`): Selected date. Use `"YYYY-MM-DD"` or any value `new Date()` can parse. Always controlled; keep it in state.
- `onChange` (`(value: string) => void`): Called with the confirmed date as `"YYYY-MM-DD"`, regardless of `format`.
- `format` (`string`, default `"YYYY-MM-DD"`): How the date is shown in the field. See [Display formats](#display-formats).
- `placeholder` (`string`, default `"YYYY-MM-DD"`): Text shown when empty.
- `minDate` (`string | Date`): Earliest selectable date. Earlier days are disabled.
- `maxDate` (`string | Date`): Latest selectable date. Later days are disabled.
- `disabledDates` (`Array<string | Date>`, default `[]`): Specific dates that cannot be selected.
- `minYear` (`number`, default `1900`): First year in the year dropdown.
- `maxYear` (`number`, default `2100`): Last year in the year dropdown.
- `weekStartsOn` (`0 | 1 | 2 | 3 | 4 | 5 | 6`, default `0`): First weekday column. `0` Sunday, `1` Monday, … `6` Saturday.
- `showOutsideDays` (`boolean`, default `true`): Shows days from the previous and next month. When `false` those cells are empty.
- `calendarPlacement` (`"bottom" | "top"`, default `"bottom"`): Where the calendar opens.
- `error` (`ReactNode`, default `""`): Error message. Turns the field red and replaces `helperText`.
- `helperText` (`ReactNode`, default `""`): Hint shown below the field when there is no `error`.
- `required` (`boolean`, default `false`): Adds a `*` to the label.
- `disabled` (`boolean`, default `false`): Disables the field and the calendar button.
- `className` (`string`, default `""`): Extra classes added to the wrapper.

### Display formats

`"YYYY-MM-DD"`, `"DD/MM/YYYY"`, `"MM/DD/YYYY"`, `"DD-MM-YYYY"`, `"MM-DD-YYYY"`, `"YYYY/MM/DD"`, `"YYYY.MM.DD"`, `"DD.MM.YYYY"`, `"MMM DD, YYYY"`, `"MMMM DD, YYYY"`, `"DD MMM YYYY"`, `"DD MMMM YYYY"`.

Tokens: `YYYY` year, `MMMM` full month name, `MMM` short month name, `MM` month number, `DD` day number.

## Behavior

- The input is read-only; dates are chosen from the calendar only.
- Clicking a day only previews it. `onChange` fires when the user presses Confirm, and the popup then closes.
- Cancel or an outside click closes the popup without changing the value.
- The year list is limited by both `minYear`/`maxYear` and the years of `minDate`/`maxDate`.

## Examples

### Limited range

```jsx
<DatePicker label="Check-in" value={d} onChange={setD} minDate="2026-01-01" maxDate="2026-12-31" />
```

### Monday start, no outside days

```jsx
<DatePicker value={d} onChange={setD} weekStartsOn={1} showOutsideDays={false} />
```

## Accessibility

- The calendar button is labelled "Open calendar" / "Close calendar" and has `aria-expanded`; the field has `aria-invalid`.
- The label is not linked to the input with `htmlFor`, so keep the label text descriptive.
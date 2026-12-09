An inline month calendar with month/year dropdowns and Cancel / Confirm buttons. `DatePicker` uses it internally.

## Import Calendar

```jsx
import { Calendar } from "tavix";
```

## Component API

```jsx
<Calendar
  value={date}
  onChange={setDate}
  onCancel={() => setOpen(false)}
  minDate="2026-01-01"
  maxDate="2026-12-31"
  disabledDates={["2026-12-25"]}
  minYear={2020}
  maxYear={2030}
  weekStartsOn={1}
  showOutsideDays
/>
```

### Props

- `value` (`string | Date`, default `""`): Committed date. Use `"YYYY-MM-DD"` or any value `new Date()` can parse.
- `onChange` (`(value: string) => void`): Called with the selected date as `"YYYY-MM-DD"` when the user presses Confirm.
- `onCancel` (`() => void`): Called when the user presses Cancel, after the selection resets to `value`.
- `minDate` (`string | Date`): Earliest selectable date.
- `maxDate` (`string | Date`): Latest selectable date.
- `disabledDates` (`Array<string | Date>`, default `[]`): Specific dates that cannot be selected.
- `minYear` (`number`, default `1900`): First year in the year dropdown.
- `maxYear` (`number`, default `2100`): Last year in the year dropdown.
- `weekStartsOn` (`0 | 1 | 2 | 3 | 4 | 5 | 6`, default `0`): First weekday column. `0` Sunday, `1` Monday, … `6` Saturday.
- `showOutsideDays` (`boolean`, default `true`): Shows days from the previous and next month. When `false` those cells are empty.
- `className` (`string`, default `""`): Extra classes added to the calendar.

## Behavior

- Clicking a day only changes a draft selection; `onChange` fires on Confirm.
- When `value` is empty, the calendar opens on the current month.
- Today is highlighted and marked with `aria-current="date"`.
- Years are limited by both `minYear`/`maxYear` and the years of `minDate`/`maxDate`.
- Days outside `minDate`/`maxDate` or in `disabledDates` are disabled.

## Examples

### Inline calendar

```jsx
<Calendar value={date} onChange={setDate} />
```

### Weekdays start on Monday

```jsx
<Calendar value={date} onChange={setDate} weekStartsOn={1} />
```

## Accessibility

Each day is a button with a date `aria-label`, `aria-pressed` for the selected day, and the month/year dropdowns have labels.
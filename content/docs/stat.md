A summary card that shows a labelled number with an optional icon, trend percentage, and description.

## Import Stat

```jsx
import { Stat } from "tavix";
```

## Component API

```jsx
<Stat
  label="Revenue"
  value={1250000}
  trend={12.5}
  trendLabel="vs last month"
  icon="chart"
  className=""
/>
```

### Props

- `label` (`ReactNode`): Title shown above the value.
- `value` (`number`): Main number. Formatted with `toLocaleString()`.
- `compactFrom` (`number`, default `1000000`): Values at or above this (absolute) use compact notation, for example `1.3M`.
- `description` (`ReactNode`): Secondary text in the footer.
- `trend` (`number`): Percentage change. Positive is green with a `+`, negative is red, zero is neutral. Shown as `{trend}%`.
- `trendLabel` (`ReactNode`): Text shown after the trend, for example "vs last month".
- `icon` (`string`): Registered Tavix icon name shown in the header.
- `iconVariant` (`string`, default `"default"`): Icon color treatment, applied as `stat-icon-{variant}`.
- `className` (`string`, default `""`): Extra classes added to the card.

## Behavior

- The footer renders only when `trend`, `trendLabel`, or `description` is set.
- `trend` of `0` still renders; `null` and `undefined` do not.
- `value` must be a number.

## Examples

### Basic

```jsx
<Stat label="Users" value={4820} />
```

### With trend

```jsx
<Stat label="Orders" value={320} trend={-4} trendLabel="vs last week" />
```

### With icon and description

```jsx
<Stat label="Revenue" value={2400000} icon="chart" description="Year to date" />
```

## Accessibility

- Do not rely on trend color alone; the sign and percentage are shown as text.

## Notes

- Number formatting follows the user's locale.

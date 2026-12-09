A clickable button with optional leading/trailing icons and a loading state.

## Import Button

```jsx
import { Button } from "tavix";
```

## Component API

```jsx
<Button
  className="btn-primary btn-md"
  type="button"
  leadingIcon="plus"
  trailingIcon="arrow-right"
  loading={false}
  loadingText="Saving..."
  disabled={false}
  onClick={handleClick}>
  Save
</Button>
```

### Props

- `children` (`ReactNode`): The button label.
- `leadingIcon` (`string`): Icon name shown before the label. Hidden while `loading`.
- `trailingIcon` (`string`): Icon name shown after the label. Hidden while `loading`.
- `loading` (`boolean`, default `false`): Shows a spinning icon and disables the button. Sets `aria-busy`.
- `loadingText` (`ReactNode`): Label shown while loading. Falls back to `children`.
- `disabled` (`boolean`, default `false`): Disables the button.
- `type` (`"button" | "submit" | "reset"`, default `"button"`): Native button type.
- `className` (`string`, default `""`): Extra classes added after the base `btn` class. Use it to pick a variant and a size. See [Variants](#variants) and [Sizes](#sizes).
- `...props`: Any other native `<button>` attribute, such as `onClick`, `name`, `aria-label`, `form`.

## Variants

Set the variant with `className`. Without a variant class the button is transparent.

| Class | Description |
| --- | --- |
| `btn-primary` | Main action, filled with the primary color. |
| `btn-secondary` | Secondary action, filled with a neutral color. |
| `btn-danger` | Destructive action such as delete. |
| `btn-outline` | Border only, no fill. |
| `btn-disabled` | Disabled look. Also blocks pointer events. Prefer the `disabled` prop. |

All variants have hover, active and disabled styles.

## Sizes

Set the size with `className`. Without a size class the button is 40px high, the same as `btn-md`.

| Class | Height | Font |
| --- | --- | --- |
| `btn-sm` | 32px | small label |
| `btn-md` | 40px | medium label |
| `btn-lg` | 48px | large label |

Combine a variant and a size: `className="btn-primary btn-sm"`.

## Behavior

- Always renders the `btn` class; the `className` you pass is appended.
- While `loading` is `true` the button is disabled, so clicks are ignored.
- Defaults to `type="button"`, so it does not submit a form unless you set `type="submit"`.

## Examples

### Variants

```jsx
<Button className="btn-primary">Primary</Button>
<Button className="btn-secondary">Secondary</Button>
<Button className="btn-danger">Delete</Button>
<Button className="btn-outline">Outline</Button>
```

### Sizes

```jsx
<Button className="btn-primary btn-sm">Small</Button>
<Button className="btn-primary btn-md">Medium</Button>
<Button className="btn-primary btn-lg">Large</Button>
```

### Icons

```jsx
<Button leadingIcon="plus">Add</Button>
<Button trailingIcon="arrow-right">Next</Button>
```

### Loading

```jsx
<Button loading loadingText="Saving...">Save</Button>
```

### Submit and disabled

```jsx
<Button type="submit">Submit</Button>
<Button disabled>Disabled</Button>
```

## Accessibility

- Icons are `aria-hidden`, so icon-only buttons need an `aria-label`.
- `aria-busy` is set while loading.

## Notes

Icon names come from the `Icon` set exported by `tavix`.

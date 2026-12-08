A compound expandable content component for organizing related information into collapsible sections.

## Import Accordion

Import `Accordion` from Tavix:

```jsx
import { Accordion } from "tavix";
```

## Component API

```jsx
<Accordion className="">
  <Accordion.Item title="Details" defaultOpen>
    Additional information.
  </Accordion.Item>
</Accordion>
```

### Accordion props

- `children` (`ReactNode`): `Accordion.Item` elements rendered inside the accordion.
- `className` (`string`, default `""`): Extra classes added to the accordion wrapper.

### Accordion.Item props

- `title` (`ReactNode`): Label shown in the item trigger button.
- `children` (`ReactNode`): Content shown when the item is expanded.
- `className` (`string`, default `""`): Extra classes added to the item.
- `defaultOpen` (`boolean`, default `false`): Starts the item expanded.

## Behavior

- Each item keeps its own open state.
- Items start closed unless `defaultOpen` is `true`.
- Clicking the trigger toggles the item.
- Multiple items can be open at the same time.
- Content is mounted only while the item is open.
- The chevron icon rotates with the open state (`is-open` class).
- There is no controlled `open` prop or `onToggle` callback.

## Examples

### Basic accordion

```jsx
<Accordion>
  <Accordion.Item title="Shipping">
    Ships within two business days.
  </Accordion.Item>
  <Accordion.Item title="Returns">
    Returns are accepted within 30 days.
  </Accordion.Item>
</Accordion>
```

### Initially expanded item

```jsx
<Accordion>
  <Accordion.Item title="Shipping" defaultOpen>
    Ships within two business days.
  </Accordion.Item>
  <Accordion.Item title="Returns">
    Returns are accepted within 30 days.
  </Accordion.Item>
</Accordion>
```

### Rich content

```jsx
<Accordion>
  <Accordion.Item title="Account details">
    <p>Review your account information before saving changes.</p>
    <ul>
      <li>Email address</li>
      <li>Notification preferences</li>
    </ul>
  </Accordion.Item>
</Accordion>
```

## Accessibility

- Triggers are native `<button>` elements, usable with pointer and keyboard.
- `aria-expanded` shows whether an item is open.
- `aria-controls` links the trigger to its content.
- Expanded content uses `role="region"` labelled by its trigger.
- Use short, descriptive titles.

## Notes

- State is managed per item; it is not shared across the accordion.
- Use `className` to customize the accordion or an individual item.

# Icon

Renders an SVG icon by its name. Any other prop you pass is forwarded to the SVG element, so you can change size, color, and more. Click an icon in the list below to copy its `<Icon name="..." />` snippet.

## Usage

```jsx
import { Icon } from "tavix";

<Icon name="plus" />
<Icon name="search" width={20} height={20} className="text-blue-500" />
<Icon name="trash" style={{ color: "red" }} onClick={handleDelete} />
```

The icon uses `currentColor` for its stroke, so it takes the text color of its parent. Set `color`, `style`, or `className` to change it.

## Props

| Prop | Type | Default | Description |
| ---8 | ---12 | :---:6 | --- |
| `name` | `string` | – | The icon key from the registry, such as `"plus"`, `"house"`, or `"chevron-down"`. |
| `width` | `number \| string` | `24` | The icon width. |
| `height` | `number \| string` | `24` | The icon height. |
| `className` | `string` | – | CSS class for the SVG. |
| `style` | `object` | – | Inline styles for the SVG. |
| `onClick` | `function` | – | Click handler. |
| `...props` | SVG props | – | Any other valid SVG attribute (`fill`, `stroke`, `strokeWidth`, `aria-label`, and so on). |

## Behavior

- **Unknown name.** If `name` is not in the registry, `Icon` renders nothing (`null`).
- **Props are forwarded.** Everything except `name` goes to the icon's `<svg>`. A prop you pass overrides the icon's default, for example `width` and `height`.
- **Color.** Icons draw with `currentColor`, so they follow the parent's text color.

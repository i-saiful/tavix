A trail of links showing where the current page sits in the site.

## Import Breadcrumb

```jsx
import { Breadcrumb } from "tavix";
```

## Component API

```jsx
<Breadcrumb
  items={[
    { label: "Home", href: "/" },
    { label: "Docs", href: "/docs" },
    { label: "Breadcrumb" },
  ]}
  separator="/"
  LinkComponent="a"
  border={false}
  className="my-4"
/>
```

### Props

- `items` (`BreadcrumbItem[]`, default `[]`): The trail, in order. Nothing is rendered when the list is empty.
- `separator` (`ReactNode`): Content between items. Defaults to a right chevron icon.
- `LinkComponent` (`ElementType`, default `"a"`): Component used for links, for example the `Link` from your router. It receives `href` and the extra item props.
- `border` (`boolean`, default `false`): Adds a border style to the breadcrumb.
- `className` (`string`, default `""`): Extra classes added to the `<nav>`.

### BreadcrumbItem

- `label` (`ReactNode`): Text or element shown for the item. A string is also used as the `title` tooltip.
- `href` (`string`): Link address. Without it the item is plain text.
- `id` (`string | number`): Used as the key. `href` or the index is used when it is missing.
- Any other field is passed to `LinkComponent`, such as `onClick`, `target` or `rel`.

## Behavior

- The last item is the current page. It is shown in bold, is never a link, and has `aria-current="page"`.
- An item without `href` is shown as plain text.
- Long labels are cut off on one line.

## Examples

### Custom separator

```jsx
<Breadcrumb items={items} separator="›" />
```

### Router link

```jsx
import Link from "next/link";

<Breadcrumb items={items} LinkComponent={Link} />
```

## Accessibility

The `<nav>` is labelled "Breadcrumb" and the items are in an ordered list.
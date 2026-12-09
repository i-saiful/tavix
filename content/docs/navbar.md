A sticky top bar with a brand, navigation links, dropdowns, action buttons and an optional theme toggle. It collapses into a menu button on small screens.

## Import Navbar

```jsx
import { Navbar } from "tavix";
```

## Component API

```jsx
<Navbar
  title="Tavix"
  logo={<img src="/logo.svg" alt="Tavix" />}
  items={[
    { label: "Home", href: "/" },
    {
      label: "Components",
      children: [
        { label: "Button", href: "/button" },
        { label: "Input", href: "/input" },
      ],
    },
  ]}
  actions={<Button className="btn-primary">Sign in</Button>}
  Link="a"
  enableTheme
  isDarkMode={isDark}
  onThemeToggle={() => setIsDark(!isDark)}
/>
```

### Props

- `title` (`string`, default `"Title"`): Brand text. Also used in the home link label.
- `logo` (`ReactNode`, default `null`): Replaces the title text in the brand link.
- `items` (`NavItem[]`, default `[]`): Navigation links.
- `actions` (`ReactNode`, default `null`): Content shown at the end of the bar, such as buttons.
- `Link` (`ElementType`, default `"a"`): Component used for all links, for example the `Link` from your router. It receives `href`.
- `enableTheme` (`boolean`, default `false`): Shows a light/dark toggle button.
- `isDarkMode` (`boolean`, default `false`): Current theme. It sets the toggle icon and label. The navbar does not store it, so keep it in your own state.
- `onThemeToggle` (`() => void`): Called when the theme button is clicked.

### NavItem

- `label` (`ReactNode`): Link text.
- `href` (`string`): Link address. `"#"` is used when missing.
- `children` (`Array<{ label, href, id? }>`): Dropdown links. Makes the item a dropdown.
- `id` (`string | number`): Used as the key. `href` or the index is used when it is missing.

## Behavior

- The brand link always goes to `/`.
- On large screens the links show in a row. On small screens they are hidden until the menu button is clicked.
- A dropdown opens on hover and on keyboard focus, and closes when the pointer or focus leaves. Clicking its parent toggles it, and it does not navigate.
- Dropdowns support one level only.
- The bar sticks to the top of the page.
- The mobile menu has a theme toggle next to the brand when `enableTheme` is on. On large screens it moves to the end of the bar.

## Examples

### With a router link

```jsx
import Link from "next/link";

<Navbar title="Tavix" items={items} Link={Link} />
```

### Minimal

```jsx
<Navbar title="Tavix" items={[{ label: "Home", href: "/" }]} />
```

## Accessibility

- The `<nav>` is labelled "Main navigation".
- The menu button and theme button have labels and `aria-expanded` / `aria-pressed`.
- Dropdown parents use `aria-haspopup` and `aria-expanded`.
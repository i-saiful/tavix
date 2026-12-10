# Customize Tavix CSS

Tavix ships with a base stylesheet that you can adjust to match your brand. This guide explains how to load that stylesheet, set a global font, and override colors with palette and semantic CSS variables.

Install Tavix before using its components and styles.

```bash
npm i tavix
```

Load Tavix's base stylesheet first, then add your own font and color overrides to your application's global stylesheet.

## CSS overrides

Import `tavix/css` before your application stylesheet. Because your stylesheet loads second, the variables you define can override the base styles.

### React/Vite

In `main.jsx`, import the Tavix stylesheet first and your own stylesheet after it:

```jsx
+import "tavix/css";
import "./index.css";
```

### Next.js

In `app/layout.js`, import the Tavix stylesheet first and your own stylesheet after it:

```jsx
+import "tavix/css";
import "./globals.css";
```

## Set the global body font

Define your font in `:root` as a CSS variable, then apply it to `body` so every element on the page uses it.

```css
:root {
  --font-inter: "Inter", sans-serif;
  --font-base: var(--font-inter);
}

body {
  font-family: var( --font-base);
}
```

## Where to add overrides

Put your font and color variables in your global stylesheet, for example `src/index.css` in a Vite project or `app/globals.css` in a Next.js project.

## Color system

Every color token is built from a palette prefix plus a shade value from the table below. For example, neutral shade `700` becomes `--color-neutral-700`.

| Palette | Token prefix | Shade values | Count |
| --- | --- | --- | :---:8 |
| Neutral | `--color-neutral-` | 0, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950 | 12 |
| Brand | `--color-brand-` | 50, 100, 200, 300, 400, 500, 600, 700, 800, 900 | 10 |
| Success | `--color-success-` | 50, 100, 200, 300, 400, 500, 600, 700, 800, 900 | 10 |
| Warning | `--color-warning-` | 50, 100, 200, 300, 400, 500, 600, 700, 800, 900 | 10 |
| Error | `--color-error-` | 50, 100, 200, 300, 400, 500, 600, 700, 800, 900 | 10 |
| Info | `--color-info-` | 50, 100, 200, 300, 400, 500, 600, 700, 800, 900 | 10 |

## Semantic color system

Palette tokens hold the raw color values. Semantic variables describe what a color is used for. Keep the name of each semantic variable the same in every theme, and point it at a different palette value for light and dark modes.

For example, define `--color-text-body` once per theme, then use that variable in your styles:

```css
:root {
  --color-text-body: var(--color-neutral-700);
}

[data-theme="dark"] {
  --color-text-body: var(--color-neutral-300);
}

body {
  color: var(--color-text-body);
}
```

When you add a new color, give it a semantic variable named for its purpose, define that variable in each theme, and use it in your components or utility classes.

### Semantic Tokens at a Glance

The groups below list the available semantic variables. Their names stay constant across themes; only the palette value behind each one changes between light and dark modes. Use these variables in your styles instead of referencing palette tokens directly.

#### Text

Colors for text of every kind, from titles and body copy to links and status messages.

| Token | Use for |
| --- | --- |
| `--color-text-primary` | Main interface text. |
| `--color-text-title` | Page and screen titles. |
| `--color-text-heading` | Section headings. |
| `--color-text-body` | Paragraphs and other body copy. |
| `--color-text-secondary` | Supporting or less prominent text. |
| `--color-text-placeholder` | Hints inside empty fields. |
| `--color-text-disabled` | Text in unavailable controls. |
| `--color-text-inverse` | Text on contrasting backgrounds. |
| `--color-text-link` | Default link text. |
| `--color-text-link-hover` | Link text while hovered. |
| `--color-text-selected` | Selected text. |
| `--color-text-success` | Success messages or labels. |
| `--color-text-warning` | Warning messages or labels. |
| `--color-text-error` | Error messages or labels. |
| `--color-text-info` | Informational messages or labels. |

#### Background

Colors for page and surface backgrounds, interactive states and status areas.

| Token | Use for |
| --- | --- |
| `--color-background-canvas` | Main page background. |
| `--color-background-surface` | Background for cards, panels, and other content surfaces. |
| `--color-background-secondary` | Background for nested or lower-emphasis surfaces. |
| `--color-background-overlay` | Dimmed layer behind a dialog or modal. |
| `--color-background-hover` | Background for hovered items. |
| `--color-background-selected-subtle` | Subtle background for selected items. |
| `--color-background-selected` | Strong background for selected items. |
| `--color-background-disabled` | Background for unavailable controls. |
| `--color-background-brand` | Brand-colored surface. |
| `--color-background-success` | Background for success states. |
| `--color-background-warning` | Background for warning states. |
| `--color-background-error` | Background for error states. |
| `--color-background-info` | Background for informational states. |

#### Border

Colors for borders and outlines, from subtle separators to focus and status borders.

| Token | Use for |
| --- | --- |
| `--color-border-subtle` | Low-emphasis borders and separators. |
| `--color-border-default` | Standard borders. |
| `--color-border-strong` | High-emphasis borders. |
| `--color-border-disabled` | Borders on unavailable controls. |
| `--color-border-brand` | Brand-colored borders. |
| `--color-border-focus` | Borders on focused controls. |
| `--color-border-selected` | Borders on selected items. |
| `--color-border-success` | Borders for success states. |
| `--color-border-warning` | Borders for warning states. |
| `--color-border-error` | Borders for error states. |
| `--color-border-info` | Borders for informational states. |

#### Icon

Colors for icons in their default, disabled, selected and status states.

| Token | Use for |
| --- | --- |
| `--color-icon-primary` | Main interface icons. |
| `--color-icon-secondary` | Supporting icons. |
| `--color-icon-disabled` | Icons in unavailable controls. |
| `--color-icon-inverse` | Icons on contrasting surfaces. |
| `--color-icon-brand` | Brand-colored icons. |
| `--color-icon-selected` | Icons in selected items. |
| `--color-icon-success` | Icons for success states. |
| `--color-icon-warning` | Icons for warning states. |
| `--color-icon-error` | Icons for error states. |
| `--color-icon-info` | Icons for informational states. |

#### Action

Colors for buttons and other interactive actions, including their hover and pressed states.

| Token | Use for |
| --- | --- |
| `--color-action-primary` | Default primary action. |
| `--color-action-primary-hover` | Primary action on hover. |
| `--color-action-primary-pressed` | Primary action while pressed. |
| `--color-action-secondary` | Default secondary action. |
| `--color-action-secondary-hover` | Secondary action on hover. |
| `--color-action-secondary-pressed` | Secondary action while pressed. |
| `--color-action-danger` | Default destructive action. |
| `--color-action-danger-hover` | Destructive action on hover. |
| `--color-action-danger-pressed` | Destructive action while pressed. |
| `--color-action-disabled` | Unavailable actions. |

#### Other

Additional variables for focus, dividers, tooltips and the browser's color scheme.

| Token | Use for |
| --- | --- |
| `--color-focus-ring` | Keyboard-focus indicator. |
| `--color-divider` | Separators between content. |
| `--color-background-tooltip` | Tooltip background. |
| `--color-text-tooltip` | Tooltip text. |
| `color-scheme: dark` | Tells the browser to use dark styling for native controls. |

## Customization tips

- Import only the fonts your project actually uses.
- Treat `--font-base` as the single source of truth for your application font.
- Add only the color families your design system needs.
- Use semantic variables for component-specific colors whenever light and dark themes need different values.

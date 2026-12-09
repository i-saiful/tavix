# CSS Utilities

Utility classes are short, single-purpose CSS classes. Add them to the `className` of any element instead of writing custom CSS.

```jsx
<div className="flex items-center gap-4 p-4 rounded-lg shadow-md">
  <p className="text-secondary font-medium">Hello</p>
</div>
```

## How to read the tables

- **Class:** the class name. `{value}` is a placeholder, so `p-{value}` with the value `4` is the class `p-4`.
- **Values:** what can replace `{value}`.
- **CSS:** what the class does. Sizes and colors use the design tokens, so they follow the theme.

## Responsive classes

Most utilities have screen-size versions. Add a prefix to apply a class only from that screen width and up:

- `sm:` from 640px
- `md:` from 768px
- `lg:` from 1024px

```jsx
<div className="flex-col md:flex-row p-4 lg:p-8">…</div>
```

This stacks the children on small screens, puts them in a row from 768px, and increases the padding from 1024px. Sections that support this say so below their table. Colors, Border, Focus Ring and Animation have no responsive versions.

## Animation

Ready-made animation classes. There is one: a continuous spin, useful for loading icons.

```jsx
<Icon name="loader-circle" className="spin" />
```

| Class | Values | CSS |
| --- | --- | --- |
| `spin` | – | `animation: spin 1s linear infinite` |

## Border

Border width, style and color. Add a side letter (`t`, `r`, `b`, `l`) to put the border on one side only. Colors come from the theme, so they follow light and dark mode.

```jsx
<div className="border border-error rounded">…</div>
```

| Class | Values | CSS |
| ---12 | ---20 | --- |
| `border-{value}` | dashed, subtle, strong, focus, error, success, warning, info | `border: 1px solid var(--color-border-{value})` on all sides. `dashed` is a dashed border in the default color. `border` alone uses the default color. |
| `border-t-{value}` | dashed, subtle, strong, focus, error, success, warning, info | `border-top: 1px solid var(--color-border-{value})` on the top side. `dashed` is a dashed border in the default color. `border-t` alone uses the default color. |
| `border-r-{value}` | dashed, subtle, strong, focus, error, success, warning, info | `border-right: 1px solid var(--color-border-{value})` on the right side. `dashed` is a dashed border in the default color. `border-r` alone uses the default color. |
| `border-b-{value}` | dashed, subtle, strong, focus, error, success, warning, info | `border-bottom: 1px solid var(--color-border-{value})` on the bottom side. `dashed` is a dashed border in the default color. `border-b` alone uses the default color. |
| `border-l-{value}` | dashed, subtle, strong, focus, error, success, warning, info | `border-left: 1px solid var(--color-border-{value})` on the left side. `dashed` is a dashed border in the default color. `border-l` alone uses the default color. |
| `error-border` | – | `border-color: var(--color-border-error)` when the element is not focused or disabled (also on hover) |

## Colors

Text, background, icon and action colors from the theme tokens, so they follow light and dark mode.

```jsx
<p className="text-secondary bg-surface">…</p>
```

| Class | Values | CSS |
| ---15 | ---20 | --- |
| `text-{value}` | placeholder, secondary, body, heading, title, primary, disabled, inverse, link, success, warning, error, info | `color: var(--color-text-{value})` |
| `bg-{value}` | canvas, surface, secondary, hover, selected, brand, success, warning, error, info | `background-color: var(--color-background-{value})` |
| `bg-selected-subtle` | – | `background-color: var(--color-background-selected-subtle)` |
| `hover:bg-hover` | – | `background-color: var(--color-background-hover)` on hover |
| `icon-{value}` | primary, secondary, disabled, inverse, brand, success, warning, error, info | `color: var(--color-icon-{value})` |
| `action-{value}` | primary, disabled | `color: var(--color-action-{value})` |
| `action-primary-{value}` | hover, pressed | `color: var(--color-action-primary-{value})` |

## Cursor

Changes the mouse cursor shown over an element.

```jsx
<div className="cursor-pointer">…</div>
```

| Class | Values | CSS |
| --- | --- | --- |
| `cursor-{value}` | auto, default, pointer, wait, text, move, help, none, grab, grabbing, crosshair | `cursor: {value}` |
| `cursor-not-allowed` | – | `cursor: not-allowed` |
| `cursor-zoom-{value}` | in, out | `cursor: zoom-{value}` |

Responsive: all 14 classes above also have `sm:`, `md:` and `lg:` versions.

## Display

Controls how an element is displayed and whether it is visible.

```jsx
<div className="hidden md:block">…</div>
```

| Class | Values | CSS |
| --- | --- | --- |
| `block` | – | `display: block` |
| `inline-{value}` | block, flex, grid | `display: inline-{value}` (`inline` alone: `display: inline`) |
| `flex` | – | `display: flex` |
| `grid` | – | `display: grid` |
| `hidden` | – | `display: none` |
| `visible` | – | `visibility: visible` |
| `invisible` | – | `visibility: hidden` |

Responsive: all 10 classes above also have `sm:`, `md:` and `lg:` versions.

## Flexbox

Flex direction, wrapping, alignment and sizing. Add the `flex` class first to turn an element into a flex container.

```jsx
<div className="flex items-center justify-between gap-4">…</div>
```

| Class | Values | CSS |
| --- | --- | --- |
| `flex-{value}` | row, col | Sets `flex-direction` |
| `flex-row-reverse` | – | `flex-direction: row-reverse` |
| `flex-col-reverse` | – | `flex-direction: column-reverse` |
| `flex-{value}` | wrap, nowrap | `flex-wrap: {value}` |
| `flex-wrap-reverse` | – | `flex-wrap: wrap-reverse` |
| `justify-{value}` | start, center, end, between, around, evenly | Sets `justify-content` |
| `items-{value}` | start, center, end, stretch, baseline | Sets `align-items` |
| `self-{value}` | auto, start, center, end, stretch, baseline | Sets `align-self` |
| `flex-{value}` | 0, 1, auto, none | Sets `flex` |
| `flex-equal` | – | `flex: 1 1 0%` on every direct child |

Responsive: all 29 classes above also have `sm:`, `md:` and `lg:` versions.

## Focus Ring

A shared focus style for form controls: a colored border and a soft ring. It works on the element itself and on wrappers that contain a focused child.

```jsx
<input className="focus-ring" />
```

| Class | Values | CSS |
| --- | --- | --- |
| `focus-ring:focus` | – | `border-color: var(--color-border-focus); box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-border-focus) 15%, transparent)` |
| `focus-ring:focus-within` | – | `border-color: var(--color-border-focus); box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-border-focus) 15%, transparent)` |
| `focus-ring:hover:focus` | – | `border-color: var(--color-border-focus)` |
| `focus-ring:focus-visible` | – | `outline: none` |

## Grid

Grid columns, rows, spans and auto-flow. Add the `grid` class first to turn an element into a grid container.

```jsx
<div className="grid grid-cols-3 gap-4">…</div>
```

| Class | Values | CSS |
| --- | --- | --- |
| `grid-cols-{value}` | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, none | Sets `grid-template-columns` |
| `col-span-{value}` | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, full | Sets `grid-column` |
| `col-auto` | – | `grid-column: auto` |
| `grid-rows-{value}` | 1, 2, 3, 4, 5, 6, none | Sets `grid-template-rows` |
| `row-span-{value}` | 1, 2, 3, 4, 5, 6, full | Sets `grid-row` |
| `row-auto` | – | `grid-row: auto` |
| `grid-flow-{value}` | row, col, dense | Sets `grid-auto-flow` |
| `grid-flow-row-dense` | – | `grid-auto-flow: row dense` |
| `grid-flow-col-dense` | – | `grid-auto-flow: column dense` |

Responsive: all 47 classes above also have `sm:`, `md:` and `lg:` versions.

## List

Removes the default list markers.

```jsx
<ul className="list-none">…</ul>
```

| Class | Values | CSS |
| --- | --- | --- |
| `list-none` | – | `list-style-type: none` |

Responsive: this class also has `sm:`, `md:` and `lg:` versions.

## Object Fit

How an image or video fills its box and where it is positioned inside it.

```jsx
<img className="w-full h-full object-cover" src="…" alt="…" />
```

| Class | Values | CSS |
| --- | --- | --- |
| `object-{value}` | contain, cover, fill, none | `object-fit: {value}` |
| `object-scale-down` | – | `object-fit: scale-down` |
| `object-{value}` | bottom, center, left, right, top | `object-position: {value}` |
| `object-left-{value}` | bottom, top | `object-position: left {value}` |
| `object-right-{value}` | bottom, top | `object-position: right {value}` |

Responsive: all 14 classes above also have `sm:`, `md:` and `lg:` versions.

## Overflow

What happens to content that is larger than its box: clip it, scroll it or show it. Also controls scroll chaining.

```jsx
<div className="h-64 overflow-y-auto">…</div>
```

| Class | Values | CSS |
| --- | --- | --- |
| `overflow-{value}` | auto, hidden, visible, scroll, clip | `overflow: {value}` |
| `overflow-x-{value}` | auto, hidden, visible, scroll, clip | `overflow-x: {value}` |
| `overflow-y-{value}` | auto, hidden, visible, scroll, clip | `overflow-y: {value}` |
| `overscroll-{value}` | auto, contain, none | `overscroll-behavior: {value}` |
| `overscroll-x-{value}` | auto, contain, none | `overscroll-behavior-x: {value}` |
| `overscroll-y-{value}` | auto, contain, none | `overscroll-behavior-y: {value}` |

Responsive: all 24 classes above also have `sm:`, `md:` and `lg:` versions.

## Position

Positioning mode, offsets and stacking order (`z-index`).

```jsx
<div className="relative"><span className="absolute top-0 right-0">…</span></div>
```

| Class | Values | CSS |
| --- | --- | --- |
| `static` | – | `position: static` |
| `relative` | – | `position: relative` |
| `absolute` | – | `position: absolute` |
| `fixed` | – | `position: fixed` |
| `sticky` | – | `position: sticky` |
| `inset-{value}` | 0, auto | `inset: {value}` |
| `inset-x-{value}` | 0, auto | `left: {value}; right: {value}` |
| `inset-y-{value}` | 0, auto | `top: {value}; bottom: {value}` |
| `top-{value}` | 0, auto | `top: {value}` |
| `right-{value}` | 0, auto | `right: {value}` |
| `bottom-{value}` | 0, auto | `bottom: {value}` |
| `left-{value}` | 0, auto | `left: {value}` |
| `z-{value}` | 0, 10, 20, 30, 40, 50, auto | `z-index: {value}` |

Responsive: all 26 classes above also have `sm:`, `md:` and `lg:` versions.

## Radius

Rounds corners. You can round all corners, one side or a single corner. Sizes come from the radius tokens.

```jsx
<div className="rounded-lg">…</div>
```

| Class | Values | CSS |
| ---18 | ---15 | --- |
| `rounded-{value}` | none, xs, sm, lg, xl, 2xl, full | Rounds all corners with `var(--radius-{value})`. `rounded` alone uses `md`. |
| `rounded-top-{value}` | none, xs, sm, lg, xl, 2xl, full | Rounds the top-left and top-right corners with `var(--radius-{value})`. `rounded-top` alone uses `md`. |
| `rounded-right-{value}` | none, xs, sm, lg, xl, 2xl, full | Rounds the top-right and bottom-right corners with `var(--radius-{value})`. `rounded-right` alone uses `md`. |
| `rounded-bottom-{value}` | none, xs, sm, lg, xl, 2xl, full | Rounds the bottom-left and bottom-right corners with `var(--radius-{value})`. `rounded-bottom` alone uses `md`. |
| `rounded-left-{value}` | none, xs, sm, lg, xl, 2xl, full | Rounds the top-left and bottom-left corners with `var(--radius-{value})`. `rounded-left` alone uses `md`. |
| `rounded-top-left-{value}` | none, xs, sm, lg, xl, 2xl, full | Rounds the top-left corner with `var(--radius-{value})`. `rounded-top-left` alone uses `md`. |
| `rounded-top-right-{value}` | none, xs, sm, lg, xl, 2xl, full | Rounds the top-right corner with `var(--radius-{value})`. `rounded-top-right` alone uses `md`. |
| `rounded-bottom-left-{value}` | none, xs, sm, lg, xl, 2xl, full | Rounds the bottom-left corner with `var(--radius-{value})`. `rounded-bottom-left` alone uses `md`. |
| `rounded-bottom-right-{value}` | none, xs, sm, lg, xl, 2xl, full | Rounds the bottom-right corner with `var(--radius-{value})`. `rounded-bottom-right` alone uses `md`. |

Responsive: all 72 classes above also have `sm:`, `md:` and `lg:` versions.

## Resize

Controls whether the user can drag to resize an element, such as a textarea.

```jsx
<textarea className="resize-y"></textarea>
```

| Class | Values | CSS |
| --- | --- | --- |
| `resize-{value}` | none, y, x | Sets `resize` (`resize` alone: `resize: both`) |

Responsive: all 4 classes above also have `sm:`, `md:` and `lg:` versions.

## Shadow

Box shadows from the shadow tokens, from none to extra large.

```jsx
<div className="shadow-md">…</div>
```

| Class | Values | CSS |
| --- | --- | --- |
| `shadow-{value}` | none, xs, sm, md, lg, xl | `box-shadow: var(--shadow-{value})` |

Responsive: all 6 classes above also have `sm:`, `md:` and `lg:` versions.

## Sizing

Width, height, and minimum and maximum sizes. Values are fixed sizes in rem (for example `w-64` is `16rem`), keywords (`auto`, `full`, `screen`, `fit`, `max`, `min`) or fractions of the parent (`1/2` is `50%`).

```jsx
<div className="w-full max-w-3/4 h-screen">…</div>
```

| Class | Values | CSS |
| ---9 | --- | ---12 |
| `w-{value}` | auto, full, screen, fit, max, min, 30, 64, 1/2, 1/3, 2/3, 1/4, 2/4, 3/4, 1/5, 2/5, 3/5, 4/5 | Sets `width` |
| `h-{value}` | auto, full, screen, fit, max, min, 8, 16, 48, 64, 80, 96, 1/2, 1/3, 2/3, 1/4, 2/4, 3/4, 1/5, 2/5, 3/5, 4/5 | Sets `height` |
| `min-w-{value}` | 0, full, screen, fit, max, min | Sets `min-width` |
| `max-w-{value}` | none, full, screen, fit, max, min, 1/2, 1/3, 2/3, 1/4, 2/4, 3/4, 1/5, 2/5, 3/5, 4/5 | Sets `max-width` |
| `min-h-{value}` | 0, full, screen, fit, max, min | Sets `min-height` |
| `max-h-{value}` | none, full, screen, fit, max, min, 1/2, 1/3, 2/3, 1/4, 2/4, 3/4, 1/5, 2/5, 3/5, 4/5 | Sets `max-height` |

Responsive: all 84 classes above also have `sm:`, `md:` and `lg:` versions.

## Spacing

Padding, margin, gap and space between children. Number values map to the spacing tokens (for example `4` is `var(--space-4)`), and margins also accept `auto`.

```jsx
<div className="flex gap-3 p-4 mb-2">…</div>
```

| Class | Values | CSS |
| ---11 | ---22 | --- |
| `p-{value}` | 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `padding: var(--space-{value})` |
| `pt-{value}` | 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `padding-top: var(--space-{value})` |
| `pr-{value}` | 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `padding-right: var(--space-{value})` |
| `pb-{value}` | 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `padding-bottom: var(--space-{value})` |
| `pl-{value}` | 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `padding-left: var(--space-{value})` |
| `px-{value}` | 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `padding-inline: var(--space-{value})` |
| `py-{value}` | 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `padding-block: var(--space-{value})` |
| `m-{value}` | auto, 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `margin: var(--space-{value})` (`auto` gives `margin: auto`) |
| `mt-{value}` | auto, 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `margin-top: var(--space-{value})` (`auto` gives `margin-top: auto`) |
| `mr-{value}` | auto, 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `margin-right: var(--space-{value})` (`auto` gives `margin-right: auto`) |
| `mb-{value}` | auto, 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `margin-bottom: var(--space-{value})` (`auto` gives `margin-bottom: auto`) |
| `ml-{value}` | auto, 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `margin-left: var(--space-{value})` (`auto` gives `margin-left: auto`) |
| `mx-{value}` | auto, 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `margin-inline: var(--space-{value})` (`auto` gives `margin-inline: auto`) |
| `my-{value}` | auto, 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `margin-block: var(--space-{value})` (`auto` gives `margin-block: auto`) |
| `gap-{value}` | 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `gap: var(--space-{value})` |
| `gap-x-{value}` | 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `column-gap: var(--space-{value})` |
| `gap-y-{value}` | 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `row-gap: var(--space-{value})` |
| `space-x-{value}` | 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `margin-left: var(--space-{value})` on every child after the first |
| `-space-x-{value}` | 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `margin-left: calc(var(--space-{value}) * -1)` on every child after the first (`0` gives `var(--space-0)`) |
| `space-y-{value}` | 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `margin-top: var(--space-{value})` on every child after the first |
| `-space-y-{value}` | 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 | `margin-top: calc(var(--space-{value}) * -1)` on every child after the first (`0` gives `var(--space-0)`) |

Responsive: all 280 classes above also have `sm:`, `md:` and `lg:` versions.

## Text Overflow

Cuts long text with an ellipsis (`…`) after a number of lines. Use `ellipsis` together with a `line-{n}` class. Without a line class it cuts after 6 lines.

```jsx
<p className="ellipsis line-2">Long text…</p>
```

| Class | Values | CSS |
| ---10 | ---10 | --- |
| `ellipsis` | – | `white-space: pre-wrap; display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; line-clamp: var(--ellipsis-lines, 6); -webkit-line-clamp: var(--ellipsis-lines, 6); overflow-wrap: anywhere` |
| `line-{value}` | 1, 2, 3, 4, 5 | `--ellipsis-lines: {value}` |

Responsive: all 6 classes above also have `sm:`, `md:` and `lg:` versions.

## Transform

Rotates or scales an element.

```jsx
<div className="rotate-45 scale-110">…</div>
```

| Class | Values | CSS |
| --- | --- | --- |
| `rotate-{value}` | 0, 45, 90, 180, 270, 360 | Sets `transform` |
| `-rotate-{value}` | 45, 90, 180, 270 | Sets `transform` |
| `scale-{value}` | 0, 50, 75, 90, 95, 100, 105, 110, 125, 150 | Sets `transform` |
| `transform-none` | – | `transform: none` |

Responsive: all 21 classes above also have `sm:`, `md:` and `lg:` versions.

## Typography

Font family, weight, size, alignment, letter spacing, text case and decoration.

```jsx
<h1 className="text-2xl font-bold uppercase">Title</h1>
```

| Class | Values | CSS |
| ---15 | --- | --- |
| `font-{value}` | inter, merienda, system, sans, serif, mono, monospace, cursive, fantasy | Sets `font-family` |
| `font-fira-code` | – | `font-family: var(--font-fira-code)` |
| `font-{value}` | regular, medium, semibold, bold | `font-weight: var(--font-{value})` |
| `text-{value}` | left, center, right, justify | `text-align: {value}` |
| `text-{value}` | xs, sm, md, lg, xl, 2xl, 3xl, 4xl, 5xl, 6xl | Sets `font-size` |
| `letter-spacing-{value}` | normal, tight, wide, wider, widest | `letter-spacing: var(--tracking-{value})` |
| `uppercase` | – | `text-transform: uppercase` |
| `lowercase` | – | `text-transform: lowercase` |
| `capitalize` | – | `text-transform: capitalize` |
| `normal-case` | – | `text-transform: none` |
| `italic` | – | `font-style: italic` |
| `not-italic` | – | `font-style: normal` |
| `underline` | – | `text-decoration-line: underline` |
| `line-through` | – | `text-decoration-line: line-through` |
| `no-underline` | – | `text-decoration-line: none` |

Responsive: all 42 classes above also have `sm:`, `md:` and `lg:` versions.

## Whitespace

How spaces and line breaks inside text are handled.

```jsx
<span className="whitespace-nowrap">No wrapping</span>
```

| Class | Values | CSS |
| --- | --- | --- |
| `whitespace-{value}` | normal, nowrap, pre | `white-space: {value}` |
| `whitespace-pre-{value}` | line, wrap | `white-space: pre-{value}` |
| `whitespace-break-spaces` | – | `white-space: break-spaces` |

Responsive: all 6 classes above also have `sm:`, `md:` and `lg:` versions.

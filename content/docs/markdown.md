Renders a markdown string as styled documentation content.

## Import Markdown

```jsx
import { Markdown } from "tavix";
```

## Component API

```jsx
<Markdown content={text} className="max-w-3xl" />
```

### Props

- `content` (`string`): The markdown text. Required.
- `className` (`string`, default `""`): Extra classes added to the wrapping `<article>`.

## Supported Syntax

Markdown supports headings from `#` to `######`, plain paragraphs, unordered lists with `-` or `*`, ordered lists like `1.`, nested lists by indenting items, inline code with backticks, fenced code blocks, and tables.

Fenced code blocks are rendered with the CodeBlock component. The word after the opening fence is used as the language, for example `jsx`, `bash`, `json`, `html`, `css` or `folder`.

Tables use rows with `|` between cells and a separator row made of dashes. Colons in the separator row set the column alignment.

Bold, italic, links, images and blockquotes are not supported. They are shown as plain text.

## Behavior

- The output is React elements, not an HTML string.
- It renders one `<article>` and does not add a table of contents or heading links.
- Load markdown files as strings and pass them to `content`.
# CodeBlock

A code snippet with a window bar, syntax highlighting, line numbers and a copy button. It can also show a folder tree.

## Import CodeBlock

```jsx
import { CodeBlock } from "tavix";
```

## Component API

```jsx
<CodeBlock
  language="jsx"
  content={`const total = items.length;
            console.log(total);`}
/>
```

### Props

- `content` (`string`): The code text. Required. Lines are split on `\n`.
- `language` (`string`): Highlighting mode, shown in the window bar. Without it the bar shows "text" and no highlighting is applied.

### Languages

| `language` | Result |
| --- | --- |
| `js`, `jsx`, `javascript` | JavaScript and JSX highlighting. |
| `json`, `jsonc` | JSON highlighting. |
| `bash`, `sh`, `shell` | Shell highlighting, no line numbers. |
| `html`, `xml`, `svg` | Markup highlighting. |
| `css`, `scss`, `less` | CSS highlighting. |
| `folder` | Renders a folder tree instead of code. |
| any other value | Shown as plain text with the value as the label. |

The value is case-insensitive.

## Behavior

- Line numbers are shown for every language except `bash`, `sh` and `shell`.
- **Diff lines:** if any line starts with `+` or `-`, those lines are marked as additions or deletions and the first character is hidden. The copy button copies the code without those markers.
- **Copy button:** copies the code and shows a check icon for 1 second.
- **Folder tree:** with `language="folder"`, each line is an entry. Use `|--` or `+--` and 4 spaces per level for nesting. A trailing `/` marks a folder. An entry with a file extension is shown as a file.
- Code blocks with more than 2 lines get a taller style.

## Examples

### Shell command

```jsx
<CodeBlock language="bash" content="npm install tavix" />
```

## Notes

- Highlighting is a simple built-in highlighter, not a full parser. It can miss edge cases.
- There is no `className` prop and no way to hide the window bar or line numbers.
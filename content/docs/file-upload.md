A drag-and-drop file picker area.

## Import FileUpload

```jsx
import { FileUpload } from "tavix";
```

## Component API

```jsx
<FileUpload
  accept="image/*"
  multiple
  title="Click to upload or drag and drop"
  helperText="PNG or JPG, up to 5 MB"
  error=""
  disabled={false}
  onChange={(e) => setFiles(e.target.files)}
/>
```

### Props

- `accept` (`string`): Allowed file types, for example `"image/*"`, `".pdf"`, `"image/png,image/jpeg"`.
- `multiple` (`boolean`, default `false`): Allows selecting more than one file.
- `disabled` (`boolean`, default `false`): Disables clicking and dropping.
- `title` (`ReactNode`, default `"Click to upload or drag and drop"`): Text inside the drop area.
- `helperText` (`ReactNode`): Hint shown below the area when there is no `error`.
- `error` (`ReactNode`): Error message. Turns the area red and replaces `helperText`.
- `onChange` (`(event) => void`): Called with `event.target.files` (a `FileList`) after picking or dropping files.
- `className` (`string`): Extra classes added to the wrapper.
- `...props`: Any other native `<input type="file">` attribute, such as `name`, `id`, `required`.

## Behavior

- Click the area to open the file dialog, or drop files onto it.
- A drop calls `onChange` with an object shaped like `{ target: { files } }`, so use the same handler for both.
- The component does not validate type or size and does not list the selected files. Do both in your handler.

## Examples

### Single image

```jsx
<FileUpload accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
```

### Error

```jsx
<FileUpload error="File is too large" />
```

## Accessibility

- The area is a `<label>` around a native file input, so it is keyboard focusable.
- Do not rely on `accept` alone; validate files in code.
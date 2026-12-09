A row that shows a file's icon or thumbnail, name, type, size and actions. It can also render a list of files with upload status.

## Import FilePreview

```jsx
import { FilePreview } from "tavix";
```

## Component API

Single file:

```jsx
<FilePreview
  file={{ name: "report.pdf", type: "application/pdf", size: 204800, url: "/files/report.pdf" }}
  status="success"
  onDownload={(file) => {}}
  onRemove={(file) => {}}
/>
```

List of files:

```jsx
<FilePreview
  files={files}
  groupByStatus
  statusLabels={{ default: "Attachments" }}
  emptyMessage="No files yet"
  onRemove={handleRemove}
/>
```

### Props

- `file` (`FileItem`): The file to show. Used when `files` is not an array.
- `files` (`FileItem[]`): List of files. When this is an array, `file` is ignored. Each item may include its own `status` and `progress`.
- `status` (`"default" | "uploading" | "success" | "error"`, default `"default"`): State of a single `file`. In a list, each item's own `status` is used instead.
- `progress` (`number`, default `0`): Upload progress from `0` to `100`, shown while `status` is `"uploading"`. Values outside the range are clamped.
- `showSize` (`boolean`, default `true`): Shows the file size.
- `showType` (`boolean`, default `true`): Shows the file type label.
- `showDownload` (`boolean`, default `true`): Shows the download button. Only for `status="success"` and a `file.url`.
- `showRemove` (`boolean`, default `true`): Shows the remove button. Only when `onRemove` is set and the status is `success`, `uploading` or `error`.
- `onPreview` (`(file) => void`): Called when the preview (eye) button is clicked for an image. Without it, the image opens in a new tab.
- `onDownload` (`(file) => void`): Replaces the default download, which opens `file.url` in a new tab.
- `onRemove` (`(file) => void`): Called when the remove button is clicked.
- `className` (`string`, default `""`): Extra classes added to each file row.
- `groupByStatus` (`boolean`, default `false`): Lists only. Groups files under a heading per status.
- `showGroupLabels` (`boolean`, default `true`): Shows the group headings when grouped.
- `showGroupCount` (`boolean`, default `true`): Shows the number of files next to each heading.
- `statusOrder` (`string[]`, default `["uploading", "error", "success", "default"]`): Order of the groups. Statuses not listed come last.
- `statusLabels` (`Record<string, string>`): Group heading overrides. Defaults: `uploading` "Uploading", `error` "Failed", `success` "Completed", `default` "Files".
- `emptyMessage` (`ReactNode`, default `null`): Shown when `files` is empty. Nothing is rendered when it is not set.
- `listClassName` (`string`, default `""`): Extra classes added to the list wrapper.

### FileItem

- `name` (`string`): File name.
- `type` (`string`): MIME type, for example `"image/png"`. It decides the file type; the name extension is used as a fallback.
- `size` (`number`): Size in bytes, shown as `B`, `KB`, `MB`, `GB` or `TB`.
- `url` (`string`): File address. Needed for image thumbnails and for the preview and download buttons.
- `id` (`string | number`): Used as the list key. The name or index is used when it is missing.
- `status` (`"default" | "uploading" | "success" | "error"`): Status of this file in a list.
- `progress` (`number`): Upload progress for this file in a list.

### File types

The type is detected from `type` and the name, and picks the icon and color:

- `image`: shows the image as a thumbnail when `url` is set.
- `pdf`, `document` (Word), `spreadsheet` (Excel), `presentation` (PowerPoint).
- `archive` (zip, rar, 7z), `audio`, `video`.
- `file`: anything else.

## Behavior

- The preview button shows for images, PDFs, audio and video that have a `url`, except when `status="error"`. PDFs, audio and video open in a new tab.
- `error` rows show "Upload failed" instead of the type and size.
- Pass `status`, `progress` and the `show*` props to a list too: they apply to every row, but `status` and `progress` come from each item.
- The component only displays files. It does not upload anything.

## Examples

### Uploading

```jsx
<FilePreview file={{ name: "photo.png", type: "image/png", size: 1048576 }} status="uploading" progress={45} />
```

### Failed upload

```jsx
<FilePreview file={{ name: "video.mp4", type: "video/mp4" }} status="error" onRemove={remove} />
```

### Grouped list

```jsx
<FilePreview
  groupByStatus
  files={[
    { id: 1, name: "a.pdf", type: "application/pdf", size: 1200, status: "success", url: "/a.pdf" },
    { id: 2, name: "b.png", type: "image/png", status: "uploading", progress: 60 },
  ]}
/>
```

## Accessibility

- Action buttons are labelled with the file name, for example "Download report.pdf".
- Hover the file name to see the full name when it is cut off.

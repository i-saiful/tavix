A data table with sorting, pagination, loading skeletons, sticky header, row actions, and custom cell rendering.

## Import Table

```jsx
import { Table } from "tavix";
```

## Component API

```jsx
<Table
  columns={columns}
  data={rows}
  pagination
  pageSize={10}
  actions={[{ key: "edit", label: "Edit", icon: "edit" }]}
  onAction={(action, row, index) => {}}
/>
```

### Props

- `columns` (`Column[]`, default `[]`): Column definitions.
- `data` (`object[]`, default `[]`): Row objects. Use a unique `id` per row when possible. Renders nothing when empty and not loading.
- `className` (`string`, default `""`): Extra classes added to the table container.
- `pagination` (`boolean | object`, default `false`): `true` enables client-side paging. An object enables server-side paging with `currentPage` (or `page`), `pageSize`, `totalItems` (or `total`), and `totalPages`.
- `pageSize` (`number`, default `10`): Rows per page.
- `pageSizeOptions` (`number[]`, default `[5, 10, 20, 50]`): Page size choices.
- `onPageChange` (`(page: number) => void`): Called on page change with server-side pagination.
- `onPageSizeChange` (`(size: number) => void`): Called on page size change with server-side pagination.
- `loading` (`boolean`, default `false`): Shows skeleton rows.
- `loadingRows` (`number`): Number of skeleton rows. Defaults to the page size, up to 10.
- `stickyHeader` (`boolean`, default `false`): Keeps the header visible while scrolling. Use with `maxHeight`.
- `maxHeight` (`number | string`): Maximum height of the scroll area.
- `defaultSortKey` (`string | null`, default `null`): Initial sort column.
- `defaultSortDirection` (`"asc" | "desc"`, default `"asc"`): Initial sort direction.
- `sortKey` (`string`): Controlled sort column.
- `sortDirection` (`"asc" | "desc"`): Controlled sort direction.
- `onSortChange` (`({ key, direction }) => void`): Called when sorting changes.
- `getRowClassName` (`(row, index) => string`): Returns extra classes for a row.
- `actions` (`Action[]`, default `[]`): Adds an Actions column with icon buttons.
- `onAction` (`(action, row, index) => void`): Called when an action button is clicked.

### Column shape

- `key` (`string`, required): Row field to display.
- `label` (`ReactNode`): Header text.
- `width` (`number | string`): Column width. If every column has a width, a fixed layout is used.
- `align` (`"left" | "center" | "right"`): Text alignment.
- `sortable` (`boolean`): Must be `true` to allow sorting.
- `sorter` (`(a, b) => number`): Custom comparison.
- `sortValue` (`(row) => any`): Value used for sorting.
- `render` (`(value, row, index) => ReactNode`): Custom cell content.
- `truncate` (`boolean`): Set `false` to show overflowing content.
- `wrap` (`boolean`): Allows text to wrap.
- `maxWidth` (`number | string`): Maximum cell content width.
- `skeletonWidth` (`number | string`): Skeleton width while loading. Defaults to `"70%"`.
- `className` (`string`): Extra classes for the column cells.

### Action shape

- `key` (`string`): Unique key. Falls back to `label`.
- `label` (`string`): Tooltip and accessible label.
- `icon` (`string`): Icon name.
- `danger` (`boolean`): Uses the danger style.
- `disabled` (`boolean`): Disables the button.

## Behavior

- Sorting is client-side unless `sortKey` is provided; then sort state is yours to manage.
- With object `pagination`, you must slice the data yourself.
- Click and drag on a cell scrolls the table horizontally.
- The sort button cycles between ascending and descending.

## Examples

### Basic

```jsx
const columns = [
  { key: "name", label: "Name", sortable: true },
  { key: "role", label: "Role" },
];

<Table columns={columns} data={[{ id: 1, name: "Jane", role: "Admin" }]} />
```

### Pagination

```jsx
<Table columns={columns} data={rows} pagination pageSize={5} />
```

### Custom cell

```jsx
{ key: "status", label: "Status", render: (value) => <Badge>{value}</Badge> }
```

## Accessibility

- Headers use `scope="col"` and `aria-sort` on the sorted column.
- The table sets `aria-busy` while loading.
- Action buttons have labels like "Edit row 1".

## Notes

- A column with `key: "actions"` can be used to customize the generated Actions column.

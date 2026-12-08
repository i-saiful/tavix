A `Table` with a checkbox column for selecting rows.

## Import Selectable Table

```jsx
import { SelectableTable } from "tavix";
```

## Component API

```jsx
<SelectableTable
  columns={columns}
  data={rows}
  defaultSelectedRowIds={[1]}
  onSelectionChange={(selectedRows, selectedIds) => {}}
/>
```

### Props

- `columns` (`Column[]`, default `[]`): Column definitions, same as `Table`.
- `data` (`object[]`, default `[]`): Row objects.
- `selectedRowIds` (`(string | number)[]`): Controlled selection. Update it from `onSelectionChange`.
- `defaultSelectedRowIds` (`(string | number)[]`, default `[]`): Initial selection for uncontrolled use.
- `onSelectionChange` (`(rows: object[], ids: (string | number)[]) => void`): Called with the selected rows and their ids.
- `getRowId` (`(row, index) => string | number`): Returns a row's id. Defaults to `row.id`, then the index.
- `getRowClassName` (`(row, index) => string`): Extra row classes, merged with the selected-row class.
- `className` (`string`, default `""`): Extra classes added to the table.
- `loading` (`boolean`, default `false`): Shows skeleton rows.
- `loadingRows` (`number`): Number of skeleton rows.
- `...tableProps`: All other props are passed to `Table` (sorting, `stickyHeader`, `actions`, and so on).

## Behavior

- Adds a first column with a checkbox for each row.
- Clicking a checkbox toggles that row only; there is no select-all.
- Selected rows get the `selectable-table-row-selected` class.
- Pagination is always disabled.

## Examples

### Uncontrolled

```jsx
<SelectableTable
  columns={columns}
  data={rows}
  onSelectionChange={(selected) => console.log(selected)}
/>
```

### Controlled

```jsx
const [ids, setIds] = useState([]);

<SelectableTable
  columns={columns}
  data={rows}
  selectedRowIds={ids}
  onSelectionChange={(_, nextIds) => setIds(nextIds)}
/>
```

## Accessibility

- Each checkbox is labelled "Select row N".

## Notes

- Give rows a unique `id`, or pass `getRowId`, so selection stays stable when data changes.

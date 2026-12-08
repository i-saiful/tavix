An editable `Table`. Click a cell to edit it inline, with row add, duplicate, and delete actions.

## Import Input Table

```jsx
import { InputTable } from "tavix";
```

## Component API

```jsx
<InputTable
  columns={columns}
  data={rows}
  onDataChange={setRows}
  onCellChange={(value, row, rowIndex, column) => {}}
/>
```

### Props

- `columns` (`Column[]`, default `[]`): Column definitions. Editable columns are configured as described below.
- `data` (`object[]`, default `[]`): Row objects. The component is controlled, so you must store the rows.
- `onDataChange` (`(rows: object[]) => void`): Called with the full next rows after any edit, add, duplicate, or delete.
- `onCellChange` (`(value, row, rowIndex, column, selectedOption) => void`): Called for each changed cell.
- `onRowCreate` (`(row) => void`): Called after a row is added.
- `onRowDuplicate` (`(row, rowIndex) => void`): Called after a row is duplicated.
- `onRowDelete` (`(row, rowIndex) => void`): Called after a row is deleted.
- `className` (`string`, default `""`): Extra classes added to the inner table.
- `...tableProps`: All other props are passed to `Table`.

### Editable column options

Besides the usual `Table` column fields:

- `editable` (`boolean`): Makes the cell a plain text input.
- `input` (`boolean | object`): Makes the cell editable. An object is passed to the input as props.
- `inputProps` (`object`): Props passed to the input.
- `disabled` (`boolean`): Prevents editing.
- `defaultValue` (`any`): Value used for this column in newly created rows. Defaults to `""`.
- `renderEditor` (`({ value, row, rowIndex, onChange, onBlur, editorRef }) => ReactNode`): Custom editor.
- `autocomplete` (`object`): Uses an autocomplete editor, described below.

### Autocomplete options

- `options` (`{ label, value, disabled? }[]`): Choices.
- `fillColumns` (`{ [columnKey]: optionKey }`): Fills other columns from the selected option.
- `onSelect` (`(option, row, rowIndex) => void`): Called when an option is chosen.
- `renderOption` (`(option) => ReactNode`): Custom option rendering.
- `noOptionsText` (`ReactNode`): Message shown when nothing matches.
- `menuPlacement` (`"auto" | "top" | "bottom"`, default `"auto"`): Dropdown placement.
- `width` (`number | string`): Dropdown width. Defaults to the input width.
- `inputProps` (`object`): Props passed to the input.

## Behavior

- Click a cell to edit it. Enter moves to the next cell, Tab and Shift+Tab move between cells, and Escape reverts the cell.
- Clicking outside closes the editor.
- Empty values are displayed as `-`.
- An Actions column with Duplicate and Remove buttons is added. Remove is disabled when only one row is left.
- The add-row button appears when `onDataChange` or `onRowCreate` is provided.
- New rows get the next numeric `id` when rows use ids.

## Examples

### Basic

```jsx
const [rows, setRows] = useState([{ id: 1, name: "Pen", qty: 2 }]);

<InputTable
  columns={[
    { key: "name", label: "Item", editable: true },
    { key: "qty", label: "Qty", input: { type: "number" }, defaultValue: 1 },
  ]}
  data={rows}
  onDataChange={setRows}
/>
```

### Autocomplete with auto-fill

```jsx
{
  key: "product",
  label: "Product",
  autocomplete: {
    options: [{ label: "Pen", value: "Pen", price: 2 }],
    fillColumns: { price: "price" },
  },
}
```

## Accessibility

- Each cell trigger is labelled "Edit {column}, row N".
- The autocomplete uses `role="combobox"` with arrow-key navigation.

## Notes

- Make rows unique with an `id` so edits and deletes hit the right row.
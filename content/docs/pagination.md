Page navigation with first, previous, next and last buttons, numbered pages, and optional rows-per-page and go-to-page controls.

## Import Pagination

```jsx
import { Pagination } from "tavix";
```

## Component API

```jsx
<Pagination
  currentPage={page}
  totalPages={20}
  onPageChange={setPage}
  siblingCount={1}
  pageSize={pageSize}
  pageSizeOptions={[10, 20, 50, 100]}
  onPageSizeChange={setPageSize}
  showPageSize
  pageSizeLabel="Rows"
  showPageSizeLabel
  showGoToPage
  goToPageLabel="Page"
  size="md"
  className="mt-4"
/>
```

### Props

- `currentPage` (`number`, default `1`): The active page, starting at 1. Values outside the range are clamped.
- `totalPages` (`number`, default `1`): Total number of pages. The minimum is 1.
- `onPageChange` (`(page: number) => void`): Called with the new page number. It is not called for the current page or an invalid page.
- `siblingCount` (`number`, default `1`): How many page numbers to show on each side of the current page before collapsing into `…`.
- `pageSize` (`number`, default `10`): Current rows per page, shown in the dropdown.
- `pageSizeOptions` (`number[]`, default `[10, 20, 50, 100]`): Choices in the rows-per-page dropdown.
- `onPageSizeChange` (`(size: number) => void`): Called when a rows-per-page option is picked.
- `showPageSize` (`boolean`, default `false`): Shows the rows-per-page dropdown.
- `pageSizeLabel` (`string`, default `"Rows"`): Label next to the dropdown.
- `showPageSizeLabel` (`boolean`, default `true`): Shows or hides that label.
- `showGoToPage` (`boolean`, default `false`): Shows a number input for jumping to a page.
- `goToPageLabel` (`string`, default `"Page"`): Label next to the go-to-page input.
- `size` (`"sm" | "md" | "lg"`, default `"md"`): Size of the buttons.
- `className` (`string`, default `""`): Extra classes added to the `<nav>`.

## Behavior

- The component is controlled. It does not change the page itself, so update `currentPage` in `onPageChange`.
- Same for `pageSize`: update it in `onPageSizeChange`. Changing the size does not reset the page, so do that in your handler.
- First and previous are disabled on page 1. Next and last are disabled on the last page.
- With few pages (up to `siblingCount * 2 + 5`) every page number is shown. Otherwise the first and last pages are always shown, with `…` for hidden pages.
- The go-to-page input applies on Enter or on blur. Escape cancels. Invalid numbers are reset.
- The rows-per-page and go-to-page controls are hidden on screens smaller than `lg`.

## Examples

### Basic

```jsx
const [page, setPage] = useState(1);

<Pagination currentPage={page} totalPages={10} onPageChange={setPage} />
```

### With rows per page

```jsx
<Pagination
  currentPage={page}
  totalPages={Math.ceil(total / pageSize)}
  onPageChange={setPage}
  pageSize={pageSize}
  onPageSizeChange={(size) => {
    setPageSize(size);
    setPage(1);
  }}
  showPageSize
/>
```

## Accessibility

The `<nav>` is labelled "Pagination". Buttons have labels such as "Go to page 3", and the current page has `aria-current="page"`.

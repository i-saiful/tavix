# useDebounce

Returns a debounced version of a function. Each call restarts a timer, and the function only runs once the calls have stopped for the given delay. Use it for search inputs, resize handlers and autosave, where you want to wait for the user to finish before doing the work.

## Example

A list of items with a search input. The list is filtered by `debouncedSearch` 300ms after the user stops typing, and the matching items are shown below the input.

```jsx
import { useState } from "react";
import { useDebounce } from "@/hooks";

const items = [
  { id: 1, title: "Button" },
  { id: 2, title: "Input" },
  { id: 3, title: "Select" },
  { id: 4, title: "Date Picker" },
  { id: 5, title: "Time Picker" },
];

function SearchList() {
  const [results, setResults] = useState(items);

  const debouncedSearch = useDebounce((value) => {
    const found = items.filter((item) =>
      item.title.toLowerCase().includes(value.toLowerCase())
    );
    setResults(found);
  }, 300);

  return (
    <div>
      <input
        placeholder="Search..."
        onChange={(e) => debouncedSearch(e.target.value)}
      />

      <ul>
        {results.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
        {results.length === 0 && <li>No results found</li>}
      </ul>
    </div>
  );
}
```

Typing "pick" runs the filter once, after the user pauses, and the list shows "Date Picker" and "Time Picker".

## Signature

```js
const debouncedCallback = useDebounce(callback, delay);
```

| Parameter | Type | Description |
| --- | --- | --- |
| `callback` | `function` | The function to run after the delay. It receives the arguments passed to `debouncedCallback`. |
| `delay` | `number` | Time in milliseconds to wait after the last call. |

**Returns:** `debouncedCallback`, a function that accepts any arguments and forwards them to `callback`. It returns nothing (not the result of `callback`).

## Behavior

- **Only the last call runs.** Calling it again before the delay ends cancels the pending call and starts a new timer. The callback runs with the arguments of the last call.
- **Always the latest callback.** The hook keeps the newest `callback` in a ref, so the debounced function never uses stale state or props, even if `callback` is a new function on every render.
- **Stable function.** `debouncedCallback` only changes when `delay` changes, so it is safe in dependency arrays and as a prop.
- **Cleanup on unmount.** A pending call is cancelled when the component unmounts, so the callback never runs after unmount.
- **Changing `delay`.** The new delay applies to the next call. A call that is already pending keeps its original timer.

## Notes

- There is no leading-edge option, no `cancel()` and no `flush()`. The callback always runs after the delay, never immediately.
- Each hook call keeps its own timer. Two components using `useDebounce` do not affect each other.

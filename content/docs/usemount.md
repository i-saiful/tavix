# useMount

Runs an effect one time after the component mounts. The effect can return a cleanup function, which runs on unmount, just like `useEffect`. Use it for one-time setup such as loading data or adding a document event listener.

## Usage

Call an API once when the component mounts.

```jsx
import { useMount } from "@/hooks";

useMount(() => {
  post('/api/register');
});
```

When the component mounts, `useMount` runs the function once and the API is called. Re-renders do not call it again.

## Signature

```js
useMount(effect);
```

| Parameter | Type | Description |
| ---10 | ---16 | --- |
| `effect` | `() => void \| (() => void)` | The function to run once. It may return a cleanup function. |

**Returns:** nothing.

## Behavior

- **Runs once.** A ref guard makes sure `effect` runs only the first time, even if the component re-renders or `effect` changes.
- **Runs after render.** It uses `useEffect`, so it runs after the first paint, not during render.
- **Cleanup.** The function returned by `effect` is used as the effect cleanup.

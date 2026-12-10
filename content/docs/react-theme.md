# Theme Toggle

Add light and dark theme switching to a React app with a single button. The visitor's choice is saved in the browser, so the same theme is applied the next time the app opens.

## How It Works

- On startup, the app checks local storage for a saved theme. Dark mode is used only if `dark` was saved; in every other case the app starts in light mode.
- Clicking the **Theme Change** button flips the theme between light and dark and updates the label on the page.
- The current theme is written to the `data-theme` attribute on the root `<html>` element. Your CSS can target this attribute to change colors for each theme.
- The theme is saved under the `theme` key in local storage. If storage is blocked or unavailable, the toggle still works while the page is open, but the choice will not be remembered after a reload.

## Code Example

The example below uses one helper file for reading and saving the theme, and one component that toggles it.

### Source Structure

The project needs only one extra file, `utils/persistence.js`, next to your existing React entry files.

```folder
src/
|-- App.jsx
|-- index.css
|-- main.jsx
|-- utils
    |-- persistence.js
```

### persistence.js

This helper reads the saved theme from local storage, applies it to the `<html>` element, and saves a new choice. Storage errors are caught, so the app keeps working when storage is unavailable.

```js
export const THEME_KEY = "theme";

function getLocalStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function setLocalStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export const THEMES = Object.freeze({
  DARK: "dark",
  LIGHT: "light",
});

export function initTheme() {
  const theme = getLocalStorage(THEME_KEY) === THEMES.DARK ? THEMES.DARK : THEMES.LIGHT;
  document.documentElement.dataset.theme = theme;
  return theme;
}

export function saveTheme(theme) {
  document.documentElement.dataset.theme = theme;
  return setLocalStorage(THEME_KEY, theme);
}
```

### App.jsx

The component loads the initial theme, shows the active theme name, and switches it when the button is clicked. Lines marked with `+` are the theme-related additions.

```jsx
import { useState } from "react";
import { Button } from "tavix";
+import { initTheme, saveTheme, THEMES } from "./utils/persistence.js";

function App() {
+  const [theme, setTheme] = useState(initTheme());

+  function toggleTheme() {
+    const nextTheme = theme === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT;
+    setTheme(nextTheme);
+    saveTheme(nextTheme);
+  }

  return (
    <main className="flex justify-center items-center h-screen flex-col gap-5 bg-canvas">
      <h1 className="h1 text-primary">
        Currently Theme is
        <span className="font-monospace bg-surface px-3 rounded ml-4 letter-spacing-widest">
+          {theme === THEMES.LIGHT ? "Light theme" : "Dark theme"}
        </span>
      </h1>
+      <Button className="btn btn-primary" onClick={toggleTheme}>
        Theme Change
      </Button>
    </main>
  );
}

export default App;
```
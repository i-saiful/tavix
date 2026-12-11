# Sidebar

The Sidebar component gives your app a side navigation menu. It supports a brand header, links, nested sections that expand and collapse, and a footer for extra links or actions. This example also remembers the user's last selection between visits.

## Source Structure

The example needs two files: the sidebar component itself and a small helper that stores the selection in the browser.

```folder
src/
|-- Sidebar.jsx
|-- utils/
    +-- persistence.js
```

## `persistence.js`

This helper loads and saves which menu item is active and which section is expanded, using `JSON` stored in local storage under the `sidebar` key. If nothing is saved, or the saved value is invalid, it returns an empty selection so the sidebar starts with nothing selected. The snippet uses `getLocalStorage` and `setLocalStorage` helpers that you define yourself, for example as safe wrappers around `window.localStorage`.

```js
const SIDEBAR_SELECTION_KEY = "sidebar";

export function initSidebarSelection() {
  const savedSelection = getLocalStorage(SIDEBAR_SELECTION_KEY);
  if (!savedSelection) {
    return { activeId: null, expandedId: null };
  }

  try {
    const selection = JSON.parse(savedSelection);
    return {
      activeId: typeof selection?.activeId === "string" ? selection.activeId : null,
      expandedId: typeof selection?.expandedId === "string" ? selection.expandedId : null,
    };
  } catch {
    return { activeId: null, expandedId: null };
  }
}

export function saveSidebarSelection(selection) {
  return setLocalStorage(SIDEBAR_SELECTION_KEY, JSON.stringify(selection));
}
```

## `Sidebar.jsx`

This component defines the menu data and renders `Sidebar` with it. The `items` object holds the brand, the main menu (links, with `children` for nested items) and the footer (a help link and a sign-out action). The saved selection is passed in through `activeId` and `expandedId`, and `onSelectionChange` saves every change. Items with `type: "action"` call `onAction` instead of navigating.

```jsx
import { useState } from "react";
import { Sidebar } from "tavix";
import { initSidebarSelection, saveSidebarSelection } from "./utils/persistence";

const items = {
  brand: { name: "MyApp", url: "/" },
  menu: [
    { id: "dashboard", title: "Dashboard", icon: "house", type: "link", url: "/dashboard" },
    {
      id: "content",
      title: "Content",
      icon: "folder",
      type: "link",
      url: "/content",
      children: [
        { id: "posts", title: "Posts", icon: "file", type: "link", url: "/content/posts" },
        { id: "media", title: "Media", icon: "image", type: "link", url: "/content/media" },
        { id: "categories", title: "Categories", icon: "folder", type: "link", url: "/content/categories" },
      ],
    },
    {
      id: "users",
      title: "Users & Access",
      icon: "user",
      type: "link",
      url: "/users",
      children: [
        { id: "all-users", title: "All Users", icon: "users", type: "link", url: "/users/all" },
        { id: "roles", title: "Roles", icon: "shield", type: "link", url: "/users/roles" },
      ],
    },
    { id: "analytics", title: "Analytics", icon: "file", type: "link", url: "/analytics" },
    { id: "settings", title: "Settings", icon: "settings", type: "link", url: "/settings" },
  ],
  footer: [
    { id: "help", title: "Help Center", icon: "question", type: "link", url: "/help" },
    { id: "sign-out", title: "Sign Out", icon: "log-out", type: "action", action: "/logout" },
  ],
};

export default function AppSidebar() {
  const [selection, setSelection] = useState(initSidebarSelection);

  function handleSelectionChange(nextSelection) {
    setSelection(nextSelection);
    saveSidebarSelection(nextSelection);
  }

  return (
    <Sidebar
      navItems={items}
      Link="a"
      activeId={selection.activeId}
      expandedId={selection.expandedId}
      onSelectionChange={handleSelectionChange}
      onAction={(action) => {
        if (action === "/logout") {
          window.location.assign(action);
        }
      }}
      enableTheme={true}
      curved={false}
    />
  );
}
```

### Sidebar Layout

Place the sidebar next to your page content in a flex container. The wrapper fills the screen height, and the content area scrolls on its own so the sidebar stays in view.

```jsx
<main className="flex bg-surface h-screen overflow-hidden">
  <Sidebar />
  <div className="flex-1 overflow-y-auto">{children}</div>
</main>
```


## Sidebar With Theme Toggle

The sidebar can also switch between light and dark themes. Set `enableTheme` to show the toggle, pass `isDarkMode` to tell it which theme is active, and handle clicks with `onThemeToggle`. The theme state and `THEMES` come from the helper described in the [React Theme](/docs/react-theme) guide.

```jsx
import { useState } from "react";
import { Sidebar } from "tavix";
import { initTheme, saveTheme, THEMES } from "./utils/persistence.js";

const items = {
  brand: { name: "MyApp", url: "/" },
  menu: [
    { id: "dashboard", title: "Dashboard", icon: "house", type: "link", url: "/dashboard" },
    { id: "settings", title: "Settings", icon: "settings", type: "link", url: "/settings" },
  ],
};

export default function AppSidebar() {
  const [theme, setTheme] = useState(initTheme());

  function toggleTheme() {
    const nextTheme = theme === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT;
    setTheme(nextTheme);
    saveTheme(nextTheme);
  }

  return (
    <Sidebar
      navItems={items}
      Link="a"
      onThemeToggle={toggleTheme}
      enableTheme={true}
      isDarkMode={theme === THEMES.DARK}
    />
  );
}
```

"use client";

import { Sidebar } from "tavix";
import { useMount } from "tavix/hooks";
import Link from "next/link";
import sidebar from "@/content/data/sidebar.json";
import { initTheme, saveTheme, THEMES, initSidebar, saveSidebar } from "@/utils/persistence.js";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Find the menu item for a URL and the section that contains it.
function findSelection(pathname) {
  for (const item of sidebar.menu) {
    if (item.url === pathname) {
      return { activeId: item.id, expandedId: null };
    }
    const child = item.children?.find((c) => c.url === pathname);
    if (child) {
      return { activeId: child.id, expandedId: item.id };
    }
  }
  return null;
}

export default function AppSidebar() {
  const pathname = usePathname();
  const [theme, setTheme] = useState();
  const [selection, setSelection] = useState({ activeId: null, expandedId: null });

  useMount(() => {
    setTheme(initTheme());
    setSelection(initSidebar());
  });

  // Keep the sidebar in sync with the page, e.g. after using the search box.
  useEffect(() => {
    const next = findSelection(pathname);
    if (next) {
      setSelection(next);
      saveSidebar(next);
    }
  }, [pathname]);

  function toggleTheme() {
    const nextTheme = theme === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT;
    setTheme(nextTheme);
    saveTheme(nextTheme);
  }

  function handleSelectionChange(nextSelection) {
    setSelection(nextSelection);
    saveSidebar(nextSelection);
  }

  return (
    <Sidebar
      navItems={sidebar}
      Link={Link}
      activeId={selection.activeId}
      expandedId={selection.expandedId}
      onSelectionChange={handleSelectionChange}
      onThemeToggle={toggleTheme}
      enableTheme={true}
      isDarkMode={theme === THEMES.DARK}
    />
  );
}

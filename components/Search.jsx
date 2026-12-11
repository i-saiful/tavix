"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Autocomplete } from "tavix";
import sidebar from "@/content/data/sidebar.json";

// Flatten the sidebar menu into a list of searchable pages.
function collectPages(items, parent = "") {
  return items.flatMap((item) => {
    const label = parent ? `${parent} / ${item.title}` : item.title;
    const own = item.url ? [{ value: item.id, label, url: item.url }] : [];
    return [...own, ...collectPages(item.children ?? [], item.title)];
  });
}

const pages = collectPages(sidebar.menu);

export default function Search() {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [resetKey, setResetKey] = useState(0);

  function handleChange(nextValue, page) {
    if (page) {
      router.push(page.url);
      // Clear the search: remount the field so its typed text is removed too.
      setValue("");
      setResetKey((key) => key + 1);
      return;
    }
    setValue(nextValue);
  }

  return (
    <div className="global-search px-4 pt-4">
      <Autocomplete
        key={resetKey}
        options={pages}
        value={value}
        onChange={handleChange}
        placeholder="Search docs..."
        noOptionsText={<span className="block text-left">No results found</span>}
        renderOption={(option) => (
          <span className="flex-1 text-left overflow-hidden whitespace-nowrap">{option.label}</span>
        )}
      />
    </div>
  );
}

"use client";

import { useState } from "react";
import { Input, Markdown } from "tavix";
import { filterDoc } from "@/utils/filter-doc";

export default function DocSearch({ content, placeholder = "Search this page..." }) {
  const [query, setQuery] = useState("");
  const filtered = filterDoc(content, query);

  return (
    <>
      <div className="bg-surface px-4 py-4" style={{ position: "sticky", top: 0, zIndex: 10 }}>
        <Input
          type="search"
          leadingIcon="search"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {filtered ? <Markdown content={filtered} /> : <p className="p-4">No results found</p>}
    </>
  );
}

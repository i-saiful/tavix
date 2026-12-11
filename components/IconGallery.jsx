"use client";

import { useEffect, useState } from "react";
import { Icon, Input } from "tavix";
import icons from "@/content/data/icons.json";

export default function IconGallery() {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState("");
  // Remove the flag when leaving the page so other pages show everything again.
  useEffect(
    () => () => {
      delete document.body.dataset.iconSearch;
    },
    [],
  );

  // Once the search is focused, hide the intro and the global search (see globals.css).
  // They stay hidden after the field loses focus.
  function hideIntro() {
    document.body.dataset.iconSearch = "active";
  }

  const text = query.trim().toLowerCase();
  const filtered = text ? icons.filter((item) => item.icon.includes(text) || item.tag.includes(text)) : icons;

  async function copyName(name) {
    try {
      await navigator.clipboard.writeText(`<Icon name="${name}" />`);
      setCopied(name);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      // Clipboard is not available; ignore.
    }
  }

  return (
    <section className="px-4 pb-4">
      <div className="bg-surface py-4" style={{ position: "sticky", top: 0, zIndex: 10 }}>
        <Input
          type="search"
          leadingIcon="search"
          placeholder="Search icons..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={hideIntro}
        />
      </div>

      <ul className="flex flex-wrap gap-2">
        {filtered.map(({ icon: name }) => (
          <li key={name}>
            <button
              type="button"
              title={name}
              aria-label={`Copy <Icon name="${name}" />`}
              onClick={() => copyName(name)}
              className="flex items-center justify-center p-2 border rounded-sm cursor-pointer text-title">
              <Icon name={copied === name ? "check" : name} width="3rem" height="3rem" />
            </button>
          </li>
        ))}
      </ul>

      {filtered.length === 0 && <p className="mt-4">No icons found</p>}
    </section>
  );
}

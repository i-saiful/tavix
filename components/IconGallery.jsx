"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, Input } from "tavix";
import icons from "@/content/data/icons.json";

const CELL = 72;
const LINE = "1px solid var(--color-border-default)";

export default function IconGallery() {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState("");
  const gridRef = useRef(null);
  const [columns, setColumns] = useState(8);
  const [rows, setRows] = useState(0);

  // Work out how many columns fit and how many rows fill the screen, so the grid
  // always covers the full width and height with empty cells.
  useEffect(() => {
    function measure() {
      const grid = gridRef.current;
      if (!grid) {
        return;
      }
      setColumns(Math.max(1, Math.floor(grid.clientWidth / CELL)));
      // Cover the whole window height, so it still fills the screen after the intro is hidden.
      setRows(Math.ceil(window.innerHeight / CELL));
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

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

  // Empty cells complete the last row and fill the rest of the screen height.
  const minCells = columns * rows;
  const totalCells = Math.max(Math.ceil(filtered.length / columns) * columns, minCells);
  const fillerCount = totalCells - filtered.length;

  // Round only the four outer corners of the whole grid.
  function cellStyle(index) {
    const radius = "var(--radius-sm)";
    const last = totalCells - 1;
    return {
      border: LINE,
      margin: "0 -1px -1px 0",
      overflow: "hidden",
      borderTopLeftRadius: index === 0 ? radius : 0,
      borderTopRightRadius: index === columns - 1 ? radius : 0,
      borderBottomLeftRadius: index === last - columns + 1 ? radius : 0,
      borderBottomRightRadius: index === last ? radius : 0,
    };
  }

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

      <ul
        ref={gridRef}
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${columns}, 1fr)`,
          gridAutoRows: CELL,
          paddingRight: 1,
          paddingBottom: 1,
        }}>
        {filtered.map(({ icon: name }, index) => (
          <li key={name} style={cellStyle(index)}>
            <button
              type="button"
              title={name}
              aria-label={`Copy <Icon name="${name}" />`}
              onClick={() => copyName(name)}
              className="flex items-center justify-center w-full h-full bg-surface cursor-pointer text-title"
              style={{ border: 0 }}>
              <Icon name={copied === name ? "check" : name} width={48} height={48} />
            </button>
          </li>
        ))}
        {Array.from({ length: fillerCount }, (_, i) => (
          <li key={`empty-${i}`} aria-hidden="true" style={cellStyle(filtered.length + i)} />
        ))}
      </ul>

      {filtered.length === 0 && <p className="mt-4">No icons found</p>}
    </section>
  );
}

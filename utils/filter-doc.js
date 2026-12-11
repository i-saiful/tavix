// Filters a markdown document by a search text.
// The document is split into "## " sections. A section stays when its heading
// matches (the whole section is kept) or when a table row or other line in it
// matches (only the matching table rows are kept, with the table header).

function isTableLine(line) {
  return line.trimStart().startsWith("|");
}

function splitSections(markdown) {
  const sections = [];
  let current = [];
  let inFence = false;

  for (const line of markdown.split(/\r?\n/)) {
    if (line.trimStart().startsWith("```")) {
      inFence = !inFence;
    }
    if (!inFence && line.startsWith("## ") && current.length > 0) {
      sections.push(current);
      current = [];
    }
    current.push(line);
  }
  sections.push(current);

  return sections;
}

function filterSection(lines, query) {
  if (lines[0].toLowerCase().includes(query)) {
    return lines;
  }

  const result = [];
  let matched = false;
  let inFence = false;
  let table = [];

  function flushTable() {
    // The first two lines of a table are the header and the divider.
    const rows = table.slice(2).filter((row) => row.toLowerCase().includes(query));
    if (rows.length > 0) {
      matched = true;
      result.push(...table.slice(0, 2), ...rows);
    }
    table = [];
  }

  for (const line of lines.slice(1)) {
    if (line.trimStart().startsWith("```")) {
      inFence = !inFence;
    }
    if (!inFence && isTableLine(line)) {
      table.push(line);
      continue;
    }
    if (table.length > 0) {
      flushTable();
    }
    if (line.toLowerCase().includes(query)) {
      matched = true;
    }
    result.push(line);
  }
  if (table.length > 0) {
    flushTable();
  }

  return matched ? [lines[0], ...result] : null;
}

export function filterDoc(markdown, search) {
  const query = search.trim().toLowerCase();
  if (!query) {
    return markdown;
  }

  const [intro, ...sections] = splitSections(markdown);
  const kept = sections
    .map((lines) => filterSection(lines, query))
    .filter(Boolean)
    .map((lines) => lines.join("\n"));

  // The intro (title and first paragraphs) is hidden while searching.
  void intro;
  return kept.join("\n\n");
}

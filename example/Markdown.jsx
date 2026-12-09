import { Markdown } from "tavix";

export default function MarkdownComponent() {
  const content = `
# Hello Markdown

This is **bold** and this is *italic*.

1. Item one
2. Item two
`;

  return <Markdown content={content} />;
}

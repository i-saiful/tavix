import { DocSearch } from "@/components";
import { readDoc } from "@/utils/read-doc";

export const metadata = { title: "CSS Utils" };

export default async function CssUtilsPage() {
  const content = await readDoc("css-utils.md");

  return (
    <article>
      <DocSearch content={content} placeholder="Search CSS utilities..." />
    </article>
  );
}

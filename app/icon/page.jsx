import { Markdown } from "tavix";
import { IconGallery } from "@/components";
import { readDoc } from "@/utils/read-doc";

export const metadata = { title: "Icon" };

export default async function IconPage() {
  const content = await readDoc("icon.md");

  return (
    <article>
      <div className="icon-intro">
        <Markdown content={content} />
      </div>
      <IconGallery />
    </article>
  );
}

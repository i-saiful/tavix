import { ImagePreview } from "tavix";

export default function ImagePreviewComponent() {
  return (
    <ImagePreview>
      <img src="/tavix/images/app-screenshot.jpg" alt="Product" width={320} height={240} className="rounded" />
    </ImagePreview>
  );
}

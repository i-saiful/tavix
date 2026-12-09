import { FileUpload } from "tavix";

export default function FileUploadCompnent() {
  return (
    <section className="flex gap-4">
      <FileUpload
        accept="image/png,image/jpeg,.pdf"
        multiple
        helperText="Maximum file size is 10MB"
        title="Upload Images or PDF"
      />
      <FileUpload accept=".pdf" error="Please upload a PDF file" title="PDF Files Only" />
    </section>
  );
}

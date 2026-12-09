import { Textarea} from "tavix";

export default function TextareaComponent() {
  return (
    <section className="flex gap-4">
      <Textarea
        label="Description"
        placeholder="Enter description..."
        helperText="Maximum 500 characters"
        required
      />

      <Textarea
        label="Description"
        error="Description is required"
        placeholder="Enter description..."
        resize={true}
      />
    </section>
  );
}

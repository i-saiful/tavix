import { Spinner } from "tavix";

export default function SpinnerComponent() {
  return (
    <section className="flex flex-wrap gap-4 items-center">
      <Spinner size="sm" variant="brand" />
      <Spinner variant="secondary" />
      <Spinner size="lg" variant="success" />
      <Spinner size="xl" variant="warning" />
      <Spinner size="xxl" variant="error" />
      <Spinner variant="info" size="xxl" />
      <Spinner variant="inverse" size="xxl" />
    </section>
  );
}

import { Progress} from "tavix";

export default function ProgressComponent() {
  return (
    <section className="flex flex-col gap-4">
      <Progress indeterminate label="Loading..." />
      <Progress value={25} />
      <Progress value={60} label="Uploading" showValue />
      <Progress value={100} size="lg" variant="success" label="Completed" />
      <Progress value={45} variant="warning" label="Processing" showValue />
      <Progress value={30} variant="error" label="Error" showValue />
    </section>
  );
}

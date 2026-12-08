import { Badge } from "tavix";

export default function BadgeComponent() {
  return (
    <section className="flex flex-wrap gap-2">
      <Badge variant="neutral" size="sm">
        Draft
      </Badge>
      <Badge variant="brand" size="sm">
        New
      </Badge>
      <Badge variant="success" size="sm">
        Active
      </Badge>
      <Badge variant="warning" icon="clock" size="md">
        Pending
      </Badge>
      <Badge variant="error" icon="circle-x" size="md" appearance="solid">
        Failed
      </Badge>
      <Badge variant="info" appearance="solid">
        Information
      </Badge>
    </section>
  );
}

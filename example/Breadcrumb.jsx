import { Breadcrumb, Icon } from "tavix";

export default function BreadcrumbComponent() {
  return (
    <Breadcrumb
      separator="/"
      items={[
        { label: <Icon name="folder" />, href: "/" },
        {
          label:
            "Very Long Product Category Name That Should Not Break Layout Very Long Product Category Name That Should Not Break Layout",
          href: "/products",
        },
        {
          label: "A Very Long Product Name That Should Be Truncated",
        },
      ]}
      border
    />
  );
}

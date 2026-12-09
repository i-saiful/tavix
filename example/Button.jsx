import { Button } from "tavix";

export default function ButtonComponent() {
  return (
    <section className="flex gap-4 items-center">
      <Button className="btn-sm btn-primary" leadingIcon="search">
        Primary
      </Button>
      <Button className="btn-sm btn-secondary" trailingIcon="arrow-right">
        Secondary
      </Button>
      <Button className="btn-md btn-danger" variant="danger" leadingIcon="save" trailingIcon="arrow-right">
        Danger
      </Button>

      <Button className="btn-md btn-outline" variant="outline" leadingIcon="save" trailingIcon="arrow-right">
        Outline
      </Button>

      <Button className="btn-lg btn-disabled" leadingIcon="save" loading={true}>
        Loading
      </Button>
    </section>
  );
}

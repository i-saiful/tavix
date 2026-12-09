import { Card} from "tavix";

export default function CardComponent() {
  return (
    <section className="flex gap-4">
        <Card>Card 1</Card>
        <Card>Card 2</Card>
        <Card>Card 3</Card>
    </section>
  );
}

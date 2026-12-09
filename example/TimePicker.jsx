import { TimePicker} from "tavix";

export default function TimePickerComponent() {
  return (
    <section className="flex gap-4 flex-equal">
      <TimePicker label="Start time" format="24h" minuteStep={5} />
      <TimePicker
        label="Start time"
        required
        error="Please select a start time"
      />
    </section>
  );
}

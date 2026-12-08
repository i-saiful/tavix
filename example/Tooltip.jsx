import { Tooltip } from "tavix";

export default function TooltipComponent() {
  return (
    <section className="flex gap-4 flex-wrap ml-3">
      <Tooltip content="Bottom tooltip" position="bottom">
        <div className="border px-3 py-1 rounded font-semibold">Bottom</div>
      </Tooltip>

      <Tooltip content="Top tooltip" position="top">
        <div className="border px-3 py-1 rounded font-semibold">Top</div>
      </Tooltip>

      <Tooltip content="Left tooltip" position="left">
        <div className="border px-3 py-1 rounded font-semibold">Left</div>
      </Tooltip>

      <Tooltip content="Right tooltip" position="right">
        <div className="border px-3 py-1 rounded font-semibold">Right</div>
      </Tooltip>
    </section>
  );
}

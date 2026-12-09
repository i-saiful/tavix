"use client";

import { Checkbox } from "tavix";

export default function CheckBoxComponent() {
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer text-3xl">
      <Checkbox name="terms" value="accepted" required />
      <span className="font-monospace">I agree to the terms and conditions.</span>
    </label>
  );
}

"use client";

import { DatePicker } from "tavix";
import { useState } from "react";

export default function DatePickerComponent() {
  const [date, setDate] = useState("2025-01-15");

  return <DatePicker label="Date" value={date} onChange={setDate} format="DD/MM/YYYY" />;
}

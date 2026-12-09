"use client";

import { Calendar } from "tavix";
import { useState } from "react";

export default function CalendarComponent() {
  const [date, setDate] = useState("2025-01-15");

  return <Calendar value={date} onChange={setDate} />;
}

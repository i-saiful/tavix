"use client";

import { Tabs } from "tavix";
import { useState } from "react";

const tabs = [
  {
    value: "overview",
    label: "Overview",
    content: <div>Overview content</div>,
  },
  {
    value: "activity",
    label: "Activity",
    content: <div>Activity content</div>,
  },
  {
    value: "settings",
    label: "Settings",
    content: <div>Settings content</div>,
  },
];

export default function TabsComponent() {
  const [value, setValue] = useState("overview");
  return <Tabs items={tabs} value={value} onChange={setValue} />;
}

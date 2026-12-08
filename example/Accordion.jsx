"use client";

import { Accordion } from "tavix";

export default function AccordionComponent() {
  return (
    <Accordion>
      <Accordion.Item title="What is Tavix?">Tavix is a UI component library.</Accordion.Item>

      <Accordion.Item title="How does it work?">
        It provides reusable UI components for building modern applications.
      </Accordion.Item>
    </Accordion>
  );
}

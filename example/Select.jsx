"use client";

import { Select } from "tavix";
import { useState } from "react";

const countries = [
  { value: "af", label: "Afghanistan" },
  { value: "ao", label: "Angola" },
  { value: "ar", label: "Argentina" },
  { value: "bd", label: "Bangladesh" },
];

export default function SelectComponent() {
  const [country, setCountry] = useState("");
  return (
    <section className="flex gap-4">
      <Select
        label="Country with state"
        name="country"
        placeholder="Select country"
        leadingIcon="globe"
        value={country}
        onChange={(event) => setCountry(event.target.value)}
        options={countries}
        required
      />

      <Select
        label="Country"
        placeholder="Select country"
        error="Please select a country"
        options={[
          { value: "bd", label: "Bangladesh" },
          { value: "us", label: "United States" },
        ]}
      />
    </section>
  );
}

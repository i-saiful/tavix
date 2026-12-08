"use client";

import { Icon, InputTable } from "tavix";
import { useState } from "react";

const mobileOptions = [
  { label: "iPhone 15", value: "iPhone 15", brand: "Apple", price: 799.99 },
  { label: "Galaxy S24", value: "Galaxy S24", brand: "Samsung", price: 799.99 },
  {
    label: "Samsung Galaxy S24 Ultra Enterprise Edition 1TB",
    value: "Samsung Galaxy S24 Ultra Enterprise Edition 1TB",
    brand: "Samsung Business",
    price: 1599.99,
  },
  { label: "Pixel 9", value: "Pixel 9", brand: "Google", price: 699.99 },
  { label: "OnePlus 12", value: "OnePlus 12", brand: "OnePlus", price: 799.99 },
  { label: "Xiaomi 14", value: "Xiaomi 14", brand: "Xiaomi", price: 699.99 },
];

const initialMobileRows = [{ id: 1, name: "", brand: "", price: "", imei: "", amount: "" }];

const mobileColumns = [
  { key: "id", label: "#", width: 72 },
  {
    key: "name",
    label: "Name",
    width: 220,
    autocomplete: {
      options: mobileOptions,
      fillColumns: { brand: "brand", price: "price" },
      width: 300,
      placeholder: "",
      renderOption: (option) => (
        <span className="flex min-w-0 flex-1 items-center justify-start gap-2 overflow-hidden whitespace-nowrap">
          <Icon name="phone" width={14} height={14} className="flex-none text-secondary" aria-hidden="true" />
          <span className="label-md flex-none whitespace-nowrap text-primary">{option.label}</span>
          <span
            className="body-sm flex min-w-0 items-center gap-1 overflow-hidden whitespace-nowrap text-secondary"
            style={{ flex: "0 1 11rem" }}>
            <span
              className="min-w-0 overflow-hidden whitespace-nowrap"
              style={{ flex: "0 1 6rem", textOverflow: "ellipsis" }}>
              {option.brand},
            </span>
            <span className="flex-none">{option.price}</span>
          </span>
        </span>
      ),
    },
  },
  {
    key: "brand",
    label: "Brand",
    width: 140,
    disabled: true,
  },
  {
    key: "price",
    label: "Price",
    width: 120,
    disabled: true,
  },
  {
    key: "imei",
    label: "IMEI",
    width: 220,
    input: { type: "text", inputMode: "numeric", maxLength: 15 },
  },
  {
    key: "amount",
    label: "Amount",
    width: 120,
    input: { type: "number", min: 0, step: "0.01" },
  },
];

export default function TableComponent() {
  const [mobileRows, setMobileRows] = useState(() => initialMobileRows.map((row) => ({ ...row })));
  return <InputTable columns={mobileColumns} data={mobileRows} onDataChange={setMobileRows} />;
}

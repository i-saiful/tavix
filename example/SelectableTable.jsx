"use client";

import { SelectableTable } from "tavix";
import { useState } from "react";

const columns = [
  { key: "id", label: "ID", width: 100 },
  { key: "name", label: "Name", width: 240 },
  { key: "phone", label: "Phone", width: 220 },
];

const contacts = [
  { id: 1, name: "Alice", phone: "+1 202-555-0101" },
  { id: 2, name: "Bob", phone: "+1 202-555-0102" },
  { id: 3, name: "Charlie", phone: "+1 202-555-0103" },
  { id: 4, name: "Diana", phone: "+1 202-555-0104" },
  { id: 5, name: "Ethan", phone: "+1 202-555-0105" },
  { id: 6, name: "Fatima", phone: "+1 202-555-0106" },
  { id: 7, name: "Grace", phone: "+1 202-555-0107" },
  { id: 8, name: "Henry", phone: "+1 202-555-0108" },
  { id: 9, name: "Iris", phone: "+1 202-555-0109" },
  { id: 10, name: "Jack", phone: "+1 202-555-0110" },
];

const contactActions = [
  { label: "Edit", icon: "square-pen" },
  { label: "Delete", icon: "trash", danger: true },
  { label: "More", icon: "ellipsis-vertical" },
];

export default function TableComponent() {
  const [, setSelectedAction] = useState("No action selected");
  const [selectedRows, setSelectedRows] = useState([]);
  const previewLoading = false;
  const showActions = true;
  const stickyHeader = true;

  const actions = showActions ? contactActions : [];
  const handleAction = (action, row, rowIndex) => {
    setSelectedAction(`${action.label}: ${row.name} (row ${rowIndex + 1})`);
  };

  return (
    <div>
      <SelectableTable
        columns={columns}
        actions={actions}
        onAction={handleAction}
        data={contacts}
        onSelectionChange={setSelectedRows}
        loading={previewLoading}
        loadingRows={5}
        stickyHeader={stickyHeader}
        maxHeight={420}
      />
      {selectedRows.length > 0 && (
        <p className="mt-3 text-xl rounded-sm text-right px-2 bg-info text-info border-info">
          {selectedRows.length} Selected
        </p>
      )}
    </div>
  );
}

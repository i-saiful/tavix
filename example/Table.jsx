"use client";

import { Badge, Checkbox, Table } from "tavix";
import { useEffect, useState } from "react";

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

const initialQuery = {
  currentPage: 1,
  pageSize: 5,
  sortKey: null,
  sortDirection: "asc",
};

const getContactResponse = (query) => {
  const { currentPage, pageSize, sortKey, sortDirection } = query;
  const rows = [...contacts];

  if (sortKey) {
    rows.sort((first, second) => {
      const result = String(first[sortKey]).localeCompare(String(second[sortKey]), undefined, {
        numeric: true,
        sensitivity: "base",
      });
      return sortDirection === "desc" ? -result : result;
    });
  }

  const start = (currentPage - 1) * pageSize;
  return {
    query,
    data: rows.slice(start, start + pageSize),
    pagination: {
      currentPage,
      pageSize,
      totalItems: contacts.length,
      totalPages: Math.ceil(contacts.length / pageSize),
    },
  };
};

export default function TableComponent() {
  const [selectedAction, setSelectedAction] = useState("No action selected");
  const [previewLoading, setPreviewLoading] = useState(false);
  const [showActions, setShowActions] = useState(true);
  const [stickyHeader, setStickyHeader] = useState(true);
  const [clientSort, setClientSort] = useState({
    key: null,
    direction: "asc",
  });
  const [serverQuery, setServerQuery] = useState(initialQuery);
  const [response, setResponse] = useState(() => ({
    ...getContactResponse(initialQuery),
    query: null,
  }));
  const loading = response.query !== serverQuery;

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setResponse(getContactResponse(serverQuery));
    }, 300);
    return () => window.clearTimeout(timeout);
  }, [serverQuery]);

  const changePage = (currentPage) => setServerQuery((query) => ({ ...query, currentPage }));
  const changePageSize = (pageSize) => setServerQuery((query) => ({ ...query, currentPage: 1, pageSize }));
  const changeSort = ({ key, direction }) =>
    setServerQuery((query) => ({
      ...query,
      currentPage: 1,
      sortKey: key,
      sortDirection: direction,
    }));

  const actions = showActions ? contactActions : [];
  const handleAction = (action, row, rowIndex) => {
    setSelectedAction(`${action.label}: ${row.name} (row ${rowIndex + 1})`);
  };
  return (
    <section className="flex flex-col gap-4">
      <header className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-6 py-3 border-b-dashed">
          <label className="inline-flex items-center gap-2 cursor-pointer body-sm">
            <Checkbox
              size={20}
              checked={previewLoading}
              onChange={(event) => setPreviewLoading(event.target.checked)}
            />
            Loading
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer body-sm">
            <Checkbox size={20} checked={showActions} onChange={(event) => setShowActions(event.target.checked)} />
            Actions
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer body-sm">
            <Checkbox size={20} checked={stickyHeader} onChange={(event) => setStickyHeader(event.target.checked)} />
            Sticky header
          </label>
        </div>
      </header>

      <section aria-label="Server Pagination" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="h2 text-lg text-heading">Server Pagination</h2>
          <Badge variant={loading ? "warning" : "neutral"}>
            {loading ? "Loading" : `Page ${response.pagination.currentPage} of ${response.pagination.totalPages}`}
          </Badge>
        </div>
        <Table
          columns={columns}
          data={response.data}
          pagination={response.pagination}
          pageSize={response.pagination.pageSize}
          pageSizeOptions={[3, 5, 10]}
          onPageChange={changePage}
          onPageSizeChange={changePageSize}
          loading={loading || previewLoading}
          loadingRows={5}
          stickyHeader={stickyHeader}
          maxHeight={360}
          sortKey={serverQuery.sortKey}
          sortDirection={serverQuery.sortDirection}
          onSortChange={changeSort}
          actions={actions}
          onAction={handleAction}
        />
        <p className="body-sm text-secondary" role="status">
          {selectedAction}
        </p>
      </section>

      <section aria-label="Client Pagination" className="flex flex-col gap-4">
        <h2 className="h2 text-lg text-heading">Client Pagination</h2>
        <Table
          columns={columns}
          data={contacts}
          pagination={true}
          pageSize={5}
          pageSizeOptions={[3, 5, 10]}
          loading={previewLoading}
          loadingRows={5}
          stickyHeader={stickyHeader}
          maxHeight={360}
          defaultSortKey={null}
          defaultSortDirection="asc"
          onSortChange={setClientSort}
          actions={actions}
          onAction={handleAction}
        />
        <p className="body-sm text-secondary" role="status">
          Sort: {clientSort.key ? `${clientSort.key} (${clientSort.direction})` : "None"}
        </p>
      </section>
    </section>
  );
}

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { useListInvoicesQuery } from "../../api/invoiceApi";
import type {
  AccountId,
  AgingCode,
  Invoice,
  InvoiceListRequest,
  InvoiceSortKey,
  InvoiceStatusCode,
  MockScenario,
  SortDirection,
} from "../../types/billing";

const statusLabels: Record<InvoiceStatusCode, string> = {
  OPEN: "Open",
  PAST_DUE: "Past due",
  DISPUTED: "Disputed",
};

const agingLabels: Record<AgingCode, string> = {
  CURRENT: "Current",
  DAYS_1_30: "1–30 days",
  DAYS_31_60: "31–60 days",
  DAYS_61_90: "61–90 days",
  OVER_90: "Over 90 days",
};

const validScenarios: MockScenario[] = ["default", "empty", "error", "loading"];
const validSortKeys: InvoiceSortKey[] = [
  "invoiceNumber",
  "invoiceDate",
  "dueDate",
  "poNumber",
  "salesOrder",
  "job",
  "shipTo",
  "branch",
  "amountMinor",
  "balanceMinor",
  "status",
  "aging",
];

const positiveInteger = (value: string | null, fallback: number) => {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
};

const formatMoney = (minorUnits: number, currency: string) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency }).format(
    minorUnits / 100,
  );

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));

const formatTimestamp = (value: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(new Date(value));

interface SortableHeaderProps {
  label: string;
  sortKey: InvoiceSortKey;
  activeKey: InvoiceSortKey;
  direction: SortDirection;
  onSort: (key: InvoiceSortKey) => void;
  numeric?: boolean;
}

function SortableHeader({
  label,
  sortKey,
  activeKey,
  direction,
  onSort,
  numeric,
}: SortableHeaderProps) {
  const active = activeKey === sortKey;
  return (
    <th
      scope="col"
      aria-sort={
        active ? (direction === "asc" ? "ascending" : "descending") : "none"
      }
    >
      <button
        className={`sort-button${numeric ? " sort-button--numeric" : ""}`}
        onClick={() => onSort(sortKey)}
      >
        {label}
        <span aria-hidden="true">
          {active ? (direction === "asc" ? "↑" : "↓") : "↕"}
        </span>
      </button>
    </th>
  );
}

interface SelectAllProps {
  checked: boolean;
  indeterminate: boolean;
  onChange: (checked: boolean) => void;
}

function SelectAll({ checked, indeterminate, onChange }: SelectAllProps) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return (
    <input
      ref={ref}
      type="checkbox"
      checked={checked}
      onChange={(event) => onChange(event.target.checked)}
      aria-label="Select all invoices on this page"
    />
  );
}

interface OpenInvoicesPageProps {
  accountId: AccountId;
  onSearchChange?: (search: string) => void;
}

export function OpenInvoicesPage({
  accountId,
  onSearchChange,
}: OpenInvoicesPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selected, setSelected] = useState<Record<string, number>>({});
  const serializedSearch = searchParams.toString();

  const sortParam = searchParams.get("sort") as InvoiceSortKey | null;
  const directionParam = searchParams.get("direction");
  const scenarioParam = searchParams.get("scenario") as MockScenario | null;
  const statusParam = searchParams.get("status") as InvoiceStatusCode | null;
  const agingParam = searchParams.get("aging") as AgingCode | null;

  const request: InvoiceListRequest = {
    accountId,
    search: searchParams.get("search") ?? "",
    startDate: searchParams.get("startDate") ?? "",
    endDate: searchParams.get("endDate") ?? "",
    branch: searchParams.get("branch") ?? "",
    status: statusParam && statusParam in statusLabels ? statusParam : "",
    aging: agingParam && agingParam in agingLabels ? agingParam : "",
    sortKey:
      sortParam && validSortKeys.includes(sortParam) ? sortParam : "dueDate",
    sortDirection: directionParam === "asc" ? "asc" : "desc",
    page: positiveInteger(searchParams.get("page"), 1),
    pageSize: positiveInteger(searchParams.get("pageSize"), 10),
    scenario:
      scenarioParam && validScenarios.includes(scenarioParam)
        ? scenarioParam
        : "default",
  };

  const { data, isLoading, isFetching, isError, refetch } =
    useListInvoicesQuery(request);

  useEffect(() => setSelected({}), [accountId]);
  useEffect(() => {
    onSearchChange?.(serializedSearch ? `?${serializedSearch}` : "");
  }, [onSearchChange, serializedSearch]);

  const updateParams = (updates: Record<string, string>, resetPage = true) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    if (resetPage) next.delete("page");
    setSearchParams(next);
  };

  const clearFilters = () => {
    const scenario = searchParams.get("scenario");
    const next = new URLSearchParams();
    if (scenario) next.set("scenario", scenario);
    setSearchParams(next);
  };

  const handleSort = (sortKey: InvoiceSortKey) => {
    const direction =
      request.sortKey === sortKey && request.sortDirection === "asc"
        ? "desc"
        : "asc";
    updateParams({ sort: sortKey, direction });
  };

  const toggleInvoice = (invoice: Invoice, checked: boolean) =>
    setSelected((current) => {
      const next = { ...current };
      if (checked) next[invoice.id] = invoice.balanceMinor;
      else delete next[invoice.id];
      return next;
    });

  const visibleItems = data?.items ?? [];
  const visibleSelectedCount = visibleItems.filter(
    ({ id }) => id in selected,
  ).length;
  const allVisibleSelected =
    visibleItems.length > 0 && visibleSelectedCount === visibleItems.length;
  const selectVisible = (checked: boolean) =>
    setSelected((current) => {
      const next = { ...current };
      visibleItems.forEach((invoice) => {
        if (checked) next[invoice.id] = invoice.balanceMinor;
        else delete next[invoice.id];
      });
      return next;
    });

  const selectedTotal = useMemo(
    () =>
      Object.values(selected).reduce((total, balance) => total + balance, 0),
    [selected],
  );
  const totalPages = Math.max(
    1,
    Math.ceil((data?.totalCount ?? 0) / request.pageSize),
  );

  return (
    <div className="invoice-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Invoices</p>
          <h1>Open Invoices</h1>
          <p className="muted">
            {data
              ? `As of ${formatTimestamp(data.asOf)}`
              : "Retrieving current synthetic data"}
          </p>
        </div>
        {isFetching && !isLoading && (
          <span className="updating" role="status">
            Updating…
          </span>
        )}
      </div>

      <section className="summary-grid" aria-label="Invoice summary">
        <div className="summary-card">
          <span>Matching invoices</span>
          <strong>{data?.totalCount ?? "—"}</strong>
        </div>
        <div className="summary-card">
          <span>Open balance</span>
          <strong>
            {data ? formatMoney(data.openBalanceMinor, data.currency) : "—"}
          </strong>
        </div>
      </section>

      <section className="filter-panel" aria-label="Invoice filters">
        <div className="filter-grid">
          <label className="field field--wide">
            <span>Search invoices</span>
            <input
              type="search"
              value={request.search}
              placeholder="Invoice, PO, sales order, job, or ship-to"
              onChange={(event) => updateParams({ search: event.target.value })}
            />
          </label>
          <label className="field">
            <span>Start date</span>
            <input
              type="date"
              value={request.startDate}
              onChange={(event) =>
                updateParams({ startDate: event.target.value })
              }
            />
          </label>
          <label className="field">
            <span>End date</span>
            <input
              type="date"
              value={request.endDate}
              onChange={(event) =>
                updateParams({ endDate: event.target.value })
              }
            />
          </label>
          <label className="field">
            <span>Branch</span>
            <select
              value={request.branch}
              onChange={(event) => updateParams({ branch: event.target.value })}
            >
              <option value="">All branches</option>
              {data?.availableBranches.map((branch) => (
                <option key={branch} value={branch}>
                  {branch}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Status</span>
            <select
              value={request.status}
              onChange={(event) => updateParams({ status: event.target.value })}
            >
              <option value="">All statuses</option>
              {Object.entries(statusLabels).map(([code, label]) => (
                <option key={code} value={code}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Aging</span>
            <select
              value={request.aging}
              onChange={(event) => updateParams({ aging: event.target.value })}
            >
              <option value="">All aging</option>
              {Object.entries(agingLabels).map(([code, label]) => (
                <option key={code} value={code}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <button
            className="button button--secondary clear-button"
            type="button"
            onClick={clearFilters}
          >
            Clear filters
          </button>
        </div>
      </section>

      <section className="invoice-results" aria-label="Open invoice results">
        {isLoading ? (
          <div className="state-panel" role="status">
            <div className="spinner" aria-hidden="true" />
            <h2>Loading open invoices</h2>
            <p>Retrieving synthetic billing records…</p>
          </div>
        ) : isError ? (
          <div className="state-panel state-panel--error" role="alert">
            <h2>Invoices could not be loaded</h2>
            <p>
              The synthetic invoice service returned an error. Try the request
              again.
            </p>
            <button className="button" type="button" onClick={() => refetch()}>
              Retry
            </button>
          </div>
        ) : !data?.items.length ? (
          <div className="state-panel">
            <h2>No open invoices found</h2>
            <p>Try changing the filters, account, or mock scenario.</p>
          </div>
        ) : (
          <>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th className="select-column" scope="col">
                      <SelectAll
                        checked={allVisibleSelected}
                        indeterminate={
                          visibleSelectedCount > 0 && !allVisibleSelected
                        }
                        onChange={selectVisible}
                      />
                    </th>
                    <SortableHeader
                      label="Invoice"
                      sortKey="invoiceNumber"
                      activeKey={request.sortKey}
                      direction={request.sortDirection}
                      onSort={handleSort}
                    />
                    <SortableHeader
                      label="Invoice date"
                      sortKey="invoiceDate"
                      activeKey={request.sortKey}
                      direction={request.sortDirection}
                      onSort={handleSort}
                    />
                    <SortableHeader
                      label="Due date"
                      sortKey="dueDate"
                      activeKey={request.sortKey}
                      direction={request.sortDirection}
                      onSort={handleSort}
                    />
                    <SortableHeader
                      label="PO number"
                      sortKey="poNumber"
                      activeKey={request.sortKey}
                      direction={request.sortDirection}
                      onSort={handleSort}
                    />
                    <SortableHeader
                      label="Sales order"
                      sortKey="salesOrder"
                      activeKey={request.sortKey}
                      direction={request.sortDirection}
                      onSort={handleSort}
                    />
                    <SortableHeader
                      label="Job"
                      sortKey="job"
                      activeKey={request.sortKey}
                      direction={request.sortDirection}
                      onSort={handleSort}
                    />
                    <SortableHeader
                      label="Ship-to"
                      sortKey="shipTo"
                      activeKey={request.sortKey}
                      direction={request.sortDirection}
                      onSort={handleSort}
                    />
                    <SortableHeader
                      label="Branch"
                      sortKey="branch"
                      activeKey={request.sortKey}
                      direction={request.sortDirection}
                      onSort={handleSort}
                    />
                    <SortableHeader
                      label="Amount"
                      sortKey="amountMinor"
                      activeKey={request.sortKey}
                      direction={request.sortDirection}
                      onSort={handleSort}
                      numeric
                    />
                    <SortableHeader
                      label="Balance"
                      sortKey="balanceMinor"
                      activeKey={request.sortKey}
                      direction={request.sortDirection}
                      onSort={handleSort}
                      numeric
                    />
                    <SortableHeader
                      label="Status"
                      sortKey="status"
                      activeKey={request.sortKey}
                      direction={request.sortDirection}
                      onSort={handleSort}
                    />
                    <SortableHeader
                      label="Aging"
                      sortKey="aging"
                      activeKey={request.sortKey}
                      direction={request.sortDirection}
                      onSort={handleSort}
                    />
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((invoice) => (
                    <tr key={invoice.id}>
                      <td className="select-column">
                        <input
                          type="checkbox"
                          checked={invoice.id in selected}
                          onChange={(event) =>
                            toggleInvoice(invoice, event.target.checked)
                          }
                          aria-label={`Select invoice ${invoice.invoiceNumber}`}
                        />
                      </td>
                      <th scope="row">{invoice.invoiceNumber}</th>
                      <td>{formatDate(invoice.invoiceDate)}</td>
                      <td>{formatDate(invoice.dueDate)}</td>
                      <td>{invoice.poNumber}</td>
                      <td>{invoice.salesOrder}</td>
                      <td>{invoice.job}</td>
                      <td>{invoice.shipTo}</td>
                      <td>{invoice.branch}</td>
                      <td className="numeric">
                        {formatMoney(invoice.amountMinor, data.currency)}
                      </td>
                      <td className="numeric">
                        <strong>
                          {formatMoney(invoice.balanceMinor, data.currency)}
                        </strong>
                      </td>
                      <td>
                        <span
                          className={`status status--${invoice.status.toLowerCase()}`}
                        >
                          {statusLabels[invoice.status]}
                        </span>
                      </td>
                      <td>{agingLabels[invoice.aging]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="pagination">
              <p>
                Showing {(request.page - 1) * request.pageSize + 1}–
                {Math.min(request.page * request.pageSize, data.totalCount)} of{" "}
                {data.totalCount}
              </p>
              <label className="page-size">
                Rows per page
                <select
                  value={request.pageSize}
                  onChange={(event) =>
                    updateParams({ pageSize: event.target.value })
                  }
                >
                  {[5, 10, 20].map((size) => (
                    <option key={size}>{size}</option>
                  ))}
                </select>
              </label>
              <button
                className="button button--secondary"
                disabled={request.page <= 1}
                onClick={() =>
                  updateParams({ page: String(request.page - 1) }, false)
                }
              >
                Previous
              </button>
              <span>
                Page {request.page} of {totalPages}
              </span>
              <button
                className="button button--secondary"
                disabled={request.page >= totalPages}
                onClick={() =>
                  updateParams({ page: String(request.page + 1) }, false)
                }
              >
                Next
              </button>
            </div>
          </>
        )}
      </section>

      <aside className="selection-bar" aria-live="polite">
        <div>
          <strong>{Object.keys(selected).length}</strong> invoices selected
        </div>
        <div>
          Selected balance{" "}
          <strong>{formatMoney(selectedTotal, data?.currency ?? "USD")}</strong>
        </div>
        <span>Payments are unavailable in this POC.</span>
      </aside>
    </div>
  );
}

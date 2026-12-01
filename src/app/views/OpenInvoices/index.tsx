import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { useListInvoicesQuery } from 'src/api/invoiceApi';
import { t } from 'src/locales';
import type { AccountId, Invoice, InvoiceListRequest, InvoiceSortKey } from 'src/types/billing';
import InvoiceFilters from 'src/app/views/OpenInvoices/components/InvoiceFilters';
import InvoiceResults from 'src/app/views/OpenInvoices/components/InvoiceResults';
import SelectionBar from 'src/app/views/OpenInvoices/components/SelectionBar';
import { formatMoney, formatTimestamp } from 'src/app/views/OpenInvoices/lib/format';
import { parseInvoiceSearchParams } from 'src/app/views/OpenInvoices/lib/searchParams';

type OpenInvoicesPageProps = {
  accountId: AccountId;
  onSearchChange?: (search: string) => void;
};

export function OpenInvoicesPage({ accountId, onSearchChange }: OpenInvoicesPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selected, setSelected] = useState<Record<string, number>>({});
  const serializedSearch = searchParams.toString();

  const request: InvoiceListRequest = {
    accountId,
    ...parseInvoiceSearchParams(searchParams)
  };

  const { data, isLoading, isFetching, isError, refetch } = useListInvoicesQuery(request);

  useEffect(() => setSelected({}), [accountId]);
  useEffect(() => {
    onSearchChange?.(serializedSearch ? `?${serializedSearch}` : '');
  }, [onSearchChange, serializedSearch]);

  const updateParams = (updates: Record<string, string>, resetPage = true) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    if (resetPage) next.delete('page');
    setSearchParams(next);
  };

  const clearFilters = () => {
    const scenario = searchParams.get('scenario');
    const next = new URLSearchParams();
    if (scenario) next.set('scenario', scenario);
    setSearchParams(next);
  };

  const handleSort = (sortKey: InvoiceSortKey) => {
    const direction = request.sortKey === sortKey && request.sortDirection === 'asc' ? 'desc' : 'asc';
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
  const visibleSelectedCount = visibleItems.filter(({ id }) => id in selected).length;
  const allVisibleSelected = visibleItems.length > 0 && visibleSelectedCount === visibleItems.length;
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
    () => Object.values(selected).reduce((total, balance) => total + balance, 0),
    [selected]
  );
  const totalPages = Math.max(1, Math.ceil((data?.totalCount ?? 0) / request.pageSize));

  return (
    <div className="invoice-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">{t('invoices.eyebrow')}</p>
          <h1>{t('invoices.title')}</h1>
          <p className="muted">
            {data ? t('invoices.asOf', { asOf: formatTimestamp(data.asOf) }) : t('invoices.retrieving')}
          </p>
        </div>
        {isFetching && !isLoading && (
          <span className="updating" role="status">
            {t('invoices.updating')}
          </span>
        )}
      </div>

      <section className="summary-grid" aria-label={t('invoices.summaryLabel')}>
        <div className="summary-card">
          <span>{t('invoices.matchingInvoices')}</span>
          <strong>{data?.totalCount ?? '—'}</strong>
        </div>
        <div className="summary-card">
          <span>{t('invoices.openBalance')}</span>
          <strong>{data ? formatMoney(data.openBalanceMinor, data.currency) : '—'}</strong>
        </div>
      </section>

      <InvoiceFilters
        search={request.search}
        startDate={request.startDate}
        endDate={request.endDate}
        branch={request.branch}
        status={request.status}
        aging={request.aging}
        branches={data?.availableBranches ?? []}
        onChange={updateParams}
        onClear={clearFilters}
      />
      <InvoiceResults
        isLoading={isLoading}
        isError={isError}
        items={visibleItems}
        currency={data?.currency ?? 'USD'}
        totalCount={data?.totalCount ?? 0}
        page={request.page}
        pageSize={request.pageSize}
        totalPages={totalPages}
        sortKey={request.sortKey}
        sortDirection={request.sortDirection}
        selected={selected}
        allVisibleSelected={allVisibleSelected}
        someVisibleSelected={visibleSelectedCount > 0}
        onRetry={() => refetch()}
        onSort={handleSort}
        onToggleInvoice={toggleInvoice}
        onSelectVisible={selectVisible}
        onPageChange={(page) => updateParams({ page: String(page) }, false)}
        onPageSizeChange={(pageSize) => updateParams({ pageSize })}
      />
      <SelectionBar
        count={Object.keys(selected).length}
        selectedTotal={selectedTotal}
        currency={data?.currency ?? 'USD'}
      />
    </div>
  );
}

export default OpenInvoicesPage;

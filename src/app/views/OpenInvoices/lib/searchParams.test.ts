import { parseInvoiceSearchParams } from 'src/app/views/OpenInvoices/lib/searchParams';

describe('parseInvoiceSearchParams', () => {
  it('uses due date descending and page 1 when the query is empty or invalid', () => {
    const parsed = parseInvoiceSearchParams(
      new URLSearchParams('status=closed&aging=nope&sort=unknown&scenario=explode&page=0&pageSize=-1')
    );

    expect(parsed).toMatchObject({
      status: '',
      aging: '',
      sortKey: 'dueDate',
      sortDirection: 'desc',
      page: 1,
      pageSize: 10,
      scenario: 'default'
    });
  });

  it('keeps known filters, sort, and page', () => {
    const parsed = parseInvoiceSearchParams(
      new URLSearchParams(
        'status=PAST_DUE&aging=DAYS_1_30&sort=invoiceNumber&direction=asc&page=2&pageSize=5&scenario=empty'
      )
    );

    expect(parsed).toMatchObject({
      status: 'PAST_DUE',
      aging: 'DAYS_1_30',
      sortKey: 'invoiceNumber',
      sortDirection: 'asc',
      page: 2,
      pageSize: 5,
      scenario: 'empty'
    });
  });
});

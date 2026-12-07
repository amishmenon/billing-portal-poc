import { bucketOf, money } from 'src/app/portal/money';

export type PortalInvoice = {
  id: string;
  shipTo: string;
  shipAddr: string;
  po: string;
  so: string;
  job: string;
  jobNo: string;
  jobLabel: string;
  date: string;
  due: string;
  amount: number;
  balance: number;
  status: string;
  pod: boolean;
  noPrint: boolean;
  archived?: boolean;
};

export type InvoiceNote = { author: string; date: string; text: string };

const JOB_NO: Record<string, string> = {
  'Willow Bend Tower': 'J-40215',
  'Sugarland Retail': 'J-40388',
  'Katy ISD Phase 2': 'J-40452',
  'Hockley Warehouse': 'J-40517'
};

const withJob = (
  invoice: Omit<PortalInvoice, 'jobNo' | 'jobLabel'>
): PortalInvoice => {
  const jobNo = JOB_NO[invoice.job] || '';
  return {
    ...invoice,
    jobNo,
    jobLabel: `${jobNo ? jobNo.replace(/^J-/, '') + '-' : ''}${invoice.job}`
  };
};

export const ACCOUNT = {
  name: 'POWER PLUMBING INC',
  accountNumber: 'ACC-100234',
  billTo: '100234-001',
  branch: '1153- Frisco plumbing',
  billingAddress: ['542 HAGGARD ST', 'PLANO, TX 75074-5529'],
  terms: '2% 10TH NET EOM',
  customerNumber: '3442',
  homeBranch: '1101 — HOCKLEY, TX',
  homeBranchAddress: ['825 SW 5TH STREET', 'HOCKLEY, TX 77447-1196'],
  homeBranchPhone: '(281) 235-9511',
  remitTo: ['REECE PLUMBING', 'PO BOX 841183', 'DALLAS, TX 75284-1183'],
  billToAddress: ['PO BOX 720300', 'HOCKLEY, TX 77447-0300']
};

export const INVOICES: PortalInvoice[] = [
  withJob({ id: 'S124204495.001', shipTo: 'WILLOW BEND TOWER', shipAddr: '3860 Journey Pkwy, Plano, TX', po: 'PO-8842', so: 'SO-77120', job: 'Willow Bend Tower', date: '07/01/2026', due: '08/01/2026', amount: 8420, balance: 8420, status: 'Past due', pod: true, noPrint: false }),
  withJob({ id: 'S124204495.002', shipTo: 'WILLOW BEND TOWER', shipAddr: '3860 Journey Pkwy, Plano, TX', po: 'PO-8791', so: 'SO-77004', job: 'Willow Bend Tower', date: '06/18/2026', due: '07/18/2026', amount: 12450, balance: 8450, status: 'Past due', pod: true, noPrint: false }),
  withJob({ id: 'S124208871.001', shipTo: 'SUGARLAND RETAIL', shipAddr: '921 N University Blvd, Sugar Land, TX', po: 'PO-8901', so: 'SO-77341', job: 'Sugarland Retail', date: '07/15/2026', due: '08/15/2026', amount: 12300, balance: 12300, status: 'Open', pod: true, noPrint: false }),
  withJob({ id: 'S124209034.001', shipTo: 'SUGARLAND RETAIL', shipAddr: '921 N University Blvd, Sugar Land, TX', po: 'PO-8922', so: 'SO-77402', job: 'Sugarland Retail', date: '07/22/2026', due: '08/22/2026', amount: 6780, balance: 6780, status: 'Open', pod: false, noPrint: true }),
  withJob({ id: 'S124211256.001', shipTo: 'KATY ISD PHASE 2', shipAddr: '6301 S Fry Rd, Katy, TX', po: 'PO-8944', so: 'SO-77455', job: 'Katy ISD Phase 2', date: '07/28/2026', due: '08/28/2026', amount: 4150, balance: 4150, status: 'Open', pod: true, noPrint: false }),
  withJob({ id: 'S124211903.001', shipTo: 'KATY ISD PHASE 2', shipAddr: '6301 S Fry Rd, Katy, TX', po: 'PO-8963', so: 'SO-77510', job: 'Katy ISD Phase 2', date: '08/01/2026', due: '09/01/2026', amount: 9640, balance: 8220, status: 'Open', pod: true, noPrint: false }),
  withJob({ id: 'S124213418.001', shipTo: 'HOCKLEY WAREHOUSE', shipAddr: '825 SW 5th St, Hockley, TX', po: 'PO-8990', so: 'SO-77588', job: 'Hockley Warehouse', date: '08/05/2026', due: '09/05/2026', amount: 5640, balance: 5640, status: 'Open', pod: false, noPrint: true }),
  withJob({ id: 'S124198702.001', shipTo: 'HOCKLEY WAREHOUSE', shipAddr: '825 SW 5th St, Hockley, TX', po: 'PO-8720', so: 'SO-76940', job: 'Hockley Warehouse', date: '06/05/2026', due: '07/05/2026', amount: 3130, balance: 3130, status: 'Disputed', pod: true, noPrint: false }),
  withJob({ id: 'S124196215.001', shipTo: 'WILLOW BEND TOWER', shipAddr: '3860 Journey Pkwy, Plano, TX', po: 'PO-8698', so: 'SO-76882', job: 'Willow Bend Tower', date: '05/28/2026', due: '06/28/2026', amount: 2310, balance: 0, status: 'Closed', pod: true, noPrint: false }),
  withJob({ id: 'S124197480.001', shipTo: 'KATY ISD PHASE 2', shipAddr: '6301 S Fry Rd, Katy, TX', po: 'PO-8705', so: 'SO-76911', job: 'Katy ISD Phase 2', date: '06/02/2026', due: '07/02/2026', amount: 4875, balance: 0, status: 'Closed', pod: true, noPrint: false })
];

export const ARCHIVED_INVOICES: PortalInvoice[] = [
  withJob({ id: 'S124190445.001', shipTo: 'HOCKLEY WAREHOUSE', shipAddr: '825 SW 5th St, Hockley, TX', po: 'PO-8811', so: 'SO-76802', job: 'Hockley Warehouse', date: '07/09/2026', due: '08/09/2026', amount: 5640, balance: 0, status: 'Paid', pod: true, noPrint: false, archived: true }),
  withJob({ id: 'S124195510.001', shipTo: 'HOCKLEY WAREHOUSE', shipAddr: '825 SW 5th St, Hockley, TX', po: 'PO-8702', so: 'SO-76871', job: 'Hockley Warehouse', date: '07/21/2026', due: '08/21/2026', amount: 305.4, balance: 305.4, status: 'Open', pod: true, noPrint: false, archived: true })
];

export const INVOICE_NOTES: Record<string, InvoiceNote[]> = {
  'S124204495.002': [{ author: 'Jackie Koen', date: '08/12/2026', text: 'Partial payment approved by owner — remainder released after retention walk.' }],
  'S124209034.001': [{ author: 'R. Thomas', date: '08/14/2026', text: 'No-print invoice. Reprinted for AP file 08/14.' }],
  'S124211903.001': [{ author: 'Jackie Koen', date: '08/03/2026', text: 'Short pay $1,420.00 — freight billed twice, credit requested.' }],
  'S124198702.001': [
    { author: 'R. Thomas', date: '07/08/2026', text: 'Disputed: pricing does not match quote Q-44182. Docs uploaded.' },
    { author: 'Reece credit team', date: '07/11/2026', text: 'Reviewing with branch. Response expected by 07/18.' }
  ]
};

export const findInvoice = (id: string) =>
  INVOICES.find((invoice) => invoice.id === id) || ARCHIVED_INVOICES.find((invoice) => invoice.id === id);

export const currentBalance = () =>
  INVOICES.filter((invoice) => bucketOf(invoice.due) === 'Current').reduce((total, invoice) => total + invoice.balance, 0);

export const pastDueBalance = () =>
  INVOICES.filter((invoice) => bucketOf(invoice.due) !== 'Current').reduce((total, invoice) => total + invoice.balance, 0);

export const pastDueCount = () => INVOICES.filter((invoice) => bucketOf(invoice.due) !== 'Current').length;

export const agingRows = () => {
  const total = INVOICES.reduce((sum, invoice) => sum + invoice.balance, 0);
  const colors: Record<string, string> = {
    Current: '#222222',
    '1–30 days': '#bc5b15',
    '31–60 days': '#c2410c',
    '61–90 days': '#b91c1c',
    'Over 90 days': '#7f1d1d'
  };
  return (['Current', '1–30 days', '31–60 days', '61–90 days', 'Over 90 days'] as const).map((label) => {
    const list = INVOICES.filter((invoice) => bucketOf(invoice.due) === label);
    const amount = list.reduce((sum, invoice) => sum + invoice.balance, 0);
    return {
      label,
      amount,
      amountLabel: money(amount),
      count: list.length,
      color: colors[label],
      percent: `${total ? Math.round((amount / total) * 100) : 0}%`
    };
  });
};

export const STATEMENTS = [
  { id: 'july-2026', period: 'July 2026', range: '07/01/2026 – 07/31/2026', balance: 48320, charges: 124.6, delivered: 'Emailed to 3 recipients' },
  { id: 'june-2026', period: 'June 2026', range: '06/01/2026 – 06/30/2026', balance: 41880, charges: 96.4, delivered: 'Emailed to 3 recipients' },
  { id: 'may-2026', period: 'May 2026', range: '05/01/2026 – 05/31/2026', balance: 37450, charges: 0, delivered: 'Emailed to 2 recipients · 1 bounced' },
  { id: 'april-2026', period: 'April 2026', range: '04/01/2026 – 04/30/2026', balance: 29310, charges: 42.15, delivered: 'Emailed to 2 recipients' },
  { id: 'march-2026', period: 'March 2026', range: '03/01/2026 – 03/31/2026', balance: 33970, charges: 0, delivered: 'Emailed to 2 recipients' },
  { id: 'february-2026', period: 'February 2026', range: '02/01/2026 – 02/28/2026', balance: 28640, charges: 18.9, delivered: 'Emailed to 2 recipients' },
  { id: 'january-2026', period: 'January 2026', range: '01/01/2026 – 01/31/2026', balance: 31220, charges: 0, delivered: 'Emailed to 2 recipients' },
  { id: 'december-2025', period: 'December 2025', range: '12/01/2025 – 12/31/2025', balance: 24980, charges: 0, delivered: 'Mailed · print delivery' }
];

export const STATEMENT_ACTIVITY = [
  { label: 'Prev balance', value: '$41,880.00', emphasize: false, color: '#222222' },
  { label: 'Payments', value: '− $12,450.00', emphasize: false, color: '#166534' },
  { label: 'Credits', value: '− $1,250.00', emphasize: false, color: '#166534' },
  { label: 'Purchases', value: '$20,015.40', emphasize: false, color: '#222222' },
  { label: 'Service charge', value: '$124.60', emphasize: false, color: '#bc5b15' },
  { label: 'New balance', value: '$48,320.00', emphasize: true, color: '#222222' }
];

export const STATEMENT_AGING = [
  { label: 'Future', value: '$0.00', color: '#767676' },
  { label: 'Current', value: '$23,000.00', color: '#222222' },
  { label: '31–60 days', value: '$16,450.00', color: '#c2410c' },
  { label: '61–90 days', value: '$8,870.00', color: '#b91c1c' },
  { label: 'Over 90 days', value: '$0.00', color: '#7f1d1d' }
];

export const STATEMENT_GROUPS = [
  {
    shipTo: 'WILLOW BEND TOWER',
    address: '3860 JOURNEY PKWY, PLANO, TX 75074',
    total: '$16,870.00',
    rows: [
      ['07/01/2026', 'S124204495.001', 'PO-8842', '$8,420.00', '$0.00', '$8,420.00', ''],
      ['06/18/2026', 'S124204495.002', 'PO-8791', '$12,450.00', '− $4,000.00', '$8,450.00', 'Partial payment applied']
    ]
  },
  {
    shipTo: 'SUGARLAND RETAIL',
    address: '921 N UNIVERSITY BLVD, SUGAR LAND, TX 77478',
    total: '$18,650.00',
    rows: [
      ['07/15/2026', 'S124208871.001', 'PO-8901', '$12,300.00', '$0.00', '$12,300.00', ''],
      ['07/22/2026', 'S124209034.001', 'PO-8922', '$6,780.00', '$0.00', '$6,780.00', ''],
      ['07/24/2026', 'CM-2026-00398', 'PO-8901', '− $430.00', '$0.00', '− $430.00', 'Pricing adjustment credit']
    ]
  },
  {
    shipTo: 'KATY ISD PHASE 2',
    address: '6301 S FRY RD, KATY, TX 77494',
    total: '$12,370.00',
    rows: [
      ['07/28/2026', 'S124211256.001', 'PO-8944', '$4,150.00', '$0.00', '$4,150.00', ''],
      ['07/30/2026', 'S124211903.001', 'PO-8963', '$9,640.00', '− $1,420.00', '$8,220.00', 'Short pay — freight credit requested']
    ]
  },
  {
    shipTo: 'HOCKLEY WAREHOUSE',
    address: '825 SW 5TH ST, HOCKLEY, TX 77447',
    total: '$305.40',
    rows: [
      ['07/09/2026', 'S124190445.001', 'PO-8811', '$5,640.00', '− $5,640.00', '$0.00', 'Paid in full 07/24/2026'],
      ['06/05/2026', 'S124198702.001', 'PO-8720', '$3,130.00', '$0.00', 'Excluded', 'Disputed — not included in balance'],
      ['07/21/2026', 'S124195510.001', 'PO-8702', '$305.40', '$0.00', '$305.40', '']
    ]
  }
];

export const DELIVERY_AUDIT = [
  ['ap@powerlp.com', 'Account billing contact', '08/01/2026, 6:02 AM', 'Opened'],
  ['jackie.koen@powerlp.com', 'Account admin', '08/01/2026, 6:02 AM', 'Delivered'],
  ['hockley.ap@powerlp.com', 'Branch — Hockley, TX', '08/01/2026, 6:02 AM', 'Delivered'],
  ['t.baxter@powerlp.com', 'Removed 06/12/2026', '05/01/2026, 6:04 AM', 'Bounced']
];

export const CREDITS = [
  { ref: 'CM-2026-00412', type: 'Cash credit', date: '08/02/2026', source: 'Return authorization RA-8841', amount: 820, invoiceId: 'S124213418.001', po: 'PO-8990' },
  { ref: 'CM-2026-00398', type: 'Cash credit', date: '07/24/2026', source: 'Pricing adjustment — Willow Bend', amount: 430, invoiceId: 'S124204495.001', po: 'PO-8842' },
  { ref: 'UC-2026-00117', type: 'Cash receipt', date: '08/03/2026', source: 'Overpayment on PMT-2026-008341', amount: 840, invoiceId: '', po: '' },
  { ref: 'CM-2026-00355', type: 'Cash credit', date: '06/11/2026', source: 'Freight credit — Katy ISD', amount: 210, invoiceId: 'S124211903.001', po: 'PO-8963' },
  { ref: 'CM-2026-00341', type: 'Cash credit', date: '06/02/2026', source: 'Damaged goods — Sugarland Retail', amount: 390, invoiceId: 'S124209034.001', po: 'PO-8922' }
];

export const PAY_CREDITS = [
  { ref: 'CM-2026-00412', source: 'Cash credit', amount: 820 },
  { ref: 'CM-2026-00398', source: 'Cash credit', amount: 430 }
];

export const creditLines = (selected: Record<string, boolean>) => {
  const extras = CREDITS.filter((credit) => selected[credit.ref] && !PAY_CREDITS.some((row) => row.ref === credit.ref)).map(
    (credit) => ({ ref: credit.ref, source: credit.type, amount: credit.amount })
  );
  return [...PAY_CREDITS, ...extras];
};

export const PAYMENT_METHODS = [
  { key: 'chase', name: 'Chase Bank', detail: 'Business Checking ····4829', meta: 'Routing ····0210 · account holder Power Plumbing Inc', tags: ['Verified', 'Default'] },
  { key: 'boa', name: 'Bank of America', detail: 'Business Savings ····7712', meta: 'Routing ····0611 · account holder Power Plumbing Inc', tags: ['Verified'] },
  { key: 'visa', name: 'Visa Business', detail: '···· ···· ···· 3847', meta: 'R. Thomas · expires 08 / 2027', tags: [] as string[] },
  { key: 'mc', name: 'Mastercard Corporate', detail: '···· ···· ···· 5291', meta: 'M. Ramirez · expires 09 / 2026', tags: ['Expires soon'] }
];

export const PAYMENTS = [
  { date: '08/03/2026', time: '10:42 AM', method: 'ACH / bank transfer', methodDetail: 'Chase ····4829', confirmation: 'PMT-2026-008341', applied: '4 invoices', amount: 12450, status: 'Completed' },
  { date: '07/28/2026', time: '2:15 PM', method: 'Credit card', methodDetail: 'Visa ····3847', confirmation: 'PMT-2026-007918', applied: '2 invoices', amount: 8730.5, status: 'Completed' },
  { date: '07/22/2026', time: '9:05 AM', method: 'ACH / bank transfer', methodDetail: 'Chase ····4829', confirmation: 'PMT-2026-007655', applied: '1 invoice', amount: 5200, status: 'Pending' },
  { date: '07/14/2026', time: '11:30 AM', method: 'ACH / bank transfer', methodDetail: 'BoA ····7712', confirmation: 'PMT-2026-007102', applied: '6 invoices', amount: 21900.75, status: 'Completed' },
  { date: '07/06/2026', time: '3:48 PM', method: 'Credit card', methodDetail: 'Mastercard ····5291', confirmation: 'PMT-2026-006780', applied: '1 invoice', amount: 3150, status: 'Declined' },
  { date: '06/29/2026', time: '8:20 AM', method: 'ACH / bank transfer', methodDetail: 'Chase ····4829', confirmation: 'PMT-2026-006201', applied: '3 invoices', amount: 16800, status: 'Returned / NSF' },
  { date: '06/15/2026', time: '1:00 PM', method: 'Check', methodDetail: 'Check #10045', confirmation: 'PMT-2026-005544', applied: '2 invoices', amount: 9400, status: 'Completed' },
  { date: '06/02/2026', time: '4:30 PM', method: 'ACH / bank transfer', methodDetail: 'BoA ····7712', confirmation: 'PMT-2026-004823', applied: '2 invoices', amount: 7625.25, status: 'Reversed' }
];

export const PAYMENT_INVOICES: Record<string, { id: string; job: string; amount: string; note: string }[]> = {
  'PMT-2026-008341': [
    { id: 'S124196341.001', job: 'Willow Bend Tower', amount: '$4,180.00', note: 'Paid in full' },
    { id: 'S124196341.002', job: 'Willow Bend Tower', amount: '$3,020.00', note: 'Paid in full' },
    { id: 'S124196890.001', job: 'Sugarland Retail', amount: '$3,450.00', note: 'Paid in full' },
    { id: 'S124197002.001', job: 'Katy ISD Phase 2', amount: '$1,800.00', note: 'Partial of $2,640.00' }
  ],
  'PMT-2026-007918': [
    { id: 'S124194118.001', job: 'Sugarland Retail', amount: '$5,230.50', note: 'Paid in full' },
    { id: 'S124194553.001', job: 'Hockley Warehouse', amount: '$3,500.00', note: 'Paid in full' }
  ],
  'PMT-2026-007655': [{ id: 'S124192874.001', job: 'Willow Bend Tower', amount: '$5,200.00', note: 'Pending settlement' }],
  'PMT-2026-007102': [
    { id: 'S124188206.001', job: 'Willow Bend Tower', amount: '$6,400.00', note: 'Paid in full' },
    { id: 'S124188206.002', job: 'Willow Bend Tower', amount: '$2,150.00', note: 'Paid in full' },
    { id: 'S124188741.001', job: 'Sugarland Retail', amount: '$4,320.75', note: 'Paid in full' },
    { id: 'S124189033.001', job: 'Sugarland Retail', amount: '$3,180.00', note: 'Paid in full' },
    { id: 'S124189410.001', job: 'Katy ISD Phase 2', amount: '$2,900.00', note: 'Paid in full' },
    { id: 'S124189776.001', job: 'Hockley Warehouse', amount: '$2,950.00', note: 'Paid in full' }
  ],
  'PMT-2026-006780': [{ id: 'S124186902.001', job: 'Katy ISD Phase 2', amount: '$3,150.00', note: 'Re-opened — card declined' }],
  'PMT-2026-006201': [
    { id: 'S124182415.001', job: 'Willow Bend Tower', amount: '$7,400.00', note: 'Re-opened — NSF' },
    { id: 'S124182880.001', job: 'Sugarland Retail', amount: '$5,600.00', note: 'Re-opened — NSF' },
    { id: 'S124183157.001', job: 'Hockley Warehouse', amount: '$3,800.00', note: 'Re-opened — NSF' }
  ],
  'PMT-2026-005544': [
    { id: 'S124177604.001', job: 'Sugarland Retail', amount: '$6,200.00', note: 'Paid in full' },
    { id: 'S124178011.001', job: 'Katy ISD Phase 2', amount: '$3,200.00', note: 'Paid in full' }
  ],
  'PMT-2026-004823': [
    { id: 'S124171338.001', job: 'Willow Bend Tower', amount: '$4,125.25', note: 'Reversed — balance restored' },
    { id: 'S124171790.001', job: 'Hockley Warehouse', amount: '$3,500.00', note: 'Reversed — balance restored' }
  ]
};

export const RECIPIENTS = [
  { email: 'ap@powerlp.com', name: 'AP shared inbox', receives: 'Invoices, statements, receipts', branch: 'All branches' },
  { email: 'jackie.koen@powerlp.com', name: 'Jackie Koen — account admin', receives: 'Statements, dispute updates', branch: 'All branches' },
  { email: 'hockley.ap@powerlp.com', name: 'Hockley yard office', receives: 'Invoices, PODs', branch: 'Hockley, TX' },
  { email: 'dallas.ap@powerlp.com', name: 'Dallas office', receives: 'Invoices', branch: 'Dallas, TX' }
];

export const NOTIFICATIONS = [
  ['Invoice delivered', 'Email when a new invoice is sent'],
  ['Invoice viewed', 'Confirmation that a recipient opened the invoice'],
  ['Payment received', 'Receipt and posting confirmation'],
  ['Payment failed or cancelled', 'Includes declined cards and cancelled ACH'],
  ['Statement delivered', 'Monthly statement sent'],
  ['Invoice becoming overdue', 'Reminder before the due date'],
  ['Dispute updates', 'Status changes and credit team responses'],
  ['Auto-pay failures', 'Same-day alert to billing contacts']
] as const;

export const DOCUMENT_REQUESTS = [
  'Request invoice copies',
  'Request proofs of delivery',
  'Request statements older than 24 months',
  'Upload tax exemption certificate',
  'Lien waivers and notices (Handle)'
] as const;

export const RECEIPT = {
  number: 'RCP-2026-094821',
  when: '08/19/2026, 2:47 PM CT'
};

export const invoiceLines = (amount: number) => {
  const template = [
    { sku: '2383088', desc: '*KADEN 5 TON 15.2 SEER2 A/C COND UNIT', pn: 'PN: KOVA-60BAM152L', serial: 'SERIAL#: S255160946KAC', qty: 2, share: 0.542 },
    { sku: '2383073', desc: '*KADEN 4–5 TON MULTIPOSIT CASED COIL', pn: 'PN: KMC4860BP21H', serial: 'SERIAL#: S255160326KAC', qty: 2, share: 0.267 },
    { sku: '2469853', desc: '*KADEN LEAK MITIGATION FULL KIT ASSEMBLY', pn: 'PN: K-LMKIT', serial: '', qty: 4, share: 0.127 },
    { sku: '1984608', desc: '*M&M PLENUM 20X20X36', pn: 'PN: P8202036R6F1/2', serial: '', qty: 6, share: 0.064 }
  ];
  const subtotal = Math.round((amount / 1.0825) * 100) / 100;
  let allocated = 0;
  return template.map((line, index) => {
    const ext =
      index === template.length - 1
        ? Math.round((subtotal - allocated) * 100) / 100
        : Math.round(subtotal * line.share * 100) / 100;
    allocated += ext;
    return { ...line, ext, unit: ext / line.qty };
  });
};

export const invoiceMoneyParts = (amount: number, balance: number) => {
  const subtotal = Math.round((amount / 1.0825) * 100) / 100;
  const tax = Math.round((amount - subtotal) * 100) / 100;
  const discount = Math.round(subtotal * 0.02 * 100) / 100;
  return { subtotal, tax, discount, paid: amount - balance };
};

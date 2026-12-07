import { useMemo, useState } from 'react';

import { STATEMENTS } from 'src/api/mock/portalFixture';
import { AGING_AS_OF } from 'src/app/portal/money';
import StatementFilters, { StatementExportMenu } from 'src/app/views/Statements/components/StatementFilters';
import StatementPayCard, { DeliveryAudit, HistoricalRequest } from 'src/app/views/Statements/components/StatementPayCard';
import StatementTable from 'src/app/views/Statements/components/StatementTable';

const withinMonths = (range: string, months: number) => {
  const end = range.split('–').pop()?.trim() || '';
  const [month, day, year] = end.split('/').map(Number);
  if (!year || !month || !day) return true;
  const date = new Date(year, month - 1, day);
  const cutoff = new Date(AGING_AS_OF);
  cutoff.setMonth(cutoff.getMonth() - months);
  return date >= cutoff;
};

const StatementsPage = () => {
  const [range, setRange] = useState<'12' | '24'>('12');
  const [branch, setBranch] = useState('all');
  const rows = useMemo(
    () =>
      STATEMENTS.filter((row) => {
        if (!withinMonths(row.range, range === '12' ? 12 : 24)) return false;
        // Fixture statements belong to the Hockley home branch.
        if (branch === 'dallas') return false;
        return true;
      }),
    [branch, range]
  );

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <StatementFilters range={range} branch={branch} rows={rows} onRange={setRange} onBranch={setBranch} />
        <StatementExportMenu rows={rows} />
      </div>
      <StatementTable rows={rows} />
      <StatementPayCard />
      <DeliveryAudit />
      <HistoricalRequest />
    </div>
  );
};

export default StatementsPage;

import StatementActivity, { StatementAging, StatementGroups } from 'src/app/views/StatementDetail/components/StatementActivity';
import StatementDetailHeader, { StatementParties } from 'src/app/views/StatementDetail/components/StatementDetailHeader';

const StatementDetailPage = () => (
  <div>
    <StatementDetailHeader />
    <StatementParties />
    <StatementActivity />
    <StatementAging />
    <StatementGroups />
  </div>
);

export default StatementDetailPage;

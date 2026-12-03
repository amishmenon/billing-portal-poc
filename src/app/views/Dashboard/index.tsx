import AgingStrip from 'src/app/views/Dashboard/components/AgingStrip';
import KpiGrid from 'src/app/views/Dashboard/components/KpiGrid';
import RecentInvoices from 'src/app/views/Dashboard/components/RecentInvoices';
import SideCards from 'src/app/views/Dashboard/components/SideCards';

const DashboardPage = () => (
  <div>
    <KpiGrid />
    <AgingStrip />
    <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_300px]">
      <RecentInvoices />
      <SideCards />
    </div>
  </div>
);

export default DashboardPage;

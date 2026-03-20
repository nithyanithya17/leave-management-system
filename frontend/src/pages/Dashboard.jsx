import StatCard from '../components/StatCard';

const Dashboard = ({ summary }) => {
  return (
    <section className="space-y-5">
      <div className="glass-panel p-5">
        <h2 className="text-2xl font-bold text-brand-ink">Company Leave Dashboard</h2>
        <p className="text-brand-pine/70">A quick snapshot of leave activity across employees.</p>
        <div className="mt-3 h-2 max-w-md rounded-full bg-brand-pine/10">
          <div className="loading-shine h-2 w-2/3 rounded-full" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard title="Employees" value={summary.total_employees} accent="text-brand-pine" />
        <StatCard title="Total Leaves" value={summary.total_leaves} accent="text-brand-ink" />
        <StatCard title="Pending" value={summary.pending_leaves} accent="text-amber-600" />
        <StatCard title="Approved" value={summary.approved_leaves} accent="text-emerald-700" />
        <StatCard title="Rejected" value={summary.rejected_leaves} accent="text-rose-700" />
      </div>
    </section>
  );
};

export default Dashboard;

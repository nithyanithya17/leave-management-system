const statusClassMap = {
  pending: 'bg-amber-100 text-amber-700 border border-amber-200',
  approved: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
  rejected: 'bg-rose-100 text-rose-700 border border-rose-200'
};

const LeaveRequests = ({ leaves, statusFilter, setStatusFilter, onApprove, onReject }) => {
  return (
    <section className="glass-panel p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold text-brand-ink">Leave Requests (Manager)</h3>
          <p className="text-sm text-brand-pine/70">Review and process pending employee requests.</p>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="interactive-input w-auto min-w-[160px]"
        >
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-brand-pine/20 text-brand-pine">
              <th className="px-2 py-2">Employee</th>
              <th className="px-2 py-2">Dates</th>
              <th className="px-2 py-2">Reason</th>
              <th className="px-2 py-2">Status</th>
              <th className="px-2 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {leaves.length === 0 && (
              <tr>
                <td colSpan="5" className="px-2 py-4 text-brand-pine/70">
                  No leave requests found.
                </td>
              </tr>
            )}

            {leaves.map((leave) => (
              <tr key={leave.id} className="table-row-hover border-b border-brand-pine/10">
                <td className="px-2 py-2">
                  <p className="font-semibold">{leave.employee?.name || 'Unknown'}</p>
                  <p className="text-xs text-brand-pine/70">{leave.employee?.email || '-'}</p>
                </td>
                <td className="px-2 py-2">
                  {leave.start_date?.slice(0, 10)} to {leave.end_date?.slice(0, 10)}
                </td>
                <td className="max-w-[280px] truncate px-2 py-2" title={leave.reason}>
                  {leave.reason}
                </td>
                <td className="px-2 py-2">
                  <span className={`status-pill ${statusClassMap[leave.status] || ''}`}>
                    {leave.status}
                  </span>
                </td>
                <td className="px-2 py-2">
                  {leave.status === 'pending' ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => onApprove(leave.id)}
                        className="interactive-button rounded-lg bg-emerald-600 px-3 py-1 text-xs hover:brightness-110"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => onReject(leave.id)}
                        className="interactive-button rounded-lg bg-rose-600 px-3 py-1 text-xs hover:brightness-110"
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs text-brand-pine/70">Processed</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default LeaveRequests;

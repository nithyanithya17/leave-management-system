import { useEffect, useState } from 'react';
import Dashboard from './pages/Dashboard';
import EmployeeManagement from './pages/EmployeeManagement';
import ApplyLeave from './pages/ApplyLeave';
import LeaveRequests from './pages/LeaveRequests';
import {
  approveLeave,
  createEmployee,
  createLeave,
  getDashboardSummary,
  getEmployees,
  getLeaves,
  rejectLeave
} from './services/api';

const tabs = ['Dashboard', 'Employees', 'Apply Leave', 'Leave Requests'];

const initialSummary = {
  total_employees: 0,
  total_leaves: 0,
  pending_leaves: 0,
  approved_leaves: 0,
  rejected_leaves: 0
};

function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [employees, setEmployees] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [summary, setSummary] = useState(initialSummary);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => {
      setMessage({ type: '', text: '' });
    }, 3000);
  };

  const extractError = (error, fallback) => {
    return error?.response?.data?.details || error?.response?.data?.error || fallback;
  };

  const loadEmployees = async () => {
    const response = await getEmployees();
    setEmployees(response.data);
  };

  const loadLeaves = async (filter = '') => {
    const response = await getLeaves(filter);
    setLeaves(response.data);
  };

  const loadSummary = async () => {
    const response = await getDashboardSummary();
    setSummary(response.data);
  };

  const refreshAll = async (filter = statusFilter) => {
    setLoading(true);
    try {
      await Promise.all([loadEmployees(), loadLeaves(filter), loadSummary()]);
    } catch (error) {
      showMessage('error', error.response?.data?.error || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    loadLeaves(statusFilter).catch(() => {
      showMessage('error', 'Failed to apply status filter');
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const handleCreateEmployee = async (payload) => {
    try {
      await createEmployee(payload);
      await refreshAll();
      showMessage('success', 'Employee created successfully');
      return true;
    } catch (error) {
      showMessage('error', extractError(error, 'Failed to create employee'));
      return false;
    }
  };

  const handleApplyLeave = async (payload) => {
    try {
      await createLeave(payload);
      await refreshAll();
      showMessage('success', 'Leave request submitted');
      return true;
    } catch (error) {
      showMessage('error', extractError(error, 'Failed to submit leave request'));
      return false;
    }
  };

  const handleApprove = async (id) => {
    try {
      await approveLeave(id);
      await refreshAll();
      showMessage('success', 'Leave approved');
    } catch (error) {
      showMessage('error', extractError(error, 'Failed to approve leave'));
    }
  };

  const handleReject = async (id) => {
    try {
      await rejectLeave(id);
      await refreshAll();
      showMessage('success', 'Leave rejected');
    } catch (error) {
      showMessage('error', extractError(error, 'Failed to reject leave'));
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream text-brand-ink">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(230,168,52,0.35),transparent_35%),radial-gradient(circle_at_85%_15%,rgba(198,86,43,0.28),transparent_40%),linear-gradient(150deg,#f8f3e8_0%,#f0e7d4_100%)]" />
      <div className="floating-bg pointer-events-none fixed -left-20 top-20 -z-10 h-64 w-64 rounded-full bg-brand-rust/20 blur-3xl" />
      <div className="floating-bg pointer-events-none fixed -right-16 bottom-10 -z-10 h-72 w-72 rounded-full bg-brand-pine/20 blur-3xl" />

      <header className="mx-auto max-w-7xl px-4 pb-4 pt-8 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-black tracking-tight text-brand-pine md:text-4xl">ABC Leave Management</h1>
        <p className="mt-2 max-w-2xl text-sm text-brand-pine/75 md:text-base">
          Lightweight internal system for employee leave requests, approvals, and status tracking.
        </p>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 pb-10 sm:px-6 lg:px-8">
        <nav className="glass-panel flex flex-wrap gap-2 p-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition duration-200 ${
                activeTab === tab
                  ? 'translate-y-[-1px] bg-gradient-to-r from-brand-pine to-brand-rust text-white shadow-md'
                  : 'bg-white/80 text-brand-pine hover:translate-y-[-1px] hover:bg-brand-amber/30'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>

        {message.text && (
          <div
            className={`glass-panel border px-4 py-3 text-sm font-semibold ${
              message.type === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                : 'border-rose-200 bg-rose-50 text-rose-700'
            }`}
          >
            {message.text}
          </div>
        )}

        {loading && (
          <div className="glass-panel overflow-hidden border border-brand-amber/40 px-0 py-0">
            <div className="loading-shine h-2 w-full" />
            <p className="px-4 py-2 text-sm font-semibold text-brand-pine/80">Loading latest data...</p>
          </div>
        )}

        {activeTab === 'Dashboard' && <Dashboard summary={summary} />}
        {activeTab === 'Employees' && (
          <EmployeeManagement employees={employees} onCreateEmployee={handleCreateEmployee} />
        )}
        {activeTab === 'Apply Leave' && (
          <ApplyLeave employees={employees} onApplyLeave={handleApplyLeave} />
        )}
        {activeTab === 'Leave Requests' && (
          <LeaveRequests
            leaves={leaves}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            onApprove={handleApprove}
            onReject={handleReject}
          />
        )}
      </main>
    </div>
  );
}

export default App;

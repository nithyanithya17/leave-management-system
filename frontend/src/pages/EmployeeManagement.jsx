import { useState } from 'react';

const initialForm = {
  name: '',
  email: '',
  role: 'employee'
};

const EmployeeManagement = ({ employees, onCreateEmployee }) => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const success = await onCreateEmployee(form);
    if (success) {
      setForm(initialForm);
    }
    setLoading(false);
  };

  return (
    <section className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <form onSubmit={handleSubmit} className="glass-panel p-5">
        <h3 className="text-xl font-bold text-brand-ink">Register Employee</h3>
        <p className="mt-1 text-sm text-brand-pine/70">Add a new team member to the leave management system.</p>

        <div className="mt-4 space-y-3">
          <input
            className="interactive-input"
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            type="email"
            className="interactive-input"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <select
            className="interactive-input"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="employee">Employee</option>
            <option value="manager">Manager</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="interactive-button mt-4 w-full bg-gradient-to-r from-brand-pine to-brand-rust hover:brightness-110"
        >
          {loading ? 'Saving...' : 'Create Employee'}
        </button>
      </form>

      <div className="glass-panel p-5">
        <h3 className="text-xl font-bold text-brand-ink">Employee List</h3>
        <p className="mt-1 text-sm text-brand-pine/70">Track employee records and assigned system role.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-brand-pine/20 text-brand-pine">
                <th className="px-2 py-2">Name</th>
                <th className="px-2 py-2">Email</th>
                <th className="px-2 py-2">Role</th>
              </tr>
            </thead>
            <tbody>
              {employees.length === 0 && (
                <tr>
                  <td colSpan="3" className="px-2 py-4 text-brand-pine/70">
                    No employees yet.
                  </td>
                </tr>
              )}
              {employees.map((employee) => (
                <tr key={employee.id} className="table-row-hover border-b border-brand-pine/10">
                  <td className="px-2 py-2 font-semibold">{employee.name}</td>
                  <td className="px-2 py-2">{employee.email}</td>
                  <td className="px-2 py-2 capitalize">
                    <span className="status-pill bg-brand-pine/10 text-brand-pine">{employee.role}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default EmployeeManagement;

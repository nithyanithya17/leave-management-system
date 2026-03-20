import { useMemo, useState } from 'react';

const initialForm = {
  employee_id: '',
  start_date: '',
  end_date: '',
  reason: ''
};

const ApplyLeave = ({ employees, onApplyLeave }) => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const selectableEmployees = useMemo(
    () => employees.filter((employee) => employee.role === 'employee'),
    [employees]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const success = await onApplyLeave({
      ...form,
      employee_id: Number(form.employee_id)
    });

    if (success) {
      setForm(initialForm);
    }

    setLoading(false);
  };

  return (
    <section className="glass-panel p-5">
      <h3 className="text-xl font-bold text-brand-ink">Apply Leave</h3>
      <p className="mt-1 text-sm text-brand-pine/70">Employees can submit leave requests to managers.</p>

      <form onSubmit={handleSubmit} className="mt-4 grid gap-3 sm:grid-cols-2">
        <select
          className="interactive-input sm:col-span-2"
          value={form.employee_id}
          onChange={(e) => setForm({ ...form, employee_id: e.target.value })}
          required
        >
          <option value="">Select employee</option>
          {selectableEmployees.map((employee) => (
            <option key={employee.id} value={employee.id}>
              {employee.name} ({employee.email})
            </option>
          ))}
        </select>

        <input
          type="date"
          className="interactive-input"
          value={form.start_date}
          onChange={(e) => setForm({ ...form, start_date: e.target.value })}
          required
        />

        <input
          type="date"
          className="interactive-input"
          value={form.end_date}
          onChange={(e) => setForm({ ...form, end_date: e.target.value })}
          required
        />

        <textarea
          className="interactive-input min-h-[120px] sm:col-span-2"
          placeholder="Reason for leave"
          value={form.reason}
          onChange={(e) => setForm({ ...form, reason: e.target.value })}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="interactive-button rounded-xl bg-gradient-to-r from-brand-rust to-brand-amber text-brand-ink hover:brightness-110 sm:col-span-2"
        >
          {loading ? 'Submitting...' : 'Submit Leave Request'}
        </button>
      </form>
    </section>
  );
};

export default ApplyLeave;

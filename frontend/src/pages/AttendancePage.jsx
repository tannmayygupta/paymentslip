import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageHeader from '../components/ui/PageHeader';
import ErrorAlert from '../components/ui/ErrorAlert';
import AttendancePicker from '../components/attendance/AttendancePicker';
import {
  getEmployees,
  getAttendanceByMonth,
  createAttendance,
  updateAttendance,
} from '../lib/api';
import { DEMO_PERIOD } from '../utils/format';

export default function AttendancePage() {
  const [month, setMonth] = useState(DEMO_PERIOD.month);
  const [year, setYear] = useState(DEMO_PERIOD.year);
  const [employees, setEmployees] = useState([]);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    employeeId: '',
    daysPresent: '',
    totalWorkingDays: '22',
  });

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [empRes, attRes] = await Promise.all([
        getEmployees(),
        getAttendanceByMonth(month, year),
      ]);
      setEmployees(empRes.data);
      setRecords(attRes.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to load attendance data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [month, year]);

  const recordMap = Object.fromEntries(records.map((r) => [r.employeeId, r]));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!form.employeeId) {
      setFormError('Select an employee');
      return;
    }
    const daysPresent = Number(form.daysPresent);
    const totalWorkingDays = Number(form.totalWorkingDays);
    if (Number.isNaN(daysPresent) || daysPresent < 0) {
      setFormError('Enter valid days present');
      return;
    }
    if (Number.isNaN(totalWorkingDays) || totalWorkingDays < 1) {
      setFormError('Enter valid total working days');
      return;
    }
    if (daysPresent > totalWorkingDays) {
      setFormError('Days present cannot exceed total working days');
      return;
    }
    setSaving(true);
    const payload = {
      employeeId: Number(form.employeeId),
      month,
      year,
      daysPresent: Number(form.daysPresent),
      totalWorkingDays: Number(form.totalWorkingDays),
    };
    try {
      const existing = recordMap[payload.employeeId];
      if (existing) {
        await updateAttendance(existing.id, {
          daysPresent: payload.daysPresent,
          totalWorkingDays: payload.totalWorkingDays,
        });
      } else {
        await createAttendance(payload);
      }
      setForm({ employeeId: '', daysPresent: '', totalWorkingDays: '22' });
      await loadData();
    } catch (err) {
      const data = err.response?.data;
      setFormError(data?.detail || data?.message || err.message || 'Failed to save attendance');
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <PageHeader title="Attendance" subtitle="Record and update monthly attendance" />
      <ErrorAlert message={error} />

      <div className="mb-6">
        <AttendancePicker month={month} year={year} onMonthChange={setMonth} onYearChange={setYear} />
      </div>

      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <form onSubmit={handleSubmit} className="glass-card space-y-3 p-6 lg:col-span-1">
          <h3 className="text-sm font-semibold text-white">Add / Update Record</h3>
          {formError && <p className="text-sm text-red-400">{formError}</p>}
          <select
            className="input-field"
            value={form.employeeId}
            onChange={(e) => setForm((f) => ({ ...f, employeeId: e.target.value }))}
          >
            <option value="">Select employee</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id} className="bg-background">
                {emp.name}
              </option>
            ))}
          </select>
          <input
            className="input-field"
            type="number"
            min="0"
            placeholder="Days present"
            value={form.daysPresent}
            onChange={(e) => setForm((f) => ({ ...f, daysPresent: e.target.value }))}
          />
          <input
            className="input-field"
            type="number"
            min="1"
            placeholder="Total working days"
            value={form.totalWorkingDays}
            onChange={(e) => setForm((f) => ({ ...f, totalWorkingDays: e.target.value }))}
          />
          <motion.button whileHover={{ scale: 1.02 }} type="submit" className="btn-primary w-full" disabled={saving}>
            {saving ? 'Saving...' : 'Save Attendance'}
          </motion.button>
        </form>

        <div className="glass-card overflow-hidden lg:col-span-2">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-white/50">
                <th className="px-4 py-3 text-left">Employee</th>
                <th className="px-4 py-3 text-left">Present</th>
                <th className="px-4 py-3 text-left">Absent</th>
                <th className="px-4 py-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading
                ? Array.from({ length: 4 }).map((_, i) => (
                    <tr key={i}>
                      <td colSpan={4} className="px-4 py-3">
                        <div className="skeleton h-8 w-full" />
                      </td>
                    </tr>
                  ))
                : employees.map((emp) => {
                    const rec = recordMap[emp.id];
                    const present = rec?.daysPresent ?? 0;
                    const total = rec?.totalWorkingDays ?? 22;
                    const absent = total - present;
                    const pct = Math.round((present / total) * 100);
                    return (
                      <motion.tr
                        key={emp.id}
                        whileHover={{ backgroundColor: 'rgba(124, 58, 237, 0.06)' }}
                        className="border-b border-white/5"
                      >
                        <td className="px-4 py-3">
                          <Link to={`/employees/${emp.id}`} className="font-medium text-white hover:text-accent">
                            {emp.name}
                          </Link>
                          {rec && (
                            <Link
                              to={`/payslip/${emp.id}?month=${month}&year=${year}`}
                              className="ml-2 text-xs text-accent/80 hover:text-accent"
                            >
                              Payslip
                            </Link>
                          )}
                        </td>
                        <td className="px-4 py-3 text-white/70">{rec ? present : '—'}</td>
                        <td className="px-4 py-3 text-white/70">{rec ? absent : '—'}</td>
                        <td className="px-4 py-3">
                          {rec ? (
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                pct >= 80
                                  ? 'bg-emerald-500/20 text-emerald-300'
                                  : pct >= 50
                                  ? 'bg-amber-500/20 text-amber-300'
                                  : 'bg-red-500/20 text-red-300'
                              }`}
                            >
                              {pct}% present
                            </span>
                          ) : (
                            <span className="text-xs text-white/40">No record</span>
                          )}
                        </td>
                      </motion.tr>
                    );
                  })}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

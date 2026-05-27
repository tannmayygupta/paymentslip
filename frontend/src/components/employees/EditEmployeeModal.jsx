import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { updateEmployee, deleteEmployee } from '../../lib/api';

export default function EditEmployeeModal({ employee, open, onClose, onSuccess }) {
  const [form, setForm] = useState(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (employee) {
      setForm({
        name: employee.name || '',
        department: employee.department || '',
        designation: employee.designation || '',
        baseSalary: employee.baseSalary ?? '',
        email: employee.email || '',
        joiningDate: employee.joiningDate || '',
      });
      setError('');
    }
  }, [employee, open]);

  if (!form) return null;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await updateEmployee(employee.id, {
        ...form,
        baseSalary: Number(form.baseSalary),
      });
      onSuccess();
      onClose();
    } catch (err) {
      const data = err.response?.data;
      setError(data?.detail || data?.message || err.message || 'Failed to update employee');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete ${employee.name}? This cannot be undone.`)) return;
    setSubmitting(true);
    setError('');
    try {
      await deleteEmployee(employee.id);
      onSuccess();
      onClose();
    } catch (err) {
      const data = err.response?.data;
      setError(data?.detail || data?.message || err.message || 'Failed to delete employee');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 glass-card p-6 shadow-glow"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Edit Employee</h3>
              <motion.button whileHover={{ scale: 1.1 }} onClick={onClose} className="text-white/50 hover:text-white">
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            {error && <p className="mb-3 text-sm text-red-400">{error}</p>}

            <form onSubmit={handleSubmit} className="space-y-3">
              <input className="input-field" name="name" placeholder="Full name" value={form.name} onChange={handleChange} required />
              <input className="input-field" name="department" placeholder="Department" value={form.department} onChange={handleChange} required />
              <input className="input-field" name="designation" placeholder="Designation" value={form.designation} onChange={handleChange} required />
              <input className="input-field" name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
              <input className="input-field" name="baseSalary" type="number" min="1" placeholder="Base salary" value={form.baseSalary} onChange={handleChange} required />
              <input className="input-field" name="joiningDate" type="date" value={form.joiningDate} onChange={handleChange} required />
              <div className="flex justify-between gap-3 pt-2">
                <button type="button" className="text-sm text-red-400 hover:text-red-300" onClick={handleDelete} disabled={submitting}>
                  Delete
                </button>
                <div className="flex gap-3">
                  <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
                  <motion.button whileHover={{ scale: 1.02 }} type="submit" className="btn-primary" disabled={submitting}>
                    {submitting ? 'Saving...' : 'Save Changes'}
                  </motion.button>
                </div>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

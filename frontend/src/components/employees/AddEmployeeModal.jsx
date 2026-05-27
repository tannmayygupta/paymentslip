import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { createEmployee } from '../../lib/api';

const initialForm = {
  name: '',
  department: '',
  designation: '',
  baseSalary: '',
  email: '',
  joiningDate: '',
};

export default function AddEmployeeModal({ open, onClose, onSuccess }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    if (!form.name.trim()) return 'Name is required';
    if (!form.department.trim()) return 'Department is required';
    if (!form.designation.trim()) return 'Designation is required';
    if (!form.email.trim()) return 'Email is required';
    if (!form.baseSalary || Number(form.baseSalary) <= 0) return 'Valid base salary is required';
    if (!form.joiningDate) return 'Joining date is required';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      await createEmployee({
        ...form,
        baseSalary: Number(form.baseSalary),
      });
      setForm(initialForm);
      onSuccess();
      onClose();
    } catch (err) {
      const data = err.response?.data;
      const msg =
        (typeof data === 'string' ? data : null) ||
        data?.detail ||
        data?.message ||
        data?.error ||
        err.message ||
        'Failed to create employee';
      setError(msg);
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
              <h3 className="text-lg font-semibold text-white">Add Employee</h3>
              <motion.button whileHover={{ scale: 1.1 }} onClick={onClose} className="text-white/50 hover:text-white">
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            {error && <p className="mb-3 text-sm text-red-400">{error}</p>}

            <form onSubmit={handleSubmit} className="space-y-3">
              <input className="input-field" name="name" placeholder="Full name" value={form.name} onChange={handleChange} />
              <input className="input-field" name="department" placeholder="Department" value={form.department} onChange={handleChange} />
              <input className="input-field" name="designation" placeholder="Designation" value={form.designation} onChange={handleChange} />
              <input className="input-field" name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} />
              <input className="input-field" name="baseSalary" type="number" placeholder="Base salary" value={form.baseSalary} onChange={handleChange} />
              <input className="input-field" name="joiningDate" type="date" value={form.joiningDate} onChange={handleChange} />
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
                <motion.button whileHover={{ scale: 1.02 }} type="submit" className="btn-primary" disabled={submitting}>
                  {submitting ? 'Saving...' : 'Add Employee'}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

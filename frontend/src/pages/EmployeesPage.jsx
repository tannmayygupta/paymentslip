import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Search, ArrowUpDown } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import ErrorAlert from '../components/ui/ErrorAlert';
import AddEmployeeModal from '../components/employees/AddEmployeeModal';
import { getEmployees } from '../lib/api';
import { formatCurrency } from '../utils/format';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

const row = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0 },
};

export default function EmployeesPage() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState('name');
  const [sortAsc, setSortAsc] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const loadEmployees = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getEmployees();
      setEmployees(res.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to load employees');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    let list = employees.filter(
      (e) =>
        e.name?.toLowerCase().includes(q) ||
        e.department?.toLowerCase().includes(q) ||
        e.email?.toLowerCase().includes(q)
    );
    list.sort((a, b) => {
      const av = a[sortKey] ?? '';
      const bv = b[sortKey] ?? '';
      if (typeof av === 'number') return sortAsc ? av - bv : bv - av;
      return sortAsc ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
    });
    return list;
  }, [employees, search, sortKey, sortAsc]);

  const toggleSort = (key) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <PageHeader
        title="Employees"
        subtitle="Manage your workforce"
        action={
          <motion.button whileHover={{ scale: 1.03 }} className="btn-primary flex items-center gap-2" onClick={() => setModalOpen(true)}>
            <Plus className="h-4 w-4" />
            Add Employee
          </motion.button>
        }
      />
      <ErrorAlert message={error} />

      <div className="mb-4 flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
          <input
            className="input-field pl-10"
            placeholder="Search by name, department, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 text-white/50">
              {[
                { key: 'name', label: 'Name' },
                { key: 'department', label: 'Department' },
                { key: 'designation', label: 'Designation' },
                { key: 'baseSalary', label: 'Base Salary' },
                { key: 'email', label: 'Email' },
              ].map((col) => (
                <th key={col.key} className="px-4 py-3 font-medium">
                  <button className="flex items-center gap-1 hover:text-white" onClick={() => toggleSort(col.key)}>
                    {col.label}
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <motion.tbody variants={container} initial="hidden" animate="show">
            {loading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td colSpan={5} className="px-4 py-3">
                      <div className="skeleton h-8 w-full" />
                    </td>
                  </tr>
                ))
              : filtered.map((emp) => (
                  <motion.tr
                    key={emp.id}
                    variants={row}
                    whileHover={{ backgroundColor: 'rgba(124, 58, 237, 0.08)' }}
                    className="cursor-pointer border-b border-white/5 transition-colors"
                    onClick={() => navigate(`/employees/${emp.id}`)}
                  >
                    <td className="px-4 py-3 font-medium text-white">{emp.name}</td>
                    <td className="px-4 py-3 text-white/70">{emp.department}</td>
                    <td className="px-4 py-3 text-white/70">{emp.designation}</td>
                    <td className="px-4 py-3 text-white/70">{formatCurrency(emp.baseSalary)}</td>
                    <td className="px-4 py-3 text-white/50">{emp.email}</td>
                  </motion.tr>
                ))}
          </motion.tbody>
        </table>
        {!loading && filtered.length === 0 && (
          <p className="px-4 py-8 text-center text-sm text-white/40">No employees found.</p>
        )}
      </div>

      <AddEmployeeModal open={modalOpen} onClose={() => setModalOpen(false)} onSuccess={loadEmployees} />
    </motion.div>
  );
}

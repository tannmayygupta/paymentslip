import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Users, IndianRupee, CalendarCheck, FileWarning } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import ErrorAlert from '../components/ui/ErrorAlert';
import DepartmentSalaryChart from '../components/charts/DepartmentSalaryChart';
import {
  getEmployees,
  getAllPayslips,
  getAttendanceByMonth,
} from '../lib/api';
import { formatCurrency, formatMonth, getCurrentPeriod } from '../utils/format';
import { getRecentActivity } from '../utils/activity';

export default function DashboardPage() {
  const { month, year } = getCurrentPeriod();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [employees, setEmployees] = useState([]);
  const [payslips, setPayslips] = useState([]);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [activity, setActivity] = useState([]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const [empRes, payRes, attRes] = await Promise.all([
          getEmployees(),
          getAllPayslips(month, year),
          getAttendanceByMonth(month, year),
        ]);
        setEmployees(empRes.data);
        setPayslips(payRes.data);
        setAttendanceRecords(attRes.data);
        setActivity(getRecentActivity());
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [month, year]);

  const totalPayroll = useMemo(
    () => payslips.reduce((sum, p) => sum + Number(p.netSalary || 0), 0),
    [payslips]
  );

  const avgAttendance = useMemo(() => {
    if (attendanceRecords.length === 0) return 0;
    const total = attendanceRecords.reduce((sum, a) => {
      const pct = (a.daysPresent / a.totalWorkingDays) * 100;
      return sum + pct;
    }, 0);
    return Math.round(total / attendanceRecords.length);
  }, [attendanceRecords]);

  const pendingPayslips = useMemo(() => {
    const withAttendance = new Set(attendanceRecords.map((a) => a.employeeId));
    return employees.filter((e) => !withAttendance.has(e.id)).length;
  }, [employees, attendanceRecords]);

  const chartData = useMemo(() => {
    const deptMap = {};
    payslips.forEach((p) => {
      const dept = p.employee?.department || 'Unknown';
      deptMap[dept] = (deptMap[dept] || 0) + Number(p.netSalary || 0);
    });
    return Object.entries(deptMap).map(([department, salary]) => ({
      department,
      salary: Math.round(salary),
    }));
  }, [payslips]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        title="Dashboard"
        subtitle={`Overview for ${formatMonth(month)} ${year}`}
      />
      <ErrorAlert message={error} />

      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Employees" value={employees.length} icon={Users} loading={loading} />
        <StatCard
          title="Total Payroll"
          value={formatCurrency(totalPayroll)}
          subtitle="This month (net)"
          icon={IndianRupee}
          loading={loading}
        />
        <StatCard
          title="Avg Attendance"
          value={`${avgAttendance}%`}
          icon={CalendarCheck}
          loading={loading}
        />
        <StatCard
          title="Pending Payslips"
          value={pendingPayslips}
          subtitle="No attendance record"
          icon={FileWarning}
          loading={loading}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <DepartmentSalaryChart data={chartData} loading={loading} />
        </div>

        <div className="glass-card p-6">
          <h3 className="mb-4 text-sm font-semibold text-white">Recent Payslip Activity</h3>
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="skeleton h-12 w-full" />
              ))}
            </div>
          ) : activity.length === 0 ? (
            <p className="text-sm text-white/40">No recent activity. Generate a payslip to see entries here.</p>
          ) : (
            <ul className="space-y-3">
              {activity.map((item, idx) => (
                <motion.li
                  key={`${item.employeeId}-${item.timestamp}-${idx}`}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="rounded-lg border border-white/5 bg-white/5 px-3 py-2.5"
                >
                  <Link
                    to={`/payslip/${item.employeeId}?month=${item.month}&year=${item.year}`}
                    className="text-sm font-medium text-white hover:text-accent"
                  >
                    {item.employeeName}
                  </Link>
                  <p className="text-xs text-white/40">
                    {formatMonth(item.month)} {item.year} — {formatCurrency(item.netSalary)}
                  </p>
                </motion.li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </motion.div>
  );
}

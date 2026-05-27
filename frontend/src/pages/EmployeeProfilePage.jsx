import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, FileText, Mail, Building2, Briefcase, Pencil } from 'lucide-react';
import EditEmployeeModal from '../components/employees/EditEmployeeModal';
import PageHeader from '../components/ui/PageHeader';
import ErrorAlert from '../components/ui/ErrorAlert';
import AttendancePicker from '../components/attendance/AttendancePicker';
import { getEmployee, getAttendance } from '../lib/api';
import { formatCurrency, formatMonth, DEMO_PERIOD } from '../utils/format';

export default function EmployeeProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [attendance, setAttendance] = useState(null);
  const [loading, setLoading] = useState(true);
  const [attLoading, setAttLoading] = useState(false);
  const [error, setError] = useState('');
  const [attError, setAttError] = useState('');
  const [month, setMonth] = useState(DEMO_PERIOD.month);
  const [year, setYear] = useState(DEMO_PERIOD.year);
  const [editOpen, setEditOpen] = useState(false);

  useEffect(() => {
    const loadEmployee = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await getEmployee(id);
        setEmployee(res.data);
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Failed to load employee');
      } finally {
        setLoading(false);
      }
    };
    loadEmployee();
  }, [id]);

  useEffect(() => {
    const loadAttendance = async () => {
      if (!id) return;
      setAttLoading(true);
      setAttError('');
      setAttendance(null);
      try {
        const res = await getAttendance(id, month, year);
        setAttendance(res.data);
      } catch (err) {
        if (err.response?.status === 404) {
          setAttError('No attendance record for this period.');
        } else {
          setAttError(err.response?.data?.message || err.message || 'Failed to load attendance');
        }
      } finally {
        setAttLoading(false);
      }
    };
    loadAttendance();
  }, [id, month, year]);

  const handleGeneratePayslip = () => {
    navigate(`/payslip/${id}?month=${month}&year=${year}`);
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="skeleton h-8 w-48" />
        <div className="skeleton h-40 w-full" />
      </div>
    );
  }

  if (!employee) {
    return <ErrorAlert message={error || 'Employee not found'} />;
  }

  const attendancePct = attendance
    ? Math.round((attendance.daysPresent / attendance.totalWorkingDays) * 100)
    : 0;

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <button
        onClick={() => navigate('/employees')}
        className="no-print mb-4 flex items-center gap-2 text-sm text-white/50 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Employees
      </button>

      <PageHeader
        title={employee.name}
        subtitle={employee.designation}
        action={
          <motion.button whileHover={{ scale: 1.03 }} className="btn-secondary flex items-center gap-2" onClick={() => setEditOpen(true)}>
            <Pencil className="h-4 w-4" />
            Edit
          </motion.button>
        }
      />
      <ErrorAlert message={error} />

      <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <motion.div whileHover={{ scale: 1.01 }} className="glass-card-hover p-6">
          <h3 className="mb-4 text-sm font-semibold text-white/70">Employee Details</h3>
          <dl className="space-y-3 text-sm">
            <div className="flex items-center gap-2 text-white/80">
              <Building2 className="h-4 w-4 text-accent" />
              <dt className="text-white/50">Department:</dt>
              <dd>{employee.department}</dd>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <Briefcase className="h-4 w-4 text-accent" />
              <dt className="text-white/50">Designation:</dt>
              <dd>{employee.designation}</dd>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <Mail className="h-4 w-4 text-accent" />
              <dt className="text-white/50">Email:</dt>
              <dd>{employee.email}</dd>
            </div>
            <div className="text-white/80">
              <span className="text-white/50">Base Salary: </span>
              {formatCurrency(employee.baseSalary)}
            </div>
            <div className="text-white/80">
              <span className="text-white/50">Joined: </span>
              {employee.joiningDate}
            </div>
          </dl>
        </motion.div>

        <div className="glass-card p-6">
          <h3 className="mb-4 text-sm font-semibold text-white/70">Attendance</h3>
          <AttendancePicker month={month} year={year} onMonthChange={setMonth} onYearChange={setYear} />

          {attLoading ? (
            <div className="mt-4 space-y-2">
              <div className="skeleton h-4 w-32" />
              <div className="skeleton h-4 w-48" />
            </div>
          ) : attendance ? (
            <div className="mt-4 space-y-2 text-sm text-white/80">
              <p>
                Period: <span className="text-white">{formatMonth(month)} {year}</span>
              </p>
              <p>
                Days Present: <span className="font-semibold text-accent">{attendance.daysPresent}</span> / {attendance.totalWorkingDays}
              </p>
              <p>Attendance Rate: {attendancePct}%</p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${attendancePct}%` }}
                  className="h-full rounded-full bg-accent"
                />
              </div>
            </div>
          ) : (
            <p className="mt-4 text-sm text-white/40">{attError}</p>
          )}

          <motion.button
            whileHover={{ scale: 1.03 }}
            className="btn-primary mt-6 flex items-center gap-2"
            onClick={handleGeneratePayslip}
            disabled={!attendance}
          >
            <FileText className="h-4 w-4" />
            Generate Payslip
          </motion.button>
          {!attendance && !attLoading && (
            <p className="mt-3 text-xs text-white/40">
              Add attendance for this period on the Attendance page to enable payslip generation.
            </p>
          )}
        </div>
      </div>

      <EditEmployeeModal
        employee={employee}
        open={editOpen}
        onClose={() => setEditOpen(false)}
        onSuccess={() => navigate('/employees')}
      />
    </motion.div>
  );
}

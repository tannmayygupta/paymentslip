import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Printer } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import ErrorAlert from '../components/ui/ErrorAlert';
import AttendancePicker from '../components/attendance/AttendancePicker';
import PayslipCard from '../components/payslip/PayslipCard';
import PayslipDonutChart from '../components/charts/PayslipDonutChart';
import { Link } from 'react-router-dom';
import { getPayslip } from '../lib/api';
import { addRecentActivity } from '../utils/activity';
import { DEMO_PERIOD, formatMonth } from '../utils/format';

export default function PayslipPage() {
  const { employeeId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [month, setMonth] = useState(Number(searchParams.get('month')) || DEMO_PERIOD.month);
  const [year, setYear] = useState(Number(searchParams.get('year')) || DEMO_PERIOD.year);
  const [payslip, setPayslip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setSearchParams({ month: String(month), year: String(year) });
  }, [month, year, setSearchParams]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError('');
      setPayslip(null);
      try {
        const res = await getPayslip(employeeId, month, year);
        setPayslip(res.data);
        addRecentActivity({
          employeeId: Number(employeeId),
          employeeName: res.data.employee?.name,
          month,
          year,
          netSalary: res.data.netSalary,
          timestamp: Date.now(),
        });
      } catch (err) {
        const data = err.response?.data;
        const status = err.response?.status;
        const detail =
          data?.detail ||
          data?.message ||
          data?.error ||
          err.message ||
          'Failed to generate payslip';
        if (status === 404) {
          setError(
            `${detail} Add attendance for ${formatMonth(month)} ${year} on the Attendance page, then try again.`
          );
        } else {
          setError(detail);
        }
      } finally {
        setLoading(false);
      }
    };
    if (employeeId) load();
  }, [employeeId, month, year]);

  const handlePrint = () => window.print();

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <PageHeader
        title="Payslip"
        subtitle={payslip ? payslip.employee?.name : `Employee #${employeeId}`}
        action={
          <motion.button
            whileHover={{ scale: 1.03 }}
            className="no-print btn-secondary flex items-center gap-2"
            onClick={handlePrint}
            disabled={!payslip}
          >
            <Printer className="h-4 w-4" />
            Download PDF
          </motion.button>
        }
      />

      <div className="no-print mb-6">
        <AttendancePicker month={month} year={year} onMonthChange={setMonth} onYearChange={setYear} />
      </div>

      <ErrorAlert message={error} />
      {error && error.includes('Attendance') && (
        <p className="no-print mb-4 text-sm">
          <Link to="/attendance" className="text-accent hover:underline">
            Go to Attendance →
          </Link>
        </p>
      )}

      {loading ? (
        <div className="space-y-4">
          <div className="skeleton h-64 w-full" />
          <div className="skeleton h-72 w-full max-w-md" />
        </div>
      ) : payslip ? (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <PayslipCard payslip={payslip} />
          </div>
          <PayslipDonutChart
            grossSalary={payslip.earnings?.grossSalary}
            totalDeductions={payslip.deductions?.total}
            loading={false}
          />
        </div>
      ) : null}
    </motion.div>
  );
}

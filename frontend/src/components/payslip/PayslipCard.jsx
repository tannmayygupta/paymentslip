import { formatCurrency, formatMonth } from '../../utils/format';

export default function PayslipCard({ payslip }) {
  if (!payslip) return null;

  const { employee, attendance, earnings, deductions, netSalary, month, year } = payslip;

  return (
    <div className="print-payslip glass-card p-8">
      <div className="mb-8 border-b border-white/10 pb-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-accent">PayFlow</p>
            <h2 className="mt-1 text-2xl font-bold text-white">Salary Slip</h2>
            <p className="text-sm text-white/50">
              {formatMonth(month)} {year}
            </p>
          </div>
          <div className="text-right text-sm text-white/60">
            <p>Employee ID: {employee?.id}</p>
            <p>Generated: {new Date().toLocaleDateString('en-IN')}</p>
          </div>
        </div>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-6 rounded-lg bg-white/5 p-4 text-sm">
        <div>
          <p className="text-white/50">Employee Name</p>
          <p className="font-semibold text-white">{employee?.name}</p>
        </div>
        <div>
          <p className="text-white/50">Department</p>
          <p className="font-semibold text-white">{employee?.department}</p>
        </div>
        <div>
          <p className="text-white/50">Designation</p>
          <p className="font-semibold text-white">{employee?.designation}</p>
        </div>
        <div>
          <p className="text-white/50">Email</p>
          <p className="font-semibold text-white">{employee?.email}</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">Earnings</h4>
          <table className="w-full text-sm">
            <tbody className="text-white/80">
              <tr className="border-b border-white/5">
                <td className="py-2 text-white/50">Daily Rate</td>
                <td className="py-2 text-right">{formatCurrency(earnings?.dailyRate)}</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-2 text-white/50">Days Present</td>
                <td className="py-2 text-right">{earnings?.daysPresent} / {attendance?.totalWorkingDays}</td>
              </tr>
              <tr>
                <td className="py-2 font-medium text-white">Gross Salary</td>
                <td className="py-2 text-right font-semibold text-white">{formatCurrency(earnings?.grossSalary)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-red-400">Deductions</h4>
          <table className="w-full text-sm">
            <tbody className="text-white/80">
              <tr className="border-b border-white/5">
                <td className="py-2 text-white/50">PF (12%)</td>
                <td className="py-2 text-right">{formatCurrency(deductions?.pf)}</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-2 text-white/50">Tax (10%)</td>
                <td className="py-2 text-right">{formatCurrency(deductions?.tax)}</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-2 text-white/50">LOP (info)</td>
                <td className="py-2 text-right">{formatCurrency(deductions?.lop)}</td>
              </tr>
              <tr>
                <td className="py-2 font-medium text-white">Total Deductions</td>
                <td className="py-2 text-right font-semibold text-white">{formatCurrency(deductions?.total)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-xl border border-accent/30 bg-accent/10 px-6 py-5 text-center">
        <p className="text-sm text-white/60">Net Salary</p>
        <p className="mt-1 text-4xl font-bold text-white">{formatCurrency(netSalary)}</p>
      </div>
    </div>
  );
}

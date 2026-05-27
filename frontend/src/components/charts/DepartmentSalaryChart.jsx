import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export default function DepartmentSalaryChart({ data, loading }) {
  if (loading) {
    return (
      <div className="glass-card h-80 p-6">
        <div className="skeleton mb-4 h-5 w-48" />
        <div className="skeleton h-56 w-full" />
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <h3 className="mb-4 text-sm font-semibold text-white">Department-wise Net Payroll</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
          <XAxis dataKey="department" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} />
          <YAxis tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              background: '#1a1a24',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
            }}
            formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Net Payroll']}
          />
          <Bar dataKey="salary" fill="#7c3aed" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

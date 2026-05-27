import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const COLORS = ['#7c3aed', '#ef4444'];

export default function PayslipDonutChart({ grossSalary, totalDeductions, loading }) {
  if (loading) {
    return (
      <div className="glass-card flex h-72 items-center justify-center p-6">
        <div className="skeleton h-48 w-48 rounded-full" />
      </div>
    );
  }

  const data = [
    { name: 'Gross Earnings', value: Math.max(0, Number(grossSalary) || 0) },
    { name: 'Deductions', value: Math.max(0, Number(totalDeductions) || 0) },
  ];

  return (
    <div className="glass-card p-6">
      <h3 className="mb-4 text-sm font-semibold text-white">Earnings vs Deductions</h3>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={4}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: '#1a1a24',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
            }}
            formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`}
          />
          <Legend wrapperStyle={{ color: 'rgba(255,255,255,0.7)', fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

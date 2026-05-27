export default function AttendancePicker({ month, year, onMonthChange, onYearChange }) {
  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  const years = [2024, 2025, 2026, 2027];

  return (
    <div className="flex flex-wrap gap-3">
      <select className="input-field w-40" value={month} onChange={(e) => onMonthChange(Number(e.target.value))}>
        {months.map((m) => (
          <option key={m} value={m} className="bg-background">
            {new Date(2000, m - 1).toLocaleString('en', { month: 'long' })}
          </option>
        ))}
      </select>
      <select className="input-field w-28" value={year} onChange={(e) => onYearChange(Number(e.target.value))}>
        {years.map((y) => (
          <option key={y} value={y} className="bg-background">
            {y}
          </option>
        ))}
      </select>
    </div>
  );
}

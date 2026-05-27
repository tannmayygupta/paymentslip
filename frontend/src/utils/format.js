export const formatCurrency = (value) => {
  const num = Number(value);
  if (Number.isNaN(num)) return '—';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(num);
};

export const formatMonth = (month) => {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  return months[month - 1] || '';
};

/** Seed/demo data period — keep in sync with backend data.sql (May 2026). */
export const DEMO_PERIOD = { month: 5, year: 2026 };

export const getCurrentPeriod = () => {
  const envMonth = import.meta.env.VITE_DEMO_MONTH;
  const envYear = import.meta.env.VITE_DEMO_YEAR;
  if (envMonth && envYear) {
    return { month: Number(envMonth), year: Number(envYear) };
  }
  return { ...DEMO_PERIOD };
};

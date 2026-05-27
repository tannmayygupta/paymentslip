const STORAGE_KEY = 'payflow_recent_activity';

export const getRecentActivity = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
};

export const addRecentActivity = (entry) => {
  const existing = getRecentActivity();
  const updated = [entry, ...existing].slice(0, 8);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

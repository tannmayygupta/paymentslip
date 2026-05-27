import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="ml-64 min-h-screen p-8">
        {children || <Outlet />}
      </main>
    </div>
  );
}

import DashboardLayout from '../../layouts/DashboardLayout.jsx';
import ThemeToggle from '../../components/ThemeToggle/ThemeToggle.jsx';

export default function Settings() {
  return (
    <DashboardLayout title="Settings">
      <div className="panel">
        <h2 className="font-black">Preferences</h2>
        <div className="mt-4 flex items-center justify-between rounded-lg bg-emerald-50 p-4 dark:bg-white/10">
          <span>Dark / Light Mode</span>
          <ThemeToggle />
        </div>
      </div>
    </DashboardLayout>
  );
}

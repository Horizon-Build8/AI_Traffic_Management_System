import DashboardCards from '../components/dashboard/DashboardCards';
import TrafficOverviewChart from '../components/dashboard/TrafficOverviewChart';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#F8FAFC]">System Overview</h2>
          <p className="text-slate-400 text-sm">Real-time metrics and signal performance monitoring.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-mono text-emerald-400">LIVE MONITORING</span>
        </div>
      </div>

      {/* 6 Core Dashboard Metric Cards */}
      <DashboardCards />

      {/* Real-time Traffic Analytics Chart */}
      <TrafficOverviewChart />
    </div>
  );
}
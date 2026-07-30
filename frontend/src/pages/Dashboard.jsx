import DashboardCards from "../components/dashboard/DashboardCards";
import AIPanel from "../components/dashboard/AIPanel";
import SmartIntersection from "../components/simulation/SmartIntersection";
import useSimulation from "../hooks/useSimulation";
import AnalyticsPanel from "../components/dashboard/AnalyticsPanel";




export default function Dashboard() {
  // Call the simulation hook to get real-time values
  const { timer, activeLane, lanes } = useSimulation();

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white">
            AI Traffic Management System
          </h1>
          <p className="text-slate-400 mt-2">
            Smart City Command Center Dashboard
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-green-400 font-semibold">
            AI Engine Online
          </span>
        </div>
      </div>

      {/* Dashboard Cards */}
      <DashboardCards />

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* Live Simulation View */}
        <div className="col-span-12 lg:col-span-8">
          <SmartIntersection />
        </div>

        {/* AI Control & Analytics Sidebar */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          {/* AI Decision Engine Panel */}
          <AIPanel
            activeLane={activeLane}
            timer={timer}
            vehicles={lanes[activeLane]?.vehicles || 0}
            confidence={98}
          />

          <AnalyticsPanel
    totalVehicles={64}
    activeSignals={4}
    avgWait={18}
    congestion={62}
/>

          {/* Traffic Summary / Congestion Levels */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl text-white">
            <h3 className="text-lg font-bold mb-5">Live Traffic Density</h3>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-300">Lane A (North)</span>
                  <span className="font-bold">{lanes.A?.vehicles || 0} Cars</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-2 rounded-full bg-blue-500 transition-all duration-500"
                    style={{ width: `${Math.min(100, ((lanes.A?.vehicles || 0) / 30) * 100)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-300">Lane B (South)</span>
                  <span className="font-bold">{lanes.B?.vehicles || 0} Cars</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-2 rounded-full bg-green-500 transition-all duration-500"
                    style={{ width: `${Math.min(100, ((lanes.B?.vehicles || 0) / 30) * 100)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-300">Lane C (East)</span>
                  <span className="font-bold">{lanes.C?.vehicles || 0} Cars</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-2 rounded-full bg-red-500 transition-all duration-500"
                    style={{ width: `${Math.min(100, ((lanes.C?.vehicles || 0) / 30) * 100)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-300">Lane D (West)</span>
                  <span className="font-bold">{lanes.D?.vehicles || 0} Cars</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-2 rounded-full bg-yellow-500 transition-all duration-500"
                    style={{ width: `${Math.min(100, ((lanes.D?.vehicles || 0) / 30) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      
      </div>
    </div>
  );
}
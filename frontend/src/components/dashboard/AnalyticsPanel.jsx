import {
  RiCarLine,
  RiTrafficLightLine,
  RiTimeLine,
  RiBarChartGroupedLine,
} from "react-icons/ri";

export default function AnalyticsPanel({
  totalVehicles = 64,
  activeSignals = 4,
  avgWait = 18,
  congestion = 62,
}) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">

      <h2 className="text-xl font-bold mb-6">
        Live Traffic Analytics
      </h2>

      <div className="space-y-5">

        <StatCard
          icon={<RiCarLine />}
          title="Total Vehicles"
          value={totalVehicles}
          color="text-blue-400"
        />

        <StatCard
          icon={<RiTrafficLightLine />}
          title="Signals Active"
          value={activeSignals}
          color="text-green-400"
        />

        <StatCard
          icon={<RiTimeLine />}
          title="Average Wait"
          value={`${avgWait} sec`}
          color="text-yellow-400"
        />

        <StatCard
          icon={<RiBarChartGroupedLine />}
          title="Congestion"
          value={`${congestion}%`}
          color="text-red-400"
        />

      </div>

      <div className="mt-8">

        <div className="flex justify-between text-sm mb-2">
          <span>Congestion Level</span>
          <span>{congestion}%</span>
        </div>

        <div className="h-3 bg-slate-800 rounded-full overflow-hidden">

          <div
            className="h-full rounded-full bg-gradient-to-r from-green-500 via-yellow-400 to-red-500"
            style={{
              width: `${congestion}%`,
            }}
          />

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3 mt-8">

        <MiniCard
          title="North"
          value="18"
          color="bg-blue-500"
        />

        <MiniCard
          title="South"
          value="14"
          color="bg-green-500"
        />

        <MiniCard
          title="East"
          value="20"
          color="bg-red-500"
        />

        <MiniCard
          title="West"
          value="12"
          color="bg-yellow-500"
        />

      </div>

    </div>
  );
}

function StatCard({
  icon,
  title,
  value,
  color,
}) {
  return (
    <div className="flex justify-between items-center bg-slate-800 rounded-xl p-4">

      <div className="flex items-center gap-3">

        <div className={`text-2xl ${color}`}>
          {icon}
        </div>

        <span>{title}</span>

      </div>

      <span className={`font-bold text-lg ${color}`}>
        {value}
      </span>

    </div>
  );
}

function MiniCard({
  title,
  value,
  color,
}) {
  return (
    <div className="bg-slate-800 rounded-xl p-3">

      <div className="flex justify-between">

        <span className="text-slate-400">
          {title}
        </span>

        <div className={`w-3 h-3 rounded-full ${color}`} />

      </div>

      <h3 className="text-2xl font-bold mt-3">
        {value}
      </h3>

      <p className="text-xs text-slate-500">
        Vehicles
      </p>

    </div>
  );
}
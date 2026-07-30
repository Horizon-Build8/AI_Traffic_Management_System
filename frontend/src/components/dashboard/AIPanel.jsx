import {
  RiBrainLine,
  RiCheckboxCircleFill,
  RiTimerFlashLine,
  RiCarLine,
  RiFlashlightLine,
  RiRadarLine,
} from "react-icons/ri";

export default function AIPanel({
  activeLane = "A",
  timer = 30,
  vehicles = 20,
  confidence = 98,
}) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
            <RiBrainLine className="text-2xl text-blue-400" />
          </div>
          <div>
            <h2 className="font-bold text-lg text-white">AI Decision Engine</h2>
            <p className="text-slate-400 text-sm">Real-Time Prediction</p>
          </div>
        </div>
        <span className="flex items-center gap-2 text-green-400 text-sm font-semibold">
          <RiCheckboxCircleFill /> Online
        </span>
      </div>

      {/* Statistics */}
      <div className="space-y-4">
        <InfoCard
          icon={<RiFlashlightLine />}
          label="Current Green Lane"
          value={`Lane ${activeLane}`}
          color="text-green-400"
        />
        <InfoCard
          icon={<RiTimerFlashLine />}
          label="Remaining Time"
          value={`${timer} sec`}
          color="text-yellow-400"
        />
        <InfoCard
          icon={<RiCarLine />}
          label="Vehicles"
          value={vehicles}
          color="text-blue-400"
        />
        <InfoCard
          icon={<RiRadarLine />}
          label="AI Confidence"
          value={`${confidence}%`}
          color="text-cyan-400"
        />
      </div>

      {/* Progress Bar */}
      <div className="mt-8">
        <div className="flex justify-between text-sm mb-2 text-slate-300">
          <span>Prediction Confidence</span>
          <span>{confidence}%</span>
        </div>
        <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-700"
            style={{
              width: `${confidence}%`,
            }}
          />
        </div>
      </div>

      {/* Footer Recommendation */}
      <div className="mt-8 p-4 rounded-xl bg-slate-800 border border-slate-700">
        <h3 className="font-semibold mb-2 text-white">AI Recommendation</h3>
        <p className="text-sm text-slate-300">
          Lane <span className="text-green-400 font-bold">{activeLane}</span> has
          the highest congestion. Extend the green signal until the vehicle
          queue drops below threshold.
        </p>
      </div>
    </div>
  );
}

function InfoCard({ icon, label, value, color }) {
  return (
    <div className="flex justify-between items-center p-3 rounded-xl bg-slate-800">
      <div className="flex items-center gap-3">
        <div className={`text-xl ${color}`}>{icon}</div>
        <span className="text-slate-300 text-sm">{label}</span>
      </div>
      <span className={`font-bold ${color}`}>{value}</span>
    </div>
  );
}
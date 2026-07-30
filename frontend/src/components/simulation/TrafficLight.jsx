import { motion } from "framer-motion";
import { RiRobot2Line } from "react-icons/ri";

export default function TrafficLight({
  state = "red",
  timer = 30,
  lane = "A",
  ai = true,
}) {
  const Light = ({ color }) => {
    const active = state === color;

    const colors = {
      red: {
        on: "bg-red-500 shadow-[0_0_25px_#ef4444]",
        off: "bg-red-950",
      },
      yellow: {
        on: "bg-yellow-400 shadow-[0_0_25px_#facc15]",
        off: "bg-yellow-950",
      },
      green: {
        on: "bg-green-500 shadow-[0_0_25px_#22c55e]",
        off: "bg-green-950",
      },
    };

    return (
      <motion.div
        animate={{
          scale: active ? [1, 1.12, 1] : 1,
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
        }}
        className={`w-6 h-6 rounded-full transition-all duration-300 ${
          active ? colors[color].on : colors[color].off
        }`}
      />
    );
  };

  return (
    <div className="bg-[#0f172a] border border-slate-700 rounded-2xl p-3 shadow-xl w-24">

      <div className="flex justify-between items-center mb-3">

        <span className="text-xs text-slate-400">
          Lane {lane}
        </span>

        {ai && (
          <RiRobot2Line className="text-blue-400 text-lg" />
        )}

      </div>

      <div className="flex flex-col items-center gap-2">

        <Light color="red" />

        <Light color="yellow" />

        <Light color="green" />

      </div>

      <div className="mt-4 text-center">

        <div className="text-2xl font-bold text-white">
          {timer}
        </div>

        <div className="text-[10px] uppercase tracking-widest text-slate-500">
          seconds
        </div>

      </div>

      <div
        className={`mt-3 rounded-lg text-center py-1 text-xs font-bold ${
          state === "green"
            ? "bg-green-500/20 text-green-400"
            : state === "yellow"
            ? "bg-yellow-500/20 text-yellow-400"
            : "bg-red-500/20 text-red-400"
        }`}
      >
        {state.toUpperCase()}
      </div>

    </div>
  );
}
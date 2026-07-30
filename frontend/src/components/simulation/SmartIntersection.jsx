import { motion } from "framer-motion";
import { RiCpuLine, RiTimerFlashLine } from "react-icons/ri";

// 1. Import Signal Controller and Vehicle Manager
import useSignalController from "./SignalController";
import TrafficLight from "./TrafficLight";
import VehicleManager from "./VehicleManager";
import useSimulation from "../../hooks/useSimulation";

export default function SmartIntersection() {
  const { lanes } = useSimulation();
  
  // Get active lane, timer, and light states from Signal Controller
  const { activeLane, timer, getLightState } = useSignalController(lanes);

  return (
    <div className="relative w-full h-[780px] rounded-3xl overflow-hidden bg-[#234d20] border border-slate-700 shadow-2xl">
      {/* Background Grass */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-700 via-green-800 to-green-900" />

      {/* Roads & Intersection Design */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-60 h-full bg-[#252525]" />
      <div className="absolute top-1/2 left-0 -translate-y-1/2 h-60 w-full bg-[#252525]" />

      {/* 🚦 2. TRAFFIC LIGHTS (Placed around the intersection) */}
      <div className="absolute top-[315px] left-[470px] z-50">
        <TrafficLight
          lane="A"
          state={getLightState("A")}
          timer={activeLane === "A" ? timer : 0}
        />
      </div>

      <div className="absolute bottom-[315px] left-[505px] z-50 rotate-180">
        <TrafficLight
          lane="B"
          state={getLightState("B")}
          timer={activeLane === "B" ? timer : 0}
        />
      </div>

      <div className="absolute left-[315px] top-[505px] z-50 -rotate-90">
        <TrafficLight
          lane="C"
          state={getLightState("C")}
          timer={activeLane === "C" ? timer : 0}
        />
      </div>

      <div className="absolute right-[315px] top-[470px] z-50 rotate-90">
        <TrafficLight
          lane="D"
          state={getLightState("D")}
          timer={activeLane === "D" ? timer : 0}
        />
      </div>

      {/* 🚗 3. VEHICLE MANAGER (Dynamically renders vehicles) */}
      <VehicleManager lanes={lanes} activeLane={activeLane} />

      {/* Center AI Controller Badge */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-3xl bg-slate-900 border border-slate-700 z-40 flex flex-col justify-center items-center shadow-xl">
        <RiCpuLine className="text-4xl text-blue-400" />
        <h1 className="text-5xl font-bold mt-3 text-white">{timer}</h1>
        <p className="text-green-400 font-semibold">Lane {activeLane}</p>
        <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
          <RiTimerFlashLine /> AI ACTIVE
        </div>
      </div>
    </div>
  );
}
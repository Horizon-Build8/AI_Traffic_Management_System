import { motion } from "framer-motion";
import { RiPoliceCarLine, RiBus2Line, RiTruckLine } from "react-icons/ri";

export default function Vehicle({
  type = "car",
  color = "#3b82f6",
  direction = "north",
  moving = true,
  className = "",
  style = {},
}) {
  const rotation = {
    north: 180,
    south: 0,
    east: -90,
    west: 90,
  };

  const animation = {
    north: { y: moving ? [0, 80] : 0 },
    south: { y: moving ? [0, -80] : 0 },
    east: { x: moving ? [0, -80] : 0 },
    west: { x: moving ? [0, 80] : 0 },
  };

  return (
    <motion.div
      className={`absolute ${className}`}
      animate={animation[direction]}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "linear",
      }}
      style={{
        ...style,
        rotate: rotation[direction],
      }}
    >
      {type === "car" && (
        <div
          className="w-12 h-6 rounded-md shadow-xl border border-white/20"
          style={{ backgroundColor: color }}
        >
          <div className="flex justify-between px-1 pt-1">
            <div className="w-2 h-2 rounded-full bg-sky-200" />
            <div className="w-2 h-2 rounded-full bg-sky-200" />
          </div>
        </div>
      )}

      {type === "bus" && (
        <div className="w-16 h-7 rounded bg-yellow-500 flex items-center justify-center shadow-xl">
          <RiBus2Line className="text-black text-lg" />
        </div>
      )}

      {type === "truck" && (
        <div className="w-16 h-7 rounded bg-orange-600 flex items-center justify-center shadow-xl">
          <RiTruckLine className="text-white text-lg" />
        </div>
      )}

      {type === "police" && (
        <div className="w-14 h-7 rounded bg-blue-700 flex items-center justify-center shadow-xl border border-blue-300">
          <RiPoliceCarLine className="text-white text-lg" />
        </div>
      )}

      {type === "ambulance" && (
        <div className="w-14 h-7 rounded bg-white flex items-center justify-center shadow-xl border border-red-500">
          <span className="text-red-600 font-bold text-sm">+</span>
        </div>
      )}
    </motion.div>
  );
}
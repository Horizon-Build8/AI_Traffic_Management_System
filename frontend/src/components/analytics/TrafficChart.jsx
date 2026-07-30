import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { time: "10:00", vehicles: 28 },
  { time: "10:05", vehicles: 35 },
  { time: "10:10", vehicles: 42 },
  { time: "10:15", vehicles: 38 },
  { time: "10:20", vehicles: 50 },
  { time: "10:25", vehicles: 45 },
  { time: "10:30", vehicles: 58 },
];

export default function TrafficChart() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-[420px]">

      <h2 className="text-xl font-bold mb-6">
        Traffic Flow
      </h2>

      <ResponsiveContainer width="100%" height="90%">

        <LineChart data={data}>

          <CartesianGrid stroke="#334155" />

          <XAxis
            dataKey="time"
            stroke="#94a3b8"
          />

          <YAxis stroke="#94a3b8" />

          <Tooltip />

          <Line
            dataKey="vehicles"
            stroke="#3b82f6"
            strokeWidth={4}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
}
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { time: '08:00', vehicles: 45, waitTime: 42 },
  { time: '09:00', vehicles: 88, waitTime: 58 },
  { time: '10:00', vehicles: 120, waitTime: 65 },
  { time: '11:00', vehicles: 95, waitTime: 48 },
  { time: '12:00', vehicles: 110, waitTime: 52 },
  { time: '13:00', vehicles: 142, waitTime: 34 },
  { time: '14:00', vehicles: 130, waitTime: 38 },
];

export default function TrafficOverviewChart() {
  return (
    <div className="bg-[#111827] border border-slate-800 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-[#F8FAFC]">Traffic Flow & Queue Dynamics</h3>
          <p className="text-xs text-slate-400">Real-time hourly vehicle counts and average wait times</p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-blue-500"></span>
            <span className="text-slate-300">Vehicles</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
            <span className="text-slate-300">Wait Time (s)</span>
          </div>
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorVehicles" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorWait" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
            <XAxis dataKey="time" stroke="#64748B" fontSize={12} tickLine={false} />
            <YAxis stroke="#64748B" fontSize={12} tickLine={false} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#0F172A', 
                borderColor: '#334155',
                borderRadius: '8px',
                color: '#F8FAFC'
              }} 
            />
            <Area 
              type="monotone" 
              dataKey="vehicles" 
              stroke="#3B82F6" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorVehicles)" 
            />
            <Area 
              type="monotone" 
              dataKey="waitTime" 
              stroke="#10B981" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorWait)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
import { 
  FiTruck, 
  FiActivity, 
  FiClock, 
  FiAlertTriangle, 
  FiCpu, 
  FiCheckCircle 
} from 'react-icons/fi';

const metrics = [
  {
    id: 'vehicles',
    title: 'Total Vehicles',
    value: '142',
    unit: 'in active zone',
    change: '+12% vs avg',
    isIncrease: true,
    icon: FiTruck,
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/20',
  },
  {
    id: 'signals',
    title: 'Active Signals',
    value: '4 / 4',
    unit: 'intersection nodes',
    status: 'All Online',
    icon: FiActivity,
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/20',
  },
  {
    id: 'waitTime',
    title: 'Avg Waiting Time',
    value: '34.2s',
    unit: 'per lane',
    change: '-18% optimized',
    isIncrease: false,
    icon: FiClock,
    color: 'text-amber-500',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/20',
  },
  {
    id: 'congestion',
    title: 'Congestion Level',
    value: 'Moderate',
    unit: '38% capacity',
    status: 'Stable',
    icon: FiAlertTriangle,
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/20',
  },
  {
    id: 'aiConfidence',
    title: 'AI Confidence',
    value: '94.8%',
    unit: 'Random Forest model',
    status: 'Optimal',
    icon: FiCpu,
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/20',
  },
  {
    id: 'greenLane',
    title: 'Current Green Lane',
    value: 'Lane 2 (North)',
    unit: '22s remaining',
    status: 'Active',
    icon: FiCheckCircle,
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-400/10',
    borderColor: 'border-emerald-400/20',
  },
];

export default function DashboardCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {metrics.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            className={`bg-[#111827] border ${card.borderColor} rounded-xl p-5 flex flex-col justify-between hover:border-slate-700 transition-all shadow-sm`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  {card.title}
                </p>
                <h3 className="text-2xl font-bold text-[#F8FAFC] mt-2">
                  {card.value}
                </h3>
              </div>
              <div className={`p-3 rounded-lg ${card.bgColor} ${card.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <span className="text-slate-400">{card.unit}</span>
              {card.change && (
                <span className={card.isIncrease ? 'text-amber-400' : 'text-emerald-400'}>
                  {card.change}
                </span>
              )}
              {card.status && (
                <span className="text-emerald-400 font-medium">
                  {card.status}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
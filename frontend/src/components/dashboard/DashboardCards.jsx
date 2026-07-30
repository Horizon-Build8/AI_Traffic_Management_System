import {
  RiCarLine,
  RiTrafficLightLine,
  RiTimerFlashLine,
  RiRobot2Line,
  RiRoadMapLine,
  RiBarChartBoxLine,
} from "react-icons/ri";

const cards = [
  {
    title: "Vehicles",
    value: "1,284",
    change: "+12%",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    icon: RiCarLine,
  },
  {
    title: "Signals",
    value: "16",
    change: "Active",
    color: "text-green-400",
    bg: "bg-green-500/10",
    icon: RiTrafficLightLine,
  },
  {
    title: "Avg Wait",
    value: "18s",
    change: "-8%",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    icon: RiTimerFlashLine,
  },
  {
    title: "AI Accuracy",
    value: "98%",
    change: "+2%",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    icon: RiRobot2Line,
  },
  {
    title: "Congestion",
    value: "32%",
    change: "Stable",
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    icon: RiRoadMapLine,
  },
  {
    title: "Predictions",
    value: "842",
    change: "Today",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    icon: RiBarChartBoxLine,
  },
];

export default function DashboardCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6 gap-6">

      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 transition-all duration-300 hover:-translate-y-1"
          >

            <div className="flex items-center justify-between">

              <div>

                <p className="text-slate-400 text-sm">
                  {card.title}
                </p>

                <h2 className={`text-4xl font-bold mt-3 ${card.color}`}>
                  {card.value}
                </h2>

              </div>

              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center ${card.bg}`}
              >
                <Icon className={`text-3xl ${card.color}`} />
              </div>

            </div>

            <div className="mt-6 flex justify-between items-center">

              <span className="text-green-400 text-sm font-semibold">
                {card.change}
              </span>

              <span className="text-slate-500 text-xs">
                Live
              </span>

            </div>

          </div>
        );
      })}

    </div>
  );
}
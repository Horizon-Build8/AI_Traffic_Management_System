import {
  RiCheckboxCircleFill,
  RiErrorWarningFill,
  RiServerLine,
  RiWifiLine,
} from "react-icons/ri";

export default function SystemStatus() {

  const items = [
    {
      title: "AI Engine",
      status: "Online",
      color: "text-green-400",
      icon: <RiCheckboxCircleFill />
    },
    {
      title: "ML Model",
      status: "Loaded",
      color: "text-blue-400",
      icon: <RiServerLine />
    },
    {
      title: "Backend",
      status: "Connected",
      color: "text-green-400",
      icon: <RiWifiLine />
    },
    {
      title: "Traffic Sensors",
      status: "124 Active",
      color: "text-yellow-400",
      icon: <RiErrorWarningFill />
    }
  ];

  return (

    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-xl font-bold mb-6">
        System Health
      </h2>

      <div className="space-y-4">

        {items.map((item) => (

          <div
            key={item.title}
            className="flex justify-between items-center bg-slate-800 rounded-xl p-4"
          >

            <div className="flex items-center gap-3">

              <div className={`text-xl ${item.color}`}>
                {item.icon}
              </div>

              <span>{item.title}</span>

            </div>

            <span className={item.color}>
              {item.status}
            </span>

          </div>

        ))}

      </div>

    </div>

  );

}
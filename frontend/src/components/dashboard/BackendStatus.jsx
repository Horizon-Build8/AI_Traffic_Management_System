import {
  RiServerLine,
  RiDatabase2Line,
  RiWifiLine,
  RiCheckboxCircleFill,
} from "react-icons/ri";

export default function BackendStatus() {

  const services = [
    {
      name: "Flask API",
      status: "Online",
      icon: <RiServerLine />,
      color: "text-green-400",
    },
    {
      name: "Machine Learning",
      status: "Loaded",
      icon: <RiDatabase2Line />,
      color: "text-blue-400",
    },
    {
      name: "Database",
      status: "Connected",
      icon: <RiCheckboxCircleFill />,
      color: "text-green-400",
    },
    {
      name: "WebSocket",
      status: "Connected",
      icon: <RiWifiLine />,
      color: "text-cyan-400",
    },
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-xl font-bold mb-6">
        Backend Status
      </h2>

      <div className="space-y-4">

        {services.map((service) => (

          <div
            key={service.name}
            className="flex justify-between items-center bg-slate-800 rounded-xl p-4"
          >

            <div className="flex items-center gap-3">

              <div className={`text-xl ${service.color}`}>
                {service.icon}
              </div>

              <span>{service.name}</span>

            </div>

            <span className={`${service.color} font-semibold`}>
              {service.status}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}
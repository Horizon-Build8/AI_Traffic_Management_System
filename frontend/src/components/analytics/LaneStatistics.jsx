const lanes = [
  {
    lane: "A",
    vehicles: 18,
    wait: 12,
    status: "LOW",
  },
  {
    lane: "B",
    vehicles: 34,
    wait: 22,
    status: "HIGH",
  },
  {
    lane: "C",
    vehicles: 25,
    wait: 16,
    status: "MEDIUM",
  },
  {
    lane: "D",
    vehicles: 14,
    wait: 8,
    status: "LOW",
  },
];

export default function LaneStatistics() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-xl font-bold mb-6">
        Lane Statistics
      </h2>

      <table className="w-full">

        <thead>

          <tr className="text-slate-400 border-b border-slate-700">

            <th className="text-left pb-3">
              Lane
            </th>

            <th>
              Vehicles
            </th>

            <th>
              Wait
            </th>

            <th>
              Status
            </th>

          </tr>

        </thead>

        <tbody>

          {lanes.map((lane) => (

            <tr
              key={lane.lane}
              className="border-b border-slate-800 text-center"
            >

              <td className="text-left py-4">
                Lane {lane.lane}
              </td>

              <td>
                {lane.vehicles}
              </td>

              <td>
                {lane.wait}s
              </td>

              <td>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold

                  ${
                    lane.status === "HIGH"
                      ? "bg-red-500/20 text-red-400"

                      : lane.status === "MEDIUM"

                      ? "bg-yellow-500/20 text-yellow-400"

                      : "bg-green-500/20 text-green-400"
                  }`}
                >
                  {lane.status}
                </span>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}
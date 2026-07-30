import Vehicle from "./Vehicle";

export default function VehicleManager({
  lanes = {},
  activeLane = "A",
}) {
  const vehicles = [];

  const lanePosition = {
    A: {
      direction: "north",
      x: 515,
      start: 80,
      gap: 65,
    },
    B: {
      direction: "south",
      x: 470,
      start: 620,
      gap: -65,
    },
    C: {
      direction: "west",
      y: 470,
      start: 80,
      gap: 65,
    },
    D: {
      direction: "east",
      y: 515,
      start: 950,
      gap: -65,
    },
  };

  Object.entries(lanes).forEach(([lane, data]) => {
    const count = Math.min(data.vehicles || 0, 8);

    for (let i = 0; i < count; i++) {
      const pos = lanePosition[lane];

      vehicles.push(
        <Vehicle
          key={`${lane}-${i}`}
          direction={pos.direction}
          moving={activeLane === lane}
          color={
            lane === "A"
              ? "#3b82f6"
              : lane === "B"
              ? "#22c55e"
              : lane === "C"
              ? "#ef4444"
              : "#f59e0b"
          }
          style={{
            left: lane === "A" || lane === "B" ? pos.x : undefined,
            top:
              lane === "A"
                ? pos.start + i * pos.gap
                : lane === "C" || lane === "D"
                ? pos.y
                : undefined,
            bottom: lane === "B" ? 620 - i * 65 : undefined,
            right: lane === "D" ? 950 - i * 65 : undefined,
            position: "absolute",
          }}
        />
      );
    }
  });

  return <>{vehicles}</>;
}
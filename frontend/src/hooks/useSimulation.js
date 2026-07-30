import { useEffect, useState } from "react";

const INITIAL_LANES = {
  A: { vehicles: 18 },
  B: { vehicles: 9 },
  C: { vehicles: 23 },
  D: { vehicles: 14 },
};

export default function useSimulation() {
  const [timer, setTimer] = useState(30);
  const [activeLane, setActiveLane] = useState("C");
  const [lanes, setLanes] = useState(INITIAL_LANES);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((t) => {
        if (t > 1) return t - 1;
        chooseNextLane();
        return 30;
      });

      updateTraffic();
    }, 1000);

    return () => clearInterval(interval);
  }, [lanes]);

  function updateTraffic() {
    setLanes((prev) => {
      const copy = { ...prev };
      Object.keys(copy).forEach((k) => {
        copy[k] = {
          ...copy[k],
          vehicles: Math.max(
            0,
            copy[k].vehicles + Math.floor(Math.random() * 7 - 3)
          ),
        };
      });
      return copy;
    });
  }

  function chooseNextLane() {
    let best = "A";
    let max = 0;
    Object.entries(lanes).forEach(([k, v]) => {
      if (v.vehicles > max) {
        max = v.vehicles;
        best = k;
      }
    });
    setActiveLane(best);
  }

  return {
    timer,
    activeLane,
    lanes,
  };
}
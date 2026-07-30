import { useEffect, useState } from "react";

const GREEN_TIME = 30;
const YELLOW_TIME = 4;

export default function useSignalController(lanes) {
  const [activeLane, setActiveLane] = useState("A");
  const [signalState, setSignalState] = useState("green");
  const [timer, setTimer] = useState(GREEN_TIME);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev > 1) return prev - 1;

        if (signalState === "green") {
          setSignalState("yellow");
          return YELLOW_TIME;
        }

        const nextLane = chooseNextLane(lanes);

        setActiveLane(nextLane);
        setSignalState("green");

        return GREEN_TIME;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [signalState, lanes]);

  return {
    activeLane,
    signalState,
    timer,
    getLightState,
  };

  function getLightState(lane) {
    if (lane !== activeLane) return "red";
    return signalState;
  }
}

function chooseNextLane(lanes) {
  let maxLane = "A";
  let maxVehicles = -1;

  Object.entries(lanes).forEach(([lane, data]) => {
    if (data.vehicles > maxVehicles) {
      maxVehicles = data.vehicles;
      maxLane = lane;
    }
  });

  return maxLane;
}
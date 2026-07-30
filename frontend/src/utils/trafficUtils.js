export function randomTraffic() {
  return {
    A: randomLane(),
    B: randomLane(),
    C: randomLane(),
    D: randomLane(),
  };
}

function randomLane() {
  const vehicles = Math.floor(Math.random() * 30);

  return {
    vehicles,
    waitingTime: Math.floor(Math.random() * 20),
    emergency: Math.random() < 0.05,
  };
}

export function totalVehicles(lanes) {
  return Object.values(lanes).reduce(
    (sum, lane) => sum + lane.vehicles,
    0
  );
}

export function averageWaitingTime(lanes) {
  const values = Object.values(lanes);

  const total = values.reduce(
    (sum, lane) => sum + lane.waitingTime,
    0
  );

  return Math.round(total / values.length);
}
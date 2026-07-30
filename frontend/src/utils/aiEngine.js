export function calculateLaneScores(lanes) {
  const scores = {};

  Object.entries(lanes).forEach(([lane, data]) => {
    const vehicles = data.vehicles || 0;
    const waiting = data.waitingTime || 0;
    const emergency = data.emergency || false;

    let score = 0;

    // Vehicle Density
    score += vehicles * 4;

    // Waiting Time
    score += waiting * 2;

    // Emergency Vehicle Priority
    if (emergency) {
      score += 100;
    }

    scores[lane] = Math.round(score);
  });

  return scores;
}

export function selectBestLane(lanes) {
  const scores = calculateLaneScores(lanes);

  let bestLane = "A";
  let bestScore = -1;

  Object.entries(scores).forEach(([lane, score]) => {
    if (score > bestScore) {
      bestScore = score;
      bestLane = lane;
    }
  });

  return {
    lane: bestLane,
    score: bestScore,
    scores,
  };
}

export function calculateGreenTime(vehicleCount) {
  if (vehicleCount <= 5) return 15;
  if (vehicleCount <= 10) return 20;
  if (vehicleCount <= 20) return 30;
  if (vehicleCount <= 30) return 40;
  return 50;
}

export function calculateCongestion(vehicleCount) {
  if (vehicleCount < 8) return "LOW";
  if (vehicleCount < 18) return "MEDIUM";
  if (vehicleCount < 30) return "HIGH";
  return "CRITICAL";
}

export function systemStatus(lanes) {
  const total = Object.values(lanes).reduce(
    (sum, lane) => sum + lane.vehicles,
    0
  );

  if (total < 30) return "NORMAL";
  if (total < 60) return "BUSY";
  if (total < 90) return "HEAVY";
  return "GRIDLOCK";
}
import SmartIntersection from "../components/simulation/SmartIntersection";
import AIPanel from "../components/dashboard/AIPanel";
import AnalyticsPanel from "../components/dashboard/AnalyticsPanel";
import TrafficChart from "../components/analytics/TrafficChart";
import LaneStatistics from "../components/analytics/LaneStatistics";

import useSimulation from "../hooks/useSimulation";
import useSignalController from "../components/simulation/SignalController";

export default function Simulation() {

    const { lanes } = useSimulation();

    const {
        activeLane,
        timer,
    } = useSignalController(lanes);

    const totalVehicles = Object.values(lanes).reduce(
        (sum, lane) => sum + lane.vehicles,
        0
    );

    return (

        <div className="space-y-6">

            {/* Header */}

            <div className="flex justify-between items-center">

                <div>

                    <h1 className="text-4xl font-bold text-white">

                        Live AI Simulation

                    </h1>

                    <p className="text-slate-400 mt-2">

                        Real Time Smart Traffic Monitoring

                    </p>

                </div>

                <div className="bg-green-500/10 border border-green-500 rounded-xl px-5 py-3">

                    <span className="text-green-400 font-bold">

                        ● AI Running

                    </span>

                </div>

            </div>

            {/* Main */}

            <div className="grid grid-cols-12 gap-6">

                {/* Left */}

                <div className="col-span-8">

                    <SmartIntersection />

                </div>

                {/* Right */}

                <div className="col-span-4 space-y-6">

                    <AIPanel

                        activeLane={activeLane}

                        timer={timer}

                        vehicles={lanes[activeLane].vehicles}

                        confidence={98}

                    />

                    <AnalyticsPanel

                        totalVehicles={totalVehicles}

                        activeSignals={4}

                        avgWait={18}

                        congestion={62}

                    />

                </div>

            </div>

            {/* Bottom */}

            <div className="grid grid-cols-2 gap-6">

                <TrafficChart />

                <LaneStatistics />

            </div>

        </div>

    );

}
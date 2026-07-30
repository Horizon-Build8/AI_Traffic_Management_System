import TrafficChart from "../components/analytics/TrafficChart";
import LaneStatistics from "../components/analytics/LaneStatistics";

export default function Analytics(){

return(

<div className="space-y-8">

<h1 className="text-4xl font-bold">

Traffic Analytics

</h1>

<div className="grid grid-cols-2 gap-6">

<TrafficChart/>

<LaneStatistics/>

</div>

</div>

);

}
import { RiBrainLine } from "react-icons/ri";

export default function PredictionCard({

lane = "B",

confidence = 98,

greenTime = 40,

vehicles = 28,

}) {

return(

<div className="bg-gradient-to-br from-blue-600 to-indigo-800 rounded-2xl p-6 text-white">

<div className="flex justify-between items-center">

<h2 className="text-xl font-bold">

Next AI Prediction

</h2>

<RiBrainLine className="text-4xl"/>

</div>

<div className="mt-6 space-y-3">

<div className="flex justify-between">

<span>Next Lane</span>

<span className="font-bold">

Lane {lane}

</span>

</div>

<div className="flex justify-between">

<span>Green Time</span>

<span>{greenTime} sec</span>

</div>

<div className="flex justify-between">

<span>Vehicles</span>

<span>{vehicles}</span>

</div>

<div className="flex justify-between">

<span>Confidence</span>

<span>{confidence}%</span>

</div>

</div>

</div>

);

}
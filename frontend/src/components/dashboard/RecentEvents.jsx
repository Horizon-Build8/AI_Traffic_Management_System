const events = [

"AI selected Lane C",

"Traffic reduced by 14%",

"Emergency vehicle detected",

"Signal timing updated",

"Prediction accuracy increased",

"Traffic flow optimized",

"Lane A congestion cleared",

];

export default function RecentEvents(){

return(

<div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

<h2 className="text-xl font-bold mb-5">

Recent Events

</h2>

<div className="space-y-3">

{

events.map((event,index)=>(

<div

key={index}

className="bg-slate-800 rounded-lg p-3 flex items-center gap-3"

>

<div className="w-2 h-2 rounded-full bg-green-400"/>

<span className="text-sm">

{event}

</span>

</div>

))

}

</div>

</div>

);

}
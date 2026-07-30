export default function AIConsole(){

const logs=[

"AI Model Loaded",

"Traffic Analysis Started",

"Lane C selected",

"Green Signal Extended",

"Emergency Check Complete",

"Waiting Time Reduced",

"Prediction Accuracy 98.4%"

];

return(

<div className="bg-black rounded-2xl border border-green-500 p-6 font-mono">

<h2 className="text-green-400 text-lg mb-4">

AI Console

</h2>

<div className="space-y-2 text-green-400 text-sm">

{

logs.map((log,index)=>(

<div key={index}>

&gt; {log}

</div>

))

}

</div>

</div>

);

}
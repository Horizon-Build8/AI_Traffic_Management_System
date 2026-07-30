export default function Settings(){

return(

<div className="space-y-6">

<h1 className="text-4xl font-bold">

System Settings

</h1>

<div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6">

<div>

<label>

Backend URL

</label>

<input

className="mt-2 w-full bg-slate-800 rounded-lg p-3"

defaultValue="http://127.0.0.1:5000"

/>

</div>

<div>

<label>

Simulation Speed

</label>

<input

type="range"

min="1"

max="5"

defaultValue="3"

className="w-full mt-3"

/>

</div>

<div>

<label>

AI Confidence Threshold

</label>

<input

type="range"

min="50"

max="100"

defaultValue="95"

className="w-full mt-3"

/>

</div>

<button

className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl"

>

Save Settings

</button>

</div>

</div>

);

}
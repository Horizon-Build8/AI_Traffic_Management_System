export default function CameraFeed(){

return(

<div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">

<div className="p-4 border-b border-slate-800 flex justify-between">

<h2 className="font-bold">

Live Camera Feed

</h2>

<span className="text-red-500">

● LIVE

</span>

</div>

<div className="h-[320px] bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">

<div className="text-center">

<div className="text-6xl">

📷

</div>

<p className="text-slate-500 mt-3">

Traffic Camera Simulation

</p>

</div>

</div>

</div>

);

}
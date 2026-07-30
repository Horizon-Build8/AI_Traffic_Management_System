import {
RiCloudLine,
RiTempColdLine,
RiWindyLine
} from "react-icons/ri";

export default function WeatherWidget(){

return(

<div className="bg-gradient-to-br from-sky-700 to-blue-900 rounded-2xl p-6 text-white">

<div className="flex justify-between">

<div>

<h2 className="text-lg font-bold">

Ahmedabad

</h2>

<p>

Live Weather

</p>

</div>

<RiCloudLine className="text-5xl"/>

</div>

<div className="mt-8 text-5xl font-bold">

31°C

</div>

<div className="mt-6 flex justify-between">

<div>

<RiTempColdLine/>

Feels 34°

</div>

<div>

<RiWindyLine/>

12 km/h

</div>

</div>

</div>

);

}
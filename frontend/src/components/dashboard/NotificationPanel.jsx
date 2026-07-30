import {
  RiAlarmWarningFill,
  RiInformationFill,
} from "react-icons/ri";

const notifications = [

{
id:1,
type:"warning",
message:"Heavy traffic detected on Lane C"
},

{
id:2,
type:"info",
message:"Signal timing optimized successfully"
},

{
id:3,
type:"warning",
message:"Emergency vehicle priority activated"
},

];

export default function NotificationPanel(){

return(

<div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

<h2 className="text-xl font-bold mb-6">

Notifications

</h2>

<div className="space-y-4">

{

notifications.map((n)=>(

<div

key={n.id}

className="bg-slate-800 rounded-xl p-4 flex gap-3"

>

<div>

{

n.type==="warning"

?

<RiAlarmWarningFill className="text-red-400 text-xl"/>

:

<RiInformationFill className="text-blue-400 text-xl"/>

}

</div>

<div>

<p>{n.message}</p>

</div>

</div>

))

}

</div>

</div>

);

}
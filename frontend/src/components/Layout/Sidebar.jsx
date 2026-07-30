import { NavLink } from "react-router-dom";

import {
RiDashboardFill,
RiTrafficLightLine,
RiBarChartBoxLine,
RiFileChartLine,
RiDatabase2Line,
RiSettings4Line
} from "react-icons/ri";

const menu = [

{
name:"Dashboard",
icon:<RiDashboardFill/>,
path:"/dashboard"
},

{
name:"Simulation",
icon:<RiTrafficLightLine/>,
path:"/simulation"
},

{
name:"Analytics",
icon:<RiBarChartBoxLine/>,
path:"/analytics"
},

{
name:"Reports",
icon:<RiFileChartLine/>,
path:"/reports"
},

{
name:"Dataset",
icon:<RiDatabase2Line/>,
path:"/dataset"
},

{
name:"Settings",
icon:<RiSettings4Line/>,
path:"/settings"
}

];

export default function Sidebar(){

return(

<div className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col">

<div className="h-20 flex items-center justify-center border-b border-slate-800">

<h1 className="text-xl font-bold text-blue-500">

🚦 AI Traffic

</h1>

</div>

<nav className="flex-1 p-4 space-y-2">

{

menu.map(item=>(

<NavLink

key={item.name}

to={item.path}

className={({isActive})=>

`flex items-center gap-4 px-5 py-4 rounded-xl transition

${isActive

?

"bg-blue-600 text-white"

:

"text-slate-400 hover:bg-slate-800 hover:text-white"

}`

}

>

<span className="text-xl">

{item.icon}

</span>

<span>

{item.name}

</span>

</NavLink>

))

}

</nav>

</div>

);

}
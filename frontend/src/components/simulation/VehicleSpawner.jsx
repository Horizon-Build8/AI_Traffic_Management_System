import Vehicle from "./Vehicle";

export default function VehicleSpawner() {

const vehicles=[

{
id:1,
type:"car",
direction:"north",
color:"#3B82F6",
top:80,
left:515
},

{
id:2,
type:"bus",
direction:"south",
bottom:80,
left:470
},

{
id:3,
type:"truck",
direction:"east",
right:120,
top:515
},

{
id:4,
type:"police",
direction:"west",
left:120,
top:470
},

];

return(

<>

{

vehicles.map((vehicle)=>(

<Vehicle

key={vehicle.id}

type={vehicle.type}

direction={vehicle.direction}

color={vehicle.color}

style={{

position:"absolute",

top:vehicle.top,

bottom:vehicle.bottom,

left:vehicle.left,

right:vehicle.right,

}}

/>

))

}

</>

);

}
import { motion } from "framer-motion";

export default function EmergencyVehicle({

direction="north",

className="",

}){

const rotation={

north:180,

south:0,

east:-90,

west:90,

};

return(

<motion.div

animate={{

opacity:[1,0.4,1],

}}

transition={{

duration:0.5,

repeat:Infinity,

}}

style={{

rotate:rotation[direction],

}}

className={`absolute ${className}`}

>

<div className="w-14 h-7 bg-white rounded-md border-2 border-red-500 flex items-center justify-center shadow-xl">

<span className="text-red-600 font-bold">

+

</span>

</div>

</motion.div>

);

}
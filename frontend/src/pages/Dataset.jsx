export default function Dataset(){

return(

<div className="space-y-6">

<h1 className="text-4xl font-bold">

Traffic Dataset

</h1>

<div className="bg-slate-900 rounded-2xl border border-slate-800 p-8">

<table className="w-full">

<thead>

<tr>

<th>Lane</th>

<th>Vehicles</th>

<th>Waiting</th>

<th>Status</th>

</tr>

</thead>

<tbody>

<tr>

<td>A</td>

<td>18</td>

<td>15 sec</td>

<td className="text-green-400">

Normal

</td>

</tr>

<tr>

<td>B</td>

<td>32</td>

<td>28 sec</td>

<td className="text-red-400">

Heavy

</td>

</tr>

<tr>

<td>C</td>

<td>20</td>

<td>16 sec</td>

<td className="text-yellow-400">

Medium

</td>

</tr>

<tr>

<td>D</td>

<td>12</td>

<td>8 sec</td>

<td className="text-green-400">

Normal

</td>

</tr>

</tbody>

</table>

</div>

</div>

);

}
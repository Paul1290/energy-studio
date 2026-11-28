import React from "react";
import type { SensorHass, SensorDisplay } from "./SensorDetails";
import { readTemperature, temperatureColor } from "./studio-model";

interface Props {entityId:string; label:string; display?:SensorDisplay; hass?:SensorHass; onOpen?:()=>void; insideTank?:boolean}
export function SensorMark({entityId,label,display="value",hass,onOpen,insideTank=false}:Props){
  const [values,setValues]=React.useState<number[]>([]);
  React.useEffect(()=>{
    const callApi=hass?.callApi;
    if(display!=="chart"||!entityId||!callApi)return;
    let cancelled=false;
    const run=async()=>{
      try{
        const end=new Date(),start=new Date(end.getTime()-6*3600000);
        const path="history/period/"+encodeURIComponent(start.toISOString())+"?filter_entity_id="+encodeURIComponent(entityId)+"&end_time="+encodeURIComponent(end.toISOString())+"&minimal_response&no_attributes";
        const data=await callApi<{state:string}[][]>("GET",path);
        const nums=(data?.[0]||[]).map(d=>Number(d.state)).filter(Number.isFinite);
        if(!cancelled)setValues(nums.filter((_,i)=>i%Math.max(1,Math.floor(nums.length/30))===0).slice(-32));
      }catch{if(!cancelled)setValues([]);}
    };
    void run();return()=>{cancelled=true;};
  },[display,entityId,hass?.callApi]);
  if(display==="hidden")return null;
  const state=hass?.states?.[entityId];
  const text=state&&!["unknown","unavailable"].includes(state.state)
    ? state.state+(state.attributes?.unit_of_measurement||"")
    : "–";
  const value=readTemperature(hass?.states,entityId);
  const color=value===null?"#9fb5c7":temperatureColor(value);
  const title=label||state?.attributes?.friendly_name||entityId;
  if(display==="dot")return <g className="es-sensor-hit" onClick={e=>{e.stopPropagation();onOpen?.();}} role={onOpen?"button":undefined} aria-label={title}>
    <circle r={insideTank?7:11} fill="#192d3e" fillOpacity=".76" stroke="#b8d5e9" strokeOpacity=".53"/>
    <circle r={insideTank?3:5} fill={color}/></g>;
  if(display==="chart"){
    const min=values.length?Math.min(...values):0,max=values.length?Math.max(...values):1;
    const pts=values.map((v,i)=>`${-39+(values.length===1?0:i/(values.length-1))*78},${-1-((v-min)/(max-min||1))*20}`).join(" ");
    return <g className="es-sensor-hit" onClick={e=>{e.stopPropagation();onOpen?.();}} role={onOpen?"button":undefined} aria-label={title}>
      <rect x="-48" y="-25" width="96" height="48" rx="11" fill="#192d3e" fillOpacity=".78" stroke="#b8d5e9" strokeOpacity=".4"/>
      <path d="M-39 2H39" stroke="#517083" strokeDasharray="2 3"/>
      {pts&&<polyline points={pts} fill="none" stroke="#8acbe8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>}
      <text x="0" y="16" textAnchor="middle" fill="#f1f7fc" fontSize="10" fontWeight="600">{text}</text>
    </g>;
  }
  if(insideTank)return <g className="es-sensor-hit" onClick={e=>{e.stopPropagation();onOpen?.();}} role={onOpen?"button":undefined} aria-label={title}>
    <rect x="-28" y="-13" width="56" height="22" rx="8" fill="#1e303f" fillOpacity=".66" stroke="#e1ecf5" strokeOpacity=".22"/>
    <text x="0" y="2" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="650">{text}</text>
  </g>;
  return <g className="es-sensor-hit" onClick={e=>{e.stopPropagation();onOpen?.();}} role={onOpen?"button":undefined} aria-label={title}>
    <rect x="-43" y="-19" width="86" height="38" rx="11" fill="#17283c" fillOpacity=".76" stroke="#c7daed" strokeOpacity=".42"/>
    <path d="M-32 -16H32" stroke="#fff" strokeWidth="1.5" strokeOpacity=".18"/>
    <circle cx="-31" cy="-2" r="3" fill={color}/>
    <text x="5" y="-1" fontSize="13" textAnchor="middle" fill="#edf6ff" fontWeight="650">{text}</text>
    <text x="0" y="12" fontSize="8.5" textAnchor="middle" fill="#a0bdd3">{title.length>14?title.slice(0,13)+"…":title}</text>
  </g>;
}

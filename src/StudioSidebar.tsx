import React from "react";
import { BatteryCharging, ChevronLeft, Home, LayoutGrid, Sun, Thermometer, Zap } from "lucide-react";
import type { StudioPlant } from "./studio-model";

interface Props {
  plant:StudioPlant;
  states?:Record<string,{state:string;attributes?:{unit_of_measurement?:string}}>;
  onSelect:(id:string)=>void;
  onClose:()=>void;
}
const fmt=(states:Props["states"],id:string)=>{
  const o=states?.[id];
  return o&&!["unknown","unavailable"].includes(o.state)?o.state+(o.attributes?.unit_of_measurement?" "+o.attributes.unit_of_measurement:""):"—";
};
const iconFor=(kind:string)=>{
  if(kind==="wohnhaus")return Home;
  if(["pv_anlage","wechselrichter"].includes(kind))return Sun;
  if(["batteriespeicher"].includes(kind))return BatteryCharging;
  if(["schichtspeicher","warmwasserspeicher"].includes(kind))return Thermometer;
  return Zap;
};
export function StudioSidebar({plant,states,onSelect,onClose}:Props){
  const main=plant.devices.filter(d=>["wohnhaus","pv_anlage","stromnetz","batteriespeicher","schichtspeicher","warmwasserspeicher","waermepumpe","wallbox","pelletheizung","holzvergaser"].includes(d.type));
  const houses=plant.devices.filter(d=>d.type==="wohnhaus");
  return <aside className="es-flow-sidebar">
    <div className="es-flow-sidebar-head"><span><LayoutGrid size={15}/> Anlage</span><button type="button" onClick={onClose} aria-label="Seitenleiste schließen"><ChevronLeft size={17}/></button></div>
    <p className="es-flow-sidebar-subtitle">Systeme & Livewerte</p>
    {main.length===0&&<div className="es-flow-sidebar-empty">Füge im Editor ein Haus oder ein Energiegerät hinzu. Hier erscheinen deine Systeme.</div>}
    <div className="es-flow-sidebar-list">
      {main.map(d=>{
        const Icon=iconFor(d.type);
        const first=d.temperatures.find(t=>t.entityId);
        return <button key={d.id} type="button" onClick={()=>onSelect(d.id)} className="es-flow-sidebar-item">
          <span className="es-flow-sidebar-icon"><Icon size={16}/></span>
          <span className="es-flow-sidebar-item-title">{d.name}<small>{d.type==="wohnhaus"?"Gebäude":d.type.replaceAll("_"," ")}</small></span>
          <strong>{d.entityId?fmt(states,d.entityId):first?fmt(states,first.entityId):"›"}</strong>
        </button>;
      })}
    </div>
    {houses.some(h=>(h.houseAddons||[]).length>0)&&<div className="es-flow-sidebar-block">
      <h4>Dach & Gebäude</h4>
      {houses.flatMap(h=>(h.houseAddons||[]).filter(a=>a.enabled!==false).map(a=><button type="button" className="es-flow-sidebar-addon" key={a.id} onClick={()=>onSelect(h.id)}>
        <span>{a.kind==="pv"?"☀":a.kind==="wallbox"?"ϟ":a.kind==="klima"?"❄":"◉"} {a.label}</span><b>{a.entityId?fmt(states,a.entityId):"›"}</b>
      </button>))}
    </div>}
    <div className="es-flow-sidebar-bottom">ENERGY STUDIO · LIVE</div>
  </aside>;
}

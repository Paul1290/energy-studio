import React from "react";
import { BatteryCharging, ChevronLeft, Clock3, Home, LayoutGrid, Sun, Thermometer, Zap } from "lucide-react";
import type { StudioPlant, StudioDevice, SidebarWidget } from "./studio-model";
import type { SensorFocus } from "./SensorDetails";

interface Props {
  plant:StudioPlant;
  states?:Record<string,{state:string;attributes?:{unit_of_measurement?:string}}>;
  onSelect:(id:string)=>void;
  onSensor:(sensor:SensorFocus)=>void;
  onClose:()=>void;
}
const fmt=(states:Props["states"],id:string)=>{
  const o=states?.[id];
  return o&&!["unknown","unavailable"].includes(o.state)?
    o.state+(o.attributes?.unit_of_measurement?" "+o.attributes.unit_of_measurement:""):"—";
};
const iconFor=(kind:string)=>{
  if(kind==="wohnhaus")return Home;
  if(["pv_anlage","wechselrichter"].includes(kind))return Sun;
  if(kind==="batteriespeicher")return BatteryCharging;
  if(["schichtspeicher","warmwasserspeicher"].includes(kind))return Thermometer;
  return Zap;
};
const tracked=["wohnhaus","pv_anlage","stromnetz","batteriespeicher","schichtspeicher","warmwasserspeicher","waermepumpe","wallbox","pelletheizung","holzvergaser"];
function DeviceWidget({d,title,states,onSelect}:{d:StudioDevice;title?:string;states:Props["states"];onSelect:Props["onSelect"]}){
  const Icon=iconFor(d.type),first=d.temperatures.find(t=>t.entityId);
  return <button type="button" onClick={()=>onSelect(d.id)} className="es-flow-sidebar-item">
    <span className="es-flow-sidebar-icon"><Icon size={16}/></span>
    <span className="es-flow-sidebar-item-title">{title||d.name}<small>{d.type==="wohnhaus"?"Gebäude":d.type.replaceAll("_"," ")}</small></span>
    <strong>{d.entityId?fmt(states,d.entityId):first?fmt(states,first.entityId):"›"}</strong>
  </button>;
}
function SidebarBlock({w,plant,states,onSelect,onSensor,time}:{w:SidebarWidget;plant:StudioPlant;states:Props["states"];onSelect:Props["onSelect"];onSensor:Props["onSensor"];time:string}){
  if(w.enabled===false)return null;
  const d=plant.devices.find(d=>d.id===w.deviceId);
  if(w.kind==="device"&&d)return <DeviceWidget d={d} title={w.title||d.name} states={states} onSelect={onSelect}/>;
  if(w.kind==="clock")return <div className="es-flow-sidebar-time"><Clock3 size={15}/><span>{w.title||"Uhrzeit"}</span><strong>{time}</strong></div>;
  if(w.kind==="text")return <div className="es-flow-sidebar-text"><strong>{w.title}</strong><p>{w.text||"Notiz"}</p></div>;
  if(w.kind==="sensor")return <button type="button" className="es-flow-sidebar-item" onClick={()=>w.entityId&&onSensor({entityId:w.entityId,label:w.title})}>
    <span className="es-flow-sidebar-icon"><Zap size={16}/></span>
    <span className="es-flow-sidebar-item-title">{w.title||w.entityId||"Sensor"}<small>{w.entityId||"Keine Entität"}</small></span>
    <strong>{fmt(states,w.entityId||"")}</strong>
  </button>;
  return <div className="es-flow-sidebar-empty">{w.title}: Bitte Objekt auswählen.</div>;
}
export function StudioSidebar({plant,states,onSelect,onSensor,onClose}:Props){
  const [time,setTime]=React.useState(()=>new Date().toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"}));
  React.useEffect(()=>{
    const timer=window.setInterval(()=>setTime(new Date().toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})),30000);
    return ()=>window.clearInterval(timer);
  },[]);
  const config=plant.sidebar;
  const main=plant.devices.filter(d=>tracked.includes(d.type));
  const houses=plant.devices.filter(d=>d.type==="wohnhaus");
  const auto=config?.showAuto!==false;
  return <aside className="es-flow-sidebar" style={{width:config?.width||205}}>
    <div className="es-flow-sidebar-head"><span><LayoutGrid size={15}/> Anlage</span><button type="button" onClick={onClose} aria-label="Seitenleiste schließen"><ChevronLeft size={17}/></button></div>
    <p className="es-flow-sidebar-subtitle">Systeme & Livewerte</p>
    {auto&&main.length===0&&(!config?.widgets?.length)&&<div className="es-flow-sidebar-empty">Füge links im Editor ein Haus oder ein Energiegerät hinzu.</div>}
    <div className="es-flow-sidebar-list">
      {auto&&main.map(d=><DeviceWidget d={d} key={d.id} states={states} onSelect={onSelect}/>)}
      {(config?.widgets||[]).map(w=><SidebarBlock key={w.id} w={w} plant={plant} states={states} onSelect={onSelect} onSensor={onSensor} time={time}/>)}
    </div>
    {auto&&houses.some(h=>(h.houseAddons||[]).some(a=>a.enabled!==false&&a.kind!=="pv"))&&<div className="es-flow-sidebar-block">
      <h4>Gebäude</h4>
      {houses.flatMap(h=>(h.houseAddons||[]).filter(a=>a.enabled!==false&&a.kind!=="pv").map(a=><button type="button" className="es-flow-sidebar-addon" key={a.id} onClick={()=>a.entityId?onSensor({entityId:a.entityId,label:a.label}):onSelect(h.id)}>
        <span>{a.kind==="wallbox"?"ϟ":a.kind==="klima"?"❄":a.kind==="grid"?"⌁":"◉"} {a.label}</span>
        <b>{a.entityId?fmt(states,a.entityId):"›"}</b>
      </button>))}
    </div>}
    <div className="es-flow-sidebar-bottom">ENERGY STUDIO · LIVE</div>
  </aside>;
}

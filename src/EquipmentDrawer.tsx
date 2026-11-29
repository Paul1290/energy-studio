import React from "react";
import { X, Thermometer, GitBranch } from "lucide-react";
import type { StudioPlant, StudioDevice } from "./studio-model";
import { readTemperature, temperatureColor } from "./studio-model";
import type { SensorFocus, SensorHass } from "./SensorDetails";
import { formatReading } from "./SensorDetails";
import { EquipmentArt } from "./EquipmentArt";

interface Props {
  plant:StudioPlant;
  device:StudioDevice;
  hass?:SensorHass;
  onClose:()=>void;
  onSensor:(sensor:SensorFocus)=>void;
}
export function EquipmentDrawer({plant,device,hass,onClose,onSensor}:Props) {
  const tank=["schichtspeicher","warmwasserspeicher"].includes(device.type);
  const links=plant.lines.filter(line=>line.fromId===device.id||line.toId===device.id);
  const colored=[...device.temperatures].filter(p=>readTemperature(hass?.states,p.entityId)!==null).sort((a,b)=>a.height-b.height);
  return <section className="es-object-sheet">
    <header className="es-object-head">
      <div><small>ANLAGENDETAILS</small><h2>{device.name}</h2><span>{device.type.replaceAll("_"," ")}</span></div>
      <button type="button" onClick={onClose} aria-label="Schließen"><X size={20}/></button>
    </header>
    <div className="es-object-scroll">
      <div className="es-object-preview">
        {tank?
        <svg viewBox="0 0 170 230" role="img" aria-label="Temperaturspeicher">
          <defs><linearGradient id="es-object-temp" x1="0" x2="0" y1="0" y2="1">
            {colored.length===0?
            <><stop offset="0" stopColor="#566b7a"/><stop offset="1" stopColor="#30485d"/></>:
            colored.map(p=><stop key={p.id} offset={p.height+"%"} stopColor={temperatureColor(readTemperature(hass?.states,p.entityId)!)} />)}
          </linearGradient></defs>
          <rect x="44" y="16" width="82" height="196" rx="26" fill="#758b9a" stroke="#b3c2cd" strokeWidth="2"/>
          <rect x="51" y="20" width="68" height="184" rx="21" fill="url(#es-object-temp)"/>
          <ellipse cx="85" cy="17" rx="41" ry="12" fill="#a2b3be"/>
          <ellipse cx="85" cy="213" rx="41" ry="12" fill="#4a6376"/>
        </svg>:
        <svg viewBox="0 0 140 130" role="img" aria-label={device.name}><EquipmentArt device={{...device,width:140,height:130}}/></svg>}
      </div>
      {device.type==="wohnhaus"&&<><h3><GitBranch size={16}/> Gebäudeausstattung ({(device.houseAddons||[]).length})</h3>
        {(device.houseAddons||[]).filter(a=>a.enabled!==false).length===0&&<p className="es-object-note">Noch keine PV-Felder oder Geräte platziert.</p>}
        {(device.houseAddons||[]).filter(a=>a.enabled!==false).map(a=>a.entityId?<button key={a.id} type="button" className="es-object-stat es-object-open" onClick={()=>onSensor({entityId:a.entityId!,label:device.name+" · "+a.label})}><span>{a.label}</span><strong>{formatReading(hass,a.entityId)}</strong><span>›</span></button>:<div key={a.id} className="es-object-stat"><span>{a.label}</span><strong>{a.kind==="pv"?((a.cols||4)*(a.rows||2))+" Module":"–"}</strong></div>)}
      </>}
      {(tank||device.type==="wassertank")&&device.volumeLiters!==undefined&&<div className="es-object-stat"><span>{device.type==="wassertank"?"Tankvolumen":"Speichervolumen"}</span><strong>{device.volumeLiters.toLocaleString("de-DE")} L</strong></div>}
      {device.entityId&&<button type="button" className="es-object-stat es-object-open" onClick={()=>onSensor({entityId:device.entityId!,label:device.name})}>
        <span>Messwert</span><strong>{formatReading(hass,device.entityId)}</strong><span>›</span>
      </button>}
      {device.temperatures.length>0&&<>
        <h3><Thermometer size={16}/> Temperaturen</h3>
        {device.temperatures.map(t=><button type="button" key={t.id} className="es-object-stat es-object-open" onClick={()=>onSensor({entityId:t.entityId,label:device.name+" · "+t.label})}>
          <span>{t.label}</span><strong>{formatReading(hass,t.entityId)}</strong><span>›</span>
        </button>)}
      </>}
      <h3><GitBranch size={16}/> Verbindungen ({links.length})</h3>
      {links.length===0&&<p className="es-object-note">Noch keine Verbindungen</p>}
      {links.map(line=>{
        const opposite=plant.devices.find(d=>d.id===(line.fromId===device.id?line.toId:line.fromId));
        return <div key={line.id} className="es-object-stat">
          <span>{line.medium==="electric"?"Strom":line.role==="return"?"Rücklauf":"Vorlauf"}</span><strong>{opposite?.name||"Verbindung"}</strong>
        </div>;
      })}
      <p className="es-object-note">Messwerte stammen ausschließlich aus Home Assistant. Die Ansicht steuert keine Geräte.</p>
    </div>
  </section>;
}

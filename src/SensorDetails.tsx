import React from "react";
import { Activity, Clock3, Gauge, TrendingUp, X } from "lucide-react";

export type SensorDisplay = "value" | "dot" | "chart" | "hidden";
export const SENSOR_DISPLAYS:Record<SensorDisplay,string> = {
  value:"Messwert (Glas)",dot:"Statuspunkt",chart:"Mini-Diagramm",hidden:"Nur Details"
};
export interface HistoryState {state:string;last_changed?:string;last_updated?:string}
export interface SensorHass {
  states:Record<string,{state:string;last_changed?:string;last_updated?:string;attributes?:{unit_of_measurement?:string;friendly_name?:string;device_class?:string}}>;
  callApi?:<T=unknown>(method:string,path:string)=>Promise<T>;
}
export type SensorFocus={entityId:string;label:string;display?:SensorDisplay};
export const formatReading=(hass:SensorHass|undefined,id:string):string=>{
  const s=hass?.states?.[id];
  return !s||["unavailable","unknown"].includes(s.state)?"–":s.state+(s.attributes?.unit_of_measurement?" "+s.attributes.unit_of_measurement:"");
};
function Chart({data,unit}:{data:HistoryState[];unit:string}){
  const values=data.map(d=>({t:Date.parse(d.last_changed||d.last_updated||""),v:Number(d.state)}))
    .filter(p=>Number.isFinite(p.t)&&Number.isFinite(p.v));
  if(values.length<2)return <p className="es-sensor-note">Für diesen Zeitraum sind noch nicht genügend numerische Messpunkte vorhanden.</p>;
  let min=Math.min(...values.map(v=>v.v)),max=Math.max(...values.map(v=>v.v));
  if(min===max){min-=1;max+=1;}
  const start=values[0].t,end=values[values.length-1].t;
  const x=(t:number)=>34+(t-start)/Math.max(1,end-start)*462;
  const y=(v:number)=>162-(v-min)/(max-min)*139;
  const pts=values.map(v=>`${x(v.t)},${y(v.v)}`).join(" ");
  return <div className="es-history-chart">
    <svg viewBox="0 0 530 204" role="img" aria-label="Messwertverlauf">
      <defs><linearGradient id="es-history-fill" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#79bbdd" stopOpacity=".25"/><stop offset="1" stopColor="#79bbdd" stopOpacity="0"/></linearGradient></defs>
      {[0,1,2,3].map(i=><g key={i}>
        <line x1="34" y1={23+i*46.3} x2="496" y2={23+i*46.3} stroke="#3b5166" strokeDasharray="3 5"/>
        <text x="29" y={27+i*46.3} fill="#98acbe" fontSize="10" textAnchor="end">{(max-(max-min)*i/3).toFixed(1)}</text>
      </g>)}
      <polygon points={`34,162 ${pts} 496,162`} fill="url(#es-history-fill)"/>
      <polyline points={pts} fill="none" stroke="#88d1f4" strokeWidth="2.7" strokeLinejoin="round" strokeLinecap="round"/>
      <text x="34" y="188" fontSize="10" fill="#9db3c7">{new Date(start).toLocaleString("de-DE",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}</text>
      <text x="496" y="188" fontSize="10" fill="#9db3c7" textAnchor="end">{new Date(end).toLocaleString("de-DE",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}</text>
      <text x="265" y="203" fontSize="10" fill="#9db3c7" textAnchor="middle">{unit}</text>
    </svg>
  </div>;
}
export function SensorDetails({sensor,hass,onClose}:{sensor:SensorFocus;hass?:SensorHass;onClose:()=>void}){
  const [hours,setHours]=React.useState(24);
  const [history,setHistory]=React.useState<HistoryState[]>([]);
  const [loading,setLoading]=React.useState(false);
  const [error,setError]=React.useState("");
  const item=hass?.states?.[sensor.entityId];
  const unit=item?.attributes?.unit_of_measurement||"";
  React.useEffect(()=>{
    let cancelled=false;
    const run=async()=>{
      setHistory([]);setError("");
      if(!sensor.entityId){setError("Noch keine Home-Assistant-Entität zugeordnet.");return;}
      if(!hass?.callApi){setError("Verlaufsdaten sind über diese HA-Verbindung nicht abrufbar.");return;}
      setLoading(true);
      try{
        const end=new Date(),start=new Date(end.getTime()-hours*3600000);
        const path="history/period/"+encodeURIComponent(start.toISOString())+
          "?filter_entity_id="+encodeURIComponent(sensor.entityId)+"&end_time="+encodeURIComponent(end.toISOString())+
          "&minimal_response&no_attributes";
        const result=await hass.callApi<HistoryState[][]>("GET",path);
        if(!cancelled)setHistory(Array.isArray(result?.[0])?result[0]:[]);
      }catch(e){if(!cancelled)setError("Historie konnte nicht geladen werden: "+(e instanceof Error?e.message:"HA Recorder prüfen"));}
      finally{if(!cancelled)setLoading(false);}
    };
    void run();
    return ()=>{cancelled=true;};
  },[sensor.entityId,hours,hass?.callApi]);
  return <div className="es-sensor-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)onClose();}}>
    <section className="es-sensor-panel" role="dialog" aria-modal="true" aria-label={"Sensor: "+sensor.label}>
      <div className="es-sensor-title"><div><small>SENSOR DETAILS</small><h3>{sensor.label||item?.attributes?.friendly_name||sensor.entityId||"Sensor"}</h3></div><button type="button" onClick={onClose} aria-label="Schließen"><X size={19}/></button></div>
      <div className="es-sensor-primary"><div><span>Aktueller Wert</span><strong>{formatReading(hass,sensor.entityId)}</strong></div><Gauge size={33}/></div>
      <div className="es-sensor-meta"><span><Activity size={14}/> {item?.attributes?.friendly_name||sensor.entityId||"Keine Entität"}</span><span><Clock3 size={14}/> {item?.last_changed?new Date(item.last_changed).toLocaleString("de-DE"):"–"}</span></div>
      <div className="es-sensor-subtitle"><strong><TrendingUp size={17}/> Verlauf</strong><div>{[6,24,168].map(h=><button type="button" key={h} className={hours===h?"active":""} onClick={()=>setHours(h)}>{h===168?"7 Tage":h+" h"}</button>)}</div></div>
      {loading?<p className="es-sensor-note">Verlauf wird geladen …</p>:error?<p className="es-sensor-note">{error}</p>:<Chart data={history} unit={unit}/>}
      <p className="es-sensor-foot">Messwerte und Historie stammen aus Home Assistant. Die Verfügbarkeit hängt vom Recorder und der Aufzeichnung dieser Entität ab.</p>
    </section>
  </div>;
}

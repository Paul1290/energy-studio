import React from "react";
import { Activity, ArrowUpRight, BatteryCharging, Droplets, Flame, Gauge, House, LayoutGrid, Zap } from "lucide-react";
import { formatReading, type HistoryState, type SensorFocus, type SensorHass } from "./SensorDetails";
import type { BottomTile, StudioPlant } from "./studio-model";

interface Props {
  plant:StudioPlant;
  hass?:SensorHass;
  onSensor:(sensor:SensorFocus)=>void;
}
const categoryLabels:Record<string,string>={energie:"Energie",heizung:"Heizung",wasser:"Wasser",gebaeude:"Gebäude",sonstiges:"Info"};
const categoryIcon=(c:string|undefined)=>{
  if(c==="energie")return Zap;
  if(c==="heizung")return Flame;
  if(c==="wasser")return Droplets;
  if(c==="gebaeude")return House;
  return LayoutGrid;
};
function safePath(path:string|undefined):string|null{
  // Restrict navigation to relative Home Assistant routes.
  return path&&path.startsWith("/")&&!path.startsWith("//")&&!path.includes("\\")&&!/\s/.test(path)?path:null;
}
function Sparkline({tile,hass}:{tile:BottomTile;hass?:SensorHass}){
  const [values,setValues]=React.useState<number[]>([]);
  const [status,setStatus]=React.useState<"loading"|"ready"|"empty">("loading");
  const historyApi=hass?.callApi;
  React.useEffect(()=>{
    let active=true;
    const entity=tile.entityId;
    if(!historyApi||!entity){setValues([]);setStatus("empty");return;}
    setStatus("loading");
    const start=new Date(Date.now()-(tile.hours||24)*3600_000).toISOString();
    const url="history/period/"+encodeURIComponent(start)+"?filter_entity_id="+encodeURIComponent(entity)+"&minimal_response&no_attributes";
    historyApi<HistoryState[][]>("GET",url).then(rows=>{
      if(!active)return;
      const raw=(rows[0]||[]).map(r=>Number(r.state)).filter(Number.isFinite);
      // Limit total path vertices; HA recorder can have thousands of samples.
      const stride=Math.max(1,Math.ceil(raw.length/90));
      setValues(raw.filter((_,i)=>i%stride===0||i===raw.length-1).slice(0,100));
      setStatus(raw.length>1?"ready":"empty");
    }).catch(()=>{if(active){setStatus("empty");setValues([]);}});
    return ()=>{active=false;};
  },[tile.entityId,tile.hours,historyApi]);
  if(status!=="ready"||values.length<2)return <div className="es-tile-chart-placeholder">{status==="loading"?"Lade Verlauf …":"Keine Verlaufsdaten"}</div>;
  let min=Math.min(...values),max=Math.max(...values);
  if(min===max){min-=1;max+=1;}
  const points=values.map((v,i)=>[4+(i/(values.length-1))*232,54-(v-min)/(max-min)*45]);
  const path=points.map(([x,y])=>x.toFixed(1)+","+y.toFixed(1)).join(" ");
  return <svg className="es-tile-sparkline" viewBox="0 0 240 60" role="img" aria-label="Messwertverlauf">
    <path d="M4 54H236M4 31H236" stroke="#69899b" strokeOpacity=".16" strokeDasharray="3 5"/>
    <polyline points={path} fill="none" stroke="#83ddcc" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx={points[points.length-1][0]} cy={points[points.length-1][1]} r="3.2" fill="#b5fbe3"/>
  </svg>;
}
function SingleTile({tile,hass,onSensor}:{tile:BottomTile;hass?:SensorHass;onSensor:Props["onSensor"]}){
  const Icon=tile.kind==="chart"?Activity:tile.kind==="link"?ArrowUpRight:tile.kind==="sensor"?Gauge:tile.category==="energie"?BatteryCharging:categoryIcon(tile.category);
  const reading=tile.entityId?formatReading(hass,tile.entityId):"–";
  const displayed=reading==="–"?"–":tile.unit?reading.replace(/\s*[^\s\d.,%+-]+$/,"")+" "+tile.unit:reading;
  const path=tile.kind==="link"?safePath(tile.path):null;
  const clickable=(tile.kind==="sensor"||tile.kind==="chart")&&!!tile.entityId;
  const classes="es-glass-tile es-glass-tile-"+(tile.size||"small")+" es-glass-tile-"+tile.kind;
  const content=<>
    <div className="es-glass-tile-top"><span className="es-glass-tile-icon"><Icon size={18}/></span><span className="es-glass-tile-category">{categoryLabels[tile.category||"sonstiges"]}</span>
      {tile.kind==="link"&&<ArrowUpRight size={17} className="es-glass-tile-link-icon"/>}</div>
    <strong className="es-glass-tile-heading">{tile.title}</strong>
    {(tile.kind==="sensor"||tile.kind==="chart")&&<div className="es-glass-tile-reading">{displayed}</div>}
    {tile.kind==="chart"&&<><Sparkline tile={tile} hass={hass}/><div className="es-glass-tile-foot">Letzte {tile.hours===168?"7 Tage":(tile.hours||24)+" Stunden"}</div></>}
    {tile.kind==="group"&&<div className="es-glass-tile-group">{(tile.entityIds||[]).filter(Boolean).map(id=><div key={id}><span>{hass?.states?.[id]?.attributes?.friendly_name||id.split(".").pop()?.replaceAll("_"," ")||id}</span><b>{formatReading(hass,id)}</b></div>)}
      {!tile.entityIds?.some(Boolean)&&<small>Sensoren im Editor auswählen</small>}</div>}
    {tile.kind==="text"&&<p className="es-glass-tile-description">{tile.text||"Freier Infotext"}</p>}
    {tile.kind==="link"&&<p className="es-glass-tile-description">{tile.text||"Dashboard öffnen"}</p>}
  </>;
  const style={"--es-tile-accent":tile.color||"#89cabc"} as React.CSSProperties;
  if(path)return <a className={classes+" es-glass-tile-action"} href={path} style={style}>{content}</a>;
  if(clickable)return <button type="button" className={classes+" es-glass-tile-action"} style={style}
    onClick={()=>onSensor({entityId:tile.entityId!,label:tile.title,display:tile.kind==="chart"?"chart":"value"})}>{content}</button>;
  return <div className={classes} style={style}>{content}</div>;
}
export function BottomGlassPanel({plant,hass,onSensor}:Props){
  const panel=plant.bottomPanel;
  const tiles=(panel?.tiles||[]).filter(t=>t.enabled!==false);
  if(!tiles.length)return null;
  return <section className="es-bottom-panel" aria-label={panel?.heading||"Zusatzinformationen"}>
    {panel?.showHeading!==false&&<div className="es-bottom-panel-head"><span>{panel?.heading||"Auf einen Blick"}</span><span>{tiles.length} Kacheln</span></div>}
    <div className="es-bottom-tile-grid">{tiles.map(tile=><SingleTile key={tile.id} tile={tile} hass={hass} onSensor={onSensor}/>)}</div>
  </section>;
}

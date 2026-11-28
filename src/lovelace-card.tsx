import React from "react";
import { createRoot, type Root } from "react-dom/client";
import { BatteryCharging, Flame, Sun, Zap } from "lucide-react";
import { DEMO, TEMPLATES, validate, type Device, type Plant } from "./model";
import { PlantEditor } from "./PlantEditor";
import editorStyles from "./plant-editor.css?inline";
import styles from "./card.css?inline";

type View = "overview" | "heat" | "electric";
interface CardConfig {
  type: string;
  title?: string;
  view?: View;
  entity_bindings?: Record<string,string>;
  plant?: Plant;
}
interface HassState { state: string; attributes?: { unit_of_measurement?: string; friendly_name?: string } }
interface HassLike { states: Record<string,HassState> }
const views: View[] = ["overview","heat","electric"];
const labels: Record<View,string> = {overview:"Übersicht",heat:"Heizung",electric:"Elektrik"};
function formatEntity(hass:HassLike|undefined, id:string|undefined):string {
  if(!id)return "–";
  const item=hass?.states?.[id];
  if(!item||["unknown","unavailable"].includes(item.state))return "–";
  return item.state + (item.attributes?.unit_of_measurement ? " "+item.attributes.unit_of_measurement:"");
}
function displayDevices(view:View,plant:Plant):Device[]{
  return plant.devices.filter(d=>view==="overview" || (view==="electric"
    ? TEMPLATES.find(t=>t.id===d.type)?.kind==="electric"
    : TEMPLATES.find(t=>t.id===d.type)?.kind==="heat" || TEMPLATES.find(t=>t.id===d.type)?.kind==="hydraulic"));
}
function PlantGraphic({devices,hass,config,plant}:{devices:Device[];hass?:HassLike;config:CardConfig;plant:Plant}){
  const ids=new Set(devices.map(d=>d.id));
  const links=plant.pipes.filter(edge=>ids.has(edge.source)&&ids.has(edge.target));
  const value=(id:string)=>{
    const device=plant.devices.find(d=>d.id===id);
    return formatEntity(hass,device?.bindings?.primary || config.entity_bindings?.[id]);
  };
  return <div className="es-diagram"><svg viewBox="0 0 850 620" role="img" aria-label="Grafische Anlagenübersicht">
    <defs>
      <linearGradient id="es-tank" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#e39561"/><stop offset=".5" stopColor="#c5a16b"/><stop offset="1" stopColor="#4a80ad"/></linearGradient>
      <linearGradient id="es-metal"><stop stopColor="#45586a"/><stop offset=".5" stopColor="#9babb9"/><stop offset="1" stopColor="#425467"/></linearGradient>
    </defs>
    {links.map(edge=>{
      const a=devices.find(n=>n.id===edge.source)!;
      const b=devices.find(n=>n.id===edge.target)!;
      const ax=a.x+58,ay=a.y+56,bx=b.x+58,by=b.y+56;
      const mx=edge.bendX ?? (ax+bx)/2;
      return <path key={edge.id} d={`M ${ax} ${ay} H ${mx} V ${by} H ${bx}`} className={edge.kind==="electric"?"es-line-electric":edge.lineType==="return"?"es-line-return":"es-line-heat"} strokeLinecap="round" strokeLinejoin="round"/>;
    })}
    {devices.map(device=>{
      const template=TEMPLATES.find(t=>t.id===device.type);
      const isTank=device.type==="schichtspeicher";
      return <g key={device.id} transform={`translate(${device.x},${device.y})`}>
        <rect x="0" y="0" width="116" height="114" rx="12" fill="#1e2d3e" stroke="#45596e"/>
        {isTank?<g>
          <rect x="40" y="10" width="36" height="64" fill="url(#es-metal)"/>
          <rect x="46" y="10" width="24" height="64" fill="url(#es-tank)"/>
          <ellipse cx="58" cy="10" rx="18" ry="6" fill="#9cabb8"/>
          <ellipse cx="58" cy="74" rx="18" ry="6" fill="#456481"/>
        </g>:<g>
          <rect x="34" y="15" width="48" height="48" rx="12" fill={template?.kind==="electric"?"#665a38":"#664e44"} opacity=".65"/>
          <text x="58" y="46" fill="#e7c89a" fontSize="27" textAnchor="middle">{device.type==="pv_anlage"?"☀":device.type==="wechselrichter"?"⚡":"♨"}</text>
        </g>}
        <text className="es-node-name" x="58" y="91" textAnchor="middle">{device.name.split(" · ")[0]}</text>
        <text className="es-node-value" x="58" y="106" textAnchor="middle">{value(device.id)}</text>
      </g>;
    })}
  </svg></div>;
}
function CardApp({config,hass}:{config:CardConfig;hass?:HassLike}){
  const [view,setView]=React.useState<View>(config.view||"overview");
  React.useEffect(()=>setView(config.view||"overview"),[config.view]);
  const plant=config.plant||DEMO;
  const devices=displayDevices(view,plant);
  const entity=config.entity_bindings||{};
  const measured=(key:string)=>formatEntity(hass,plant.devices.find(d=>d.id===key)?.bindings?.primary || entity[key]);
  return React.createElement("ha-card", null, <div className="es-wrap">
    <div className="es-head"><div className="es-brand"><Zap size={19}/>{config.title||"ENERGY STUDIO"}</div><div className="es-status"><b>●</b> {hass?"Home Assistant":"Vorschau"}</div></div>
    <div className="es-tabs">{views.map(v=><button type="button" className={"es-tab "+(view===v?"active":"")} onClick={()=>setView(v)} key={v}>{labels[v]}</button>)}</div>
    <div className="es-kpis">
      {[{label:"PV",id:"pv",kind:"electric"},{label:"Zentrale",id:"central",kind:"heat"},{label:"Haus",id:"house",kind:"heat"}].map(v=><div className="es-kpi" key={v.id}><div className="es-kpi-label">{v.label}</div><div className={"es-kpi-value "+v.kind}>{measured(v.id)}</div></div>)}
    </div>
    <PlantGraphic devices={devices} hass={hass} config={config} plant={plant}/>
    <div className="es-mobile">{devices.map(d=><div className="es-mobile-row" key={d.id}><span>{d.name}</span><small>{measured(d.id)}</small></div>)}</div>
    <div className="es-hint">{Object.keys(entity).length===0 && !plant.devices.some(d=>d.bindings?.primary)?"Noch keine Home-Assistant-Sensoren zugeordnet. Öffne den grafischen Karteneditor, um deine Anlage anzupassen.":"Messwerte stammen aus den zugeordneten Home-Assistant-Entitäten. Anlagengrafik ist vorläufig."}</div>
  </div>);
}
class EnergyStudioCard extends HTMLElement {
  private root:Root;
  private config:CardConfig={type:"custom:energy-studio-card",view:"overview"};
  private homeAssistant?:HassLike;
  private container:HTMLDivElement;
  constructor(){
    super();
    const shadow=this.attachShadow({mode:"open"});
    const sheet=document.createElement("style");sheet.textContent=styles;
    shadow.append(sheet);
    this.container=document.createElement("div");shadow.append(this.container);
    this.root=createRoot(this.container);
  }
  setConfig(config:CardConfig){
    if(!config || config.type!=="custom:energy-studio-card")throw new Error("Energy Studio: ungültiger Kartentyp");
    if(config.view && !views.includes(config.view))throw new Error("Energy Studio: unbekannte Ansicht");
    this.config={...config};this.render();
  }
  set hass(value:HassLike){this.homeAssistant=value;this.render();}
  private render(){this.root.render(<CardApp config={this.config} hass={this.homeAssistant}/>);}
  getCardSize(){return 6;}
  getLayoutOptions(){return {grid_columns:12,grid_rows:6,min_grid_columns:4,min_grid_rows:3};}
  static getStubConfig():CardConfig{return {type:"custom:energy-studio-card",title:"Energy Studio",view:"overview"};}
  static getConfigElement(){return document.createElement("energy-studio-card-editor");}
}

function VisualCardEditor({config,hass,onUpdate}:{config:CardConfig;hass?:HassLike;onUpdate:(next:CardConfig)=>void}){
  const [title,setTitle]=React.useState(config.title||"Energy Studio");
  const [view,setView]=React.useState<View>(config.view||"overview");
  const [tip,setTip]=React.useState("");
  const plant=config.plant||DEMO;
  const savePlant=(next:Plant)=>{
    try{
      const validated=validate(next);
      onUpdate({...config,title,view,plant:validated});
      setTip("Anlage übernommen. Jetzt die Home-Assistant-Karte und das Dashboard speichern.");
    }catch(error){setTip(error instanceof Error?error.message:"Ungültige Anlagenkonfiguration");}
  };
  return <div className="es-card-config">
    <strong>Energy Studio – Karteneditor</strong>
    <div className="es-card-fields">
      <label>Titel<input value={title} onChange={e=>setTitle(e.target.value)} onBlur={()=>onUpdate({...config,title,view})}/></label>
      <label>Startansicht<select value={view} onChange={e=>{const v=e.target.value as View;setView(v);onUpdate({...config,title,view:v});}}>
        {views.map(v=><option key={v} value={v}>{labels[v]}</option>)}
      </select></label>
    </div>
    <p className="es-config-help">Die Anlagenstruktur gehört zur Kartenkonfiguration. Wähle Komponenten, verbinde sie und klicke „Übernehmen“. Anschließend das Dashboard speichern. Der Editor verändert keine HA-Automationen.</p>
    <PlantEditor key={plant.version} initial={plant} onSave={savePlant} entityIds={Object.keys(hass?.states||{})}/>
    {tip&&<p className="es-config-feedback">{tip}</p>}
  </div>;
}
class EnergyStudioCardEditor extends HTMLElement {
  private config:CardConfig={type:"custom:energy-studio-card",view:"overview"};
  private homeAssistant?:HassLike;
  private root:Root;
  constructor(){
    super();
    const shadow=this.attachShadow({mode:"open"});
    const sheet=document.createElement("style");sheet.textContent=styles+"\n"+editorStyles;
    shadow.append(sheet);
    const container=document.createElement("div");
    shadow.append(container);
    this.root=createRoot(container);
  }
  setConfig(config:CardConfig){
    this.config={...config};
    this.render();
  }
  set hass(value:HassLike){this.homeAssistant=value;this.render();}
  connectedCallback(){this.render();}
  private update=(next:CardConfig)=>{
    this.config=next;
    this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:next},bubbles:true,composed:true}));
    this.render();
  };
  private render(){
    this.root.render(<VisualCardEditor config={this.config} hass={this.homeAssistant} onUpdate={this.update}/>);
  }
}
declare global {
  interface HTMLElementTagNameMap {
    "energy-studio-card": EnergyStudioCard;
    "energy-studio-card-editor": EnergyStudioCardEditor;
  }
  interface Window { customCards?:Array<{type:string;name:string;description:string;preview?:boolean}> }
}
if(!customElements.get("energy-studio-card"))customElements.define("energy-studio-card",EnergyStudioCard);
if(!customElements.get("energy-studio-card-editor"))customElements.define("energy-studio-card-editor",EnergyStudioCardEditor);
window.customCards=window.customCards||[];
if(!window.customCards.some(card=>card.type==="energy-studio-card"))window.customCards.push({type:"energy-studio-card",name:"Energy Studio",description:"Modulare Energie- und Wärmeübersicht",preview:true});
console.info("ENERGY STUDIO · Lovelace Custom Card v0.2 (prototype)");

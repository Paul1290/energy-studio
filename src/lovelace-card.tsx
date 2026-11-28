import React from "react";
import { createRoot, type Root } from "react-dom/client";
import { BatteryCharging, Flame, Sun, Zap } from "lucide-react";
import { DEMO, TEMPLATES, type Device } from "./model";
import styles from "./card.css?inline";

type View = "overview" | "heat" | "electric";
interface CardConfig {
  type: string;
  title?: string;
  view?: View;
  entity_bindings?: Record<string,string>;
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
function displayDevices(view:View):Device[]{
  return DEMO.devices.filter(d=>view==="overview" || (view==="electric"
    ? TEMPLATES.find(t=>t.id===d.type)?.kind==="electric"
    : TEMPLATES.find(t=>t.id===d.type)?.kind==="heat" || TEMPLATES.find(t=>t.id===d.type)?.kind==="hydraulic"));
}
function PlantGraphic({devices,hass,config}:{devices:Device[];hass?:HassLike;config:CardConfig}){
  const ids=new Set(devices.map(d=>d.id));
  const links=DEMO.pipes.filter(edge=>ids.has(edge.source)&&ids.has(edge.target));
  const value=(id:string)=>formatEntity(hass,config.entity_bindings?.[id]);
  return <div className="es-diagram"><svg viewBox="0 0 850 620" role="img" aria-label="Grafische Anlagenübersicht">
    <defs>
      <linearGradient id="es-tank" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#e39561"/><stop offset=".5" stopColor="#c5a16b"/><stop offset="1" stopColor="#4a80ad"/></linearGradient>
      <linearGradient id="es-metal"><stop stopColor="#45586a"/><stop offset=".5" stopColor="#9babb9"/><stop offset="1" stopColor="#425467"/></linearGradient>
    </defs>
    {links.map(edge=>{
      const a=devices.find(n=>n.id===edge.source)!;
      const b=devices.find(n=>n.id===edge.target)!;
      const ax=a.x+58,ay=a.y+56,bx=b.x+58,by=b.y+56;
      const mx=(ax+bx)/2;
      return <path key={edge.id} d={`M ${ax} ${ay} H ${mx} V ${by} H ${bx}`} className={edge.kind==="electric"?"es-line-electric":"es-line-heat"} strokeLinecap="round" strokeLinejoin="round"/>;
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
  const devices=displayDevices(view);
  const entity=config.entity_bindings||{};
  return <ha-card><div className="es-wrap">
    <div className="es-head"><div className="es-brand"><Zap size={19}/>{config.title||"ENERGY STUDIO"}</div><div className="es-status"><b>●</b> {hass?"Home Assistant":"Vorschau"}</div></div>
    <div className="es-tabs">{views.map(v=><button type="button" className={"es-tab "+(view===v?"active":"")} onClick={()=>setView(v)} key={v}>{labels[v]}</button>)}</div>
    <div className="es-kpis">
      {[{label:"PV",id:"pv",kind:"electric"},{label:"Zentrale",id:"central",kind:"heat"},{label:"Haus",id:"house",kind:"heat"}].map(v=><div className="es-kpi" key={v.id}><div className="es-kpi-label">{v.label}</div><div className={"es-kpi-value "+v.kind}>{formatEntity(hass,entity[v.id])}</div></div>)}
    </div>
    <PlantGraphic devices={devices} hass={hass} config={config}/>
    <div className="es-mobile">{devices.map(d=><div className="es-mobile-row" key={d.id}><span>{d.name}</span><small>{formatEntity(hass,entity[d.id])}</small></div>)}</div>
    <div className="es-hint">{Object.keys(entity).length===0?"Noch keine Home-Assistant-Sensoren zugeordnet. Anlagenstruktur ist eine Demo.":"Messwerte stammen aus den zugeordneten Home-Assistant-Entitäten. Anlagengrafik ist vorläufig."}</div>
  </div></ha-card>;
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
class EnergyStudioCardEditor extends HTMLElement {
  private config:CardConfig={type:"custom:energy-studio-card",view:"overview"};
  private homeAssistant?:HassLike;
  setConfig(config:CardConfig){this.config={...config};this.render();}
  set hass(value:HassLike){this.homeAssistant=value;this.render();}
  connectedCallback(){this.render();}
  private changed(patch:Partial<CardConfig>){
    this.config={...this.config,...patch};
    this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.config},bubbles:true,composed:true}));
  }
  private render(){
    this.replaceChildren();
    const root=document.createElement("div");root.className="es-editor";
    const style=document.createElement("style");style.textContent=styles;this.append(style);
    const heading=document.createElement("strong");heading.textContent="Energy Studio – Kartenkonfiguration";root.append(heading);
    const createField=(title:string,value:string,onChange:(v:string)=>void,isSelect=false)=>{
      const label=document.createElement("label");label.textContent=title;root.append(label);
      const input=isSelect?document.createElement("select"):document.createElement("input");
      if(isSelect) for(const [id,text] of Object.entries(labels)){const opt=document.createElement("option");opt.value=id;opt.textContent=text;input.append(opt);}
      input.value=value;input.addEventListener("change",()=>onChange(input.value));root.append(input);
    };
    createField("Titel",this.config.title||"Energy Studio",title=>this.changed({title}));
    createField("Startansicht",this.config.view||"overview",view=>this.changed({view:view as View}),true);
    const tip=document.createElement("small");tip.textContent="Sensorzuordnung: Optional die Entitäts-IDs für die Anlagenobjekte unten eintragen.";root.append(tip);
    const ids=[["pv","PV-Anlage"],["central","Zentrale"],["house","Haus"],["eduard","Eduard"],["pellet","Pelletheizung"],["holz","Holzvergaser"],["inverter","Wechselrichter"]];
    for(const [id,title] of ids){
      createField("Entität · "+title,this.config.entity_bindings?.[id]||"",entityId=>{
        const next={...(this.config.entity_bindings||{})};
        if(entityId.trim())next[id]=entityId.trim();else delete next[id];
        this.changed({entity_bindings:next});
      });
    }
    const note=document.createElement("small");note.textContent=this.homeAssistant?"Home Assistant verbunden.":"Noch keine HA-Verbindung.";root.append(note);
    this.append(root);
  }
}
declare global {
  interface HTMLElementTagNameMap {
    "energy-studio-card": EnergyStudioCard;
    "energy-studio-card-editor": EnergyStudioCardEditor;
  }
  interface Window { customCards?:Array<{type:string;name:string;description:string;preview?:boolean}> }
  namespace JSX { interface IntrinsicElements { "ha-card": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>,HTMLElement> } }
}
if(!customElements.get("energy-studio-card"))customElements.define("energy-studio-card",EnergyStudioCard);
if(!customElements.get("energy-studio-card-editor"))customElements.define("energy-studio-card-editor",EnergyStudioCardEditor);
window.customCards=window.customCards||[];
if(!window.customCards.some(card=>card.type==="energy-studio-card"))window.customCards.push({type:"energy-studio-card",name:"Energy Studio",description:"Modulare Energie- und Wärmeübersicht",preview:true});
console.info("ENERGY STUDIO · Lovelace Custom Card v0.2 (prototype)");

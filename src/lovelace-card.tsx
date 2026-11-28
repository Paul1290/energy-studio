import React from "react";
import { createRoot, type Root } from "react-dom/client";
import { Pencil, Zap } from "lucide-react";
import { SensorDetails, type SensorFocus, type SensorHass } from "./SensorDetails";
import { StudioDiagram } from "./StudioDiagram";
import { StudioEditor } from "./StudioEditor";
import {
  DEFAULT_PLANT, migrateLegacy, parseStudioPlant, readTemperature,
  type StudioPlant
} from "./studio-model";
import { DEMO, TEMPLATES, validate, type Plant } from "./model";
import styles from "./card.css?inline";
import editorStyles from "./studio-editor.css?inline";

type View = "overview" | "heat" | "electric";
interface CardConfig {
  type: string;
  title?: string;
  view?: View;
  project_id?: string;
  plant?: Plant; // backwards-compatible existing card config
  entity_bindings?: Record<string,string>;
}
interface HassState {state:string; attributes?:{unit_of_measurement?:string;friendly_name?:string}}
interface HassLike {states:Record<string,HassState>;user?:{is_admin?:boolean}}
const VIEWS:View[]=["overview","heat","electric"];
const labels:Record<View,string>={overview:"Übersicht",heat:"Heizung",electric:"Elektrik"};
function storageKey(config:CardConfig){
  return "energy-studio-project-v2:"+(config.project_id||"main");
}
function fromConfig(config:CardConfig):StudioPlant{
  try {
    if(config.plant){
      const imported=validate(config.plant);
      // The unedited seven-item demo is not real user configuration.
      // Keep any deliberately modified / expanded plant intact.
      const legacyDefault =
        imported.devices.length===7 && imported.pipes.length===5 &&
        imported.devices.every(d=>{
          const initial=DEMO.devices.find(item=>item.id===d.id);
          return initial && initial.type===d.type && initial.name===d.name &&
            initial.x===d.x && initial.y===d.y &&
            !d.bindings?.primary;
        });
      return legacyDefault?structuredClone(DEFAULT_PLANT):migrateLegacy(imported);
    }
  }catch{ /* invalid legacy config: show empty canvas */ }
  return structuredClone(DEFAULT_PLANT);
}
function getDraft(config:CardConfig):StudioPlant{
  try {
    const saved=localStorage.getItem(storageKey(config));
    if(saved){
      const parsed=parseStudioPlant(JSON.parse(saved));
      const defaultDemo=parsed.devices.length===7 && parsed.lines.length===5 &&
        parsed.devices.every(d=>{
          const legacy=DEMO.devices.find(item=>item.id===d.id);
          return legacy && legacy.name===d.name && legacy.x===d.x && legacy.y===d.y &&
            !d.entityId && !d.parentId &&
            d.temperatures.every(t=>!t.entityId);
        });
      return defaultDemo ? structuredClone(DEFAULT_PLANT) : parsed;
    }
  }catch(error){console.warn("Energy Studio: gespeicherter Browserentwurf konnte nicht gelesen werden",error);}
  return fromConfig(config);
}
function getValue(hass:HassLike|undefined,id:string):string{
  if(!id)return "–";
  const state=hass?.states?.[id];
  if(!state||["unknown","unavailable"].includes(state.state))return "–";
  return state.state+(state.attributes?.unit_of_measurement?" "+state.attributes.unit_of_measurement:"");
}
function CardApp({config,hass}:{config:CardConfig;hass?:HassLike}){
  const view=config.view||"overview";
  const [focus,setFocus]=React.useState<SensorFocus|null>(null);
  const [plant,setPlant]=React.useState<StudioPlant>(()=>getDraft(config));
  const [edit,setEdit]=React.useState(false);
  const [status,setStatus]=React.useState("");
  const dialog=React.useRef<HTMLDialogElement|null>(null);
  const project=config.project_id||"main";
  React.useEffect(()=>{setPlant(getDraft(config));},[project]);
  React.useEffect(()=>{
    const reload=(event:Event)=>{
      if(event.type==="storage"){
        if((event as StorageEvent).key!==storageKey(config))return;
      }else if((event as CustomEvent<{key:string}>).detail?.key!==storageKey(config))return;
      setPlant(getDraft(config));
    };
    window.addEventListener("storage",reload);
    window.addEventListener("energy-studio-plant-updated",reload);
    return ()=>{window.removeEventListener("storage",reload);window.removeEventListener("energy-studio-plant-updated",reload);};
  },[project]);
  React.useEffect(()=>{
    const d=dialog.current;if(!d)return;
    if(edit&&!d.open)d.showModal();
    if(!edit&&d.open)d.close();
  },[edit]);
  // Page assignments are explicit; no implicit category-based hiding.
  const filtered=plant.devices.filter(device=>!device.views||device.views.includes(view));
  const visibleIds=new Set(filtered.map(d=>d.id));
  const displayPlant:StudioPlant={...plant,devices:filtered,lines:plant.lines.filter(l=>visibleIds.has(l.fromId)&&visibleIds.has(l.toId))};
  const save=(updated:StudioPlant)=>{
    const checked=parseStudioPlant(updated);
    try {
      localStorage.setItem(storageKey(config),JSON.stringify(checked));
      setPlant(checked);
      window.dispatchEvent(new CustomEvent("energy-studio-plant-updated",{detail:{key:storageKey(config)}}));
      setStatus("Lokaler Entwurf gespeichert. JSON als Sicherung exportieren; andere Geräte werden noch nicht synchronisiert.");
    }catch(error){
      console.error("Energy Studio: Browser-Speichern fehlgeschlagen",error);
      setStatus("Speichern im Browser fehlgeschlagen. Anlage vor dem Schließen als JSON exportieren.");
      throw error;
    }
  };
  const canEdit=hass?.user?.is_admin!==false;
  return React.createElement("ha-card",null,<div className="es-wrap">
    <div className="es-head">
      <div className="es-brand"><Zap size={19}/>{config.title||"ENERGY STUDIO"}</div>
      <div className="es-head-right"><div className="es-status"><b>●</b> {hass?"Home Assistant":"Vorschau"}</div>
        {canEdit&&<button type="button" className="es-open-editor" onClick={()=>setEdit(true)}><Pencil size={14}/> Bearbeiten</button>}
      </div>
    </div>
    <div className="es-tabs">{VIEWS.map(v=><button type="button" className={"es-tab "+(view===v?"active":"")} onClick={()=>setView(v)} key={v}>{labels[v]}</button>)}</div>
    {plant.devices.length>0&&<div className="es-kpis">
      {[{label:"PV",id:"pv",kind:"electric"},{label:"Zentrale",id:"central",kind:"heat"},{label:"Haus",id:"house",kind:"heat"}].map(v=><div className="es-kpi" key={v.id}><div className="es-kpi-label">{v.label}</div><div className={"es-kpi-value "+v.kind}>{value(v.id)}</div></div>)}
    </div>}
    {plant.devices.length===0&&<div className="es-empty es-start-empty"><div className="es-empty-symbol">＋</div><strong>Deine Anlage beginnt hier</strong><span>Füge Gebäude, Speicher oder Erzeuger hinzu.</span><button type="button" onClick={()=>setEdit(true)}>Anlage erstellen</button></div>}
    {plant.devices.length>0&&<div className="es-diagram es-studio-diagram"><StudioDiagram plant={displayPlant} states={hass?.states}/></div>}
    {plant.devices.length>0&&<div className="es-mobile">{filtered.map(d=><div className="es-mobile-row" key={d.id}><span>{d.name}</span><small>{value(d.id)}</small></div>)}</div>}
    <div className="es-hint">{status||"Individuelle Komponenten und Leitungen über „Bearbeiten“ anpassen. Änderungen werden aktuell nur in diesem Browser gespeichert."}</div>
    <dialog ref={dialog} className="es-modal-dialog" onClose={()=>setEdit(false)}>
      {edit&&<StudioEditor key={project} plant={plant} states={hass?.states} onSave={save} onClose={()=>setEdit(false)}/>}
    </dialog>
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
    const sheet=document.createElement("style");sheet.textContent=styles+"\n"+editorStyles;
    shadow.append(sheet);
    this.container=document.createElement("div");shadow.append(this.container);
    this.root=createRoot(this.container);
  }
  setConfig(config:CardConfig){
    if(!config||config.type!=="custom:energy-studio-card")throw Error("Energy Studio: ungültiger Kartentyp");
    if(config.view&&!VIEWS.includes(config.view))throw Error("Energy Studio: unbekannte Ansicht");
    this.config={...config};this.render();
  }
  set hass(value:HassLike){this.homeAssistant=value;this.render();}
  private render(){this.root.render(<CardApp config={this.config} hass={this.homeAssistant}/>);}
  getCardSize(){return 6;}
  getLayoutOptions(){return {grid_columns:12,grid_rows:6,min_grid_columns:4,min_grid_rows:3};}
  static getStubConfig():CardConfig{return {type:"custom:energy-studio-card",title:"Energy Studio",view:"overview",project_id:"main"};}
  static getConfigElement(){return document.createElement("energy-studio-card-editor");}
}
class EnergyStudioCardEditor extends HTMLElement {
  private config:CardConfig={type:"custom:energy-studio-card",view:"overview"};
  setConfig(config:CardConfig){this.config={...config};this.render();}
  connectedCallback(){this.render();}
  private update(patch:Partial<CardConfig>){
    this.config={...this.config,...patch};
    this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.config},bubbles:true,composed:true}));
  }
  private render(){
    this.replaceChildren();
    const style=document.createElement("style");style.textContent=styles;
    this.append(style);
    const root=document.createElement("div");root.className="es-editor";
    const title=document.createElement("strong");title.textContent="Energy Studio – Kartenoptionen";
    root.append(title);
    const field=(labelText:string,value:string,values:string[]|undefined,onChange:(v:string)=>void)=>{
      const label=document.createElement("label");label.textContent=labelText;root.append(label);
      const input=values?document.createElement("select"):document.createElement("input");
      if(values)for(const value of values){const option=document.createElement("option");option.value=value;option.textContent=labels[value as View]||value;input.append(option);}
      input.value=value;input.addEventListener("change",()=>onChange(input.value));root.append(input);
    };
    field("Titel",this.config.title||"Energy Studio",undefined,title=>this.update({title}));
    field("Startansicht",this.config.view||"overview",VIEWS,view=>this.update({view:view as View}));
    field("Lokales Anlagenprofil (Browser)",this.config.project_id||"main",undefined,project_id=>this.update({project_id}));
    const tip=document.createElement("small");
    tip.textContent="Der große Anlageneditor öffnet sich direkt über „Bearbeiten“ auf der Karte. Einstellungen werden vorläufig nur in diesem Browser gespeichert, nicht dauerhaft im Home-Assistant-Dashboard.";
    root.append(tip);
    this.append(root);
  }
}
declare global {
  interface HTMLElementTagNameMap {
    "energy-studio-card": EnergyStudioCard;
    "energy-studio-card-editor": EnergyStudioCardEditor;
  }
  interface Window {customCards?:Array<{type:string;name:string;description:string;preview?:boolean}>}
}
if(!customElements.get("energy-studio-card"))customElements.define("energy-studio-card",EnergyStudioCard);
if(!customElements.get("energy-studio-card-editor"))customElements.define("energy-studio-card-editor",EnergyStudioCardEditor);
window.customCards=window.customCards||[];
if(!window.customCards.some(card=>card.type==="energy-studio-card"))window.customCards.push({type:"energy-studio-card",name:"Energy Studio",description:"Modulare Energie- und Wärmeübersicht",preview:true});
console.info("ENERGY STUDIO · Lovelace Card + Anlageneditor v0.5");

import React from "react";
import { createRoot, type Root } from "react-dom/client";
import { Pencil, PanelLeft } from "lucide-react";
import { BottomGlassPanel } from "./BottomGlassPanel";
import { SensorDetails, type SensorFocus, type SensorHass } from "./SensorDetails";
import { StudioDiagram } from "./StudioDiagram";
import { EquipmentDrawer } from "./EquipmentDrawer";
import { StudioSidebar } from "./StudioSidebar";
import { StudioEditor } from "./StudioEditor";
import {
  DEFAULT_PLANT, migrateLegacy, parseStudioPlant,
  type StudioPlant
} from "./studio-model";
import { DEMO, validate, type Plant } from "./model";
import styles from "./card.css?inline";
import editorStyles from "./studio-editor.css?inline";

interface CardConfig {
  type: string;
  title?: string;
  view?: string; // legacy: ignored
  project_id?: string;
  plant?: Plant; // backwards-compatible existing card config
  entity_bindings?: Record<string,string>;
}
interface HassState {state:string; attributes?:{unit_of_measurement?:string;friendly_name?:string}}
interface HassLike {states:Record<string,HassState>;user?:{is_admin?:boolean};callWS?:<T=unknown>(message:Record<string,unknown>)=>Promise<T>}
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
  const [focus,setFocus]=React.useState<SensorFocus|null>(null);
  const [objectId,setObjectId]=React.useState<string|null>(null);
  const drawer=React.useRef<HTMLDialogElement|null>(null);
  const [plant,setPlant]=React.useState<StudioPlant>(()=>getDraft(config));
  const [edit,setEdit]=React.useState(false);
  const [showSidebar,setShowSidebar]=React.useState(true);
  const [status,setStatus]=React.useState("");
  const [backend,setBackend]=React.useState<"loading"|"connected"|"local">("loading");
  const [needsImport,setNeedsImport]=React.useState(false);
  const revision=React.useRef(0);
  const dialog=React.useRef<HTMLDialogElement|null>(null);
  const project=config.project_id||"main";
  React.useEffect(()=>{
    let active=true;
    const fallback=getDraft(config);
    setPlant(fallback);
    setBackend("loading");
    setNeedsImport(false);
    revision.current=0;
    const api=hass?.callWS;
    if(!api){setBackend("local");return;}
    api<{plant:StudioPlant|null;revision:number}>({type:"energy_studio/get_plant",project_id:project})
      .then(reply=>{
        if(!active)return;
        revision.current=reply.revision;
        if(reply.plant)setPlant(parseStudioPlant(reply.plant));
        setNeedsImport(!reply.plant&&fallback.devices.length>0);
        setBackend("connected");
        if(!reply.plant&&fallback.devices.length>0)setStatus("Lokaler Entwurf erkannt. Über Bearbeiten → Speichern in Home Assistant übernehmen.");
        else setStatus("");
      }).catch(()=>{
        if(!active)return;
        setBackend("local");
        setStatus("Home-Assistant-Speicherung nicht aktiv. Änderungen werden nur im Browser gesichert.");
      });
    return ()=>{active=false;};
  },[project,hass?.callWS]);
  React.useEffect(()=>{
    const d=dialog.current;if(!d)return;
    if(edit&&!d.open)d.showModal();
    if(!edit&&d.open)d.close();
  },[edit]);
  React.useEffect(()=>{
    const d=drawer.current;
    if(!d)return;
    if(objectId&&!d.open)d.showModal();
    if(!objectId&&d.open)d.close();
  },[objectId]);
  const displayPlant=plant;
  const save=async(updated:StudioPlant)=>{
    const checked=parseStudioPlant(updated);
    const api=hass?.callWS;
    if(api&&backend==="connected"){
      const result=await api<{revision:number}>({
        type:"energy_studio/save_plant",project_id:project,plant:checked,revision:revision.current
      });
      revision.current=result.revision;
      setPlant(checked);
      setNeedsImport(false);
      try{localStorage.setItem(storageKey(config),JSON.stringify(checked));}catch{ /* HA remains authoritative */ }
      setStatus("In Home Assistant gespeichert · auf anderen Geräten verfügbar.");
      return;
    }
    localStorage.setItem(storageKey(config),JSON.stringify(checked));
    setPlant(checked);
    setStatus("Nur lokal gespeichert. Für Gerätesynchronisation Energy-Studio-Integration in HA installieren.");
  };
  const canEdit=hass?.user?.is_admin!==false;
  return React.createElement("ha-card",null,<div className="es-wrap">
    <div className="es-head es-head-clean">
      <span className="es-card-identity">ENERGY STUDIO</span>
      <div className="es-head-right">
        <span className={"es-storage-state es-storage-"+backend}>{backend==="connected"?"● HA verbunden":backend==="loading"?"● Verbinde …":"● Nur lokal"}</span>
        {plant.devices.length>0&&<button type="button" className="es-flow-sidebar-toggle" onClick={()=>setShowSidebar(v=>!v)} title={showSidebar?"Seitenleiste schließen":"Seitenleiste öffnen"}><PanelLeft size={15}/><span>Übersicht</span></button>}
        {canEdit&&<button type="button" className="es-open-editor" onClick={()=>setEdit(true)}><Pencil size={14}/> Bearbeiten</button>}
      </div>
    </div>
    {plant.devices.length===0&&<div className="es-empty es-start-empty"><div className="es-empty-symbol">＋</div><strong>Deine Anlage beginnt hier</strong><span>Füge Gebäude, Speicher oder Erzeuger hinzu.</span><button type="button" onClick={()=>setEdit(true)}>Anlage erstellen</button></div>}
    {plant.devices.length>0&&<div className="es-flow-layout">
      {showSidebar&&<StudioSidebar plant={plant} states={hass?.states} onSelect={setObjectId} onSensor={setFocus} onClose={()=>setShowSidebar(false)}/>}
      <div className="es-flow-canvas"><div className="es-diagram es-studio-diagram"><StudioDiagram plant={displayPlant} states={hass?.states} hass={hass as SensorHass|undefined} onOpenSensor={setFocus} onOpenDevice={setObjectId}/></div></div>
    </div>}
    <BottomGlassPanel plant={plant} hass={hass as SensorHass|undefined} onSensor={setFocus}/>
    {plant.devices.length>0&&<div className="es-mobile">{plant.devices.map(d=><div className="es-mobile-row" key={d.id}><span>{d.name}</span><small>{d.entityId?getValue(hass,d.entityId):d.temperatures.find(t=>t.entityId)?getValue(hass,d.temperatures.find(t=>t.entityId)!.entityId):"–"}</small></div>)}</div>}
    {status&&<div className="es-hint">{status}</div>}
    <dialog ref={drawer} className="es-object-dialog" onClose={()=>setObjectId(null)} onClick={e=>{if(e.target===e.currentTarget)setObjectId(null);}}>
      {objectId&&plant.devices.find(d=>d.id===objectId)&&<EquipmentDrawer plant={plant} device={plant.devices.find(d=>d.id===objectId)!}
        hass={hass as SensorHass|undefined} onClose={()=>setObjectId(null)} onSensor={sensor=>{setObjectId(null);setFocus(sensor);}}/>}
    </dialog>
    {focus&&<SensorDetails sensor={focus} hass={hass as SensorHass|undefined} onClose={()=>setFocus(null)}/>}
    <dialog ref={dialog} className="es-modal-dialog" onClose={()=>setEdit(false)}>
      {edit&&<StudioEditor key={project} plant={plant} states={hass?.states} forceSave={needsImport} onSave={save} onClose={()=>setEdit(false)}/>}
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
    this.config={...config};this.render();
  }
  set hass(value:HassLike){this.homeAssistant=value;this.render();}
  private render(){this.root.render(<CardApp config={this.config} hass={this.homeAssistant}/>);}
  getCardSize(){return 6;}
  getLayoutOptions(){return {grid_columns:12,grid_rows:6,min_grid_columns:4,min_grid_rows:3};}
  static getStubConfig():CardConfig{return {type:"custom:energy-studio-card",title:"Energy Studio",project_id:"anlage_"+Math.random().toString(36).slice(2,10)};}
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
      if(values)for(const value of values){const option=document.createElement("option");option.value=value;option.textContent=value;input.append(option);}
      input.value=value;input.addEventListener("change",()=>onChange(input.value));root.append(input);
    };
    field("Titel",this.config.title||"Energy Studio",undefined,title=>this.update({title}));
    field("Anlagen-ID (für jede Karte verschieden)",this.config.project_id||"main",undefined,project_id=>this.update({project_id}));
    const tip=document.createElement("small");
    tip.textContent="Der Editor öffnet sich direkt in der Karte. Mit installierter Energy-Studio-HA-Integration werden Änderungen zentral in Home Assistant gespeichert.";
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
console.info("ENERGY STUDIO · Lovelace Card + Anlageneditor v0.10");

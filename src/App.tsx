import { useMemo, useRef, useState } from "react";
import { ReactFlow, Background, Controls, MiniMap, Handle, Position, MarkerType, type Node, type Edge, type Connection, type NodeProps } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { BatteryCharging, ChevronLeft, Download, Flame, Menu, Plus, Save, Settings2, Sun, Upload, Waves, Wind, X, Zap } from "lucide-react";
import { DEMO, TEMPLATES, connectionAllowed, validate, type Device, type Plant } from "./model";

const KEY="energy-studio-draft-v1";
const uuid=()=>crypto.randomUUID();
const typeFor=(id:string)=>TEMPLATES.find(t=>t.id===id);
const tint=(kind:string)=>kind==="heat"?"#e99a61":kind==="hydraulic"?"#71abd1":kind==="electric"?"#dfbf75":"#a6b0bd";
function Equipment({data,selected}:NodeProps<Node<{name:string;type:string}>>){
 const t=typeFor(data.type); const c=tint(t?.kind||"general");
 const Icon=data.type==="pv_anlage"?Sun:data.type==="windkraftanlage"?Wind:data.type==="wasserkraftanlage"?Waves:data.type==="batteriespeicher"?BatteryCharging:t?.kind==="heat"?Flame:Zap;
 return <div className={"equipment "+(selected?"selected":"")} style={{borderColor:selected?c:undefined}}>
 {t?.inPort&&<Handle type="target" position={Position.Left} id="in" style={{background:tint(t.kind)}}/>}
 <div className="glyph" style={{color:c}}>{data.type==="schichtspeicher"?<div className="tank"/>:<Icon size={34} strokeWidth={1.4}/>}</div>
 <strong>{data.name}</strong><small>{t?.label}</small>
 {t?.outPort&&<Handle type="source" position={Position.Right} id="out" style={{background:tint(t.kind)}}/>}
 </div>;
}
const nodeTypes={equipment:Equipment};
function initial():Plant{try{const item=localStorage.getItem(KEY);return item?validate(JSON.parse(item)):structuredClone(DEMO)}catch{return structuredClone(DEMO)}}
function convertNodes(p:Plant):Node[]{return p.devices.map(d=>({id:d.id,type:"equipment",position:{x:d.x,y:d.y},data:{name:d.name,type:d.type}}))}
function convertEdges(p:Plant):Edge[]{return p.pipes.map(e=>({id:e.id,source:e.source,target:e.target,sourceHandle:"out",targetHandle:"in",type:"smoothstep",animated:true,style:{stroke:e.kind==="electric"?"#dfbf75":"#e99a61",strokeWidth:2},markerEnd:{type:MarkerType.ArrowClosed,color:e.kind==="electric"?"#dfbf75":"#e99a61"}}))}
export default function App(){
const [plant,setPlant]=useState<Plant>(initial),[nodes,setNodes]=useState<Node[]>(()=>convertNodes(plant)),[edges,setEdges]=useState<Edge[]>(()=>convertEdges(plant)),[selected,setSelected]=useState<string|null>(null),[category,setCategory]=useState("all"),[sidebar,setSidebar]=useState(true),[preview,setPreview]=useState(false);
const file=useRef<HTMLInputElement>(null);
const categories=[["all","Alle"],["heat","Wärmeerzeugung"],["hydraulic","Hydraulik"],["electric","Elektrik"],["general","Allgemein"]];
const shown=useMemo(()=>category==="all"?TEMPLATES:TEMPLATES.filter(t=>t.kind===category),[category]);
const chosen=plant.devices.find(d=>d.id===selected);
const current=():Plant=>({...plant,devices:plant.devices.map(d=>{const n=nodes.find(x=>x.id===d.id);return n?{...d,x:n.position.x,y:n.position.y}:d})});
const replace=(p:Plant)=>{setPlant(p);setNodes(convertNodes(p));setEdges(convertEdges(p))};
const add=(type:string)=>{const t=typeFor(type);if(!t)return;const d:Device={id:uuid(),type,name:t.label,x:80+Math.random()*400,y:80+Math.random()*280};replace({...current(),devices:[...current().devices,d]});setSelected(d.id)};
const save=()=>{const p=current();localStorage.setItem(KEY,JSON.stringify(p));setPlant(p);alert("Lokal im Browser gespeichert. Noch keine HA-Speicherung.")};
const download=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(current(),null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="energy-studio.json";a.click();URL.revokeObjectURL(url)};
const upload=async(f?:File)=>{if(!f)return;try{replace(validate(JSON.parse(await f.text())));setSelected(null)}catch(e){alert(e instanceof Error?e.message:"Import fehlgeschlagen")}};
const connect=(c:Connection)=>{if(!c.source||!c.target||!connectionAllowed(current(),c.source,c.target))return;const t=typeFor(plant.devices.find(d=>d.id===c.source)!.type)!;const e={id:uuid(),source:c.source,target:c.target,kind:t.outPort!};const p={...current(),pipes:[...plant.pipes,e]};replace(p)};
const rename=(name:string)=>{setPlant(p=>({...p,devices:p.devices.map(d=>d.id===selected?{...d,name}:d)}));setNodes(ns=>ns.map(n=>n.id===selected?{...n,data:{...n.data,name}}:n))};
const remove=()=>{if(!selected)return;replace({...current(),devices:plant.devices.filter(d=>d.id!==selected),pipes:plant.pipes.filter(e=>e.source!==selected&&e.target!==selected)});setSelected(null)};
const onNodesChange=(changes:import("@xyflow/react").NodeChange<Node>[])=>{setNodes(ns=>importNodeChanges(changes,ns))};
const onEdgesChange=(changes:import("@xyflow/react").EdgeChange<Edge>[])=>{setEdges(es=>importEdgeChanges(changes,es))};
return <div className="shell">
<header><div className="brand"><div className="brand-icon"><Zap size={21}/></div><div><strong>ENERGY STUDIO</strong><small>CONTROL CENTER · V0.1 PROTOTYP</small></div></div><div className="actions"><span className="demo">● DEMODATEN</span><button className="accent" onClick={()=>setPreview(!preview)}>{preview?"Editor":"Vorschau"}</button><button title="Entwurf speichern" onClick={save}><Save size={17}/></button><button title="JSON exportieren" onClick={download}><Download size={17}/></button><button title="JSON importieren" onClick={()=>file.current?.click()}><Upload size={17}/></button><input ref={file} hidden type="file" accept=".json" onChange={e=>{void upload(e.target.files?.[0]);e.target.value=""}}/></div></header>
<div className="workspace">
{sidebar&&<aside className="library"><div className="panel-title"><strong>Komponentenbibliothek</strong><button onClick={()=>setSidebar(false)}><ChevronLeft size={17}/></button></div><p className="muted">31 frei kombinierbare Typen</p><div className="filters">{categories.map(([id,label])=><button key={id} className={category===id?"active":""} onClick={()=>setCategory(id)}>{label}</button>)}</div><div className="catalog">{shown.map(t=><button key={t.id} disabled={preview} onClick={()=>add(t.id)}><span className="catalog-glyph" style={{color:tint(t.kind)}}>{t.kind==="electric"?<Zap size={17}/>:t.kind==="heat"?<Flame size={17}/>:<Settings2 size={17}/>}</span>{t.label}<Plus size={15}/></button>)}</div></aside>}
<main><div className="bar">{!sidebar&&<button onClick={()=>setSidebar(true)}><Menu size={17}/></button>}<strong>{plant.name}</strong><span> / {preview?"Vorschau":"Anlageneditor"}</span><div className="spacer"/><small>{plant.devices.length} Objekte · {plant.pipes.length} Verbindungen</small></div><div className="canvas"><ReactFlow nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} nodeTypes={nodeTypes} onNodeClick={(_,n)=>setSelected(n.id)} onPaneClick={()=>setSelected(null)} onConnect={connect} nodesDraggable={!preview} nodesConnectable={!preview} fitView fitViewOptions={{padding:.17}} minZoom={.25} maxZoom={2} colorMode="dark" deleteKeyCode={null}><Background color="#334557" gap={22} size={1}/><Controls showInteractive={false}/><MiniMap pannable zoomable/></ReactFlow>{preview&&<div className="notice">Vorschau mit Demodaten · noch keine Verbindung zu Home Assistant</div>}</div></main>
<aside className="properties"><div className="panel-title"><strong>Eigenschaften</strong><Settings2 size={17}/></div>{chosen?<div className="fields"><small>OBJEKT</small><h2>{typeFor(chosen.type)?.label}</h2><label>Name</label><input value={chosen.name} onChange={e=>rename(e.target.value)}/><label>ID</label><input readOnly value={chosen.id}/><label>Anschlüsse</label><div className="portinfo">{typeFor(chosen.type)?.inPort||"–"} → {typeFor(chosen.type)?.outPort||"–"}</div><p className="muted">Sensorzuordnung und Anschlusseditor folgen in einer späteren Version.</p><button className="danger" onClick={remove}>Objekt entfernen</button></div>:<div className="placeholder"><Settings2 size={30}/><p>Objekt auswählen</p><small>Klicke auf ein Gerät, um die Eigenschaften zu bearbeiten.</small></div>}</aside>
</div><footer><span>● Lokaler Entwicklungsmodus</span><span>Keine Steuerung von Home Assistant</span><span>v0.1.0</span></footer>
</div>;
}
import { applyNodeChanges as importNodeChanges, applyEdgeChanges as importEdgeChanges } from "@xyflow/react";

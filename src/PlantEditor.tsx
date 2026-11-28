import React from "react";
import { useMemo, useRef, useState } from "react";
import { TEMPLATES, connectionAllowed, validate, type Device, type Pipe, type Plant } from "./model";

const WIDTH = 850, HEIGHT = 620, NODE_W = 116, NODE_H = 114;
type Tool = "select" | "connect";
type EditorProps = {
  initial: Plant;
  onSave: (plant: Plant) => void;
  entityIds?: string[];
};
const id = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(36));
const categoryName: Record<string,string> = {heat:"Wärmeerzeugung",hydraulic:"Hydraulik",electric:"Elektrik",general:"Allgemein"};
function linkColor(edge: Pipe) { return edge.kind === "electric" ? "#dfbf75" : edge.lineType === "return" ? "#629ace" : "#e99a61"; }
function point(svg: SVGSVGElement, evt: React.PointerEvent): {x:number;y:number} | null {
  const matrix = svg.getScreenCTM();
  if (!matrix) return null;
  const point = svg.createSVGPoint();
  point.x = evt.clientX; point.y = evt.clientY;
  const value = point.matrixTransform(matrix.inverse());
  return {x:value.x,y:value.y};
}
function route(a:Device,b:Device,edge:Pipe): string {
  const x1=a.x+NODE_W, y1=a.y+NODE_H/2, x2=b.x, y2=b.y+NODE_H/2;
  const gap = Math.min(42,Math.abs(x2-x1)/3);
  const mid = edge.bendX ?? (x1+x2)/2;
  if (x2>=x1+8) return `M${x1} ${y1} H${mid} V${y2} H${x2}`;
  return `M${x1} ${y1} H${x1+gap} V${Math.max(y1,y2)+80} H${x2-gap} V${y2} H${x2}`;
}
export function PlantEditor({initial,onSave,entityIds=[]}:EditorProps) {
  const [draft,setDraft] = useState<Plant>(()=>structuredClone(initial));
  const [selected,setSelected] = useState<string|null>(null);
  const [selectedLink,setSelectedLink] = useState<string|null>(null);
  const [tool,setTool] = useState<Tool>("select");
  const [start,setStart] = useState<string|null>(null);
  const [filter,setFilter] = useState("");
  const [group,setGroup] = useState("all");
  const [message,setMessage] = useState("Objekte bewegen oder über „Verbinden“ eine Leitung anlegen.");
  const [dirty,setDirty] = useState(false);
  const svgRef = useRef<SVGSVGElement|null>(null);
  const drag = useRef<{id:string;dx:number;dy:number}|null>(null);
  const fileRef=useRef<HTMLInputElement|null>(null);
  const templates=useMemo(()=>TEMPLATES.filter(t=>(group==="all"||group===t.kind)&&t.label.toLowerCase().includes(filter.toLowerCase())),[group,filter]);
  const device=draft.devices.find(d=>d.id===selected);
  const pipe=draft.pipes.find(p=>p.id===selectedLink);
  const commit=(change:(p:Plant)=>Plant)=>{setDraft(previous=>change(previous));setDirty(true);};
  const add=(type:string)=>{
    const template=TEMPLATES.find(t=>t.id===type);
    if(!template)return;
    const number=draft.devices.length;
    const device:Device={id:id(),type,name:template.label,x:80+(number%5)*135,y:60+(Math.floor(number/5)%4)*135};
    commit(p=>({...p,devices:[...p.devices,device]}));setSelected(device.id);setSelectedLink(null);
    setMessage("Neue Komponente hinzugefügt. Ziehe sie an die gewünschte Position.");
  };
  const deleteSelected=()=>{
    if(selected){
      commit(p=>({...p,devices:p.devices.filter(d=>d.id!==selected),pipes:p.pipes.filter(edge=>edge.source!==selected&&edge.target!==selected)}));
      setSelected(null);
    }else if(selectedLink){
      commit(p=>({...p,pipes:p.pipes.filter(edge=>edge.id!==selectedLink)}));
      setSelectedLink(null);
    }
  };
  const clickNode=(node:Device)=>{
    if(tool==="connect"){
      if(!start){setStart(node.id);setMessage("Jetzt das Zielobjekt auswählen.");return;}
      if(start===node.id){setStart(null);setMessage("Verbindung abgebrochen.");return;}
      if(!connectionAllowed(draft,start,node.id)){setMessage("Die Anschlusstypen passen nicht zusammen.");return;}
      const a=draft.devices.find(d=>d.id===start)!;
      const template=TEMPLATES.find(t=>t.id===a.type)!;
      if(draft.pipes.some(p=>p.source===start&&p.target===node.id)){setMessage("Diese Verbindung ist bereits vorhanden.");return;}
      commit(p=>({...p,pipes:[...p.pipes,{id:id(),source:start,target:node.id,kind:template.outPort||"thermal",lineType:template.outPort==="electric"?"electric":"supply"}]}));
      setSelected(null);setStart(null);setTool("select");setMessage("Leitung erstellt. Klicke sie an, um ihre Eigenschaften zu ändern.");
      return;
    }
    setSelected(node.id);setSelectedLink(null);
  };
  const onDown=(e:React.PointerEvent<SVGGElement>,node:Device)=>{
    e.stopPropagation();
    clickNode(node);
    if(tool!=="select")return;
    const el=svgRef.current; if(!el)return;
    const p=point(el,e);if(!p)return;
    drag.current={id:node.id,dx:p.x-node.x,dy:p.y-node.y};
    el.setPointerCapture(e.pointerId);
  };
  const onMove=(e:React.PointerEvent<SVGSVGElement>)=>{
    const active=drag.current;
    if(!active)return;
    const p=point(e.currentTarget,e); if(!p)return;
    const x=Math.round(Math.max(0,Math.min(WIDTH-NODE_W,p.x-active.dx))/5)*5;
    const y=Math.round(Math.max(0,Math.min(HEIGHT-NODE_H,p.y-active.dy))/5)*5;
    commit(old=>({...old,devices:old.devices.map(d=>d.id===active.id?{...d,x,y}:d)}));
  };
  const stop=(e:React.PointerEvent<SVGSVGElement>)=>{
    drag.current=null;
    if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
  };
  const updateDevice=(patch:Partial<Device>)=>{if(selected)commit(p=>({...p,devices:p.devices.map(d=>d.id===selected?{...d,...patch}:d)}));};
  const updateBinding=(entity:string)=>{
    if(!selected)return;
    updateDevice({bindings:{...(device?.bindings||{}),primary:entity}});
  };
  const updatePipe=(patch:Partial<Pipe>)=>{if(selectedLink)commit(p=>({...p,pipes:p.pipes.map(e=>e.id===selectedLink?{...e,...patch}:e)}));};
  const exportJSON=()=>{
    const blob=new Blob([JSON.stringify(draft,null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob),a=document.createElement("a");
    a.href=url;a.download="energy-studio-anlage.json";a.click();
    setTimeout(()=>URL.revokeObjectURL(url),2000);
  };
  const importJSON=async(file:File|undefined)=>{
    if(!file)return;
    try{const p=validate(JSON.parse(await file.text()));setDraft(p);setDirty(true);setSelected(null);setSelectedLink(null);setMessage("Anlage importiert. Zum Übernehmen noch speichern.");}
    catch(e){setMessage("Import fehlgeschlagen: "+(e instanceof Error?e.message:"Ungültige Datei"));}
  };
  return <div className="es-layout-editor">
    <div className="es-editor-toolbar">
      <strong>ANLAGENEDITOR</strong>
      <span className="es-editor-count">{draft.devices.length} Objekte · {draft.pipes.length} Leitungen</span>
      <button type="button" className={tool==="connect"?"active":""} onClick={()=>{setTool(t=>t==="select"?"connect":"select");setStart(null);setMessage("Quell- und Zielobjekt anklicken.");}}>↗ Verbinden</button>
      <button type="button" onClick={exportJSON}>↓ JSON</button>
      <button type="button" onClick={()=>fileRef.current?.click()}>↑ Import</button>
      <input ref={fileRef} hidden type="file" accept=".json,application/json" onChange={e=>{void importJSON(e.currentTarget.files?.[0]);e.currentTarget.value="";}}/>
      <button type="button" className="es-primary" disabled={!dirty} onClick={()=>{try{onSave(validate(draft));setDirty(false);setMessage("Konfiguration an den Home-Assistant-Karteneditor übergeben. Dashboard speichern nicht vergessen.");}catch(e){setMessage(e instanceof Error?e.message:"Speichern fehlgeschlagen");}}}>Übernehmen</button>
    </div>
    <div className="es-editor-columns">
      <div className="es-editor-catalog">
        <strong>Komponenten</strong>
        <input aria-label="Komponenten suchen" value={filter} onChange={e=>setFilter(e.target.value)} placeholder="Suchen …"/>
        <select aria-label="Kategorie" value={group} onChange={e=>setGroup(e.target.value)}>
          <option value="all">Alle Kategorien</option>
          {Object.entries(categoryName).map(([v,n])=><option key={v} value={v}>{n}</option>)}
        </select>
        <div className="es-catalog-items">{templates.map(t=><button type="button" key={t.id} onClick={()=>add(t.id)}>＋ {t.label}</button>)}</div>
      </div>
      <div className="es-editor-stage">
        <svg ref={svgRef} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} onPointerMove={onMove} onPointerUp={stop} onPointerCancel={stop} onPointerDown={e=>{if(e.target===e.currentTarget){setSelected(null);setSelectedLink(null);}}} aria-label="Anlagenplan bearbeiten">
          <defs><pattern id="es-edit-grid" width="25" height="25" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#394a5c"/></pattern></defs>
          <rect width={WIDTH} height={HEIGHT} fill="url(#es-edit-grid)" onPointerDown={()=>{setSelected(null);setSelectedLink(null);}}/>
          {draft.pipes.map(edge=>{
            const a=draft.devices.find(d=>d.id===edge.source),b=draft.devices.find(d=>d.id===edge.target);
            if(!a||!b)return null;
            return <g key={edge.id} className="es-connection" onPointerDown={e=>{e.stopPropagation();setSelected(null);setSelectedLink(edge.id);}}>
              <path d={route(a,b,edge)} fill="none" stroke="transparent" strokeWidth="17"/>
              <path d={route(a,b,edge)} fill="none" stroke={linkColor(edge)} strokeWidth={selectedLink===edge.id?5:3} strokeLinejoin="round" strokeLinecap="round"/>
            </g>;
          })}
          {draft.devices.map(n=>{
            const type=TEMPLATES.find(t=>t.id===n.type);
            const isTank=n.type==="schichtspeicher"||n.type==="warmwasserspeicher";
            const selectedNode=selected===n.id;
            return <g key={n.id} transform={`translate(${n.x},${n.y})`} onPointerDown={e=>onDown(e,n)} className="es-edit-node">
              <rect x="0" y="0" width={NODE_W} height={NODE_H} rx="10" fill={selectedNode?"#304a63":"#223346"} stroke={selectedNode?"#e6bf78":start===n.id?"#81cdb1":"#50657b"} strokeWidth={selectedNode?2.5:1.3}/>
              {isTank?<g><rect x="42" y="10" width="32" height="64" fill="#829caf"/><rect x="48" y="10" width="20" height="64" fill="#bb9269"/><rect x="48" y="45" width="20" height="29" fill="#477ba7"/><ellipse cx="58" cy="10" rx="16" ry="5" fill="#9eb1bf"/></g>
                :<g><rect x="37" y="12" width="42" height="54" rx="9" fill={type?.kind==="electric"?"#615535":"#655044"}/><text x="58" y="49" textAnchor="middle" fill="#f3ce9c" fontSize="28">{type?.kind==="electric"?"⚡":type?.kind==="heat"?"♨":type?.kind==="hydraulic"?"↻":"⌂"}</text></g>}
              <text x="58" y="92" fill="#eaf3fa" textAnchor="middle" fontSize="12" fontWeight="600">{n.name.length>17?n.name.slice(0,16)+"…":n.name}</text>
              <text x="58" y="105" fill="#91a8ba" textAnchor="middle" fontSize="10">{type?.label||n.type}</text>
              {type?.inPort&&<circle cx="0" cy="57" r="5" fill={type.inPort==="electric"?"#dbbe72":"#6ba1d0"} stroke="#101c29" strokeWidth="2"/>}
              {type?.outPort&&<circle cx="116" cy="57" r="5" fill={type.outPort==="electric"?"#dbbe72":"#eb9a65"} stroke="#101c29" strokeWidth="2"/>}
            </g>;
          })}
        </svg>
        <div className="es-editor-message">{message}</div>
      </div>
      <div className="es-editor-inspector">
        <strong>Eigenschaften</strong>
        {device?<div className="es-inspector-form">
          <label>Typ</label><div className="es-inspector-static">{TEMPLATES.find(t=>t.id===device.type)?.label}</div>
          <label>Bezeichnung</label><input value={device.name} onChange={e=>updateDevice({name:e.target.value})}/>
          <label>Home-Assistant-Entität (optional)</label>
          <input list="es-entity-options" value={device.bindings?.primary||""} placeholder="sensor. ..." onChange={e=>updateBinding(e.target.value)}/>
          <datalist id="es-entity-options">{entityIds.filter(s=>s.includes("sensor.")||s.includes("switch.")||s.includes("binary_sensor.")).slice(0,500).map(s=><option key={s} value={s}/>)}</datalist>
          <small>Position: {Math.round(device.x)} / {Math.round(device.y)}</small>
          <button type="button" className="es-danger" onClick={deleteSelected}>Objekt entfernen</button>
        </div>:pipe?<div className="es-inspector-form">
          <label>Leitungstyp</label>
          <select value={pipe.lineType|| (pipe.kind==="electric"?"electric":"supply")} onChange={e=>updatePipe({lineType:e.target.value as Pipe["lineType"]})}>
            {pipe.kind==="electric"?<option value="electric">Stromleitung</option>:<><option value="supply">Vorlauf (orange)</option><option value="return">Rücklauf (blau)</option></>}
          </select>
          <label>Leitungsweg (X-Position)</label>
          <input type="range" min="0" max={WIDTH} value={pipe.bendX ?? Math.round(((draft.devices.find(d=>d.id===pipe.source)?.x||0)+NODE_W+(draft.devices.find(d=>d.id===pipe.target)?.x||0))/2)} onChange={e=>updatePipe({bendX:Number(e.target.value)})}/>
          <button type="button" className="es-danger" onClick={deleteSelected}>Leitung entfernen</button>
        </div>:<p className="es-inspector-empty">Objekt oder Leitung auswählen, um Eigenschaften zu bearbeiten.</p>}
      </div>
    </div>
    <div className="es-editor-footer">Die Änderungen werden erst mit „Übernehmen“ in die Kartenkonfiguration übertragen. Danach das Home-Assistant-Dashboard speichern. Es werden keine Geräte geschaltet.</div>
  </div>;
}

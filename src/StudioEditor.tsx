import React, { useMemo, useState } from "react";
import { TEMPLATES } from "./model";
import {
  type StudioPlant, type StudioDevice, type StudioPort, type StudioLine, type TemperaturePoint, type XY, type SensorStyle, type HouseAddon,
  createDevice, createLine, addSensor, parseStudioPlant
} from "./studio-model";
import { StudioDiagram } from "./StudioDiagram";

const id=()=>crypto.randomUUID?.()||Math.random().toString(36).slice(2);
type DeviceState=Record<string,{state:string;attributes?:{friendly_name?:string;unit_of_measurement?:string}}>;
export interface EditorProps {
  plant:StudioPlant;
  states?:DeviceState;
  onSave:(plant:StudioPlant)=>Promise<void>|void;
  forceSave?:boolean;
  onClose:()=>void;
}
const groups:Record<string,string>={all:"Alle",structure:"Gebäude & Struktur",heat:"Wärmeerzeugung",hydraulic:"Heizung & Hydraulik",electric:"Strom & PV",display:"Messwerte & Anzeige"};
const catalogKind=(id:string,kind:string)=>["wohnhaus","gebaude"].includes(id)?"structure":["temperatursensor","messwertanzeige","textfeld","statusanzeige","diagramm"].includes(id)?"display":kind;
const categoryIcons:Record<string,string>={structure:"⌂",heat:"♨",hydraulic:"◉",electric:"ϟ",display:"◷"};
const addonKinds:Record<HouseAddon["kind"],string>={pv:"PV-Modulfeld",wallbox:"Wallbox",klima:"Klima-Außengerät",speicher:"Pufferspeicher"};
const displayLabels:Record<SensorStyle,string>={value:"Messwert (Glas)",dot:"Statuspunkt",chart:"Mini-Diagramm",hidden:"Nur im Detailfenster"};
const isTank=(type:string)=>type==="schichtspeicher"||type==="warmwasserspeicher";
function SizeInput({value,min,max,onCommit}:{value:number;min:number;max:number;onCommit:(value:number)=>void}){
  const [draft,setDraft]=React.useState(String(Math.round(value)));
  React.useEffect(()=>setDraft(String(Math.round(value))),[value]);
  const commit=()=>{
    const n=Number(draft);
    if(Number.isFinite(n))onCommit(Math.max(min,Math.min(max,n)));
    else setDraft(String(Math.round(value)));
  };
  return <input type="number" min={min} max={max} value={draft} onChange={e=>setDraft(e.target.value)}
    onBlur={commit} onKeyDown={e=>{if(e.key==="Enter")e.currentTarget.blur();}}/>;
}
export function StudioEditor({plant,states,onSave,onClose,forceSave=false}:EditorProps) {
  const [draft,setDraft]=useState<StudioPlant>(()=>structuredClone(plant));
  const [selected,setSelected]=useState<string|null>(null);
  const [selectedLine,setSelectedLine]=useState<string|null>(null);
  const [pending,setPending]=useState<{device:string;port:string}|null>(null);
  const [category,setCategory]=useState("all");
  const [search,setSearch]=useState("");
  const [dirty,setDirty]=useState(false);
  const [saving,setSaving]=useState(false);
  const [message,setMessage]=useState("Objekte und Anschlüsse auswählen. Änderungen wirken erst nach dem Speichern.");
  const [showPalette,setShowPalette]=useState(true);
  const [showInspector,setShowInspector]=useState(true);
  const [showTempLegend,setShowTempLegend]=useState(false);
  const [portMenu,setPortMenu]=useState(false);
  const available=useMemo(()=>Object.entries(states||{}).filter(([id])=>id.startsWith("sensor.")||id.startsWith("binary_sensor.")||id.startsWith("switch.")||id.startsWith("number.")).slice(0,2000),[states]);
  const filtered=useMemo(()=>TEMPLATES.filter(t=>(category==="all"||catalogKind(t.id,t.kind)===category)&&t.label.toLowerCase().includes(search.toLowerCase())),[category,search]);
  const device=draft.devices.find(d=>d.id===selected);
  const line=draft.lines.find(l=>l.id===selectedLine);
  const update=(fn:(p:StudioPlant)=>StudioPlant)=>{setDraft(previous=>fn(previous));setDirty(true);};
  const patchDevice=(patch:Partial<StudioDevice>)=>{if(selected)update(p=>({...p,devices:p.devices.map(d=>d.id===selected?{...d,...patch}:d)}));};
  const patchLine=(patch:Partial<StudioLine>)=>{if(selectedLine)update(p=>({...p,lines:p.lines.map(l=>l.id===selectedLine?{...l,...patch}:l)}));};
  const patchPort=(key:string,patch:Partial<StudioPort>)=>{
    if(!device)return;
    const updated=device.ports.map(p=>p.id===key?{...p,...patch}:p);
    patchDevice({ports:updated});
  };
  const patchTemperature=(key:string,patch:Partial<TemperaturePoint>)=>{
    if(!device)return;
    patchDevice({temperatures:device.temperatures.map(t=>t.id===key?{...t,...patch}:t)});
  };
  const add=(type:string)=>{
    const count=draft.devices.length;
    const activeBuilding=draft.devices.find(d=>d.id===selected&&d.type==="gebaude");
    const parent=type!=="gebaude"&&type!=="wohnhaus"?activeBuilding:undefined;
    const d=createDevice(type,parent?parent.x+70:55+(count%5)*170,parent?parent.y+95:65+(Math.floor(count/5)%3)*160);
    if(parent)d.parentId=parent.id;
    update(p=>({...p,devices:[...p.devices,d]}));setSelected(d.id);setSelectedLine(null);
    setShowInspector(true);setMessage("Komponente hinzugefügt. Ziehe sie an den gewünschten Platz.");
  };
  const pickPort=(deviceId:string,portId:string)=>{
    if(!pending){
      setPending({device:deviceId,port:portId});
      setMessage("Verbindung begonnen: Jetzt den passenden Anschluss des Zielobjekts anklicken.");
      return;
    }
    try{
      const connection=createLine(draft,pending.device,pending.port,deviceId,portId);
      update(p=>({...p,lines:[...p.lines,connection]}));
      setSelectedLine(connection.id);setSelected(null);
      setMessage("Neue eigenständige Leitung angelegt. Dicke, Sensoren und Wegpunkte rechts bearbeiten.");
    }catch(error){setMessage(error instanceof Error?error.message:"Verbindung nicht möglich");}
    setPending(null);
  };
  const save=async()=>{
    setSaving(true);
    try {
      await onSave(parseStudioPlant(draft));
      setDirty(false);
      onClose();
    } catch(error) {
      setMessage("Speichern fehlgeschlagen: "+(error instanceof Error?error.message:"Bitte erneut versuchen"));
    } finally {setSaving(false);}
  };
  const remove=()=>{
    if(device){
      update(p=>({...p,lines:p.lines.filter(l=>l.fromId!==device.id&&l.toId!==device.id),devices:p.devices.filter(d=>d.id!==device.id).map(d=>d.parentId===device.id?{...d,parentId:undefined}:d)}));
      setSelected(null);
    }else if(line){update(p=>({...p,lines:p.lines.filter(l=>l.id!==line.id)}));setSelectedLine(null);}
  };
  const fileDownload=()=>{
    const blob=new Blob([JSON.stringify(draft,null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob);const a=document.createElement("a");
    a.href=url;a.download="energy-studio-anlage.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
  };
  const importFile=async(e:React.ChangeEvent<HTMLInputElement>)=>{
    const f=e.currentTarget.files?.[0];if(!f)return;
    try{const imported=parseStudioPlant(JSON.parse(await f.text()));setDraft(imported);setDirty(true);setSelected(null);setSelectedLine(null);setPending(null);setMessage("JSON importiert. Jetzt speichern, um es zu übernehmen.");}
    catch(error){setMessage(error instanceof Error?error.message:"Ungültige JSON-Datei");}
    e.currentTarget.value="";
  };
    const patchSensor=(key:string,patch:Partial<StudioLine["sensors"][number]>)=>{
    if(!line)return;
    patchLine({sensors:line.sensors.map(s=>s.id===key?{...s,...patch}:s)});
  };
  const addPort=()=>{
    if(!device)return;
    const medium=TEMPLATES.find(t=>t.id===device.type)?.kind==="electric"?"electric":"thermal";
    patchDevice({ports:[...device.ports,{id:id(),label:"Neuer Anschluss",medium,role:"neutral",side:"right",height:50}]});
  };
  const removePort=(portId:string)=>{
    if(!device)return;
    patchDevice({ports:device.ports.filter(p=>p.id!==portId)});
    update(p=>({...p,lines:p.lines.filter(l=>!(l.fromId===device.id&&l.fromPort===portId)&&!(l.toId===device.id&&l.toPort===portId))}));
  };
  const connectDirect=(fromId:string,fromPort:string,toId:string,toPort:string)=>{
    try{
      const created=createLine(draft,fromId,fromPort,toId,toPort);
      update(p=>({...p,lines:[...p.lines,created]}));
      setSelectedLine(created.id);setSelected(null);setPending(null);setShowInspector(true);
      setMessage("Verbindung erstellt");
    }catch(error){setMessage(error instanceof Error?error.message:"Verbindung nicht möglich");}
  };
  const selectLine=(lineId:string)=>{setSelectedLine(lineId);setSelected(null);setShowInspector(true);};
  const chooseDevice=(deviceId:string)=>{setSelected(deviceId);setSelectedLine(null);setShowInspector(true);};
  return <div className="studio-editor">
    <div className="studio-toolbar">
      <div className="studio-toolbar-title"><strong>ENERGY STUDIO</strong><span>EDITOR</span></div>
      <span className="studio-toolbar-count">{draft.devices.length} Objekte · {draft.lines.length} Leitungen</span>
      <button title="Komponenten" onClick={()=>setShowPalette(v=>!v)} type="button">＋</button>
      <button title="Eigenschaften" onClick={()=>setShowInspector(v=>!v)} type="button">⚙</button>
      <button title="Anlage als JSON sichern" onClick={fileDownload} type="button">↓</button>
      <label className="studio-import" title="JSON-Anlage importieren">↑<input type="file" accept=".json,application/json" hidden onChange={e=>{void importFile(e);}}/></label>
      <button title="Neue leere Anlage" type="button" onClick={()=>{if(window.confirm("Arbeitsfläche vollständig leeren? Bestehende Objekte und Leitungen werden entfernt. Erst nach Speichern dauerhaft.")){setDraft({schema:2,name:draft.name,devices:[],lines:[]});setDirty(true);setSelected(null);setSelectedLine(null);setPending(null);setMessage("Leere Anlage");}}}>Neu</button>
      <button className="studio-save" type="button" onClick={save} disabled={(!dirty&&!forceSave)||saving}>{saving?"Speichere …":"Speichern"}</button>
      <button className="studio-close" type="button" onClick={onClose}>Schließen</button>
    </div>
    <div className="studio-panels">
      {showPalette&&<aside className="studio-palette">
        <h3>Bauteile <span className="studio-palette-count">{filtered.length}</span></h3>
        <input className="studio-search" placeholder="⌕  Suchen …" value={search} onChange={e=>setSearch(e.target.value)}/>
        <div className="studio-category-nav">{Object.entries(groups).map(([v,n])=><button type="button" className={category===v?"active":""} key={v} onClick={()=>setCategory(v)}>{v==="all"?"▦":categoryIcons[v]} <span>{n}</span></button>)}</div>
        <div className="studio-catalog">{(category==="all"&&!search?Object.keys(groups).filter(v=>v!=="all"):["results"]).map(group=><section className="studio-catalog-section" key={group}>
          {group!=="results"&&<h4>{categoryIcons[group]} {groups[group]}</h4>}
          <div className="studio-catalog-items">{filtered.filter(t=>group==="results"||catalogKind(t.id,t.kind)===group).map(t=><button type="button" key={t.id} onClick={()=>add(t.id)}><span className="studio-item-symbol">{categoryIcons[catalogKind(t.id,t.kind)]}</span><span>{t.label}</span><span className="studio-item-add">＋</span></button>)}</div>
        </section>)}</div>
        
      </aside>}
      <main className="studio-workspace">
        <div className="studio-work-header">
          <strong>{draft.name}</strong>
          <span>{pending?"● Zielanschluss wählen":"Ziehen · Verbinden · Skalieren"}</span>
          {pending&&<button type="button" onClick={()=>{setPending(null);setMessage("Verbindung abgebrochen");}}>Verbindung abbrechen</button>}
        </div>
        <div className="studio-canvas">
          <StudioDiagram plant={draft} states={states} editing selectedDevice={selected} selectedLine={selectedLine}
            onPickDevice={chooseDevice} onPickLine={selectLine} onPickPort={pickPort} onConnectPorts={connectDirect}
            portEditing={portMenu&&!!selected}
            onMovePort={(deviceId,portId,side,height)=>update(p=>({...p,devices:p.devices.map(d=>d.id===deviceId?{...d,ports:d.ports.map(port=>port.id===portId?{...port,side,height}:port)}:d)}))}
            onPickLineSensor={(lineId,_sensorId)=>{setSelectedLine(lineId);setShowInspector(true);}}
            onMoveDevice={(deviceId,x,y)=>update(p=>{
              const moving=p.devices.find(d=>d.id===deviceId);
              if(!moving)return p;
              const dx=x-moving.x,dy=y-moving.y;
              return {...p,devices:p.devices.map(d=>d.id===deviceId?{...d,x,y}:
                moving.type==="gebaude"&&d.parentId===deviceId?{...d,x:d.x+dx,y:d.y+dy}:d)};
            })}
            onAssignParent={(id,parentId)=>update(p=>({...p,devices:p.devices.map(d=>d.id===id?{...d,parentId}:d)}))}
            onResizeDevice={(deviceId,width,height)=>update(p=>({...p,devices:p.devices.map(d=>d.id===deviceId?{...d,width,height}:d)}))}
            onMoveWaypoint={(lineId,index,xy)=>update(p=>({...p,lines:p.lines.map(l=>l.id===lineId?{...l,waypoints:l.waypoints.map((w,i)=>i===index?xy:w)}:l)}))}
            onAddWaypoint={(lineId,xy)=>update(p=>({...p,lines:p.lines.map(l=>l.id===lineId?{...l,waypoints:[...l.waypoints,xy]}:l)}))}
          />
        </div>
        <div className="studio-message">{message}</div>
      </main>
      {showInspector&&<aside className="studio-inspector">
        <h3>Eigenschaften</h3>
        {device?<div className="studio-inspector-form">
          <p className="studio-kind">{TEMPLATES.find(t=>t.id===device.type)?.label}</p>
          {device.type!=="gebaude"&&<label>Gehört zu
            <select value={device.parentId||""} onChange={e=>patchDevice({parentId:e.target.value||undefined})}>
              <option value="">Ohne Gruppe</option>
              {draft.devices.filter(d=>d.type==="gebaude").map(b=><option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
          </label>}
          {device.type==="gebaude"&&<div className="studio-subpanel"><strong>Gruppe / Container</strong>
            <small>{draft.devices.filter(d=>d.parentId===device.id).length} zugeordnete Komponenten</small>
            <button type="button" onClick={()=>setShowPalette(true)}>＋ Gerät hinzufügen</button>
          </div>}
          {device.type==="wohnhaus"&&<div className="studio-subpanel studio-house-settings">
            <strong>⌂ Gebäudeausstattung</strong>
            <small>Modulare Elemente liegen perspektivisch im Hausbild. Pro PV-Kreis eigene Sensoren möglich. Positionen gelten relativ zur Illustration.</small>
            <div className="studio-addon-actions">
              {(Object.keys(addonKinds) as HouseAddon["kind"][]).map(kind=><button key={kind} type="button" onClick={()=>patchDevice({houseAddons:[...(device.houseAddons||[]),{id:id(),kind,label:addonKinds[kind]+" "+((device.houseAddons||[]).filter(a=>a.kind===kind).length+1),x:kind==="pv"?25:kind==="wallbox"?80:kind==="klima"?65:40,y:kind==="pv"?14:70,cols:4,rows:2,enabled:true}]})}>＋ {addonKinds[kind]}</button>)}
            </div>
            {(device.houseAddons||[]).map(a=><details key={a.id} className="studio-accordion studio-addon">
              <summary>{a.enabled===false?"○":"●"} {a.label}</summary>
              <label>Bezeichnung<input value={a.label} onChange={e=>patchDevice({houseAddons:device.houseAddons!.map(o=>o.id===a.id?{...o,label:e.target.value}:o)})}/></label>
              <label className="studio-setting-row"><span>Anzeigen</span><input type="checkbox" checked={a.enabled!==false} onChange={e=>patchDevice({houseAddons:device.houseAddons!.map(o=>o.id===a.id?{...o,enabled:e.target.checked}:o)})}/></label>
              <div className="studio-columns">
                <label>Position X (%)<input type="number" min="0" max="100" value={a.x} onChange={e=>patchDevice({houseAddons:device.houseAddons!.map(o=>o.id===a.id?{...o,x:Math.min(100,Math.max(0,Number(e.target.value)||0))}:o)})}/></label>
                <label>Position Y (%)<input type="number" min="0" max="100" value={a.y} onChange={e=>patchDevice({houseAddons:device.houseAddons!.map(o=>o.id===a.id?{...o,y:Math.min(100,Math.max(0,Number(e.target.value)||0))}:o)})}/></label>
              </div>
              {a.kind==="pv"&&<div className="studio-columns">
                <label>Module je Reihe<input type="number" min="1" max="12" value={a.cols||4} onChange={e=>patchDevice({houseAddons:device.houseAddons!.map(o=>o.id===a.id?{...o,cols:Math.min(12,Math.max(1,Number(e.target.value)||1))}:o)})}/></label>
                <label>Reihen<input type="number" min="1" max="8" value={a.rows||2} onChange={e=>patchDevice({houseAddons:device.houseAddons!.map(o=>o.id===a.id?{...o,rows:Math.min(8,Math.max(1,Number(e.target.value)||1))}:o)})}/></label>
              </div>}
              <label>Home-Assistant-Sensor<input list="studio-entities" placeholder="sensor..." value={a.entityId||""} onChange={e=>patchDevice({houseAddons:device.houseAddons!.map(o=>o.id===a.id?{...o,entityId:e.target.value}:o)})}/></label>
              <button type="button" className="studio-danger" onClick={()=>patchDevice({houseAddons:device.houseAddons!.filter(o=>o.id!==a.id)})}>Element entfernen</button>
            </details>)}
          </div>}
          <h4>Objekt</h4>
          <label>Name<input value={device.name} onChange={e=>patchDevice({name:e.target.value})}/></label>
          {device.entityId&&<label>Sensor-Darstellung
            <select value={device.display||"value"} onChange={e=>patchDevice({display:e.target.value as SensorStyle})}>
              {Object.entries(displayLabels).map(([v,n])=><option key={v} value={v}>{n}</option>)}
            </select>
          </label>}
          <div className="studio-columns">
            <label>Breite (px)<SizeInput key={device.id+"-w"} value={device.width} min={65} max={800} onCommit={width=>patchDevice({width})}/></label>
            <label>Höhe (px)<SizeInput key={device.id+"-h"} value={device.height} min={70} max={650} onCommit={height=>patchDevice({height})}/></label>
          </div>
          {isTank(device.type)&&<label>Speichervolumen (L)<input type="number" min="1" value={device.volumeLiters||0} onChange={e=>patchDevice({volumeLiters:Number(e.target.value)||0})}/></label>}
          {["pumpe","mischventil","absperrventil","heizkreis","pelletheizung","holzvergaser","waermepumpe"].includes(device.type)&&
            <label className="studio-setting-row"><span>Statuspunkt</span><input type="checkbox" checked={device.showStatus!==false} onChange={e=>patchDevice({showStatus:e.target.checked})}/></label>}
          <label>Hauptsensor <input list="studio-entities" placeholder="sensor..." value={device.entityId||""} onChange={e=>patchDevice({entityId:e.target.value})}/></label>
          <button type="button" className={"studio-section-toggle"+(portMenu?" active":"")} onClick={()=>setPortMenu(v=>!v)}>◎ Anschlüsse ({device.ports.length}) {portMenu?"· Ziehen aktiv":"⌄"}</button>
          {portMenu&&<div className="studio-collapsible">
          {device.ports.map(p=><div key={p.id} className="studio-subpanel">
            <div className="studio-subhead"><strong>{p.label}</strong><button type="button" onClick={()=>removePort(p.id)} title="Anschluss entfernen">×</button></div>
            <label>Bezeichnung<input value={p.label} onChange={e=>patchPort(p.id,{label:e.target.value})}/></label>
            <div className="studio-columns">
              <label>Typ<select value={p.role} disabled={p.medium==="electric"} onChange={e=>patchPort(p.id,{role:e.target.value as StudioPort["role"]})}>
                <option value="supply">Vorlauf</option><option value="return">Rücklauf</option><option value="neutral">Universal</option>
              </select></label>
              <label>Seite<select value={p.side} onChange={e=>patchPort(p.id,{side:e.target.value as StudioPort["side"]})}>
                <option value="left">Links</option><option value="right">Rechts</option><option value="top">Oben</option><option value="bottom">Unten</option>
              </select></label>
            </div>
            <label>Position {p.height}%<input type="range" min="0" max="100" step="1" value={p.height} onChange={e=>patchPort(p.id,{height:Number(e.target.value)})}/></label>
          </div>)}
          <button type="button" onClick={addPort}>＋ Anschluss</button></div>}
          {isTank(device.type)&&<details className="studio-accordion"><summary>🌡 Temperaturen ({device.temperatures.length})</summary>
            {device.temperatures.map(t=><div className="studio-subpanel" key={t.id}>
              <div className="studio-subhead"><strong>{t.label}</strong><button type="button" onClick={()=>patchDevice({temperatures:device.temperatures.filter(p=>p.id!==t.id)})} title="Messpunkt entfernen">×</button></div>
              <label>Name<input value={t.label} onChange={e=>patchTemperature(t.id,{label:e.target.value})}/></label>
              <label>Temperatur-Sensor<input list="studio-entities" placeholder="sensor.speicher_oben" value={t.entityId} onChange={e=>patchTemperature(t.id,{entityId:e.target.value})}/></label>
              <label>Darstellung<select value={t.display||"value"} onChange={e=>patchTemperature(t.id,{display:e.target.value as SensorStyle})}>
                {Object.entries(displayLabels).map(([v,n])=><option key={v} value={v}>{n}</option>)}
              </select></label>
              <label>Messhöhe {t.height}% (0% oben)<input type="range" min="0" max="100" step="1" value={t.height} onChange={e=>patchTemperature(t.id,{height:Number(e.target.value)})}/></label>
            </div>)}
            <button type="button" onClick={()=>patchDevice({temperatures:[...device.temperatures,{id:id(),label:"Zusätzlicher Messpunkt",height:50,entityId:""}]})}>＋ Temperaturmesspunkt</button>
          </details>}
          <button type="button" className="studio-danger" onClick={remove}>✕ Löschen</button>
        </div>:line?<div className="studio-inspector-form">
          <p className="studio-kind">Separate {line.medium==="electric"?"Stromleitung":"Heizungsleitung"}</p>
          {line.medium==="thermal"&&<label>Leitungsart<select value={line.role} onChange={e=>patchLine({role:e.target.value as StudioLine["role"]})}>
            <option value="supply">Vorlauf (rot)</option><option value="return">Rücklauf (blau)</option><option value="neutral">Neutral</option>
          </select></label>}
          <label>Dicke der Leitung: {line.width}px<input type="range" min="1" max="24" step="1" value={line.width} onChange={e=>patchLine({width:Number(e.target.value)})}/></label>
          <h4>Leitungsführung</h4>
          <button type="button" onClick={()=>{const a=draft.devices.find(d=>d.id===line.fromId),b=draft.devices.find(d=>d.id===line.toId);patchLine({waypoints:[...line.waypoints,{x:((a?.x||0)+(b?.x||400))/2,y:((a?.y||0)+(b?.y||200))/2}]})}}>＋ Wegpunkt</button>
          <button type="button" onClick={()=>patchLine({waypoints:[]})}>Wegpunkte zurücksetzen</button>
          {line.waypoints.map((p,i)=><div className="studio-subpanel studio-subhead" key={i}><span>{i+1}: {Math.round(p.x)} / {Math.round(p.y)}</span><button type="button" onClick={()=>patchLine({waypoints:line.waypoints.filter((_,k)=>k!==i)})}>×</button></div>)}
          <details className="studio-accordion"><summary>◎ Sensoren ({line.sensors.length})</summary>
          <button type="button" onClick={()=>patchLine(addSensor(line))}>＋ Sensor an Leitung</button>
          {line.sensors.map(s=><div className="studio-subpanel" key={s.id}>
            <div className="studio-subhead"><strong>{s.label}</strong><button type="button" onClick={()=>patchLine({sensors:line.sensors.filter(p=>p.id!==s.id)})}>×</button></div>
            <label>Bezeichnung<input value={s.label} onChange={e=>patchSensor(s.id,{label:e.target.value})}/></label>
            <label>HA-Sensor<input list="studio-entities" value={s.entityId} placeholder="sensor.vorlauf" onChange={e=>patchSensor(s.id,{entityId:e.target.value})}/></label>
            <label>Darstellung<select value={s.display||"value"} onChange={e=>patchSensor(s.id,{display:e.target.value as SensorStyle})}>
              {Object.entries(displayLabels).map(([v,n])=><option key={v} value={v}>{n}</option>)}
            </select></label>
            <label>Position auf Leitung {Math.round(s.position*100)}%<input type="range" min="0" max="100" value={Math.round(s.position*100)} onChange={e=>patchSensor(s.id,{position:Number(e.target.value)/100})}/></label>
          </div>)}
</details>
          <button type="button" className="studio-danger" onClick={remove}>✕ Löschen</button>
        </div>:<p className="studio-empty">Wähle ein Objekt oder eine Leitung. Klicke für eine neue Verbindung erst auf einen Anschluss und danach auf einen passenden zweiten Anschluss.</p>}
        <datalist id="studio-entities">{available.map(([name,state])=><option key={name} value={name} label={state.attributes?.friendly_name||name}/>)}</datalist>
        {showTempLegend&&<div className="studio-legend"><h4>Speichertemperaturen</h4><div className="studio-legend-bar"/><div>10–25 °C blau · 25–35 °C hellblau · 35–45 °C türkis · 45–55 °C gelb · 55–65 °C bernstein · 65–75 °C orange · ab 75 °C rot</div></div>}
        <button type="button" className="studio-muted-btn" onClick={()=>setShowTempLegend(v=>!v)}>{showTempLegend?"Legende ausblenden":"Legende zeigen"}</button>
      </aside>}
    </div>
    
  </div>;
}

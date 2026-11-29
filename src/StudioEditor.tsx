import React, { useMemo, useState } from "react";
import { TEMPLATES } from "./model";
import {
  type StudioPlant, type StudioDevice, type StudioPort, type StudioLine, type TemperaturePoint, type XY, type SensorStyle, type HouseAddon, type SidebarWidget, type FreeFlowLine, type BottomTile, type BottomPanel,
  createDevice, createLine, addSensor, parseStudioPlant
} from "./studio-model";
import { StudioDiagram } from "./StudioDiagram";
import { GraphicsGallery } from "./GraphicsGallery";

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
const addonKinds:Record<HouseAddon["kind"],string>={pv:"PV-Modulfeld (SVG)",wallbox:"Wallbox",klima:"Klimagerät",speicher:"Pufferspeicher",grid:"Stromnetz",batterie:"Batterie",sensor:"Sensor / Messwert"};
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
  const [selectedFreeLine,setSelectedFreeLine]=useState<string|null>(null);
  const [drawing,setDrawing]=useState(false);
  const [drawingPoints,setDrawingPoints]=useState<XY[]>([]);
  const [sidebarEditing,setSidebarEditing]=useState(false);
  const [bottomEditing,setBottomEditing]=useState(false);
  const [showGallery,setShowGallery]=useState(false);
  const [selectedAddon,setSelectedAddon]=useState<string|null>(null);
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
  const freeLine=(draft.freeLines||[]).find(l=>l.id===selectedFreeLine);
  const update=(fn:(p:StudioPlant)=>StudioPlant)=>{setDraft(previous=>fn(previous));setDirty(true);};
  const patchDevice=(patch:Partial<StudioDevice>)=>{if(selected)update(p=>({...p,devices:p.devices.map(d=>d.id===selected?{...d,...patch}:d)}));};
  const patchLine=(patch:Partial<StudioLine>)=>{if(selectedLine)update(p=>({...p,lines:p.lines.map(l=>l.id===selectedLine?{...l,...patch}:l)}));};
  const patchFreeLine=(patch:Partial<FreeFlowLine>)=>{if(selectedFreeLine)update(p=>({...p,freeLines:(p.freeLines||[]).map(l=>l.id===selectedFreeLine?{...l,...patch}:l)}));};
  const patchSidebar=(patch:Partial<NonNullable<StudioPlant["sidebar"]>>)=>update(p=>({...p,sidebar:{width:p.sidebar?.width||205,widgets:p.sidebar?.widgets||[],showAuto:p.sidebar?.showAuto??true,...patch}}));
  const patchSidebarWidget=(key:string,patch:Partial<SidebarWidget>)=>patchSidebar({widgets:(draft.sidebar?.widgets||[]).map(w=>w.id===key?{...w,...patch}:w)});
  const patchBottom=(patch:Partial<BottomPanel>)=>update(p=>({...p,bottomPanel:{tiles:p.bottomPanel?.tiles||[],showHeading:p.bottomPanel?.showHeading??true,heading:p.bottomPanel?.heading||"Auf einen Blick",...patch}}));
  const patchTile=(key:string,patch:Partial<BottomTile>)=>update(p=>({...p,bottomPanel:{...p.bottomPanel,tiles:(p.bottomPanel?.tiles||[]).map(t=>t.id===key?{...t,...patch}:t)}}));
  const addTile=(kind:BottomTile["kind"])=>{
    const names:Record<BottomTile["kind"],string>={sensor:"Sensorwert",chart:"Verlaufsdiagramm",group:"Mehrere Messwerte",text:"Infotext",link:"Dashboard öffnen"};
    const tile:BottomTile={id:id(),kind,title:names[kind],category:kind==="link"?"gebaeude":"energie",size:kind==="group"||kind==="chart"?"medium":"small",enabled:true,
      ...(kind==="chart"?{hours:24}:{}),
      ...(kind==="group"?{entityIds:[]}:{}),
      ...(kind==="text"?{text:"Meine Information"}:{}),
      ...(kind==="link"?{path:"/lovelace/0",text:"Zur Übersicht"}:{})};
    patchBottom({tiles:[...(draft.bottomPanel?.tiles||[]),tile]});
    setMessage("Neue Glaskachel hinzugefügt. Entität, Größe und Anzeige rechts konfigurieren, dann speichern.");
  };
  const reorderTile=(index:number,delta:number)=>{
    const original=draft.bottomPanel?.tiles||[],target=index+delta;
    if(target<0||target>=original.length)return;
    const reordered=[...original];
    [reordered[index],reordered[target]]=[reordered[target],reordered[index]];
    patchBottom({tiles:reordered});
  };
  const uploadHouseImage=async(which:"day"|"night",file:File)=>{
    if(!device||device.type!=="wohnhaus")return;
    if(!file.type.startsWith("image/")){setMessage("Bitte ein Bild (JPEG, PNG oder WebP) auswählen.");return;}
    try{
      const url=URL.createObjectURL(file);
      const img=new Image();
      try{img.src=url;await img.decode();}finally{URL.revokeObjectURL(url);}
      const scale=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight));
      const canvas=document.createElement("canvas");
      canvas.width=Math.round(img.naturalWidth*scale);canvas.height=Math.round(img.naturalHeight*scale);
      const ctx=canvas.getContext("2d");if(!ctx)throw Error("Canvas nicht verfügbar");
      ctx.drawImage(img,0,0,canvas.width,canvas.height);
      const encoded=canvas.toDataURL("image/jpeg",.84);
      if(encoded.length>900000)throw Error("Bild ist zu groß. Bitte kleinere JPG-Datei verwenden.");
      patchDevice({houseImages:{...device.houseImages,[which]:encoded}});
      setMessage((which==="day"?"Tag-":"Nacht-")+"bild übernommen. Änderungen noch speichern.");
    }catch(error){setMessage("Bild konnte nicht geladen werden: "+(error instanceof Error?error.message:"Dateifehler"));}
  };
  const uploadArtImage=async(file:File)=>{
    if(!device)return;
    const targetId=device.id;
    if(!["image/png","image/webp","image/jpeg"].includes(file.type)){
      setMessage("Bitte ein PNG, WebP oder JPG verwenden. Transparenz bleibt bei PNG/WebP erhalten.");return;
    }
    try{
      const data=await new Promise<string>((resolve,reject)=>{
        const reader=new FileReader();
        reader.onerror=()=>reject(Error("Lesefehler"));
        reader.onload=()=>resolve(String(reader.result||""));
        reader.readAsDataURL(file);
      });
      if(data.length>1800000)throw Error("Maximal 1,3 MB. Bitte als komprimiertes WebP speichern.");
      update(p=>({...p,devices:p.devices.map(d=>d.id===targetId?{...d,artImage:data}:d)}));
      setMessage("3D-Objektbild übernommen. Transparenz und Perspektive bleiben erhalten. Bitte speichern.");
    }catch(error){setMessage("Objektbild konnte nicht übernommen werden: "+(error instanceof Error?error.message:"Dateifehler"));}
  };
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
    update(p=>({...p,devices:[...p.devices,d]}));setSelected(d.id);setSelectedLine(null);setSelectedFreeLine(null);setSidebarEditing(false);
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
      setSelectedLine(connection.id);setSelectedFreeLine(null);setSelected(null);setSidebarEditing(false);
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
    else if(freeLine){update(p=>({...p,freeLines:(p.freeLines||[]).filter(l=>l.id!==freeLine.id)}));setSelectedFreeLine(null);}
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
    patchDevice({ports:[...device.ports,{id:id(),label:"Neuer Anschluss",medium,role:"neutral",side:"right",height:50,x:50,y:50}]});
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
  const selectLine=(lineId:string)=>{setBottomEditing(false);setDrawing(false);setDrawingPoints([]);setSelectedLine(lineId);setSelectedFreeLine(null);setSelected(null);setSidebarEditing(false);setShowInspector(true);};
  const selectFreeLine=(id:string)=>{setBottomEditing(false);setDrawing(false);setDrawingPoints([]);setSelectedFreeLine(id);setSelectedLine(null);setSelected(null);setSidebarEditing(false);setShowInspector(true);};
  const storeDrawnLine=(points:XY[])=>{
    if(points.length<2)return;
    const valid=points.slice(0,40).map(p=>({x:Math.round(p.x),y:Math.round(p.y)}));
    const newLine:FreeFlowLine={id:id(),name:"Neonleitung",color:"#6ad9ff",width:3,glow:true,points:valid};
    update(p=>({...p,freeLines:[...(p.freeLines||[]),newLine]}));
    setSelectedFreeLine(newLine.id);setSelectedLine(null);setSelected(null);setDrawing(false);setDrawingPoints([]);
    setShowInspector(true);
    setMessage("Neonleitung direkt im Hausbild gezeichnet. Farbe und Stärke rechts einstellen. Danach Speichern.");
  };
  const finishDrawing=()=>{
    if(drawingPoints.length<2){setMessage("Mindestens zwei Stellen im Bild anklicken oder mit gedrückter Maus eine Linie zeichnen.");return;}
    storeDrawnLine(drawingPoints);
  };
  const enterDrawing=()=>{
    setDrawing(true);setDrawingPoints([]);setSelected(null);setSelectedLine(null);setSelectedFreeLine(null);
    setPending(null);setSidebarEditing(false);
    setMessage("ZEICHNEN: Auf das Hausbild klicken für Eckpunkte oder mit gedrückter Maustaste eine Linie frei ziehen. Anschließend „Fertig“.");
  };
  const chooseDevice=(deviceId:string)=>{setBottomEditing(false);setDrawing(false);setDrawingPoints([]);setSelected(deviceId);setSelectedLine(null);setSelectedFreeLine(null);setSidebarEditing(false);setShowInspector(true);};
  return <div className="studio-editor">
    <div className="studio-toolbar">
      <div className="studio-toolbar-title"><strong>ENERGY STUDIO</strong><span>EDITOR</span></div>
      <span className="studio-toolbar-count">{draft.devices.length} Objekte · {draft.lines.length} Leitungen</span>
      <button title="Komponenten" onClick={()=>setShowPalette(v=>!v)} type="button">＋</button>
      <button type="button" className={showGallery?"studio-active":""} onClick={()=>setShowGallery(v=>!v)} title="Alle 3D-Komponentengrafiken ansehen">▦ Grafikübersicht</button>
      <button title="Eigenschaften" onClick={()=>setShowInspector(v=>!v)} type="button">⚙</button>
      <button title="Sidebar bearbeiten" className={sidebarEditing?"studio-active":""} onClick={()=>{setSidebarEditing(true);setBottomEditing(false);setSelected(null);setSelectedLine(null);setSelectedFreeLine(null);setShowInspector(true);}} type="button">☷ Sidebar</button>
      <button title="Untere Glas-Kacheln bearbeiten" className={bottomEditing?"studio-active":""} onClick={()=>{setBottomEditing(true);setSidebarEditing(false);setSelected(null);setSelectedLine(null);setSelectedFreeLine(null);setDrawing(false);setDrawingPoints([]);setShowInspector(true);}} type="button">▦ Untere Kacheln</button>
      <button title="Im Hausbild frei zeichnen" className={drawing?"studio-active":""} onClick={drawing?()=>{setDrawing(false);setDrawingPoints([]);setMessage("Zeichnen abgebrochen.");}:enterDrawing} type="button">{drawing?"✕ Zeichnen abbrechen":"✎ Leitung zeichnen"}</button>
      {drawing&&<button type="button" className="studio-save" onClick={finishDrawing} disabled={drawingPoints.length<2}>✓ Leitung fertig</button>}
      {drawing&&drawingPoints.length>0&&<button type="button" onClick={()=>setDrawingPoints(p=>p.slice(0,-1))}>↶ Letzter Punkt</button>}
      <button title="Anlage als JSON sichern" onClick={fileDownload} type="button">↓</button>
      <label className="studio-import" title="JSON-Anlage importieren">↑<input type="file" accept=".json,application/json" hidden onChange={e=>{void importFile(e);}}/></label>
      <button title="Neue leere Anlage" type="button" onClick={()=>{if(window.confirm("Arbeitsfläche vollständig leeren? Bestehende Objekte und Leitungen werden entfernt. Erst nach Speichern dauerhaft.")){setDraft({schema:2,name:draft.name,devices:[],lines:[]});setDirty(true);setSelected(null);setSelectedLine(null);setPending(null);setMessage("Leere Anlage");}}}>Neu</button>
      <button className="studio-save" type="button" onClick={save} disabled={(!dirty&&!forceSave)||saving}>{saving?"Speichere …":"Speichern"}</button>
      <button className="studio-close" type="button" onClick={onClose}>Schließen</button>
    </div>
    {showGallery?<GraphicsGallery onClose={()=>setShowGallery(false)} onAdd={type=>{add(type);setShowGallery(false);}}/>:<div className="studio-panels">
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
          <label className="studio-zoom-control" title="Darstellungszoom in Home Assistant">HA-Zoom {(draft.canvasZoom??1).toFixed(1)}×
            <input type="range" min=".5" max="2.5" step=".1" value={draft.canvasZoom??1} onChange={e=>update(p=>({...p,canvasZoom:Number(e.target.value)}))}/>
          </label>
          <span>{drawing?"Zeichnen: klicken = Eckpunkt · Maus ziehen = Freihand":pending?"● Zielanschluss wählen":"Objekte · Neonleitungen · Sensoren ziehen"}</span>
          <div className="studio-view-shift"><label>Bild X <input type="number" step="10" value={draft.canvasShiftX??0} onChange={e=>update(p=>({...p,canvasShiftX:Number(e.target.value)||0}))}/></label>
          <label>Bild Y <input type="number" step="10" value={draft.canvasShiftY??0} onChange={e=>update(p=>({...p,canvasShiftY:Number(e.target.value)||0}))}/></label></div>
          {pending&&<button type="button" onClick={()=>{setPending(null);setMessage("Verbindung abgebrochen");}}>Verbindung abbrechen</button>}
        </div>
        <div className="studio-canvas">
          <StudioDiagram plant={draft} states={states} editing selectedDevice={selected} selectedLine={selectedLine} selectedFreeLine={selectedFreeLine}
            drawing={drawing} drawingPoints={drawingPoints}
            onDrawPoint={p=>setDrawingPoints(old=>old.length<40?[...old,p]:old)}
            onDrawStroke={points=>storeDrawnLine(points)}
            onPickFreeLine={selectFreeLine}
            onMoveFreePoint={(lineId,index,xy)=>update(p=>({...p,freeLines:(p.freeLines||[]).map(l=>l.id===lineId?{...l,points:l.points.map((pt,i)=>i===index?xy:pt)}:l)}))}
            onPickHouseAddon={(deviceId,addonId)=>{setSelected(deviceId);setSelectedAddon(addonId);setSidebarEditing(false);setShowInspector(true);}}
            onMoveHouseAddon={(deviceId,addonId,x,y)=>update(p=>({...p,devices:p.devices.map(d=>d.id===deviceId?{...d,houseAddons:(d.houseAddons||[]).map(a=>a.id===addonId?{...a,x,y}:a)}:d)}))}
            onPickDevice={chooseDevice} onPickLine={selectLine} onPickPort={pickPort} onConnectPorts={connectDirect}
            portEditing={portMenu&&!!selected}
            onMovePort={(deviceId,portId,x,y)=>update(p=>({...p,devices:p.devices.map(d=>d.id===deviceId?{...d,ports:d.ports.map(port=>port.id===portId?{...port,x,y}:port)}:d)}))}
            onAddPortAt={(deviceId,x,y)=>update(p=>({...p,devices:p.devices.map(d=>d.id===deviceId?{...d,ports:[...d.ports,{id:id(),label:"Bildanschluss",medium:TEMPLATES.find(t=>t.id===d.type)?.kind==="electric"?"electric":"thermal",role:"neutral",side:"left",height:50,x,y}]}:d)}))}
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
        {bottomEditing&&<div className="studio-bottom-preview">
          <strong>Vorschau der unteren Kacheln</strong>
          <div className="studio-bottom-preview-grid">{(draft.bottomPanel?.tiles||[]).filter(t=>t.enabled!==false).map(t=><div key={t.id} className={"studio-bottom-preview-tile "+(t.size||"small")}>
            <span>{t.category||"energie"}</span><b>{t.title}</b><small>{t.kind==="link"?t.path||"Dashboard":t.kind==="text"?t.text||"Infotext":t.kind==="group"?(t.entityIds||[]).filter(Boolean).length+" Sensoren":t.entityId||"Sensor auswählen"}</small>
          </div>)}{!(draft.bottomPanel?.tiles||[]).some(t=>t.enabled!==false)&&<span>Füge rechts eine Kachel hinzu.</span>}</div>
        </div>}
        <div className="studio-message">{message}</div>
      </main>
      {showInspector&&<aside className="studio-inspector">
        <h3>{bottomEditing?"Glas-Kacheln":sidebarEditing?"Seitenleiste":"Eigenschaften"}</h3>
        {bottomEditing?<div className="studio-inspector-form studio-bottom-editor">
          <p className="studio-kind">Zusätzliche Kacheln unter dem Anlagenbild · individuell pro Energy-Studio-Karte</p>
          <label className="studio-setting-row"><span>Überschrift anzeigen</span><input type="checkbox" checked={draft.bottomPanel?.showHeading!==false} onChange={e=>patchBottom({showHeading:e.target.checked})}/></label>
          {draft.bottomPanel?.showHeading!==false&&<label>Bereichstitel<input value={draft.bottomPanel?.heading||"Auf einen Blick"} onChange={e=>patchBottom({heading:e.target.value})}/></label>}
          <strong>Neue Kachel hinzufügen</strong>
          <div className="studio-bottom-add-buttons">
            {([["sensor","Livewert"],["chart","Diagramm"],["group","Mehrfachwerte"],["text","Text"],["link","Navigation"]] as const).map(([kind,label])=><button type="button" key={kind} onClick={()=>addTile(kind)}>＋ {label}</button>)}
          </div>
          <small>Sensor- und Diagrammkacheln öffnen beim Anklicken ihre Details. Navigationskacheln wechseln zu einer HA-Dashboard-Adresse.</small>
          {(draft.bottomPanel?.tiles||[]).map((tile,i)=><details className="studio-accordion studio-bottom-tile-editor" key={tile.id} open={undefined}>
            <summary><span className="studio-bottom-tile-index">{i+1}</span> {tile.title||"Unbenannt"} <span className="studio-tile-meta">{tile.kind}</span></summary>
            <div className="studio-bottom-edit-controls">
              <button type="button" disabled={i===0} onClick={()=>reorderTile(i,-1)}>↑ Nach oben</button>
              <button type="button" disabled={i===(draft.bottomPanel?.tiles||[]).length-1} onClick={()=>reorderTile(i,1)}>↓ Nach unten</button>
              <button type="button" className="studio-danger" onClick={()=>patchBottom({tiles:draft.bottomPanel!.tiles.filter(t=>t.id!==tile.id)})}>Entfernen</button>
            </div>
            <label className="studio-setting-row"><span>Kachel anzeigen</span><input type="checkbox" checked={tile.enabled!==false} onChange={e=>patchTile(tile.id,{enabled:e.target.checked})}/></label>
            <label>Titel<input value={tile.title} onChange={e=>patchTile(tile.id,{title:e.target.value})}/></label>
            <label>Bereich<select value={tile.category||"energie"} onChange={e=>patchTile(tile.id,{category:e.target.value as BottomTile["category"]})}>
              <option value="energie">Energie</option><option value="heizung">Heizung</option><option value="wasser">Wasser</option><option value="gebaeude">Gebäude</option><option value="sonstiges">Sonstiges</option>
            </select></label>
            <label>Breite<select value={tile.size||"small"} onChange={e=>patchTile(tile.id,{size:e.target.value as BottomTile["size"]})}>
              <option value="small">Klein</option><option value="medium">Mittel</option><option value="wide">Breit</option>
            </select></label>
            {(tile.kind==="sensor"||tile.kind==="chart")&&<label>Home-Assistant-Entität<input list="studio-entities" placeholder="sensor..." value={tile.entityId||""} onChange={e=>patchTile(tile.id,{entityId:e.target.value})}/></label>}
            {tile.kind==="sensor"&&<label>Einheit überschreiben (optional)<input placeholder="Automatisch" value={tile.unit||""} maxLength={20} onChange={e=>patchTile(tile.id,{unit:e.target.value})}/></label>}
            {tile.kind==="chart"&&<label>Diagramm-Zeitraum<select value={tile.hours||24} onChange={e=>patchTile(tile.id,{hours:Number(e.target.value)})}><option value={6}>6 Stunden</option><option value={24}>24 Stunden</option><option value={168}>7 Tage</option></select></label>}
            {tile.kind==="group"&&<div className="studio-bottom-group-inputs"><strong>Messwerte (bis zu 6)</strong>
              {Array.from({length:Math.max(3,tile.entityIds?.length||0)},(_,k)=><label key={k}>Sensor {k+1}
                <input list="studio-entities" placeholder="sensor..." value={tile.entityIds?.[k]||""} onChange={e=>{
                  const ids=[...(tile.entityIds||[])];while(ids.length<=k)ids.push("");ids[k]=e.target.value;patchTile(tile.id,{entityIds:ids});
                }}/></label>)}
              {(tile.entityIds?.length||0)<6&&<button type="button" onClick={()=>patchTile(tile.id,{entityIds:[...(tile.entityIds||[]),""]})}>＋ Weiterer Sensor</button>}
            </div>}
            {(tile.kind==="text"||tile.kind==="link")&&<label>{tile.kind==="text"?"Infotext":"Beschreibung"}<textarea rows={3} value={tile.text||""} maxLength={1000} onChange={e=>patchTile(tile.id,{text:e.target.value})}/></label>}
            {tile.kind==="link"&&<label>HA-Dashboard-Pfad (z. B. /lovelace/heizung)<input placeholder="/lovelace/heizung" value={tile.path||""} onChange={e=>patchTile(tile.id,{path:e.target.value})}/></label>}
            <label>Akzentfarbe<input type="color" value={tile.color||"#89cabc"} onChange={e=>patchTile(tile.id,{color:e.target.value})}/></label>
          </details>)}
          {!(draft.bottomPanel?.tiles||[]).length&&<p className="studio-empty">Hier erscheinen deine zusätzlichen Karten, zum Beispiel PV-Ertrag, Speichertemperatur oder der Link zur Heizungsseite.</p>}
        </div>:sidebarEditing?<div className="studio-inspector-form studio-sidebar-editor">
          <p className="studio-kind">Sidebar · eigene Einstellungen pro Dashboard-Karte</p>
          <label>Breite: {draft.sidebar?.width||205} px
            <input type="range" min="150" max="380" step="5" value={draft.sidebar?.width||205} onChange={e=>patchSidebar({width:Number(e.target.value)})}/>
          </label>
          <label className="studio-setting-row"><span>Geräte automatisch auflisten</span><input type="checkbox" checked={draft.sidebar?.showAuto!==false} onChange={e=>patchSidebar({showAuto:e.target.checked})}/></label>
          <button type="button" onClick={()=>{
            const types=["wohnhaus","pv_anlage","stromnetz","batteriespeicher","schichtspeicher","warmwasserspeicher","waermepumpe","wallbox","pelletheizung","holzvergaser"];
            patchSidebar({showAuto:false,widgets:draft.devices.filter(d=>types.includes(d.type)).map(d=>({id:id(),kind:"device",title:d.name,deviceId:d.id,enabled:true}))});
          }}>Automatische Geräte in bearbeitbare Liste übernehmen</button>
          <div className="studio-addon-actions">
            {(["device","sensor","text","clock"] as SidebarWidget["kind"][]).map(kind=><button type="button" key={kind} onClick={()=>patchSidebar({widgets:[...(draft.sidebar?.widgets||[]),{id:id(),kind,title:kind==="device"?"Gerät":kind==="sensor"?"Livewert":kind==="clock"?"Uhrzeit":"Notiz",enabled:true}]})}>＋ {kind==="device"?"Gerät":kind==="sensor"?"Sensor":kind==="clock"?"Uhrzeit":"Text"}</button>)}
          </div>
          {(draft.sidebar?.widgets||[]).map((w,i)=><div className="studio-subpanel" key={w.id}>
            <div className="studio-subhead"><strong>{i+1}. {w.title}</strong><button title="Entfernen" type="button" onClick={()=>patchSidebar({widgets:draft.sidebar!.widgets.filter(x=>x.id!==w.id)})}>×</button></div>
            <label className="studio-setting-row"><span>Anzeigen</span><input type="checkbox" checked={w.enabled!==false} onChange={e=>patchSidebarWidget(w.id,{enabled:e.target.checked})}/></label>
            <label>Titel<input value={w.title} onChange={e=>patchSidebarWidget(w.id,{title:e.target.value})}/></label>
            {w.kind==="device"&&<label>Objekt<select value={w.deviceId||""} onChange={e=>patchSidebarWidget(w.id,{deviceId:e.target.value})}><option value="">Bitte auswählen</option>{draft.devices.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}</select></label>}
            {w.kind==="sensor"&&<label>HA-Entität<input list="studio-entities" placeholder="sensor..." value={w.entityId||""} onChange={e=>patchSidebarWidget(w.id,{entityId:e.target.value})}/></label>}
            {w.kind==="text"&&<label>Text<textarea rows={3} value={w.text||""} maxLength={400} onChange={e=>patchSidebarWidget(w.id,{text:e.target.value})}/></label>}
            <div className="studio-subhead"><button type="button" disabled={i===0} onClick={()=>{const ar=[...draft.sidebar!.widgets];[ar[i-1],ar[i]]=[ar[i],ar[i-1]];patchSidebar({widgets:ar})}}>↑</button><button type="button" disabled={i===draft.sidebar!.widgets.length-1} onClick={()=>{const ar=[...draft.sidebar!.widgets];[ar[i],ar[i+1]]=[ar[i+1],ar[i]];patchSidebar({widgets:ar})}}>↓</button></div>
          </div>)}
        </div>:device?<div className="studio-inspector-form">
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
            <strong>⌂ Tag- und Nachtansicht</strong>
            <small>Deine Hausbilder bleiben privat in der Anlagenkonfiguration und werden nicht im öffentlichen GitHub-Repository gespeichert. Für Synchronisation die HA-Integration verwenden.</small>
            <label>Helles Tagesbild
              <input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>{const f=e.currentTarget.files?.[0];if(f)void uploadHouseImage("day",f);e.currentTarget.value="";}}/>
            </label>
            {device.houseImages?.day&&<div className="studio-image-loaded"><span>✓ Tagesbild vorhanden</span><button type="button" onClick={()=>patchDevice({houseImages:{...device.houseImages,day:undefined}})}>Entfernen</button></div>}
            <label>Dunkleres Abend-/Nachtbild
              <input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>{const f=e.currentTarget.files?.[0];if(f)void uploadHouseImage("night",f);e.currentTarget.value="";}}/>
            </label>
            {device.houseImages?.night&&<div className="studio-image-loaded"><span>✓ Nachtbild vorhanden</span><button type="button" onClick={()=>patchDevice({houseImages:{...device.houseImages,night:undefined}})}>Entfernen</button></div>}
            <label>Umschaltung<select value={device.houseImages?.mode||"auto"} onChange={e=>patchDevice({houseImages:{...device.houseImages,mode:e.target.value as "auto"|"day"|"night"}})}>
              <option value="auto">Automatisch nach Uhrzeit</option>
              <option value="day">Immer Tagesbild (Vorschau)</option>
              <option value="night">Immer Nachtbild (Vorschau)</option>
            </select></label>
            {(device.houseImages?.mode||"auto")==="auto"&&<div className="studio-columns">
              <label>Tag ab (Uhr)<input type="number" min="0" max="23" value={device.houseImages?.dayFrom??7} onChange={e=>patchDevice({houseImages:{...device.houseImages,dayFrom:Math.min(23,Math.max(0,Number(e.target.value)||0))}})}/></label>
              <label>Nacht ab (Uhr)<input type="number" min="0" max="23" value={device.houseImages?.nightFrom??19} onChange={e=>patchDevice({houseImages:{...device.houseImages,nightFrom:Math.min(23,Math.max(0,Number(e.target.value)||0))}})}/></label>
            </div>}
            <strong>⌁ Technikelemente & Messpunkte</strong>
            <small>PV bleibt fest im hochgeladenen Foto. Die Elemente darunter sind transparente Vektorgrafiken, direkt im Hausbild verschiebbar. Positionen im Bild mit der Maus ziehen.</small>
            <small>Modulare Elemente liegen perspektivisch im Hausbild. Pro PV-Kreis eigene Sensoren möglich. Positionen gelten relativ zur Illustration.</small>
            <div className="studio-addon-actions">
              {(Object.keys(addonKinds) as HouseAddon["kind"][]).filter(kind=>kind!=="pv").map(kind=><button key={kind} type="button" onClick={()=>patchDevice({houseAddons:[...(device.houseAddons||[]),{id:id(),kind,label:addonKinds[kind]+" "+((device.houseAddons||[]).filter(a=>a.kind===kind).length+1),x:kind==="sensor"?45:kind==="wallbox"?79:kind==="klima"?65:kind==="grid"?10:65,y:kind==="sensor"?48:kind==="wallbox"?70:kind==="klima"?74:kind==="grid"?40:74,cols:4,rows:2,enabled:true}]})}>＋ {addonKinds[kind]}</button>)}
            </div>
            {(device.houseAddons||[]).map(a=><details key={a.id} className="studio-accordion studio-addon">
              <summary>{selectedAddon===a.id?"◎ ":a.enabled===false?"○ ":"● "}{a.label}</summary>
              <label>Bezeichnung<input value={a.label} onChange={e=>patchDevice({houseAddons:device.houseAddons!.map(o=>o.id===a.id?{...o,label:e.target.value}:o)})}/></label>
              <label className="studio-setting-row"><span>Anzeigen</span><input type="checkbox" checked={a.enabled!==false} onChange={e=>patchDevice({houseAddons:device.houseAddons!.map(o=>o.id===a.id?{...o,enabled:e.target.checked}:o)})}/></label>
              <div className="studio-columns">
                <label>Position X (%)<input type="number" min="0" max="100" value={a.x} onChange={e=>patchDevice({houseAddons:device.houseAddons!.map(o=>o.id===a.id?{...o,x:Math.min(100,Math.max(0,Number(e.target.value)||0))}:o)})}/></label>
                <label>Position Y (%)<input type="number" min="0" max="100" value={a.y} onChange={e=>patchDevice({houseAddons:device.houseAddons!.map(o=>o.id===a.id?{...o,y:Math.min(100,Math.max(0,Number(e.target.value)||0))}:o)})}/></label>
              </div>
              {a.kind!=="sensor"&&a.kind!=="pv"&&<label>Symbolgröße {a.size||1}×<input type="range" min=".5" max="3" step=".1" value={a.size||1} onChange={e=>patchDevice({houseAddons:device.houseAddons!.map(o=>o.id===a.id?{...o,size:Number(e.target.value)}:o)})}/></label>}
              {a.kind!=="sensor"&&<div className="studio-presentation">
                {([["free","Freigestellt"],["platform","Sockel"],["frame","Rahmen"]] as const).map(([v,n])=><button type="button" key={v} className={(a.visualStyle||"free")===v?"active":""} onClick={()=>patchDevice({houseAddons:device.houseAddons!.map(o=>o.id===a.id?{...o,visualStyle:v}:o)})}>{n}</button>)}
              </div>}
              <label>Deckkraft: {Math.round((a.visualOpacity??1)*100)} %<input type="range" min="10" max="100" step="5" value={Math.round((a.visualOpacity??1)*100)} onChange={e=>patchDevice({houseAddons:device.houseAddons!.map(o=>o.id===a.id?{...o,visualOpacity:Number(e.target.value)/100}:o)})}/></label>
              {a.kind!=="sensor"&&<label className="studio-setting-row"><span>Objektschatten</span><input type="checkbox" checked={a.visualShadow!==false} onChange={e=>patchDevice({houseAddons:device.houseAddons!.map(o=>o.id===a.id?{...o,visualShadow:e.target.checked}:o)})}/></label>}
              {a.kind==="sensor"&&<label>Sensor-Stil<select value={a.display||"value"} onChange={e=>patchDevice({houseAddons:device.houseAddons!.map(o=>o.id===a.id?{...o,display:e.target.value as SensorStyle}:o)})}>{Object.entries(displayLabels).map(([v,n])=><option value={v} key={v}>{n}</option>)}</select></label>}
              {a.kind==="pv"&&<div className="studio-columns">
                <label>Module je Reihe<input type="number" min="1" max="12" value={a.cols||4} onChange={e=>patchDevice({houseAddons:device.houseAddons!.map(o=>o.id===a.id?{...o,cols:Math.min(12,Math.max(1,Number(e.target.value)||1))}:o)})}/></label>
                <label>Reihen<input type="number" min="1" max="8" value={a.rows||2} onChange={e=>patchDevice({houseAddons:device.houseAddons!.map(o=>o.id===a.id?{...o,rows:Math.min(8,Math.max(1,Number(e.target.value)||1))}:o)})}/></label>
              </div>}
              {a.kind==="sensor"&&<label>Sensorgröße {(a.size||1).toFixed(1)}×<input type="range" min=".5" max="3" step=".1" value={a.size||1} onChange={e=>patchDevice({houseAddons:device.houseAddons!.map(o=>o.id===a.id?{...o,size:Number(e.target.value)}:o)})}/></label>}
              <label>Home-Assistant-Sensor<input list="studio-entities" placeholder="sensor..." value={a.entityId||""} onChange={e=>patchDevice({houseAddons:device.houseAddons!.map(o=>o.id===a.id?{...o,entityId:e.target.value}:o)})}/></label>
              <button type="button" className="studio-danger" onClick={()=>patchDevice({houseAddons:device.houseAddons!.filter(o=>o.id!==a.id)})}>Element entfernen</button>
            </details>)}
          </div>}
          {device.type!=="wohnhaus"&&device.type!=="gebaude"&&<div className="studio-subpanel">
            <strong>Gerendertes 3D-Objekt</strong>
            <small>Hier kannst du eine freigestellte PNG- oder WebP-Grafik nutzen. Sie ersetzt die bisherige SVG-Zeichnung und bleibt zusammen mit der Anlage gespeichert.</small>
            <label>Eigene 3D-Grafik hochladen
              <input type="file" accept="image/png,image/webp,image/jpeg" onChange={e=>{const f=e.currentTarget.files?.[0];if(f)void uploadArtImage(f);e.currentTarget.value="";}}/>
            </label>
            {device.artImage&&<div className="studio-image-loaded"><span>✓ Gerenderte Grafik aktiv</span><button type="button" onClick={()=>patchDevice({artImage:undefined})}>SVG verwenden</button></div>}
          </div>}
          <h4>Darstellung</h4>
          <div className="studio-presentation">
            {([["free","Freigestellt"],["platform","3D-Sockel"],["frame","Rahmen"]] as const).map(([v,n])=><button type="button" key={v} className={(device.visualStyle||"free")===v?"active":""} onClick={()=>patchDevice({visualStyle:v})}>{n}</button>)}
          </div>
          <label>Deckkraft: {Math.round((device.visualOpacity??1)*100)} %<input type="range" min="10" max="100" step="5" value={Math.round((device.visualOpacity??1)*100)} onChange={e=>patchDevice({visualOpacity:Number(e.target.value)/100})}/></label>
          <label className="studio-setting-row"><span>Weicher Objektschatten</span><input type="checkbox" checked={device.visualShadow!==false} onChange={e=>patchDevice({visualShadow:e.target.checked})}/></label>
          <small>Freigestellt: nur das Objekt. Sockel: 3D-Plattform. Rahmen: dunkle Glas-Kachel. Alle Einstellungen gelten nur für dieses Objekt.</small>
          <h4>Objekt</h4>
          <label>Name<input value={device.name} onChange={e=>patchDevice({name:e.target.value})}/></label>
          {device.type==="textfeld"&&<label>Text / Hinweis<textarea rows={5} maxLength={1000} value={device.textContent||""} placeholder="Hier deinen eigenen Text eingeben …" onChange={e=>patchDevice({textContent:e.target.value})}/></label>}
          {device.type==="diagramm"&&<small>Das Diagramm verwendet den unter „Hauptsensor“ angegebenen HA-Sensor und dessen Messwerte der letzten 24 Stunden.</small>}
          {device.entityId&&<label>Sensor-Darstellung
            <select value={device.display||"value"} onChange={e=>patchDevice({display:e.target.value as SensorStyle})}>
              {Object.entries(displayLabels).map(([v,n])=><option key={v} value={v}>{n}</option>)}
            </select>
          </label>}
          {device.type==="wohnhaus"&&<label>Hausgröße <span>{Math.round(device.width)} px</span><input type="range" min="300" max="950" step="10" value={device.width} onChange={e=>patchDevice({width:Number(e.target.value),height:Math.round(Number(e.target.value)*.68)})}/></label>}
          {device.type!=="gebaude"&&<label>Sensorgröße: {(device.sensorScale??1).toFixed(1)}×<input type="range" min=".3" max="3" step=".1" value={device.sensorScale??1} onChange={e=>patchDevice({sensorScale:Number(e.target.value)})}/></label>}
          <div className="studio-columns">
            <label>Breite (px)<SizeInput key={device.id+"-w"} value={device.width} min={65} max={950} onCommit={width=>patchDevice({width})}/></label>
            <label>Höhe (px)<SizeInput key={device.id+"-h"} value={device.height} min={70} max={650} onCommit={height=>patchDevice({height})}/></label>
          </div>
          {(isTank(device.type)||device.type==="wassertank")&&<label>{device.type==="wassertank"?"Tankvolumen (L)":"Speichervolumen (L)"}<input type="number" min="1" value={device.volumeLiters||0} onChange={e=>patchDevice({volumeLiters:Number(e.target.value)||0})}/></label>}
          {["pumpe","mischventil","absperrventil","heizkreis","pelletheizung","holzvergaser","waermepumpe"].includes(device.type)&&
            <label className="studio-setting-row"><span>Statuspunkt</span><input type="checkbox" checked={device.showStatus!==false} onChange={e=>patchDevice({showStatus:e.target.checked})}/></label>}
          {device.type==="wassertank"&&<small>Regenwasser-/Brauchwassertank. Der Hauptsensor kann z. B. sensor.regenwasser_fuellstand (%, L oder m³) sein.</small>}
          <label>{device.type==="wassertank"?"Füllstandsensor":"Hauptsensor"} <input list="studio-entities" placeholder="sensor..." value={device.entityId||""} onChange={e=>patchDevice({entityId:e.target.value})}/></label>
          <button type="button" className={"studio-section-toggle"+(portMenu?" active":"")} onClick={()=>setPortMenu(v=>!v)}>◎ Anschlüsse ({device.ports.length}) {portMenu?"· Bild bearbeiten":"⌄"}</button>
          {portMenu&&<div className="studio-collapsible">
          <small>Neuen Anschluss: im ausgewählten Bild doppelklicken. Anschlüsse verschieben: Punkt mit der Maus ziehen. Zum Verbinden Bildbearbeitung schließen und von Punkt zu Punkt ziehen.</small>
          {device.ports.map(p=><div key={p.id} className="studio-subpanel">
            <div className="studio-subhead"><strong>{p.label}</strong><button type="button" onClick={()=>removePort(p.id)} title="Anschluss entfernen">×</button></div>
            <label>Bezeichnung<input value={p.label} onChange={e=>patchPort(p.id,{label:e.target.value})}/></label>
            <div className="studio-columns">
              <label>Typ<select value={p.role} disabled={p.medium==="electric"} onChange={e=>patchPort(p.id,{role:e.target.value as StudioPort["role"]})}>
                <option value="supply">Vorlauf</option><option value="return">Rücklauf</option><option value="neutral">Universal</option>
              </select></label>
              <label>Seite (alte Anschlüsse)<select disabled={p.x!==undefined} value={p.side} onChange={e=>patchPort(p.id,{side:e.target.value as StudioPort["side"]})}>
                <option value="left">Links</option><option value="right">Rechts</option><option value="top">Oben</option><option value="bottom">Unten</option>
              </select></label>
            </div>
            {p.x!==undefined&&p.y!==undefined&&<div className="studio-columns"><label>Bild X (%)<input type="number" min="0" max="100" value={p.x} onChange={e=>patchPort(p.id,{x:Math.min(100,Math.max(0,Number(e.target.value)))})}/></label><label>Bild Y (%)<input type="number" min="0" max="100" value={p.y} onChange={e=>patchPort(p.id,{y:Math.min(100,Math.max(0,Number(e.target.value)))})}/></label></div>}
            {p.x===undefined&&<label>Randposition {p.height}%<input type="range" min="0" max="100" step="1" value={p.height} onChange={e=>patchPort(p.id,{height:Number(e.target.value)})}/></label>}
            {p.x===undefined&&<button type="button" onClick={()=>patchPort(p.id,{x:50,y:50})}>Im Bild positionieren</button>}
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
              <label>Sensorgröße {(t.size??device.sensorScale??1).toFixed(1)}×<input type="range" min=".3" max="3" step=".1" value={t.size??device.sensorScale??1} onChange={e=>patchTemperature(t.id,{size:Number(e.target.value)})}/></label>
              <label>Messhöhe {t.height}% (0% oben)<input type="range" min="0" max="100" step="1" value={t.height} onChange={e=>patchTemperature(t.id,{height:Number(e.target.value)})}/></label>
            </div>)}
            <button type="button" onClick={()=>patchDevice({temperatures:[...device.temperatures,{id:id(),label:"Zusätzlicher Messpunkt",height:50,entityId:""}]})}>＋ Temperaturmesspunkt</button>
          </details>}
          <button type="button" className="studio-danger" onClick={remove}>✕ Löschen</button>
        </div>:freeLine?<div className="studio-inspector-form">
          <p className="studio-kind">Freie Neonleitung</p>
          <label>Name<input value={freeLine.name} onChange={e=>patchFreeLine({name:e.target.value})}/></label>
          <label>Farbe<input type="color" value={freeLine.color} onChange={e=>patchFreeLine({color:e.target.value})}/></label>
          <label>Breite {freeLine.width}px<input type="range" min="1" max="20" value={freeLine.width} onChange={e=>patchFreeLine({width:Number(e.target.value)})}/></label>
          <label className="studio-setting-row"><span>Neon-Leuchten</span><input type="checkbox" checked={freeLine.glow!==false} onChange={e=>patchFreeLine({glow:e.target.checked})}/></label>
          <strong>Leitungsführung</strong>
          <button type="button" onClick={()=>patchFreeLine({points:[...freeLine.points,{x:Math.round(freeLine.points.at(-1)!.x+40),y:Math.round(freeLine.points.at(-1)!.y+25)}]})}>＋ Weiteren Punkt hinzufügen</button>
          {freeLine.points.map((pt,i)=><div key={i} className="studio-subpanel"><div className="studio-subhead"><span>Punkt {i+1} ({Math.round(pt.x)} / {Math.round(pt.y)})</span><button type="button" disabled={freeLine.points.length<=2} onClick={()=>patchFreeLine({points:freeLine.points.filter((_,k)=>k!==i)})}>×</button></div></div>)}
          <small>Punkte direkt auf der Grafik ziehen. Leitung verbindet keine HA-Entitäten automatisch.</small>
          <button type="button" className="studio-danger" onClick={remove}>Leitung entfernen</button>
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
    </div>}
    
  </div>;
}

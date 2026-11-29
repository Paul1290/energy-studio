import { TEMPLATES, type Plant } from "./model";

export type Medium = "thermal" | "electric";
export type ThermalRole = "supply" | "return" | "neutral";
export type StudioView = "overview" | "electric" | "heat";
export type SensorStyle = "value" | "dot" | "chart" | "hidden";
export type VisualStyle = "free" | "platform" | "frame";
export type Side = "left" | "right" | "top" | "bottom";
export interface StudioPort {
  id: string;
  label: string;
  medium: Medium;
  role: ThermalRole;
  side: Side;
  height: number; // legacy edge position
  x?:number; // free anchor X within object, 0..100
  y?:number; // free anchor Y within object, 0..100
}
export interface TemperaturePoint {
  id: string;
  label: string;
  height: number; // 0 = top, 100 = bottom
  entityId: string;
  display?: SensorStyle;
  size?: number;
}
export interface HouseAddon {
  id:string;
  kind:"pv"|"wallbox"|"klima"|"speicher"|"grid"|"batterie"|"sensor";
  label:string;
  x:number; // normalized 0..100 position on the building artwork
  y:number;
  cols?:number;
  rows?:number;
  entityId?:string;
  enabled?:boolean;
  display?:SensorStyle;
  size?:number;
  visualStyle?:VisualStyle;
  visualOpacity?:number;
  visualShadow?:boolean;
}
export interface HouseImages {
  day?:string;
  night?:string;
  mode?:"auto"|"day"|"night";
  nightFrom?:number;
  dayFrom?:number;
}
export interface SidebarWidget {
  id:string;
  kind:"device"|"sensor"|"text"|"clock";
  title:string;
  deviceId?:string;
  entityId?:string;
  text?:string;
  enabled?:boolean;
}
export interface StudioSidebarConfig {
  width:number;
  widgets:SidebarWidget[];
  showAuto?:boolean;
}
export interface StudioDevice {
  id: string;
  type: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  ports: StudioPort[];
  temperatures: TemperaturePoint[];
  entityId?: string;
  volumeLiters?: number;
  parentId?: string; // Building container membership (absolute canvas coordinates)
  views?: StudioView[]; // explicit HA page assignments
  display?: SensorStyle;
  showStatus?: boolean;
  sensorScale?:number;
  textContent?:string; // optional rich information text, for UI text fields
  artImage?:string; // locally uploaded transparent rendered 3D object
  visualStyle?:VisualStyle;
  visualOpacity?:number;
  visualShadow?:boolean;
  houseAddons?:HouseAddon[];
  houseImages?:HouseImages;
}
export interface XY {x:number;y:number}
export interface LineSensor {
  id: string;
  label: string;
  entityId: string;
  position: number; // 0..1 along the drawn line
  display?: SensorStyle;
}
export interface StudioLine {
  id: string;
  fromId: string;
  fromPort: string;
  toId: string;
  toPort: string;
  medium: Medium;
  role: ThermalRole;
  width: number;
  waypoints: XY[];
  sensors: LineSensor[];
}
export interface FreeFlowLine {
  id:string;
  name:string;
  points:XY[];
  color:string;
  width:number;
  glow?:boolean;
}
export type BottomTileKind = "sensor" | "chart" | "group" | "text" | "link";
export type BottomTileSize = "small" | "medium" | "wide";
export interface BottomTile {
  id:string;
  kind:BottomTileKind;
  title:string;
  category?:"energie"|"heizung"|"wasser"|"gebaeude"|"sonstiges";
  size?:BottomTileSize;
  enabled?:boolean;
  entityId?:string;
  entityIds?:string[]; // up to six HA entities in the grouped reading
  text?:string;
  path?:string; // HA dashboard pathname, same-origin
  icon?:string; // optional preset id
  unit?:string; // optional custom display unit
  color?:string; // hex colour of small glass-card accent
  hours?:number; // chart 6h, 24h, 7d
}
export interface BottomPanel {
  tiles:BottomTile[];
  showHeading?:boolean;
  heading?:string;
}
export interface StudioPlant {
  schema: 2;
  name: string;
  devices: StudioDevice[];
  lines: StudioLine[];
  sidebar?:StudioSidebarConfig;
  freeLines?:FreeFlowLine[];
  canvasZoom?:number; // 1=auto fit; >1 enlarged HA view
  canvasShiftX?:number;
  canvasShiftY?:number;
  bottomPanel?:BottomPanel;
}
const uid=()=>typeof crypto!=="undefined"&&"randomUUID" in crypto?crypto.randomUUID():Math.random().toString(36).slice(2);
export function createPorts(type:string):StudioPort[] {
  if(type==="wohnhaus")return [
    {id:"grid",label:"Hausstrom",medium:"electric",role:"neutral",side:"left",height:52},
    {id:"pv",label:"PV / Einspeisung",medium:"electric",role:"neutral",side:"top",height:58},
    {id:"wallbox",label:"Wallbox",medium:"electric",role:"neutral",side:"right",height:73},
    {id:"heat",label:"Heizkreis",medium:"thermal",role:"neutral",side:"bottom",height:42}
  ];
  const tpl=TEMPLATES.find(t=>t.id===type);
  if (!tpl) return [];
  const electrical=tpl.kind==="electric";
  const hydraulic=tpl.kind==="heat"||tpl.kind==="hydraulic";
  if(electrical) return [
    {id:"electric_in",label:"Eingang",medium:"electric",role:"neutral",side:"left",height:50},
    {id:"electric_out",label:"Ausgang",medium:"electric",role:"neutral",side:"right",height:50}
  ];
  if(!hydraulic) return [];
  if(type==="wassertank")return [
    {id:"water_in",label:"Zulauf",medium:"thermal",role:"neutral",side:"top",height:35},
    {id:"water_out",label:"Entnahme",medium:"thermal",role:"neutral",side:"right",height:78}
  ];
  if(type==="schichtspeicher"||type==="warmwasserspeicher") return [
    {id:"left_top",label:"Anschluss oben links",medium:"thermal",role:"supply",side:"left",height:18},
    {id:"left_bottom",label:"Anschluss unten links",medium:"thermal",role:"return",side:"left",height:84},
    {id:"right_top",label:"Anschluss oben rechts",medium:"thermal",role:"supply",side:"right",height:18},
    {id:"right_bottom",label:"Anschluss unten rechts",medium:"thermal",role:"return",side:"right",height:84}
  ];
  return [
    {id:"supply",label:"Vorlauf",medium:"thermal",role:"supply",side:"right",height:25},
    {id:"return",label:"Rücklauf",medium:"thermal",role:"return",side:"left",height:76}
  ];
}
export function createDevice(type:string,x=120,y=100,name?:string):StudioDevice {
  const tpl=TEMPLATES.find(t=>t.id===type);
  if(!tpl) throw Error("Unbekannter Komponententyp");
  const isTank=type==="schichtspeicher"||type==="warmwasserspeicher";
  const waterTank=type==="wassertank";
  const isBuilding=type==="gebaude";
  const isHouse=type==="wohnhaus";
  return {
    id:uid(),type,name:name||tpl.label,x,y,width:isHouse?700:isBuilding?360:isTank?118:waterTank?144:type==="pumpe"?96:["temperatursensor","messwertanzeige","statusanzeige"].includes(type)?106:140,
    height:isHouse?475:isBuilding?290:isTank?190:waterTank?152:type==="pumpe"?105:["temperatursensor","messwertanzeige","statusanzeige"].includes(type)?77:130,
    ports:createPorts(type),
    temperatures:isTank?[
      {id:"top",label:"Oben",height:8,entityId:""},
      {id:"middle",label:"Mitte",height:50,entityId:""},
      {id:"bottom",label:"Unten",height:92,entityId:""}
    ]:[],
    visualStyle:"free",visualOpacity:1,visualShadow:true,sensorScale:1,
    houseAddons:isHouse?[]:undefined,
    houseImages:isHouse?{mode:"auto",nightFrom:19,dayFrom:7}:undefined,
    volumeLiters:isTank?1000:waterTank?3000:undefined
  };
}
export function portOf(plant:StudioPlant,deviceId:string,portId:string):StudioPort|undefined {
  return plant.devices.find(d=>d.id===deviceId)?.ports.find(p=>p.id===portId);
}
export function portPoint(d:StudioDevice,p:StudioPort):XY {
  const amount=Math.max(0,Math.min(100,p.height))/100;
  if(p.x!==undefined&&p.y!==undefined)return {x:d.x+d.width*p.x/100,y:d.y+d.height*p.y/100};
  if(p.side==="top")return {x:d.x+d.width*amount,y:d.y};
  if(p.side==="bottom")return {x:d.x+d.width*amount,y:d.y+d.height};
  return {x:d.x+(p.side==="left"?0:d.width),y:d.y+d.height*amount};
}
export function canJoin(a:StudioPort,b:StudioPort):boolean {
  if(a.medium!==b.medium)return false;
  if(a.medium==="thermal"){
    if(a.role==="neutral"||b.role==="neutral")return true;
    return a.role===b.role;
  }
  return true;
}
export function createLine(plant:StudioPlant,fromId:string,fromPort:string,toId:string,toPort:string):StudioLine {
  if(fromId===toId)throw Error("Eine Leitung muss zwei unterschiedliche Objekte verbinden.");
  const a=portOf(plant,fromId,fromPort),b=portOf(plant,toId,toPort);
  if(!a||!b||!canJoin(a,b))throw Error("Die Anschlusstypen passen nicht zusammen.");
  const da=plant.devices.find(d=>d.id===fromId)!,db=plant.devices.find(d=>d.id===toId)!;
  const p1=portPoint(da,a),p2=portPoint(db,b);
  const mid=(p1.x+p2.x)/2;
  // Each line is independent: no automatic union of two supply or return paths.
  return {id:uid(),fromId,fromPort,toId,toPort,medium:a.medium,
    role:a.medium==="electric"?"neutral":a.role==="neutral"?b.role:a.role,width:4,
    waypoints:[{x:mid,y:p1.y},{x:mid,y:p2.y}],sensors:[]};
}
export function addSensor(line:StudioLine):StudioLine{
  return {...line,sensors:[...line.sensors,{id:uid(),label:"Leitungssensor",entityId:"",position:.5}]};
}
export function migrateLegacy(legacy:Plant):StudioPlant {
  const devices=legacy.devices.map(old=>{
    const d=createDevice(old.type,old.x,old.y,old.name);
    d.id=old.id;
    d.entityId=old.bindings?.primary;
    if(old.id==="central")d.volumeLiters=1500;
    if(old.id==="house"||old.id==="eduard")d.volumeLiters=1000;
    return d;
  });
  const result:StudioPlant={schema:2,name:legacy.name,devices,lines:[]};
  const get=(id:string)=>devices.find(d=>d.id===id);
  for(const old of legacy.pipes){
    const from=get(old.source),to=get(old.target);
    if(!from||!to)continue;
    const kind=old.kind==="electric"?"electric":"thermal";
    const fromPort=from.ports.find(p=>p.medium===kind&&p.role!=="return"&&p.side==="right")||
      from.ports.find(p=>p.medium===kind&&p.role!=="return")||from.ports[0];
    const toPort=to.ports.find(p=>p.medium===kind&&p.role===fromPort?.role&&p.side==="left")||
      to.ports.find(p=>p.medium===kind&&p.role===fromPort?.role)||
      to.ports.find(p=>p.medium===kind)||to.ports[0];
    if(!fromPort||!toPort)continue;
    // Legacy connection role is unknown: preserve visibility but do not pretend
    // it describes complete real supply+return hydraulics.
    const line:StudioLine={
      id:old.id,fromId:from.id,fromPort:fromPort.id,toId:to.id,toPort:toPort.id,
      medium:kind,role:kind==="electric"?"neutral":"supply",width:4,
      waypoints:[],sensors:[]
    };
    result.lines.push(line);
  }
  return result;
}
export const DEFAULT_PLANT:StudioPlant={schema:2,name:"Meine Anlage",devices:[],lines:[],freeLines:[]};
const valid=(n:unknown):n is number=>typeof n==="number"&&Number.isFinite(n);
export function parseStudioPlant(raw:unknown):StudioPlant{
  if(!raw||typeof raw!=="object")throw Error("Ungültige Anlagenkonfiguration");
  const p=raw as StudioPlant;
  if(p.schema!==2||typeof p.name!=="string"||!Array.isArray(p.devices)||!Array.isArray(p.lines)||
    p.devices.length>400||p.lines.length>1200)throw Error("Falsches Anlagenformat (Schema 2)");
  const ids=new Set<string>();
  for(const d of p.devices){
    if(!d||typeof d.id!=="string"||ids.has(d.id)||!TEMPLATES.some(t=>t.id===d.type)||
      typeof d.name!=="string"||!valid(d.x)||!valid(d.y)||!valid(d.width)||!valid(d.height)||
      d.width<60||d.height<60||d.width>1000||d.height>1000||!Array.isArray(d.ports)||!Array.isArray(d.temperatures)||
      d.ports.length>30||d.temperatures.length>20)throw Error("Ungültige Komponente");
    ids.add(d.id);
    if(d.parentId!==undefined&&typeof d.parentId!=="string")throw Error("Ungültige Gebäudezuordnung");
    if(d.views!==undefined&&(!Array.isArray(d.views)||d.views.some(v=>!["overview","electric","heat"].includes(v))))throw Error("Ungültige Seitenzuordnung");
    if(d.display!==undefined&&!["value","dot","chart","hidden"].includes(d.display))throw Error("Ungültige Sensor-Darstellung");
    if(d.showStatus!==undefined&&typeof d.showStatus!=="boolean")throw Error("Ungültiger Statuspunkt");
    if(d.sensorScale!==undefined&&(!valid(d.sensorScale)||d.sensorScale<.3||d.sensorScale>3))throw Error("Ungültige Sensorgröße");
    if(d.textContent!==undefined&&(typeof d.textContent!=="string"||d.textContent.length>1000))throw Error("Ungültiger Textfeldinhalt");
    if(d.artImage!==undefined&&(!/^data:image\/(?:png|webp|jpeg);base64,/.test(d.artImage)||d.artImage.length>1800000))
      throw Error("Ungültige Objektgrafik");
    if(d.visualStyle!==undefined&&!["free","platform","frame"].includes(d.visualStyle))throw Error("Ungültiger Objektrahmen");
    if(d.visualOpacity!==undefined&&(!valid(d.visualOpacity)||d.visualOpacity<.1||d.visualOpacity>1))throw Error("Ungültige Transparenz");
    if(d.visualShadow!==undefined&&typeof d.visualShadow!=="boolean")throw Error("Ungültiger Schatten");
    if(d.houseImages!==undefined){
      const im=d.houseImages;
      if(d.type!=="wohnhaus"||typeof im!=="object"||im===null||
        (im.day!==undefined&&(typeof im.day!=="string"||!im.day.startsWith("data:image/")||im.day.length>900000))||
        (im.night!==undefined&&(typeof im.night!=="string"||!im.night.startsWith("data:image/")||im.night.length>900000))||
        (im.mode!==undefined&&!["auto","day","night"].includes(im.mode))||
        (im.dayFrom!==undefined&&(!Number.isInteger(im.dayFrom)||im.dayFrom<0||im.dayFrom>23))||
        (im.nightFrom!==undefined&&(!Number.isInteger(im.nightFrom)||im.nightFrom<0||im.nightFrom>23)))
        throw Error("Ungültige Tag-/Nachtbilder");
    }
    if(d.houseAddons!==undefined){
      if(d.type!=="wohnhaus"||!Array.isArray(d.houseAddons)||d.houseAddons.length>35)throw Error("Ungültige Gebäudeelemente");
      const addonIds=new Set<string>();
      for(const a of d.houseAddons){
        if(!a||typeof a.id!=="string"||addonIds.has(a.id)||!["pv","wallbox","klima","speicher","grid","batterie","sensor"].includes(a.kind)||
          typeof a.label!=="string"||!valid(a.x)||!valid(a.y)||a.x<0||a.x>100||a.y<0||a.y>100||
          (a.cols!==undefined&&(!Number.isInteger(a.cols)||a.cols<1||a.cols>12))||
          (a.rows!==undefined&&(!Number.isInteger(a.rows)||a.rows<1||a.rows>8))||
          (a.entityId!==undefined&&typeof a.entityId!=="string")||
          (a.enabled!==undefined&&typeof a.enabled!=="boolean")||
          (a.display!==undefined&&!["value","dot","chart","hidden"].includes(a.display))||
          (a.size!==undefined&&(!valid(a.size)||a.size<.5||a.size>3))||
          (a.visualStyle!==undefined&&!["free","platform","frame"].includes(a.visualStyle))||
          (a.visualOpacity!==undefined&&(!valid(a.visualOpacity)||a.visualOpacity<.1||a.visualOpacity>1))||
          (a.visualShadow!==undefined&&typeof a.visualShadow!=="boolean"))
          throw Error("Ungültiges Gebäudeelement");
        addonIds.add(a.id);
      }
    }
    const portIds=new Set<string>();
    for(const port of d.ports){
      if(!port||typeof port.id!=="string"||portIds.has(port.id)||!valid(port.height)||port.height<0||port.height>100||
        ((port.x===undefined)!==(port.y===undefined))||
        (port.x!==undefined&&(!valid(port.x)||port.x<0||port.x>100||!valid(port.y)||port.y!<0||port.y!>100))||
        !["left","right","top","bottom"].includes(port.side)||!["thermal","electric"].includes(port.medium)||
        !["supply","return","neutral"].includes(port.role)||typeof port.label!=="string")throw Error("Ungültiger Anschluss");
      portIds.add(port.id);
    }
    const sensorIds=new Set<string>();
    for(const sensor of d.temperatures){
      if(!sensor||typeof sensor.id!=="string"||sensorIds.has(sensor.id)||!valid(sensor.height)||sensor.height<0||sensor.height>100||
        typeof sensor.entityId!=="string"||typeof sensor.label!=="string"||(sensor.display!==undefined&&!["value","dot","chart","hidden"].includes(sensor.display))||
        (sensor.size!==undefined&&(!valid(sensor.size)||sensor.size<.3||sensor.size>3)))throw Error("Ungültiger Temperatursensor");
      sensorIds.add(sensor.id);
    }
  }
  if(p.canvasZoom!==undefined&&(!valid(p.canvasZoom)||p.canvasZoom<.5||p.canvasZoom>3))throw Error("Ungültiger Ansichtszoom");
  if(p.canvasShiftX!==undefined&&(!valid(p.canvasShiftX)||Math.abs(p.canvasShiftX)>1000))throw Error("Ungültige Ansichtsverschiebung");
  if(p.canvasShiftY!==undefined&&(!valid(p.canvasShiftY)||Math.abs(p.canvasShiftY)>1000))throw Error("Ungültige Ansichtsverschiebung");
  if(p.freeLines!==undefined){
    if(!Array.isArray(p.freeLines)||p.freeLines.length>200)throw Error("Ungültige freie Leitungen");
    const freeIds=new Set<string>();
    for(const l of p.freeLines){
      if(!l||typeof l.id!=="string"||freeIds.has(l.id)||typeof l.name!=="string"||
        !Array.isArray(l.points)||l.points.length<2||l.points.length>40||
        l.points.some(pt=>!valid(pt?.x)||!valid(pt?.y))||
        typeof l.color!=="string"||!/^#[0-9a-fA-F]{6}$/.test(l.color)||
        !valid(l.width)||l.width<1||l.width>24||
        (l.glow!==undefined&&typeof l.glow!=="boolean"))throw Error("Ungültige freie Leitung");
      freeIds.add(l.id);
    }
  }
  if(p.bottomPanel!==undefined){
    const panel=p.bottomPanel;
    if(!panel||typeof panel!=="object"||!Array.isArray(panel.tiles)||panel.tiles.length>60||
      (panel.showHeading!==undefined&&typeof panel.showHeading!=="boolean")||
      (panel.heading!==undefined&&(typeof panel.heading!=="string"||panel.heading.length>80)))
      throw Error("Ungültige untere Glas-Kacheln");
    const tileIds=new Set<string>();
    for(const t of panel.tiles){
      if(!t||typeof t.id!=="string"||tileIds.has(t.id)||
        !["sensor","chart","group","text","link"].includes(t.kind)||
        typeof t.title!=="string"||t.title.length>100||
        (t.category!==undefined&&!["energie","heizung","wasser","gebaeude","sonstiges"].includes(t.category))||
        (t.size!==undefined&&!["small","medium","wide"].includes(t.size))||
        (t.enabled!==undefined&&typeof t.enabled!=="boolean")||
        (t.entityId!==undefined&&(typeof t.entityId!=="string"||t.entityId.length>200))||
        (t.entityIds!==undefined&&(!Array.isArray(t.entityIds)||t.entityIds.length>6||t.entityIds.some(id=>typeof id!=="string"||id.length>200)))||
        (t.text!==undefined&&(typeof t.text!=="string"||t.text.length>1000))||
        (t.path!==undefined&&(typeof t.path!=="string"||t.path.length>300||
          !t.path.startsWith("/")||t.path.startsWith("//")||t.path.includes("\\")||/\s/.test(t.path)))||
        (t.unit!==undefined&&(typeof t.unit!=="string"||t.unit.length>20))||
        (t.icon!==undefined&&(typeof t.icon!=="string"||t.icon.length>30))||
        (t.color!==undefined&&(typeof t.color!=="string"||!/^#[0-9a-fA-F]{6}$/.test(t.color)))||
        (t.hours!==undefined&&![6,24,168].includes(t.hours)))
        throw Error("Ungültige Glas-Kachel");
      tileIds.add(t.id);
    }
  }
  if(p.sidebar!==undefined){
    const s=p.sidebar;
    if(!s||!valid(s.width)||s.width<140||s.width>450||!Array.isArray(s.widgets)||s.widgets.length>40||
      (s.showAuto!==undefined&&typeof s.showAuto!=="boolean"))throw Error("Ungültige Sidebar");
    const keys=new Set<string>();
    for(const w of s.widgets){
      if(!w||typeof w.id!=="string"||keys.has(w.id)||!["device","sensor","text","clock"].includes(w.kind)||
        typeof w.title!=="string"||w.title.length>100||
        (w.deviceId!==undefined&&typeof w.deviceId!=="string")||
        (w.entityId!==undefined&&typeof w.entityId!=="string")||
        (w.text!==undefined&&(typeof w.text!=="string"||w.text.length>400))||
        (w.enabled!==undefined&&typeof w.enabled!=="boolean"))throw Error("Ungültiger Sidebar-Block");
      keys.add(w.id);
    }
  }
  for(const d of p.devices){
    if(d.parentId){
      const parent=p.devices.find(x=>x.id===d.parentId);
      if(!parent||parent.type!=="gebaude"||parent.id===d.id)throw Error("Gebäudezuordnung fehlt oder ist ungültig");
    }
  }
  const lines=new Set<string>();
  for(const l of p.lines){
    const a=portOf(p,l?.fromId,l?.fromPort),b=portOf(p,l?.toId,l?.toPort);
    if(!l||typeof l.id!=="string"||lines.has(l.id)||l.fromId===l.toId||!a||!b||!canJoin(a,b)||
      !["thermal","electric"].includes(l.medium)||l.medium!==a.medium||
      !["supply","return","neutral"].includes(l.role)||!valid(l.width)||l.width<1||l.width>24||
      !Array.isArray(l.waypoints)||l.waypoints.length>40||!Array.isArray(l.sensors)||l.sensors.length>20)throw Error("Ungültige Leitung");
    lines.add(l.id);
    for(const pt of l.waypoints)if(!valid(pt?.x)||!valid(pt?.y))throw Error("Ungültiger Wegpunkt");
    for(const s of l.sensors)if(!s||typeof s.id!=="string"||!valid(s.position)||s.position<0||s.position>1||
      typeof s.entityId!=="string"||typeof s.label!=="string"||(s.display!==undefined&&!["value","dot","chart","hidden"].includes(s.display)))throw Error("Ungültiger Leitungssensor");
  }
  return p;
}
export function linePoints(plant:StudioPlant,line:StudioLine):XY[]{
  const a=plant.devices.find(d=>d.id===line.fromId),b=plant.devices.find(d=>d.id===line.toId);
  const pa=a?.ports.find(p=>p.id===line.fromPort),pb=b?.ports.find(p=>p.id===line.toPort);
  if(!a||!b||!pa||!pb)return [];
  const start=portPoint(a,pa),end=portPoint(b,pb);
  if(line.waypoints.length)return [start,...line.waypoints,end];
  // Each line gets an independent path. Ports determine its vertical position.
  const middle=(start.x+end.x)/2;
  return [start,{x:middle,y:start.y},{x:middle,y:end.y},end];
}
export function nearestFraction(points:XY[],fraction:number):XY{
  if(!points.length)return {x:0,y:0};
  const lens=points.slice(1).map((p,i)=>Math.hypot(p.x-points[i].x,p.y-points[i].y));
  const total=lens.reduce((a,b)=>a+b,0);
  if(total<.001)return points[0];
  let target=total*Math.max(0,Math.min(1,fraction));
  for(let i=0;i<lens.length;i++){
    if(target<=lens[i]){const r=lens[i]?target/lens[i]:0;return{x:points[i].x+(points[i+1].x-points[i].x)*r,y:points[i].y+(points[i+1].y-points[i].y)*r};}
    target-=lens[i];
  }
  return points[points.length-1];
}
export function readTemperature(states:Record<string,{state:string}>|undefined,id:string):number|null{
  const raw=id?states?.[id]?.state:undefined;
  if(!raw||raw==="unknown"||raw==="unavailable")return null;
  const value=Number(raw);
  return Number.isFinite(value)?value:null;
}
export function temperatureColor(t:number):string{
  // Discrete thresholds matching the editor's visual legend.
  if(t<25)return "#367ac9";
  if(t<35)return "#56a2de";
  if(t<45)return "#52b7c8";
  if(t<55)return "#d6c36b";
  if(t<65)return "#e4aa59";
  if(t<75)return "#e98652";
  return "#ce534b";
}

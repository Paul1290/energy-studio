export type Kind = "heat" | "hydraulic" | "electric" | "general";
export interface Template { id:string; label:string; kind:Kind; inPort?:string; outPort?:string }
const heat = ["Pelletheizung","Holzvergaser","Gasheizung","Ölheizung","Wärmepumpe","Solarthermie","Heizstab"];
const hydraulic = ["Schichtspeicher","Warmwasserspeicher","Wassertank","Pumpe","Mischventil","Absperrventil","T-Stück","Wärmetauscher","Heizkreis","Wärmemengenzähler"];
const electric = ["PV-Anlage","Windkraftanlage","Wasserkraftanlage","Wechselrichter","Batteriespeicher","Stromnetz","Stromzähler","Wallbox","Verbraucher"];
const general = ["Wohnhaus","Gruppe","Temperatursensor","Messwertanzeige","Textfeld","Statusanzeige","Diagramm"];
const identifier = (v:string) => v.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"");
export const TEMPLATES:Template[] = ([
  ["heat",heat],["hydraulic",hydraulic],["electric",electric],["general",general]
] as const).flatMap(([kind,labels])=>labels.map(label=>({id:label==="Gruppe"?"gebaude":identifier(label),label,kind,
  inPort:kind==="heat"||kind==="hydraulic"?"thermal":kind==="electric"?"electric":undefined,
  outPort:kind==="heat"||kind==="hydraulic"?"thermal":kind==="electric"?"electric":undefined
})));
export interface Device {id:string;type:string;name:string;x:number;y:number;bindings?:Record<string,string>}
export interface Pipe {id:string;source:string;target:string;kind:string;lineType?:"supply"|"return"|"electric";bendX?:number}
export interface Plant {version:1;name:string;devices:Device[];pipes:Pipe[]}
export const DEMO:Plant={version:1,name:"Meine Energieanlage",devices:[
{id:"pellet",type:"pelletheizung",name:"Pelletheizung",x:40,y:70},
{id:"holz",type:"holzvergaser",name:"Holzvergaser",x:40,y:260},
{id:"central",type:"schichtspeicher",name:"Zentrale · 1.500 L",x:340,y:140},
{id:"house",type:"schichtspeicher",name:"Haus · 1.000 L",x:640,y:50},
{id:"eduard",type:"schichtspeicher",name:"Eduard · 1.000 L",x:640,y:270},
{id:"pv",type:"pv_anlage",name:"PV-Anlage",x:320,y:430},
{id:"inverter",type:"wechselrichter",name:"Wechselrichter",x:640,y:430}
],pipes:[
{id:"p1",source:"pellet",target:"central",kind:"thermal"},
{id:"p2",source:"holz",target:"central",kind:"thermal"},
{id:"p3",source:"central",target:"house",kind:"thermal"},
{id:"p4",source:"central",target:"eduard",kind:"thermal"},
{id:"p5",source:"pv",target:"inverter",kind:"electric"}
]};
export function validate(data:unknown):Plant{
if(!data||typeof data!=="object")throw Error("Ungültiges Objekt");
const p=data as Plant;
if(p.version!==1||typeof p.name!=="string"||!Array.isArray(p.devices)||!Array.isArray(p.pipes)||p.devices.length>1000||p.pipes.length>3000)throw Error("Ungültige Anlagenversion oder Struktur");
const ids=new Set<string>();
for(const d of p.devices){if(!d||typeof d.id!=="string"||ids.has(d.id)||!TEMPLATES.some(t=>t.id===d.type)||typeof d.name!=="string"||typeof d.x!=="number"||typeof d.y!=="number"||!Number.isFinite(d.x)||!Number.isFinite(d.y))throw Error("Ungültiges Gerät");ids.add(d.id)}
for(const edge of p.pipes)if(!edge||!ids.has(edge.source)||!ids.has(edge.target)||edge.source===edge.target||!["thermal","electric"].includes(edge.kind)|| (edge.lineType!==undefined&&!["supply","return","electric"].includes(edge.lineType)) || (edge.bendX!==undefined&&(!Number.isFinite(edge.bendX)||typeof edge.bendX!=="number")) )throw Error("Ungültige Leitung");
return p;
}
export function connectionAllowed(p:Plant,source:string,target:string):boolean{
const a=p.devices.find(d=>d.id===source),b=p.devices.find(d=>d.id===target);if(!a||!b||source===target)return false;
const t=TEMPLATES.find(t=>t.id===a.type),u=TEMPLATES.find(t=>t.id===b.type);
return !!t?.outPort&&t.outPort===u?.inPort;
}

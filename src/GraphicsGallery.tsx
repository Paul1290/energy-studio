import React from "react";
import { TEMPLATES, type Template } from "./model";
import { Equipment3D } from "./Equipment3D";
import { EquipmentBackdrop } from "./EquipmentBackdrop";
import type { VisualStyle } from "./studio-model";
import { X, Plus } from "lucide-react";

const sections:{name:string;ids:string[]}[]=[
 {name:"Wasser & Wärmespeicher",ids:["wassertank","schichtspeicher","warmwasserspeicher"]},
 {name:"Wärmeerzeugung",ids:["pelletheizung","holzvergaser","gasheizung","oelheizung","waermepumpe","solarthermie","heizstab"]},
 {name:"Pumpen, Ventile & Heizkreis",ids:["pumpe","mischventil","absperrventil","t_stueck","waermetauscher","heizkreis","waermemengenzaehler"]},
 {name:"Strom & Erzeugung",ids:["stromnetz","pv_anlage","wechselrichter","batteriespeicher","stromzaehler","wallbox","verbraucher","windkraftanlage","wasserkraftanlage"]},
 {name:"Sensorik & Anzeige",ids:["temperatursensor","messwertanzeige","statusanzeige","diagramm","textfeld"]}
];
const tankArt=(type:string)=><svg viewBox="0 0 140 115" aria-label={type}>
  <defs><linearGradient id={"gallery-tank-"+type} x1="0" x2="1"><stop stopColor="#385065"/><stop offset=".46" stopColor={type==="warmwasserspeicher"?"#c18a65":"#7793a4"}/><stop offset="1" stopColor="#31485b"/></linearGradient></defs>
  <ellipse cx="70" cy="104" rx="38" ry="7" fill="#060e18" opacity=".27"/>
  <rect x="47" y="26" width="46" height="73" rx="13" fill={"url(#gallery-tank-"+type+")"} stroke="#b3c9ce" strokeWidth="1.7"/>
  <ellipse cx="70" cy="27" rx="23" ry="8" fill="#92a9b5" stroke="#cad5d6" strokeWidth="1.4"/>
  <ellipse cx="70" cy="99" rx="23" ry="7" fill="#3c596a"/>
  <path d="M47 48H93M47 73H93" stroke="#e1ab83" strokeOpacity=".46"/>
  <path d="M47 52H34V63M93 85H106V92" stroke="#90b3bd" strokeWidth="5" fill="none"/>
</svg>;

function Graphic({template,onAdd,style,opacity}:{template:Template;onAdd:(id:string)=>void;style:VisualStyle;opacity:number}){
  const special=["schichtspeicher","warmwasserspeicher"].includes(template.id);
  return <div className="studio-graphic-card">
    <div className="studio-graphic-art">
      <svg viewBox="0 0 140 115" role="img" aria-label={template.label}>
        <g opacity={opacity}>
          {["diagramm","textfeld"].includes(template.id)?
            <g>
              <rect x="7" y="12" width="126" height="90" rx="11" fill="#192d3e" stroke="#719eab" strokeOpacity=".7"/>
              <path d="M22 20H117" stroke="#fff" strokeOpacity=".2"/>
              <text x="21" y="39" fontSize="12" fill="#e2eff1">{template.label}</text>
              {template.id==="diagramm"?
                <g><path d="M23 81L45 68L64 74L83 52L103 64L122 42" stroke="#80d4c3" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                <text x="24" y="55" fontSize="9" fill="#b9c9d4">Live-Sensor</text></g>:
                <g><path d="M23 56H110M23 67H102M23 78H85" stroke="#a8bfcb" strokeWidth="3" strokeLinecap="round" opacity=".8"/></g>}
            </g>:
            <><EquipmentBackdrop width={140} height={115} style={style}/>{special?tankArt(template.id):<Equipment3D type={template.id}/>}</>}
        </g>
      </svg>
    </div>
    <div className="studio-graphic-name">{template.label}</div>
    <button type="button" onClick={()=>onAdd(template.id)} title={template.label+" zur Anlage hinzufügen"}><Plus size={14}/> Einfügen</button>
  </div>;
}
export function GraphicsGallery({onClose,onAdd}:{onClose:()=>void;onAdd:(id:string)=>void}){
  const [style,setStyle]=React.useState<VisualStyle>("free");
  const [opacity,setOpacity]=React.useState(1);
  return <section className="studio-graphics-gallery" role="region" aria-label="Alle Energy Studio Komponentengrafiken">
    <header className="studio-graphics-head">
      <div><small>ENERGY STUDIO · KOMPONENTEN</small><h2>Grafikübersicht</h2><p>Skalierbare 2,5D-Vektorgrafiken. Alle Bauteile kannst du direkt einfügen und später positionieren.</p></div>
      <button type="button" onClick={onClose}><X size={18}/> Zurück zum Editor</button>
    </header>
    <div className="studio-gallery-appearance">
      <span>Vorschau aller Grafiken:</span>
      <div className="studio-gallery-choices">{([["free","Freigestellt"],["platform","3D-Sockel"],["frame","Rahmen"]] as const).map(([v,n])=><button type="button" className={style===v?"active":""} key={v} onClick={()=>setStyle(v)}>{n}</button>)}</div>
      <label>Deckkraft <strong>{Math.round(opacity*100)} %</strong><input type="range" min="10" max="100" step="5" value={Math.round(opacity*100)} onChange={e=>setOpacity(Number(e.target.value)/100)}/></label>
    </div>
    <div className="studio-graphics-scroll">
      {sections.map(section=><section className="studio-graphics-section" key={section.name}>
        <h3>{section.name}</h3>
        <div className="studio-graphics-grid">{section.ids.map(id=>{
          const item=TEMPLATES.find(t=>t.id===id);
          return item?<Graphic key={id} template={item} onAdd={onAdd} style={style} opacity={opacity}/>:null;
        })}</div>
      </section>)}
    </div>
  </section>;
}

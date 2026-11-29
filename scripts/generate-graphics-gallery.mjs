import fs from "node:fs/promises";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

const site = await createServer({ configFile: false, server: { middlewareMode: true }, appType: "custom" });
try {
  const { Equipment3D } = await site.ssrLoadModule("/src/Equipment3D.tsx");
  const { TEMPLATES } = await site.ssrLoadModule("/src/model.ts");
  const categories=[
    ["Wasser & Wärmespeicher",["wassertank","schichtspeicher","warmwasserspeicher"]],
    ["Wärmeerzeugung",["pelletheizung","holzvergaser","gasheizung","oelheizung","waermepumpe","solarthermie","heizstab"]],
    ["Hydraulik",["pumpe","mischventil","absperrventil","t_stueck","waermetauscher","heizkreis","waermemengenzaehler"]],
    ["Elektrik",["stromnetz","pv_anlage","wechselrichter","batteriespeicher","stromzaehler","wallbox","verbraucher","windkraftanlage","wasserkraftanlage"]],
    ["Anzeigen & Sensorik",["temperatursensor","messwertanzeige","statusanzeige","diagramm","textfeld"]]
  ];
  const esc = text => String(text).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  const cards=[];
  for(const [section,ids] of categories) {
    for(const id of ids){
      const label=TEMPLATES.find(t=>t.id===id)?.label||id;
      cards.push({id,label,section});
    }
  }
  const cols=5,w=225,h=188,margin=27,top=125;
  const rows=Math.ceil(cards.length/cols);
  const defs='<linearGradient id="preview-tank" x1="0" x2="1"><stop stop-color="#395467"/><stop offset=".48" stop-color="#89a2ab"/><stop offset="1" stop-color="#2a4456"/></linearGradient>';
  let cells="";
  for(const [i,item] of cards.entries()){
    const x=margin+(i%cols)*w,y=top+Math.floor(i/cols)*h;
    let art=renderToStaticMarkup(React.createElement(Equipment3D,{type:item.id}));
    if(item.id==="schichtspeicher"||item.id==="warmwasserspeicher")art=
      '<ellipse cx="70" cy="104" rx="39" ry="7" fill="#060e1a" opacity=".27"/>'+
      '<rect x="45" y="23" width="50" height="75" rx="13" fill="url(#preview-tank)" stroke="#bed1d4" stroke-width="1.8"/>'+
      '<rect x="52" y="29" width="36" height="64" rx="7" fill="'+(item.id==="warmwasserspeicher"?"#a97660":"#628ca2")+'" opacity=".65"/>'+
      '<ellipse cx="70" cy="25" rx="25" ry="9" fill="#a2bcc5" stroke="#d4e0e0" stroke-width="1.4"/>'+
      '<path d="M47 48H93M47 69H93" stroke="#f4c394" stroke-opacity=".35" stroke-width="2"/>';
    const category=esc(item.section),label=esc(item.label);
    cells+=`<g transform="translate(${x} ${y})">
      <rect x="0" y="0" width="207" height="174" rx="13" fill="#1e2d3e" stroke="#33485c"/>
      <ellipse cx="104" cy="75" rx="83" ry="57" fill="#273c4d" opacity=".56"/>
      <g transform="translate(30 12) scale(1.05)">${art}</g>
      <text x="104" y="147" text-anchor="middle" fill="#eaf3f6" font-family="Inter,Segoe UI,sans-serif" font-size="12.5" font-weight="650">${label}</text>
      <text x="104" y="162" text-anchor="middle" fill="#8ca7b7" font-family="Inter,Segoe UI,sans-serif" font-size="9">${category}</text>
    </g>`;
  }
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${margin*2+cols*w}" height="${top+rows*h+28}" viewBox="0 0 ${margin*2+cols*w} ${top+rows*h+28}">
    <defs>${defs}</defs><rect width="100%" height="100%" fill="#121a27"/>
    <text x="${margin}" y="48" fill="#edf6f6" font-family="Inter,Segoe UI,sans-serif" font-size="28" font-weight="750">Energy Studio · 2,5D Komponenten</text>
    <text x="${margin}" y="78" fill="#9dbbc8" font-family="Inter,Segoe UI,sans-serif" font-size="14">Original-Vektorgrafiken des aktuellen Builds · Regenwassertank, Netzanschluss, Elektrik, Heizung, Hydraulik</text>
    ${cells}
  </svg>`;
  await fs.mkdir("dist",{recursive:true});
  await fs.writeFile("dist/energy-studio-grafiken.svg",svg,"utf8");
  console.log(`Rendered ${cards.length} SVG components to dist/energy-studio-grafiken.svg`);
} finally { await site.close(); }

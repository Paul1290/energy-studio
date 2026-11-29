import React from "react";
import type { StudioDevice } from "./studio-model";
import { formatReading, type HistoryState, type SensorHass } from "./SensorDetails";

function wrapText(text:string,max=34):string[]{
  const words=text.trim().split(/\s+/).filter(Boolean);
  const lines:string[]=[];
  let line="";
  for(const word of words){
    if(line&&line.length+word.length+1>max){lines.push(line);line="";}
    line+=(line?" ":"")+word;
    if(lines.length>=5)break;
  }
  if(line&&lines.length<5)lines.push(line);
  return lines;
}
export function StudioInfoPanel({device,hass}:{device:StudioDevice;hass?:SensorHass}){
  const [values,setValues]=React.useState<number[]>([]);
  const callApi=hass?.callApi;
  React.useEffect(()=>{
    if(device.type!=="diagramm"||!device.entityId||!callApi){setValues([]);return;}
    let active=true;
    const start=new Date(Date.now()-24*3600_000).toISOString();
    callApi<HistoryState[][]>("GET","history/period/"+encodeURIComponent(start)+"?filter_entity_id="+encodeURIComponent(device.entityId)+"&minimal_response&no_attributes")
      .then(rows=>{
        if(!active)return;
        const raw=(rows[0]||[]).map(row=>Number(row.state)).filter(Number.isFinite);
        const stride=Math.max(1,Math.ceil(raw.length/90));
        setValues(raw.filter((_,i)=>i%stride===0||i===raw.length-1));
      }).catch(()=>{if(active)setValues([]);});
    return ()=>{active=false;};
  },[callApi,device.entityId,device.type]);
  const w=Math.max(80,device.width),h=Math.max(85,device.height-27);
  const value=device.entityId?formatReading(hass,device.entityId):"–";
  const name=device.name.length>42?device.name.slice(0,40)+"…":device.name;
  let points="";
  if(values.length>1){
    let low=Math.min(...values),high=Math.max(...values);
    if(low===high){low-=1;high+=1;}
    points=values.map((v,i)=>[15+i/(values.length-1)*(w-30),h-19-(v-low)/(high-low)*(h-83)].map(n=>n.toFixed(1)).join(",")).join(" ");
  }
  const lines=wrapText(device.textContent||"Hier kannst du eigenen Text und Hinweise hinterlegen.",Math.max(18,Math.floor(w/7.1)));
  return <g>
    <rect x="2" y="2" width={w-4} height={h-4} rx="13" fill="#192d3e" fillOpacity=".76" stroke="#91bfc1" strokeOpacity=".35" strokeWidth="1.3"/>
    <path d={`M18 7H${Math.max(18,w-19)}`} stroke="#fff" strokeWidth="1.3" opacity=".14" strokeLinecap="round"/>
    <text x="17" y="27" fill="#e1eff4" fontSize="13" fontWeight="680">{name}</text>
    {device.type==="diagramm"?<>
      <text x="17" y="52" fill="#a5e5d7" fontSize="15" fontWeight="720">{value}</text>
      {points?<polyline points={points} fill="none" stroke="#86d9c9" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round"/>:
        <g><path d={`M15 ${h-19}L${w-15} ${h-19}`} fill="none" stroke="#68849b" strokeOpacity=".5" strokeDasharray="4 5"/>
          <text x={w/2} y={h-30} fill="#89a8b7" fontSize="10" textAnchor="middle">{device.entityId?"Warte auf Verlaufsdaten":"Sensor auswählen"}</text></g>}
      <text x={w-14} y={h-7} fill="#789aaa" fontSize="9.5" textAnchor="end">24 STUNDEN</text>
    </>:<g>
      {lines.map((line,i)=><text key={i} x="17" y={55+i*17} fill="#b9d1da" fontSize="12">{line}</text>)}
    </g>}
  </g>;
}

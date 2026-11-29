import React, { useRef, useState } from "react";
import { EquipmentArt } from "./EquipmentArt";
import { EquipmentBackdrop } from "./EquipmentBackdrop";
import { StudioInfoPanel } from "./StudioInfoPanel";
import { HouseOverlayArt } from "./HouseOverlayArt";
import { SensorMark } from "./SensorMark";
import type { SensorFocus, SensorHass } from "./SensorDetails";
import {
  type StudioPlant, type StudioDevice, type StudioPort, type StudioLine, type XY,
  linePoints, nearestFraction, portPoint, readTemperature, temperatureColor
} from "./studio-model";

interface Props {
  plant: StudioPlant;
  states?: Record<string,{state:string}>;
  hass?: SensorHass;
  onOpenSensor?:(focus:SensorFocus)=>void;
  onOpenDevice?:(id:string)=>void;
  editing?: boolean;
  selectedDevice?: string|null;
  selectedLine?: string|null;
  onPickDevice?:(id:string)=>void;
  onPickPort?:(deviceId:string,portId:string)=>void;
  onConnectPorts?:(fromId:string,fromPort:string,toId:string,toPort:string)=>void;
  portEditing?:boolean;
  onMovePort?:(deviceId:string,portId:string,x:number,y:number)=>void;
  onAddPortAt?:(deviceId:string,x:number,y:number)=>void;
  onPickLine?:(id:string)=>void;
  onPickLineSensor?:(lineId:string,sensorId:string)=>void;
  onMoveDevice?:(id:string,x:number,y:number)=>void;
  onAssignParent?:(id:string,parentId:string|undefined)=>void;
  onResizeDevice?:(id:string,width:number,height:number)=>void;
  onMoveWaypoint?:(lineId:string,index:number,p:XY)=>void;
  onAddWaypoint?:(lineId:string,p:XY)=>void;
  onMoveHouseAddon?:(deviceId:string,addonId:string,x:number,y:number)=>void;
  onPickHouseAddon?:(deviceId:string,addonId:string)=>void;
  onPickFreeLine?:(id:string)=>void;
  selectedFreeLine?:string|null;
  onMoveFreePoint?:(lineId:string,index:number,p:XY)=>void;
  drawing?:boolean;
  drawingPoints?:XY[];
  onDrawPoint?:(point:XY)=>void;
  onDrawStroke?:(points:XY[])=>void;
}
const W=1100,H=710;
type Drag = {type:"device"|"resize"|"waypoint"|"port"|"port-adjust"|"addon"|"free-point";id:string;start:XY;origin:XY;index?:number;width?:number;height?:number;portId?:string;addonId?:string};
const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));

function GlassChip({value,subtitle,accent="#79aec8",width=72}:{value:string;subtitle?:string;accent?:string;width?:number}){
  return <g>
    <rect x={-width/2} y="-18" width={width} height="31" rx="9" fill="#17283c" fillOpacity=".70" stroke="#bfd6ed" strokeOpacity=".36" strokeWidth="1"/>
    <path d={`M${-width/2+9} -16H${width/2-9}`} stroke="#fff" strokeWidth="1.5" strokeOpacity=".25" strokeLinecap="round"/>
    <circle cx={-width/2+10} cy="-3" r="3" fill={accent}/>
    <text x="5" y="-1" fontSize="13" textAnchor="middle" fill="#e9f4ff" fontWeight="650">{value}</text>
    {subtitle&&<text x="0" y="10" textAnchor="middle" fill="#9ebad0" fontSize="7.5">{subtitle.length>14?subtitle.slice(0,13)+"…":subtitle}</text>}
  </g>;
}
function sensorName(entityId:string,states:Props["states"]):string {
  const reading=readTemperature(states,entityId);
  return reading===null?"–":reading.toFixed(1).replace(/\.0$/,"")+"°";
}
function TemperatureTank({device,index,states,hass,onOpenSensor}:{device:StudioDevice;index:number;states:Props["states"];hass?:SensorHass;onOpenSensor?:Props["onOpenSensor"]}) {
  const grad="es-gradient-"+index;
  const readings=device.temperatures
    .map(t=>({height:t.height,value:readTemperature(states,t.entityId),id:t.id,label:t.label}))
    .sort((a,b)=>a.height-b.height);
  const known=readings.filter(t=>t.value!==null);
  const tankHeight=device.height-35;
  return <g>
    <defs>
      <linearGradient id={grad} x1="0" x2="0" y1="0" y2="1">
        {known.length===0?
          <><stop offset="0%" stopColor="#526879"/><stop offset="100%" stopColor="#32495e"/></>
          : known.length===1?
          <><stop offset="0%" stopColor={temperatureColor(known[0].value!)}/><stop offset="100%" stopColor={temperatureColor(known[0].value!)}/></>
          :<>{known[0].height>0&&<stop offset="0%" stopColor={temperatureColor(known[0].value!)}/>}
            {known.map(t=><stop key={t.id} offset={t.height+"%"} stopColor={temperatureColor(t.value!)}/>)}
            {known[known.length-1].height<100&&<stop offset="100%" stopColor={temperatureColor(known[known.length-1].value!)}/>}</>}
      </linearGradient>
      <linearGradient id={"es-steel-"+index}><stop stopColor="#283e50"/><stop offset=".18" stopColor="#6c8797"/><stop offset=".45" stopColor="#c0d0d1"/><stop offset=".66" stopColor="#698291"/><stop offset="1" stopColor="#253b4d"/></linearGradient>
      <linearGradient id={"es-tank-face-"+index}><stop stopColor="#071524" stopOpacity=".4"/><stop offset=".28" stopColor="#ffffff" stopOpacity=".05"/><stop offset=".72" stopColor="#ffffff" stopOpacity=".17"/><stop offset="1" stopColor="#0d2035" stopOpacity=".5"/></linearGradient>
    </defs>
    {/* Three-dimensional stratified vessel, reactive to live temperature sensors. */}
    <ellipse cx={device.width*.5} cy={tankHeight+23} rx={device.width*.29} ry="9" fill="#050d17" opacity=".27"/>
    <rect x={device.width*.255} y="17" width={device.width*.49} height={tankHeight-4} rx={device.width*.105} fill={"url(#es-steel-"+index+")"} stroke="#b6c8c9" strokeWidth="1.5"/>
    <rect x={device.width*.335} y="23" width={device.width*.33} height={tankHeight-17} rx={device.width*.065} fill={"url(#"+grad+")"} stroke="#b4d1d1" strokeOpacity=".33"/>
    <rect x={device.width*.335} y="23" width={device.width*.33} height={tankHeight-17} rx={device.width*.065} fill={"url(#es-tank-face-"+index+")"}/>
    <path d={`M${device.width*.315} 42V${tankHeight-12}`} stroke="#fff" strokeWidth={Math.max(3,device.width*.028)} opacity=".15" strokeLinecap="round"/>
    <path d={`M${device.width*.70} 43V${tankHeight-14}`} stroke="#0c2538" strokeWidth={Math.max(2,device.width*.04)} opacity=".24" strokeLinecap="round"/>
    {[.33,.66].map(v=><path key={v} d={`M${device.width*.32} ${23+v*(tankHeight-17)}H${device.width*.68}`} stroke="#e9f4f3" strokeOpacity=".18" strokeDasharray="3 4"/>)}
    <ellipse cx={device.width*.5} cy="20" rx={device.width*.245} ry="11" fill="#9aafb9" stroke="#d4e4e0" strokeWidth="1.5"/>
    <ellipse cx={device.width*.5} cy="20" rx={device.width*.15} ry="5.6" fill="#567386" stroke="#afc7c9" strokeWidth=".8"/>
    <ellipse cx={device.width*.5} cy={tankHeight+13} rx={device.width*.245} ry="8" fill="#334e63" stroke="#7d9aab" strokeWidth="1.2"/>
    {[.29,.74].map(v=><g key={v} opacity=".82">
      <path d={`M${device.width*.27} ${tankHeight*v+5}H${device.width*.13}`} stroke="#97afb8" strokeWidth="7" strokeLinecap="round"/>
      <path d={`M${device.width*.73} ${tankHeight*v+5}H${device.width*.86}`} stroke="#7696a5" strokeWidth="7" strokeLinecap="round"/>
    </g>)}
    {readings.map(t=><g key={t.id} transform={`translate(${device.width*.5},${16+t.height/100*(tankHeight-8)})`}>
      <path d={`M-${device.width*.2} 0H${device.width*.2}`} stroke="#fff" strokeOpacity=".22" strokeDasharray="3 4"/>
      <g transform={`translate(0,-4) scale(${device.temperatures.find(p=>p.id===t.id)?.size||device.sensorScale||1})`}><SensorMark entityId={device.temperatures.find(p=>p.id===t.id)?.entityId||""} label={t.label} display={device.temperatures.find(p=>p.id===t.id)?.display||"value"} hass={hass} insideTank onOpen={()=>onOpenSensor?.({entityId:device.temperatures.find(p=>p.id===t.id)?.entityId||"",label:device.name+" · "+t.label})}/></g>
    </g>)}
  </g>;
}
function Equipment({device,states,index,hass,onOpenSensor,editing=false}:{device:StudioDevice;states:Props["states"];index:number;hass?:SensorHass;onOpenSensor?:Props["onOpenSensor"];editing?:boolean}) {
  const tank=device.type==="schichtspeicher"||device.type==="warmwasserspeicher";
  const building=device.type==="gebaude"||device.type==="wohnhaus";
  const value=readTemperature(states,device.entityId||"");
  if(building&&device.type==="gebaude")return <EquipmentArt device={device}/>;
  if(device.type==="textfeld"||device.type==="diagramm")return <StudioInfoPanel device={device} hass={hass}/>;
  if(building&&device.type==="wohnhaus")return <g>
    <svg x="0" y="0" width={device.width} height={Math.max(1,device.height-29)} viewBox={device.houseImages?.day||device.houseImages?.night?"0 0 480 280":"0 0 370 280"} preserveAspectRatio="xMidYMid meet"><EquipmentArt device={{...device,width:370,height:280}}/></svg>
    {editing&&<text x={device.width/2} y={device.height-8} textAnchor="middle" fill="#e2ecf2" fontSize="14" fontWeight="650">{device.name}</text>}
  </g>;
  if(["temperatursensor","messwertanzeige","statusanzeige"].includes(device.type)){
    const state=device.entityId?states?.[device.entityId]?.state:undefined;
    const validState=state && !["unknown","unavailable"].includes(state) ? state:"–";
    const text=value===null?(validState||"–"):value.toFixed(1)+"°C";
    return <g>
      <rect x="2" y="12" width={device.width-4} height={device.height-21} rx="13" fill="#17283c" fillOpacity=".56" stroke="#bfd6ed" strokeOpacity=".33"/>
      <path d={`M18 15 H${device.width-18}`} stroke="#fff" strokeWidth="1.6" strokeOpacity=".25"/>
      <circle cx="18" cy={device.height*.44} r="4" fill={value===null?"#9db4c5":temperatureColor(value)}/>
      <text x={device.width*.57} y={device.height*.48} textAnchor="middle" fill="#f2f7fc" fontWeight="650" fontSize="16">{text}</text>
      <text x={device.width/2} y={device.height-11} textAnchor="middle" fill="#9fb4c7" fontSize="9">{device.name.length>18?device.name.slice(0,17)+"…":device.name}</text>
    </g>;
  }
  return <g>
    {/* Presentation modes are rendered separately by EquipmentBackdrop. */}
    {device.artImage?
      <svg x="0" y="0" width={device.width} height={Math.max(1,device.height-29)} viewBox="0 0 140 115" preserveAspectRatio="xMidYMid meet" overflow="visible">
        <image href={device.artImage} x="0" y="0" width="140" height="115" preserveAspectRatio="xMidYMid meet"/>
      </svg>:
      tank?<TemperatureTank device={device} states={states} index={index} hass={hass} onOpenSensor={onOpenSensor}/>:
      <svg x="0" y="0" width={device.width} height={Math.max(1,device.height-29)}
        viewBox="0 0 140 115" preserveAspectRatio="xMidYMid meet" overflow="visible">
        <EquipmentArt device={{...device,width:140,height:130}}/>
      </svg>}
    <text x={device.width/2} y={device.height-23} textAnchor="middle" fill="#e8f0f7" fontSize="13" fontWeight="600">{device.name.length>21?device.name.slice(0,20)+"…":device.name}</text>
    {device.showStatus!==false&&["pumpe","mischventil","absperrventil","heizkreis","pelletheizung","holzvergaser","waermepumpe"].includes(device.type)&&
      <g transform={`translate(${device.width-13},13)`}>
        <circle r="8" fill="#17283c" fillOpacity=".75" stroke="#d7e8f4" strokeOpacity=".35"/>
        <circle r="3.5" fill={["on","running","heating"].includes(hass?.states?.[device.entityId||""]?.state||"")?"#6bc6a3":
          ["off","idle","standby"].includes(hass?.states?.[device.entityId||""]?.state||"")?"#778b9c":"#a8b7c3"}/>
      </g>}
    {device.entityId&&<g transform={`translate(${device.width/2},${device.height-9}) scale(${device.sensorScale||1})`}><SensorMark entityId={device.entityId} label={device.name} display={device.display} hass={hass} onOpen={()=>onOpenSensor?.({entityId:device.entityId||"",label:device.name})}/></g>}
  </g>;
}
export function StudioDiagram({
  plant,states,hass,onOpenSensor,onOpenDevice,editing=false,selectedDevice,selectedLine,
  onPickDevice,onPickPort,onConnectPorts,portEditing=false,onMovePort,onPickLine,onPickLineSensor,onMoveDevice,onAssignParent,onResizeDevice,onMoveWaypoint,onAddWaypoint,
  onMoveHouseAddon,onPickHouseAddon,onPickFreeLine,selectedFreeLine,onMoveFreePoint,onAddPortAt,
  drawing=false,drawingPoints=[],onDrawPoint,onDrawStroke
}:Props){
  const svgRef=useRef<SVGSVGElement|null>(null);
  const drag=useRef<Drag|null>(null);
  const sketch=useRef<{start:XY;points:XY[];moved:boolean}|null>(null);
  const [sketchPoints,setSketchPoints]=useState<XY[]>([]);
  const [wire,setWire]=useState<{from:XY;to:XY}|null>(null);
  // In view mode frame the user's actual scene, not an always-empty 1100x710
  // editor canvas. Editor stays fixed so device coordinates never change.
  const sceneViewBox=React.useMemo(()=>{
    if(editing||!plant.devices.length)return `0 0 ${W} ${H}`;
    const xs:number[]=[],ys:number[]=[];
    for(const d of plant.devices){
      xs.push(d.x,d.x+d.width);ys.push(d.y,d.y+d.height);
    }
    for(const l of plant.lines){
      for(const p of linePoints(plant,l)){xs.push(p.x);ys.push(p.y);}
    }
    for(const l of plant.freeLines||[]){
      for(const p of l.points){xs.push(p.x);ys.push(p.y);}
    }
    if(!xs.length)return `0 0 ${W} ${H}`;
    const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
    const spanX=Math.max(300,maxX-minX),spanY=Math.max(240,maxY-minY);
    const padX=Math.max(45,spanX*.11),padY=Math.max(44,spanY*.14);
    const zoom=plant.canvasZoom||1, vw=(spanX+padX*2)/zoom,vh=(spanY+padY*2)/zoom;
    const cx=(minX+maxX)/2+(plant.canvasShiftX||0),cy=(minY+maxY)/2+(plant.canvasShiftY||0);
    return `${cx-vw/2} ${cy-vh/2} ${vw} ${vh}`;
  },[editing,plant]);
  function point(evt:React.PointerEvent<SVGSVGElement>):XY|null{
    const matrix=svgRef.current?.getScreenCTM();
    if(!matrix||!svgRef.current)return null;
    const p=svgRef.current.createSVGPoint();
    p.x=evt.clientX;p.y=evt.clientY;
    const result=p.matrixTransform(matrix.inverse());
    return{x:result.x,y:result.y};
  }
  function drawDown(e:React.PointerEvent<SVGRectElement>){
    if(!drawing||e.button!==0)return;
    const p=point(e as unknown as React.PointerEvent<SVGSVGElement>);
    if(!p)return;
    e.stopPropagation();
    const pt={x:Math.round(clamp(p.x,0,W)),y:Math.round(clamp(p.y,0,H))};
    sketch.current={start:pt,points:[pt],moved:false};
    setSketchPoints([pt]);
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function drawMove(e:React.PointerEvent<SVGRectElement>){
    const active=sketch.current;
    if(!drawing||!active)return;
    const p=point(e as unknown as React.PointerEvent<SVGSVGElement>);
    if(!p)return;
    const pt={x:Math.round(clamp(p.x,0,W)),y:Math.round(clamp(p.y,0,H))};
    if(Math.hypot(pt.x-active.start.x,pt.y-active.start.y)>8)active.moved=true;
    const last=active.points[active.points.length-1];
    if(Math.hypot(pt.x-last.x,pt.y-last.y)>=12&&active.points.length<40){
      active.points.push(pt);
      setSketchPoints([...active.points]);
    }
  }
  function drawUp(e:React.PointerEvent<SVGRectElement>){
    const active=sketch.current;
    if(!active)return;
    e.stopPropagation();
    if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
    sketch.current=null;
    setSketchPoints([]);
    const p=point(e as unknown as React.PointerEvent<SVGSVGElement>);
    const end=p?{x:Math.round(clamp(p.x,0,W)),y:Math.round(clamp(p.y,0,H))}:active.start;
    if(active.moved){
      const last=active.points[active.points.length-1];
      if(Math.hypot(end.x-last.x,end.y-last.y)>=3&&active.points.length<40)active.points.push(end);
      if(active.points.length>=2)onDrawStroke?.(active.points);
    }else{
      onDrawPoint?.(active.start);
    }
  }
  function begin(e:React.PointerEvent,id:string,type:Drag["type"],index?:number){
    if(!editing)return;
    e.stopPropagation();
    const p=point(e as unknown as React.PointerEvent<SVGSVGElement>);
    if(!p)return;
    const d=plant.devices.find(d=>d.id===id);
    const line=plant.lines.find(l=>l.id===id);
    if(type==="device")onPickDevice?.(id);
    drag.current={type,id,index,start:p,
      origin:type==="waypoint"?(line?.waypoints[index||0]||p):{x:d?.x||0,y:d?.y||0},
      width:d?.width,height:d?.height};
    svgRef.current?.setPointerCapture(e.pointerId);
  }
  function beginAddon(e:React.PointerEvent<SVGGElement>,d:StudioDevice,addonId:string){
    if(!editing)return;
    const a=d.houseAddons?.find(a=>a.id===addonId);
    if(!a)return;
    e.stopPropagation();
    const p=point(e as unknown as React.PointerEvent<SVGSVGElement>);
    if(!p)return;
    onPickDevice?.(d.id);onPickHouseAddon?.(d.id,addonId);
    drag.current={type:"addon",id:d.id,addonId,start:p,origin:{x:a.x,y:a.y}};
    svgRef.current?.setPointerCapture(e.pointerId);
  }
  function beginFreePoint(e:React.PointerEvent<SVGGElement>,lineId:string,index:number){
    if(!editing)return;
    e.stopPropagation();
    const p=point(e as unknown as React.PointerEvent<SVGSVGElement>);
    const l=plant.freeLines?.find(l=>l.id===lineId);
    if(!p||!l)return;
    onPickFreeLine?.(lineId);
    drag.current={type:"free-point",id:lineId,index,start:p,origin:l.points[index]};
    svgRef.current?.setPointerCapture(e.pointerId);
  }
  function startPort(e:React.PointerEvent<SVGGElement>,device:StudioDevice,port:StudioPort){
    if(!editing)return;
    e.stopPropagation();
    const at=point(e as unknown as React.PointerEvent<SVGSVGElement>);
    if(!at)return;
    const adjusting=portEditing&&selectedDevice===device.id;
    drag.current={type:adjusting?"port-adjust":"port",id:device.id,portId:port.id,start:at,origin:at};
    if(!adjusting)setWire({from:portPoint(device,port),to:at});
    svgRef.current?.setPointerCapture(e.pointerId);
  }
  function finishPort(e:React.PointerEvent<SVGSVGElement>,active:Drag){
    const p=point(e);
    let joined=false;
    if(p&&active.portId){
      for(const device of plant.devices){
        for(const port of device.ports){
          const q=portPoint(device,port);
          if(device.id!==active.id&&Math.hypot(p.x-q.x,p.y-q.y)<19){
            onConnectPorts?.(active.id,active.portId,device.id,port.id);
            joined=true;break;
          }
        }
        if(joined)break;
      }
    }
    if(!joined&&active.portId&&Math.hypot((p?.x||0)-active.start.x,(p?.y||0)-active.start.y)<14){
      onPickPort?.(active.id,active.portId);
    }
    setWire(null);
  }
  function move(e:React.PointerEvent<SVGSVGElement>){
    const active=drag.current,p=point(e);
    if(!active||!p)return;
    if(active.type==="port"){setWire(w=>w?{...w,to:p}:null);return;}
    if(active.type==="port-adjust"&&active.portId){
      const d=plant.devices.find(d=>d.id===active.id);
      if(!d)return;
      onMovePort?.(d.id,active.portId,
        Math.round(clamp((p.x-d.x)/d.width*100,0,100)),
        Math.round(clamp((p.y-d.y)/d.height*100,0,100)));
      return;
    }
    const dx=p.x-active.start.x,dy=p.y-active.start.y;
    if(active.type==="addon"&&active.addonId){
      const d=plant.devices.find(d=>d.id===active.id);
      if(d)onMoveHouseAddon?.(d.id,active.addonId,
        Math.round(clamp(active.origin.x+dx/d.width*100,0,100)),
        Math.round(clamp(active.origin.y+dy/Math.max(1,d.height-29)*100,0,100)));
      return;
    }
    if(active.type==="free-point"&&active.index!==undefined){
      onMoveFreePoint?.(active.id,active.index,{x:Math.round(clamp(active.origin.x+dx,0,W)),y:Math.round(clamp(active.origin.y+dy,0,H))});
      return;
    }
    if(active.type==="device")onMoveDevice?.(active.id,clamp(active.origin.x+dx,0,W-60),clamp(active.origin.y+dy,0,H-60));
    if(active.type==="resize")onResizeDevice?.(active.id,clamp((active.width||120)+dx,65,850),clamp((active.height||130)+dy,70,650));
    if(active.type==="waypoint"&&active.index!==undefined)onMoveWaypoint?.(active.id,active.index,{x:clamp(active.origin.x+dx,0,W),y:clamp(active.origin.y+dy,0,H)});
  }
  function stop(e:React.PointerEvent<SVGSVGElement>){
    if(drag.current?.type==="port")finishPort(e,drag.current);
    if(drag.current?.type==="device"){
      const moved=plant.devices.find(d=>d.id===drag.current?.id);
      if(moved&&moved.type!=="gebaude"){
        const centerX=moved.x+moved.width/2,centerY=moved.y+moved.height/2;
        const parent=[...plant.devices].reverse().find(d=>d.type==="gebaude"&&
          centerX>d.x+12&&centerX<d.x+d.width-12&&centerY>d.y+30&&centerY<d.y+d.height-12);
        onAssignParent?.(moved.id,parent?.id);
      }
    }
    drag.current=null;
    if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
  }
  return <svg ref={svgRef} viewBox={sceneViewBox} preserveAspectRatio="xMidYMid meet" className={"es-studio-svg"+(editing?" editing":"")} aria-label="Energy Studio Anlagenübersicht"
    onPointerMove={move} onPointerUp={stop} onPointerCancel={stop}>
    <defs><pattern id="es-studio-grid" width="25" height="25" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#324458"/></pattern><filter id="es-flow-glow"><feGaussianBlur stdDeviation="3" /></filter><filter id="es-object-shadow" x="-35%" y="-35%" width="170%" height="180%"><feDropShadow dx="0" dy="4" stdDeviation="4.5" floodColor="#040b16" floodOpacity=".42"/></filter></defs>
    {editing&&<rect width={W} height={H} fill="url(#es-studio-grid)"/>}
    {wire&&<path d={`M${wire.from.x} ${wire.from.y} L${wire.to.x} ${wire.to.y}`} stroke="#eacb8a" strokeWidth="3" strokeDasharray="7 5" fill="none" pointerEvents="none"/>}
    {[...plant.devices].sort((a,b)=>(a.type==="gebaude"?-1:0)-(b.type==="gebaude"?-1:0)).map((d,i)=><g key={d.id} transform={`translate(${d.x},${d.y})`} className={editing?"es-studio-object-edit":"es-studio-object-view"} opacity={d.visualOpacity??1} onClick={e=>{if(!editing){e.stopPropagation();onOpenDevice?.(d.id);}}}>
      <rect x="-3" y="-3" width={d.width+6} height={d.height+6} rx="14" fill="none" stroke={selectedDevice===d.id?"#e9c27a":"transparent"} strokeWidth="2"/>
      {d.type!=="gebaude"&&!["diagramm","textfeld"].includes(d.type)&&<EquipmentBackdrop width={d.width} height={d.height} style={d.visualStyle||"free"}/>}
      <g filter={d.visualShadow!==false?"url(#es-object-shadow)":undefined}>
        <Equipment device={d} states={states} index={i} hass={hass} editing={editing} onOpenSensor={editing?undefined:onOpenSensor}/>
      </g>
      {editing&&<rect x="0" y="0" width={d.width} height={d.type==="gebaude"?87:d.height} rx="12" fill="transparent" style={{cursor:portEditing&&selectedDevice===d.id?"crosshair":"grab"}} onPointerDown={e=>{if(portEditing&&selectedDevice===d.id)return;begin(e,d.id,"device");}} onDoubleClick={e=>{if(!portEditing||selectedDevice!==d.id)return;e.stopPropagation();const p=point(e as unknown as React.PointerEvent<SVGSVGElement>);if(p)onAddPortAt?.(d.id,Math.round(clamp((p.x-d.x)/d.width*100,0,100)),Math.round(clamp((p.y-d.y)/d.height*100,0,100)));}}/>}
      {editing&&d.ports.map(port=>{
        const pt=portPoint(d,port);
        return <g key={port.id} transform={`translate(${pt.x-d.x},${pt.y-d.y})`} className="es-studio-port" style={{cursor:portEditing&&selectedDevice===d.id?"move":"crosshair"}} onPointerDown={e=>startPort(e,d,port)}>
          <circle r="11" fill="transparent" />
          <circle r="6" fill={port.medium==="electric"?"#e1ba72":port.role==="return"?"#58a1db":"#e36c57"} stroke="#122232" strokeWidth="2"/>
        </g>;
      })}
      {editing&&selectedDevice===d.id&&<g style={{cursor:"nwse-resize"}} onPointerDown={e=>begin(e,d.id,"resize")}>
        <rect x={d.width-14} y={d.height-14} width="23" height="23" rx="4" fill="#e4bd76" stroke="#162636" strokeWidth="2"/>
        <path d={`M${d.width-9} ${d.height+2}l11 -11 M${d.width-2} ${d.height+2}l4 -4`} stroke="#162636" strokeWidth="2"/>
      </g>}
    </g>)}
    {/* Flow lines sit over the building scene, not behind its background. */}
    {plant.lines.map(line=>{
      const points=linePoints(plant,line);
      if(points.length<2)return null;
      const coords=points.map(p=>`${p.x},${p.y}`).join(" ");
      const stroke=line.medium==="electric"?"#69d6fc":line.role==="return"?"#5aa5ff":"#ff9b76";
      return <g key={line.id} className={editing?"es-studio-line-edit":""}>
        {editing&&<polyline points={coords} fill="none" stroke="transparent" strokeWidth={Math.max(18,line.width+13)} strokeLinejoin="round" strokeLinecap="round" onPointerDown={e=>{e.stopPropagation();onPickLine?.(line.id);}} onDoubleClick={e=>{if(!onAddWaypoint)return;const p=point(e as unknown as React.PointerEvent<SVGSVGElement>);if(p)onAddWaypoint(line.id,p);}}/>}
        <polyline points={coords} fill="none" stroke="#071625" strokeOpacity=".62" strokeWidth={line.width+4} strokeLinejoin="round" strokeLinecap="round" pointerEvents="none"/>
        <polyline points={coords} fill="none" stroke={stroke} strokeWidth={line.width*3} strokeOpacity=".37" filter="url(#es-flow-glow)" strokeLinejoin="round" strokeLinecap="round" pointerEvents="none"/>
        <polyline points={coords} fill="none" stroke={stroke} strokeWidth={line.width} strokeLinejoin="round" strokeLinecap="round" pointerEvents="none"/>
        {!editing&&<polyline className="es-flow-pulse" points={coords} fill="none" stroke="#eaffff" strokeOpacity=".68" strokeWidth={Math.max(1.3,line.width*.51)} strokeDasharray="2 19" strokeLinejoin="round" strokeLinecap="round" pointerEvents="none"/>}
        {line.sensors.map(s=>{
          const p=nearestFraction(points,s.position);
          const val=readTemperature(states,s.entityId);
          return <g key={s.id} transform={`translate(${p.x},${p.y})`} onPointerDown={e=>{if(!editing)return;e.stopPropagation();onPickLine?.(line.id);onPickLineSensor?.(line.id,s.id);}} className={editing?"es-studio-sensor-edit":""}>
            <SensorMark entityId={s.entityId} label={s.label} display={s.display} hass={hass} onOpen={()=>onOpenSensor?.({entityId:s.entityId,label:s.label,display:s.display})}/>
          </g>;
        })}
        {editing&&selectedLine===line.id&&line.waypoints.map((p,i)=><rect key={i} x={p.x-7} y={p.y-7} width="14" height="14" rx="3" fill="#e9c27a" stroke="#142233" strokeWidth="2" style={{cursor:"move"}} onPointerDown={e=>begin(e,line.id,"waypoint",i)}/>)}
      </g>;
    })}

    {(plant.freeLines||[]).map(line=><g key={line.id}>
      <polyline points={line.points.map(p=>p.x+","+p.y).join(" ")} stroke="#071625" strokeWidth={line.width+3} strokeOpacity=".55" fill="none" strokeLinecap="round" strokeLinejoin="round" pointerEvents="none"/>
      <polyline points={line.points.map(p=>p.x+","+p.y).join(" ")} stroke={line.color} strokeWidth={line.width*3} strokeOpacity={line.glow===false?0:.45} filter="url(#es-flow-glow)" fill="none" strokeLinecap="round" strokeLinejoin="round" pointerEvents="none"/>
      <polyline points={line.points.map(p=>p.x+","+p.y).join(" ")} stroke={line.color} strokeWidth={line.width} fill="none" strokeLinecap="round" strokeLinejoin="round" pointerEvents="none"/>
      {!editing&&line.glow!==false&&<polyline className="es-flow-pulse" points={line.points.map(p=>p.x+","+p.y).join(" ")} stroke="#e8ffff" strokeOpacity=".65" strokeWidth={Math.max(1.2,line.width*.5)} strokeDasharray="2 20" fill="none" strokeLinecap="round" pointerEvents="none"/>}
      {editing&&<polyline points={line.points.map(p=>p.x+","+p.y).join(" ")} stroke="transparent" strokeWidth="18" fill="none" onPointerDown={e=>{e.stopPropagation();onPickFreeLine?.(line.id);}}/>}
      {editing&&line.points.map((p,i)=><g key={i} onPointerDown={e=>beginFreePoint(e,line.id,i)} className="es-studio-sensor-edit">
        <circle cx={p.x} cy={p.y} r={selectedFreeLine===line.id?9:6} fill={line.color} stroke="#152336" strokeWidth="2"/>
      </g>)}
    </g>)}
    {/* Attached equipment and sensor chips are a final transparent interaction layer. */}
    {plant.devices.filter(d=>d.type==="wohnhaus").flatMap(d=>(d.houseAddons||[]).filter(a=>a.enabled!==false&&a.kind!=="pv").map(a=><g key={d.id+"-"+a.id}
      transform={`translate(${d.x+d.width*a.x/100},${d.y+(d.height-29)*a.y/100})`}
      opacity={a.visualOpacity??1}
      onPointerDown={e=>beginAddon(e,d,a.id)}
      onClick={e=>{if(editing)return;e.stopPropagation();if(a.entityId)onOpenSensor?.({entityId:a.entityId,label:a.label,display:a.display});else onOpenDevice?.(d.id);}}
      style={{cursor:editing?"move":"pointer"}}>
      {a.kind!=="sensor"&&a.visualStyle==="frame"&&<rect x="-31" y="-43" width="62" height="76" rx="9" fill="#192d3e" fillOpacity=".87" stroke="#7997a5" strokeWidth="1.5"/>}
      {a.kind!=="sensor"&&a.visualStyle==="platform"&&<g><path d="M-31 16L0 4L31 16L0 33Z" fill="#385366" stroke="#96b9bf" strokeWidth="1.1"/><path d="M-31 16L0 33V37L-31 20Z" fill="#1e3344"/><path d="M0 33L31 16V20L0 37Z" fill="#1a2e3e"/></g>}
      {a.kind==="sensor"?
        <g transform={`scale(${a.size||1})`}><SensorMark entityId={a.entityId||""} label={a.label} display={a.display||"value"} hass={hass} onOpen={()=>onOpenSensor?.({entityId:a.entityId||"",label:a.label,display:a.display})}/></g>:
        <g transform={`scale(${a.size||1})`} filter={a.visualShadow!==false?"url(#es-object-shadow)":undefined}><HouseOverlayArt addon={a}/></g>}
      {a.kind!=="sensor"&&a.entityId&&!editing&&<g transform="translate(0,-32)"><SensorMark entityId={a.entityId} label={a.label} display={a.display||"dot"} hass={hass} onOpen={()=>onOpenSensor?.({entityId:a.entityId||"",label:a.label})}/></g>}
      {editing&&<circle r="23" fill="none" stroke="#90d5d3" strokeWidth="1.25" strokeDasharray="4 4" opacity=".8"/>}
    </g>))}
    {/* Drawing surface is deliberately on top of the house image and equipment. */}
    {editing&&drawing&&<g>
      {drawingPoints.length>0&&<polyline points={drawingPoints.map(p=>p.x+","+p.y).join(" ")} fill="none" stroke="#67dcff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="7 5" pointerEvents="none"/>}
      {drawingPoints.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r="5" fill="#77e2ff" stroke="#0a1c2a" strokeWidth="2" pointerEvents="none"/>)}
      {sketchPoints.length>1&&<polyline points={sketchPoints.map(p=>p.x+","+p.y).join(" ")} fill="none" stroke="#67dcff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pointerEvents="none"/>}
      <rect x="0" y="0" width={W} height={H} fill="transparent" style={{cursor:"crosshair",touchAction:"none"}}
        onPointerDown={drawDown} onPointerMove={drawMove} onPointerUp={drawUp}
        onPointerCancel={()=>{sketch.current=null;setSketchPoints([]);}}/>
    </g>}

  </svg>;
}

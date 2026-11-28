import React from "react";
import type { StudioDevice } from "./studio-model";
import { HouseArt } from "./HouseArt";

interface Props {device:StudioDevice}
/** Lightweight, responsive SVG 2.5D artwork. No remote images or font dependencies. */
export function EquipmentArt({device:d}:Props){
  const {width:w,height:h,type}=d;
  const cx=w/2, cy=Math.min(h*.45,85);
  const tank=type==="schichtspeicher"||type==="warmwasserspeicher";
  if(tank)return null; // the temperature-aware stratified cylinder is rendered separately
  if(type==="wohnhaus")return <HouseArt device={d}/>;
  if(type==="gebaude"){
    return <g>
      <rect x="2" y="2" width={w-4} height={h-4} rx="13" fill="#294158" fillOpacity=".15" stroke="#69849d" strokeOpacity=".35" strokeDasharray="9 7"/>
      <g transform={`scale(${w/360} ${h/290})`}>
      <path d="M17 56L42 34L67 56V81H17Z" fill="#4a6478" fillOpacity=".48" stroke="#8ba4b5"/>
      <path d="M12 56L42 29L72 56" fill="none" stroke="#9db0bc" strokeWidth="3" strokeLinejoin="round"/>
      <path d="M27 81V63H41V81M50 63H61V73H50Z" fill="#d0a971" fillOpacity=".53"/>
      <text x="81" y="52" fontSize="13" fontWeight="bold" fill="#dce8f2">{d.name}</text>
      <text x="81" y="68" fontSize="10" fill="#99afc2">Gruppe · Container</text>
      </g>
    </g>;
  }
  if(type==="pv_anlage"||type==="solarthermie"){
    return <g transform={`translate(${cx-47},${cy-38})`}>
      <path d="M6 38L76 9L98 44L28 73Z" fill="#284c72" stroke="#91b3c9" strokeWidth="2"/>
      <path d="M22 32L44 67M43 23L65 58M64 15L86 50M12 47L83 18M21 62L92 33" stroke="#729abd" strokeWidth="1.5" opacity=".8"/>
      <path d="M32 73L32 83M84 50L84 68" stroke="#8ca0af" strokeWidth="3"/>
    </g>;
  }
  if(type==="windkraftanlage"){
    return <g transform={`translate(${cx},${cy-7})`}>
      <path d="M-6 2L-10 48H10L6 2Z" fill="#899ba9"/><rect x="-3" y="-3" width="22" height="9" rx="4" fill="#a5b4be"/>
      <g fill="#c6d6df" stroke="#718fa5">
        <path d="M0 0L-5 -43Q3 -57 7 -39L4 0Z"/>
        <path d="M0 0L-37 18Q-53 16 -38 7L0 -4Z"/>
        <path d="M0 0L33 27Q44 41 30 33L-3 4Z"/>
      </g>
      <circle r="7" fill="#e1e9ed"/>
    </g>;
  }
  if(type==="wasserkraftanlage"){
    return <g transform={`translate(${cx},${cy})`}>
      <path d="M-49 37L15 12L55 33L-8 57Z" fill="#316b95"/>
      <path d="M-48 18L-12 5V34L-48 48Z" fill="#5a7287" stroke="#8ea3b1"/>
      <circle cx="18" cy="21" r="31" fill="#344b5d" stroke="#a2b3c1" strokeWidth="4"/>
      {Array.from({length:8},(_,i)=><path key={i} d="M13 -3L22 -3L23 14L18 21Z" fill="#9fb4c2" transform={`rotate(${i*45} 18 21)`}/>)}
      <circle cx="18" cy="21" r="9" fill="#d2dde4"/>
    </g>;
  }
  if(type==="batteriespeicher"||type==="wechselrichter"||type==="stromzaehler"||type==="wallbox"){
    return <g transform={`translate(${cx-35},${cy-35})`}>
      <path d="M0 8L22 0H82L60 8Z" fill="#7f93a5"/>
      <path d="M60 8L82 0V64L60 72Z" fill="#30495c"/>
      <rect x="0" y="8" width="60" height="64" rx="5" fill="#4b667a" stroke="#839baa"/>
      <rect x="8" y="20" width="44" height="27" rx="5" fill="#1e3944"/>
      <path d="M34 22L21 36H31L27 45L42 30H32Z" fill="#c5b168"/>
      <circle cx="46" cy="61" r="4" fill="#78c3a7"/>
    </g>;
  }
  if(type==="waermepumpe"){
    return <g transform={`translate(${cx-47},${cy-33})`}>
      <path d="M0 14L18 0H91L73 14Z" fill="#9facb9"/>
      <path d="M73 14L91 0V56L73 70Z" fill="#394e60"/>
      <rect y="14" width="73" height="56" rx="4" fill="#647b8d" stroke="#a4b7c3"/>
      <circle cx="35" cy="42" r="25" fill="#2b4051" stroke="#b6c4ce" strokeWidth="4"/>
      {Array.from({length:5},(_,i)=><ellipse key={i} cx="35" cy="30" rx="6" ry="15" fill="#809cad" transform={`rotate(${i*72} 35 42)`}/>)}
      <circle cx="35" cy="42" r="5" fill="#d0dde4"/>
    </g>;
  }
  if(["pelletheizung","holzvergaser","gasheizung","oelheizung"].includes(type)){
    const flame=type==="holzvergaser"?"#e58b52":type==="pelletheizung"?"#d1a063":"#75b2d3";
    return <g transform={`translate(${cx-43},${cy-33})`}>
      <path d="M0 15L20 0H91L70 15Z" fill="#869bac"/>
      <path d="M70 15L91 0V59L70 72Z" fill="#314657"/>
      <rect x="0" y="15" width="70" height="57" rx="5" fill="#4b6175" stroke="#9daebc"/>
      <rect x="11" y="23" width="31" height="37" rx="4" fill="#202c39" stroke="#8195a3"/>
      <path d="M26 54Q8 40 25 31Q22 42 32 41Q44 48 26 54Z" fill={flame}/>
      
      <path d="M50 55H63M50 61H63" stroke="#adc1ce" strokeWidth="2"/>
    </g>;
  }
  if(["pumpe","mischventil","absperrventil","t_stueck","waermemengenzaehler"].includes(type)){
    return <g transform={`translate(${cx},${cy-5}) scale(${type==="pumpe"?.70:.78})`}>
      <path d="M-51 -8H-27V12H-51M51 -8H27V12H51" fill="#7e98a9"/>
      <circle r="31" fill="#17283c" fillOpacity=".75" stroke="#b8d5ea" strokeOpacity=".44" strokeWidth="1.8"/><circle r="23" fill="#40596c" fillOpacity=".7" stroke="#c6e2f1" strokeOpacity=".25" strokeWidth="1.5"/>
      {type==="pumpe"?<><path d="M-13 -13L17 0L-13 13Z" fill="#e1eff8" fillOpacity=".9"/><circle r="6" fill="#39556c"/></>:
      <><path d="M-20 -17L20 17M20 -17L-20 17" stroke="#d0dce5" strokeWidth="5"/><circle r="8" fill="#405769"/></>}
      <ellipse cx="-8" cy="-9" rx="12" ry="6" fill="#ffffff" fillOpacity=".12"/>
    </g>;
  }
  return <g transform={`translate(${cx},${cy-3})`}>
    <path d="M-31 -22L-7 -35H35L12 -22Z" fill="#859aab"/>
    <path d="M12 -22L35 -35V22L12 35Z" fill="#344b5e"/>
    <rect x="-31" y="-22" width="43" height="57" rx="5" fill="#587186" stroke="#9faebd"/>
    <circle cx="-10" cy="4" r="14" fill="#2c485b" stroke="#b9c9d4"/>
    <circle cx="-10" cy="4" r="5" fill="#d7bb79"/>
  </g>;
}

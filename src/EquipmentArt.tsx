import React from "react";
import type { StudioDevice } from "./studio-model";
import { HouseArt } from "./HouseArt";
import { Equipment3D } from "./Equipment3D";

interface Props {device:StudioDevice}
/**
 * Single illustration system. Coordinates have a fixed 140×115 viewBox in
 * StudioDiagram; Equipment3D is crisp, scalable SVG and has no picture frame.
 */
export function EquipmentArt({device:d}:Props){
  const {width:w,height:h,type}=d;
  if(type==="wohnhaus")return <HouseArt device={d}/>;
  if(type==="gebaude")return <g>
    <rect x="2" y="2" width={w-4} height={h-4} rx="13" fill="#294158" fillOpacity=".08" stroke="#69849d" strokeOpacity=".35" strokeDasharray="9 7"/>
    <text x="24" y="38" fontSize="16" fontWeight="700" fill="#dce8f2">{d.name}</text>
    <text x="24" y="58" fontSize="11" fill="#a2b9c9">Gruppe · Container</text>
  </g>;
  if(type==="schichtspeicher"||type==="warmwasserspeicher")return null;
  return <Equipment3D type={type}/>;
}

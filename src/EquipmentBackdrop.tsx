import React from "react";
import type { VisualStyle } from "./studio-model";

interface Props {width:number;height:number;style?:VisualStyle}

/** The visual surface is independent of the actual machine artwork.
 * Neither backdrop is used in the freestanding view. */
export function EquipmentBackdrop({width:w,height:h,style="free"}:Props){
  if(style==="free")return null;
  if(style==="frame")return <g pointerEvents="none">
    <rect x="1" y="1" width={w-2} height={h-2} rx="15" fill="#192839" fillOpacity=".87" stroke="#718a9f" strokeOpacity=".6" strokeWidth="1.5"/>
    <rect x="6" y="6" width={w-12} height={h-12} rx="11" fill="none" stroke="#d7eff3" strokeOpacity=".065"/>
    <path d={`M18 7H${Math.max(18,w-19)}`} stroke="#bce0e7" strokeOpacity=".2" strokeWidth="1.2" strokeLinecap="round"/>
  </g>;
  const bottom=Math.max(48,h-21);
  const left=10,right=Math.max(35,w-10),middle=w/2;
  const depth=Math.max(11,Math.min(23,w*.15));
  return <g pointerEvents="none">
    <ellipse cx={middle} cy={bottom+depth*.45} rx={w*.43} ry={depth*.72} fill="#07101b" opacity=".3"/>
    <path d={`M${left} ${bottom}L${middle} ${bottom-depth*.66}L${right} ${bottom}L${middle} ${bottom+depth*.62}Z`} fill="#294458" stroke="#688799" strokeWidth="1.3"/>
    <path d={`M${left} ${bottom}L${middle} ${bottom+depth*.62}L${middle} ${bottom+depth*.94}L${left} ${bottom+depth*.31}Z`} fill="#203443" stroke="#56758b" strokeWidth=".7"/>
    <path d={`M${middle} ${bottom+depth*.62}L${right} ${bottom}L${right} ${bottom+depth*.31}L${middle} ${bottom+depth*.94}Z`} fill="#172c3c" stroke="#56758b" strokeWidth=".7"/>
    <path d={`M${left+8} ${bottom-2}L${middle} ${bottom-depth*.66+7}L${right-8} ${bottom-2}`} stroke="#87c3c0" strokeOpacity=".3" strokeWidth="1.2" fill="none"/>
  </g>;
}

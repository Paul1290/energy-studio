import React from "react";
import type { HouseAddon } from "./studio-model";

/** Transparent, anchored equipment silhouettes used over both user's house photos. */
export function HouseOverlayArt({addon:a}:{addon:HouseAddon}){
  const stroke="#8fa9b3",dark="#253b4c",top="#637d89",light="#91adaf";
  if(a.kind==="grid")return <g aria-label={a.label}>
    <path d="M-19 18L0 -29L19 18M-14 3H14M-17 12H17M-9 -7H9M-6 -15H6M-11 0L11 12M11 0L-11 12" fill="none" stroke="#90a5b5" strokeWidth="2.2" strokeLinejoin="round"/>
    <path d="M-20 -9H20M-22 -13L-20 -9L-17 -13M22 -13L20 -9L17 -13" stroke="#9bb6c0" strokeWidth="1.5" fill="none"/>
    <circle cx="0" cy="-29" r="2" fill="#a2c9c4"/>
    <path d="M-11 19H11" stroke="#bdd0cd" strokeOpacity=".45" strokeWidth="2"/>
  </g>;
  if(a.kind==="wallbox")return <g aria-label={a.label}>
    <ellipse cx="0" cy="12" rx="14" ry="4" fill="#080d18" fillOpacity=".42"/>
    <path d="M-8 -22L7 -22L11 -17V11L-8 9Z" fill={dark} stroke={stroke} strokeWidth="1.7" strokeLinejoin="round"/>
    <path d="M7 -22L11 -17V11L7 9Z" fill={top}/>
    <rect x="-5" y="-17" width="11" height="13" rx="3" fill="#344e59" stroke="#718a91" strokeWidth=".7"/>
    <circle cx="0" cy="-11" r="3" fill="#77d3b3"/>
    <path d="M10 -4Q21 2 14 12" fill="none" stroke="#263b46" strokeWidth="2.3" strokeLinecap="round"/>
  </g>;
  if(a.kind==="klima")return <g aria-label={a.label}>
    <ellipse cx="0" cy="14" rx="24" ry="5" fill="#080d18" opacity=".34"/>
    <path d="M-23 -17L-15 -22L22 -22L14 -17Z" fill={light}/>
    <path d="M14 -17L22 -22V13L14 17Z" fill="#4d6671"/>
    <rect x="-23" y="-17" width="37" height="34" rx="3" fill={top} stroke="#b1c2c4" strokeWidth="1.4"/>
    <circle cx="-4" cy="0" r="14" fill="#263e4d" stroke="#96a9b0" strokeWidth="2.7"/>
    {Array.from({length:5},(_,i)=><path key={i} d="M-4 -1Q3 -15 5 -6L-2 2Z" fill="#8ca7b1" transform={`rotate(${i*72} -4 0)`}/>)}
    <circle cx="-4" cy="0" r="3" fill="#c6d8d8"/>
  </g>;
  if(a.kind==="batterie")return <g aria-label={a.label}>
    <ellipse cx="0" cy="19" rx="17" ry="5" fill="#080d18" opacity=".37"/>
    <path d="M-14 -24L-7 -29H15L9 -24Z" fill="#6c8c96"/>
    <path d="M9 -24L15 -29V17L9 20Z" fill="#3c5968"/>
    <rect x="-14" y="-24" width="23" height="44" rx="3" fill="#405e6a" stroke="#9db2b6" strokeWidth="1.5"/>
    <rect x="-8" y="-16" width="11" height="23" rx="2" fill="#182c3a" stroke="#648f93"/>
    <rect x="-5" y="-12" width="5" height="13" rx="1" fill="#77c5a6"/>
  </g>;
  if(a.kind==="speicher")return <g aria-label={a.label}>
    <ellipse cx="0" cy="18" rx="15" ry="5" fill="#080d18" opacity=".36"/>
    <rect x="-14" y="-24" width="28" height="42" rx="9" fill="#667d87" stroke="#a9c1c5" strokeWidth="1.8"/>
    <rect x="-10" y="-21" width="20" height="37" rx="7" fill="#966954" opacity=".8"/>
    <ellipse cx="0" cy="-23" rx="13" ry="4" fill="#8ba5ae" stroke="#b4c6c7" strokeWidth=".7"/>
    <path d="M-10 -2H10" stroke="#e0b398" strokeOpacity=".5" strokeWidth="1.5"/>
  </g>;
  return <g aria-label={a.label}>
    <path d="M-14 -19L14 -19L21 8L-7 8Z" fill="#284c66" stroke="#83a6bb" strokeWidth="1.4"/>
    {Array.from({length:3},(_,i)=><path key={i} d={`M${-6+i*8} -18L${1+i*8} 7`} stroke="#7194a6" strokeWidth=".65"/>)}
  </g>;
}

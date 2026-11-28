import React from "react";
import type { HouseAddon, StudioDevice } from "./studio-model";

/**
 * Compact vector building for the canvas. Geometry and add-ons share one 360x236
 * coordinate space, so everything scales together at any canvas size.
 * The dark roof + warm brick / windows follow the reference building without
 * baking real PV modules or equipment into an uneditable raster image.
 */
export function HouseArt({device:d}:{device:StudioDevice}){
  const addons=(d.houseAddons||[]).filter(a=>a.enabled!==false);
  return <svg viewBox="0 0 360 236" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label={"Gebäude "+d.name}>
    <defs>
      <linearGradient id={"house-roof-"+d.id} x1="0" x2=".8" y1="0" y2="1">
        <stop stopColor="#526d78"/><stop offset="1" stopColor="#263d4c"/>
      </linearGradient>
      <linearGradient id={"house-brick-"+d.id} x1="0" x2="1" y1="0" y2="1">
        <stop stopColor="#c47759"/><stop offset="1" stopColor="#894d43"/>
      </linearGradient>
      <linearGradient id={"house-window-"+d.id} x1="0" x2=".4" y1="0" y2="1">
        <stop stopColor="#f9d99d"/><stop offset="1" stopColor="#a8704b"/>
      </linearGradient>
    </defs>
    {/* ground and stylized dark brick home */}
    <path d="M22 177L233 91L351 155L142 227Z" fill="#213744" stroke="#41616b" strokeWidth="1.5"/>
    <path d="M38 129L222 62L222 157L38 219Z" fill={"url(#house-brick-"+d.id+")"} stroke="#b37c68" strokeWidth="1"/>
    <path d="M222 62L334 105L334 191L222 157Z" fill="#8f544b" stroke="#b77866"/>
    <path d="M27 130L141 37L231 57L222 71L45 143Z" fill={"url(#house-roof-"+d.id+")"} stroke="#849ba1" strokeWidth="1.5"/>
    <path d="M141 37L244 53L349 107L231 57Z" fill="#3c5965" stroke="#7f99a1" strokeWidth="1.5"/>
    <path d="M222 62L276 38L349 107L334 110Z" fill="#2b4353" stroke="#8497a0" strokeWidth="1.5"/>
    {/* roof hatch lines, subtle and repeatable */}
    <path d="M52 131L225 66M73 113L199 61M92 98L173 55" stroke="#82949c" opacity=".27" strokeWidth="1"/>
    <path d="M246 57L337 105M232 66L322 113M269 67L326 95" stroke="#b4c7cc" opacity=".17" strokeWidth="1"/>
    {/* asymmetrical dormers as in user's home */}
    <path d="M95 103L95 73L114 61L134 76L134 88Z" fill="#2e4655" stroke="#8095a0"/>
    <path d="M91 75L113 56L140 73L134 78L113 65L95 81Z" fill="#516b76" stroke="#849ba1"/>
    <path d="M103 80L116 75L116 93L103 98Z" fill={"url(#house-window-"+d.id+")"} stroke="#263b47" strokeWidth="2"/>
    <path d="M120 74L129 78L129 90L120 93Z" fill="#d9a77b" stroke="#263b47" strokeWidth="2"/>
    <path d="M167 83L167 54L186 45L212 61L212 70Z" fill="#334d5b" stroke="#8495a0"/>
    <path d="M162 56L185 40L218 61L213 65L186 49L168 60Z" fill="#607984" stroke="#8ba0a7"/>
    <path d="M177 61L189 56L189 76L177 81ZM194 59L204 64L204 74L194 78Z" fill={"url(#house-window-"+d.id+")"} stroke="#243944" strokeWidth="2"/>
    {/* front-facing brick windows */}
    {[[54,153],[92,138],[153,117],[193,103]].map(([x,y],i)=><g key={i}>
      <path d={"M"+x+" "+y+"l21 -8v31l-21 8Z"} fill={"url(#house-window-"+d.id+")"} stroke="#263b46" strokeWidth="3"/>
      <path d={"M"+(x+10)+" "+(y-4)+"v31"} stroke="#385462" strokeWidth="1.5"/>
    </g>)}
    <path d="M136 123L149 118V168L136 173Z" fill="#243845" stroke="#ba856c" strokeWidth="2"/>
    <circle cx="145" cy="145" r="1.6" fill="#f3c98d"/>
    {/* right gable, windows and arch */}
    <path d="M238 112L254 118V149L238 143Z M291 131L309 138V163L291 156Z" fill={"url(#house-window-"+d.id+")"} stroke="#263b46" strokeWidth="3"/>
    <path d="M269 145L287 153V180L269 172Z" fill={"url(#house-window-"+d.id+")"} stroke="#263b46" strokeWidth="3"/>
    <path d="M258 79L270 84V100L258 95Z" fill="#d8a574" stroke="#233d4c" strokeWidth="2"/>
    {/* muted orange window light / subtle outline */}
    <path d="M36 220L223 158L334 192" fill="none" stroke="#e6b486" strokeOpacity=".33" strokeWidth="1.5"/>
    {/* glass terrace roof, lower left */}
    <path d="M27 162L77 145L112 155L61 174Z" fill="#7ea7ab" fillOpacity=".42" stroke="#9ebdc2" strokeWidth="1.5"/>
    <path d="M28 163V199M61 174V215M112 155V187M77 145L78 205" stroke="#667d83" strokeWidth="2"/>
    <path d="M44 156L79 167M62 149L96 161" stroke="#93b4b8" strokeOpacity=".65"/>
    {/* separate configuration-driven solar/wallbox/heatpump items */}
    {addons.map(a=><HouseElement key={a.id} a={a}/>)}
    <path d="M142 227L351 155" fill="none" stroke="#6b988c" strokeWidth="1" opacity=".38"/>
  </svg>;
}
function HouseElement({a}:{a:HouseAddon}){
  const x=36+a.x*2.9,y=38+a.y*1.65;
  if(a.kind==="pv"){
    const columns=a.cols||4,rows=a.rows||2;
    const mw=10,mh=13;
    return <g transform={"translate("+x+" "+y+") skewY(-21)"} aria-label={a.label}>
      <rect x="-2" y="-2" width={columns*mw+4} height={rows*mh+4} rx="1" fill="#172c3c" stroke="#9cc5d4" strokeWidth=".8"/>
      {Array.from({length:rows*columns},(_,i)=><rect key={i} x={(i%columns)*mw+.7} y={Math.floor(i/columns)*mh+.7} width={mw-1.6} height={mh-1.6} fill="#315c77" stroke="#6995b0" strokeWidth=".55"/>)}
    </g>;
  }
  if(a.kind==="wallbox")return <g transform={"translate("+x+" "+y+")"} aria-label={a.label}>
    <rect x="-6" y="-10" width="13" height="22" rx="3" fill="#253b47" stroke="#b7c3c5" strokeWidth="1.4"/>
    <circle cx="0" cy="-2" r="3" fill="#65c6aa"/><path d="M7 1q8 4 3 15" fill="none" stroke="#6f9ca8" strokeWidth="2"/>
  </g>;
  if(a.kind==="klima")return <g transform={"translate("+x+" "+y+")"} aria-label={a.label}>
    <path d="M-14 -7h28v21h-28Z" fill="#9ba9ad" stroke="#d4dfe0" strokeWidth="1"/>
    <circle r="8" cx="0" cy="3" fill="#364b59" stroke="#667d88" strokeWidth="2"/>
    {Array.from({length:4},(_,i)=><path key={i} d="M0 -3Q9 -5 5 3L0 3Z" fill="#a8bdc2" transform={"rotate("+(i*90)+" 0 3)"}/>)}
  </g>;
  return <g transform={"translate("+x+" "+y+")"} aria-label={a.label}>
    <rect x="-9" y="-15" width="20" height="30" rx="4" fill="#8298a7" stroke="#cfdddf" strokeWidth="1.5"/>
    <rect x="-6" y="-12" width="14" height="24" rx="4" fill="#b46d52" fillOpacity=".65"/>
    <path d="M-6 2h14M-6 -4h14" stroke="#e8b48a" strokeWidth="1"/>
  </g>;
}

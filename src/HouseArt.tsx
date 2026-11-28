import React from "react";
import type { HouseAddon, StudioDevice } from "./studio-model";

/**
 * Lightweight, resolution-independent dusk illustration for the flow canvas.
 * All attached devices are vector layers; no bitmap stickers, baked-in PV or
 * arbitrary perspective skew. Roof modules use the SAME projected roof plane.
 */
type P = {x:number;y:number};
const roof={tl:{x:97,y:47},tr:{x:298,y:97},bl:{x:30,y:139},br:{x:241,y:191}};
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
const onRoof=(u:number,v:number):P=>{
  const t={x:mix(roof.tl.x,roof.tr.x,u),y:mix(roof.tl.y,roof.tr.y,u)};
  const b={x:mix(roof.bl.x,roof.br.x,u),y:mix(roof.bl.y,roof.br.y,u)};
  return {x:mix(t.x,b.x,v),y:mix(t.y,b.y,v)};
};
const polygon=(p:P[])=>p.map(a=>a.x.toFixed(2)+","+a.y.toFixed(2)).join(" ");
const clamp=(x:number)=>Math.max(0,Math.min(1,x));

function Window({x,y,w=20,h=28,side=false,lit=true}:{x:number;y:number;w?:number;h?:number;side?:boolean;lit?:boolean}){
  const poly=side?[[x,y],[x+w,y-8],[x+w,y+h-8],[x,y+h]]:[[x,y],[x+w,y+5],[x+w,y+h+5],[x,y+h]];
  return <g>
    <polygon points={poly.map(p=>p.join(",")).join(" ")} fill={lit?"#b47c55":"#304857"} stroke="#263b47" strokeWidth="3" strokeLinejoin="round"/>
    <polygon points={poly.map(p=>p.join(",")).join(" ")} fill="#f3bd75" opacity={lit?".15":"0"}/>
    {side?<path d={`M${x+w/2} ${y-4}v${h}` } stroke="#2b4051" strokeWidth="2"/>:
      <path d={`M${x+w/2} ${y+2}v${h}`} stroke="#2b4051" strokeWidth="2"/>}
    <path d={side?`M${x+2} ${y+h-2}l${w-4} -7`:`M${x+2} ${y+h-2}l${w-4} 5`} stroke="#fff1d2" strokeOpacity=".22" strokeWidth="1.5"/>
  </g>;
}

function SolarArray({a}:{a:HouseAddon}){
  const columns=a.cols||4,rows=a.rows||2;
  const u0=clamp(a.x/100)*.70+.08;
  const v0=clamp(a.y/100)*.55+.09;
  const uw=Math.min(columns*.044,.96-u0);
  const vh=Math.min(rows*.10,.97-v0);
  const panel=(u:number,v:number,w:number,h:number)=>[onRoof(u,v),onRoof(u+w,v),onRoof(u+w,v+h),onRoof(u,v+h)];
  const full=panel(u0,v0,uw,vh);
  return <g aria-label={a.label}>
    <polygon points={polygon(full)} fill="#112735" stroke="#688f9e" strokeWidth="1.7" strokeLinejoin="round"/>
    {Array.from({length:columns*rows},(_,i)=>{
      const c=i%columns,r=Math.floor(i/columns),p=panel(u0+c*uw/columns,v0+r*vh/rows,uw/columns,vh/rows);
      return <polygon key={i} points={polygon(p)} fill={(r+c)%3===0?"#325571":"#28445c"} stroke="#668ca3" strokeWidth=".42" opacity=".97"/>;
    })}
    <path d={`M${full[0].x} ${full[0].y}L${full[1].x} ${full[1].y}`} stroke="#b6cfd1" strokeWidth=".8" opacity=".65"/>
  </g>;
}

export function HouseArt({device:d}:{device:StudioDevice}){
  const addons=(d.houseAddons||[]).filter(a=>a.enabled!==false);
  const solar=addons.filter(a=>a.kind==="pv");
  const uid="es-house-"+d.id.replace(/[^\w-]/g,"");
  const [hour,setHour]=React.useState(()=>new Date().getHours());
  React.useEffect(()=>{
    const timer=window.setInterval(()=>setHour(new Date().getHours()),60000);
    return ()=>window.clearInterval(timer);
  },[]);
  const uploaded=d.houseImages;
  const mode=uploaded?.mode||"auto";
  const nightFrom=uploaded?.nightFrom??19,dayFrom=uploaded?.dayFrom??7;
  const nighttime=nightFrom>dayFrom?(hour>=nightFrom||hour<dayFrom):(hour>=nightFrom&&hour<dayFrom);
  const src=mode==="day"?(uploaded?.day||uploaded?.night):
    mode==="night"?(uploaded?.night||uploaded?.day):
    nighttime?(uploaded?.night||uploaded?.day):(uploaded?.day||uploaded?.night);
  if(src)return <svg viewBox="0 0 480 280" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label={"Gebäude "+d.name}>
    <defs>
      {/* Feather ALL four image edges; the house is not contained in a card-shaped sticker. */}
      <filter id={uid+"-edgeblur"} x="-40" y="-40" width="560" height="360" filterUnits="userSpaceOnUse">
        <feGaussianBlur stdDeviation="13"/>
      </filter>
      <mask id={uid+"-mask"} maskUnits="userSpaceOnUse" x="0" y="0" width="480" height="280">
        <rect x="17" y="16" width="446" height="248" rx="26" fill="#ffffff" filter={"url(#"+uid+"-edgeblur)"}/>
      </mask>
    </defs>
    <image href={src} width="480" height="280" preserveAspectRatio="xMidYMid slice" mask={"url(#"+uid+"-mask)"}/>
  </svg>;
  return <svg viewBox="0 0 370 280" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label={"Gebäude "+d.name}>
    <defs>
      <linearGradient id={uid+"-wall"} x1="0" y1="0" x2=".35" y2="1">
        <stop stopColor="#bb7762"/><stop offset="1" stopColor="#8c5148"/>
      </linearGradient>
      <linearGradient id={uid+"-roof"} x1="0" y1="0" x2=".45" y2="1">
        <stop stopColor="#4a6474"/><stop offset=".62" stopColor="#344c5c"/><stop offset="1" stopColor="#263c4b"/>
      </linearGradient>
      <linearGradient id={uid+"-ground"} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#253d48" stopOpacity=".88"/><stop offset="1" stopColor="#1a303d" stopOpacity=".2"/>
      </linearGradient>
    </defs>
    {/* Clean quiet ground plane and shadow, no UI frame or glowing pedestal. */}
    <path d="M15 197L236 256L357 220L144 164Z" fill={"url(#"+uid+"-ground)"} stroke="#3b5560" strokeWidth=".8" opacity=".75"/>
    <path d="M39 218L239 267L351 226" fill="none" stroke="#85a6a4" strokeOpacity=".12" strokeWidth="2"/>
    {/* Long front red-brick wall, right side gable and facade */}
    <path d="M36 135L245 187L245 250L36 199Z" fill={"url(#"+uid+"-wall)"} stroke="#d09b80" strokeWidth="1.25"/>
    <path d="M245 187L348 143L348 215L245 250Z" fill="#9c6054" stroke="#d09b80" strokeWidth="1.25"/>
    {/* Brick courses kept fine at small canvas sizes. */}
    {Array.from({length:10},(_,i)=><path key={i} d={`M36 ${142+i*5.7}L245 ${194+i*5.7}`} fill="none" stroke="#e3b296" strokeOpacity=".14" strokeWidth=".55"/>)}
    {Array.from({length:8},(_,i)=><path key={i} d={`M245 ${191+i*7.1}L348 ${147+i*7.1}`} fill="none" stroke="#e8bd9b" strokeOpacity=".12" strokeWidth=".6"/>)}
    {/* Profiled main roof. Single consistent ridge to eave projection. */}
    <polygon points="29,137 96,46 299,97 244,188" fill={"url(#"+uid+"-roof)"} stroke="#8599a4" strokeWidth="1.5" strokeLinejoin="round"/>
    <polygon points="96,46 145,31 348,142 299,97" fill="#344c59" stroke="#6e8694" strokeWidth="1.3" strokeLinejoin="round"/>
    <path d="M29 137L244 190" fill="none" stroke="#aec0c5" strokeOpacity=".75" strokeWidth="2.3"/>
    <path d="M96 46L299 97" fill="none" stroke="#acc0c6" strokeOpacity=".7" strokeWidth="1.4"/>
    <path d="M82 61L287 110M63 87L267 141M46 111L252 167" fill="none" stroke="#9eb0ba" strokeOpacity=".17" strokeWidth=".8"/>
    {/* Right gable tip and its dark edging, all attached to the same roof ridge */}
    <path d="M244 188L299 97L348 143L348 215L245 250Z" fill="#a76858" fillOpacity=".08" stroke="#b78473" strokeWidth=".8"/>
    <path d="M245 188L299 97L348 143" stroke="#aab9bc" strokeWidth="2.1" fill="none" strokeLinejoin="round"/>
    <path d="M251 187L299 107L344 146" stroke="#283d4d" strokeWidth="3.1" fill="none" strokeLinejoin="round"/>
    {/* A pair of subtly illuminated dormers, as on the reference house */}
    <g>
      <path d="M92 124L92 96L110 80L128 100L128 133Z" fill="#324956" stroke="#849ba2" strokeWidth="1.1"/>
      <path d="M86 99L109 76L132 96L127 101L109 84L92 105Z" fill="#506c78" stroke="#a8bbc0" strokeWidth="1.1"/>
      <Window x={98} y={104} w={13} h={20}/><Window x={112} y={108} w={11} h={19}/>
    </g>
    <g>
      <path d="M179 145L179 111L201 96L222 119L222 156Z" fill="#334a59" stroke="#8da2aa" strokeWidth="1.2"/>
      <path d="M175 114L200 91L226 115L221 121L201 101L180 119Z" fill="#576f79" stroke="#a4b9bf" strokeWidth="1.2"/>
      <Window x={184} y={120} w={16} h={22}/><Window x={202} y={125} w={14} h={22}/>
    </g>
    {/* Roof windows visible between dormers */}
    <polygon points="145,111 157,100 168,103 156,116" fill="#6d909e" stroke="#c2d3d5" strokeWidth=".9"/>
    <polygon points="158,115 170,104 180,107 168,119" fill="#6d909e" stroke="#c2d3d5" strokeWidth=".9"/>
    {/* Brick facade windows and central entry */}
    <Window x={54} y={156} w={21} h={28}/>
    <Window x={84} y={164} w={20} h={28}/>
    <Window x={132} y={176} w={21} h={30}/>
    <Window x={186} y={189} w={21} h={30}/>
    <path d="M159 182L175 187V232L159 228Z" fill="#243845" stroke="#dcab8b" strokeWidth="1.5"/>
    <path d="M160 182Q168 178 175 187" stroke="#d7a07b" strokeWidth="1.3" fill="none"/>
    <circle cx="171" cy="209" r="1.6" fill="#eacb9b"/>
    {/* Right gable: window frames aligned with the retreating wall plane */}
    <Window x={260} y={191} w={20} h={29} side/>
    <Window x={310} y={170} w={18} h={29} side/>
    <Window x={292} y={123} w={12} h={19} side lit={false}/>
    {/* Low-key glass canopy on the far left, thin architecture not an unrelated floating slab */}
    <polygon points="27,174 81,157 115,171 61,190" fill="#537b85" fillOpacity=".38" stroke="#7e9ba2" strokeWidth="1"/>
    <path d="M27 174V220M61 190V229M115 171V211" stroke="#879a9d" strokeWidth="2" opacity=".85"/>
    <path d="M45 168L81 183M63 162L99 176" stroke="#a3bdbe" strokeOpacity=".35"/>
    {/* Modular PV panels are projected onto the front roof, not added as stickers. */}
    {solar.map(a=><SolarArray key={a.id} a={a}/>)}
    {/* Tiny dusk details. */}
    <circle cx="149" cy="181" r="2" fill="#f0c58f" opacity=".7"/>
    <path d="M36 200L245 252L348 216" stroke="#d8a98a" opacity=".28" strokeWidth="1" fill="none"/>
  </svg>;
}

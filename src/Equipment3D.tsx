import React from "react";

/**
 * Energy Studio scene equipment. All illustrations share one isometric
 * projection, low-contrast technical outlines, diffuse dusk highlights,
 * and small warm/cool accents. Pure vector SVG: sharp at any canvas scale.
 */
/** A common downward-right facade axis, matched to the uploaded house's
 * oblique aerial perspective: top and side faces remain visible.
 * Vertical edges remain vertical (the image is not globally sheared).
 * The transform is shared by the canvas and the actual SVG gallery.
 */
export function Equipment3D({type}:{type:string}){
 return <g transform="translate(0,-2)"><Equipment3DBase type={type}/></g>;
}
function Equipment3DBase({type}:{type:string}){
 const copper="#b58068",edge="#8ba4b5",steel="#5c7484";
 const base=<><ellipse cx="71" cy="107" rx="44" ry="7" fill="#050d15" opacity=".32"/></>;
 const box=(c:string,icon:React.ReactNode,tall=false)=><g>{base}
  {/* Back faces and chassis bevels provide actual thickness, not a tilted icon. */}
  <path d={tall?"M38 31L60 18H107L86 31Z":"M30 43L53 30H111L88 43Z"} fill="#a0b1b8" stroke="#d2dcd9" strokeWidth="1.1"/>
  <path d={tall?"M86 31L107 18V89L86 102Z":"M88 43L111 30V93L88 106Z"} fill="#263a4a" stroke="#637d8b" strokeWidth="1.3"/>
  <path d={tall?"M38 31H86V102H38Z":"M30 43H88V106H30Z"} fill={c} stroke={edge} strokeWidth="1.6"/>
  <path d={tall?"M38 31V102H43V37L86 37V31Z":"M30 43V106H35V49L88 49V43Z"} fill="#ffffff" opacity=".075"/>
  <path d={tall?"M81 32H86V101H81Z":"M83 44H88V105H83Z"} fill="#0b1d2b" opacity=".21"/>
  <path d={tall?"M42 37H82":"M35 48H83"} stroke="#e8f1e8" opacity=".38" strokeWidth="1.6"/>
  <path d={tall?"M38 102H86L107 89":"M30 106H88L111 93"} fill="none" stroke="#121e2a" strokeWidth="2" opacity=".57"/>
  {icon}
 </g>;
 if(type==="stromnetz")return <g>{base}
  {/* Solid timber/steel distribution pole with front, side and top faces. */}
  <path d="M67 102L73 12L81 12L86 101L76 105Z" fill="#536f7e" stroke="#9bb5be" strokeWidth="1.3"/>
  <path d="M73 12L77 10L84 13L81 15Z" fill="#c6d3d4"/>
  <path d="M77 12L84 13L86 101L78 104Z" fill="#263d4d" opacity=".74"/>
  <path d="M33 36L40 31L112 32L105 38Z" fill="#bbc9c8" stroke="#e1dfd1" strokeWidth="1"/>
  <path d="M33 36L105 38V43L33 41Z" fill="#627f8d" stroke="#93abb5" strokeWidth="1"/>
  <path d="M105 38L112 32V38L105 43Z" fill="#344c5c"/>
  <path d="M24 55L32 50L120 52L112 57Z" fill="#9dadae" stroke="#d4d9d5"/>
  <path d="M24 55L112 57V63L24 61Z" fill="#617989" stroke="#8ba5b2"/>
  <path d="M112 57L120 52V59L112 63Z" fill="#344c5c"/>
  {[37,52,93,108].map((x,i)=><g key={i}>
    <path d={`M${x} ${i%2===0?36:55}v-9`} fill="none" stroke="#839baa" strokeWidth="3" strokeLinecap="round"/>
    <ellipse cx={x} cy={i%2===0?26:45} rx="4" ry="2.5" fill="#d0dbd9" stroke="#91aaa9" strokeWidth=".8"/>
    <path d={`M${x} ${i%2===0?26:45}v-6`} stroke="#b9d1d1" strokeWidth="2"/>
  </g>)}
  <path d="M8 28Q23 27 37 26M108 26Q123 28 138 23M4 48Q18 47 28 45M117 45Q127 44 140 43" fill="none" stroke="#7696a5" strokeWidth="1.5" opacity=".8"/>
  <path d="M71 42L84 67M84 42L69 67" stroke="#cad6d8" strokeWidth="2" opacity=".54"/>
 </g>;
 if(type==="pv_anlage"||type==="solarthermie")return <g>{base}
  <path d="M36 94V75M105 85V68M69 94V81" stroke={steel} strokeWidth="4"/>
  <path d="M22 62L90 32L119 62L51 94Z" fill="#162a3b" stroke="#91b4ca" strokeWidth="2.2"/>
  <path d="M25 61L90 34L116 62L51 90Z" fill={type==="solarthermie"?"#386977":"#24475e"}/>
  <path d="M47 52L74 79M69 43L96 71M91 35L114 61M31 70L100 41M41 83L110 52" stroke="#a0bed1" strokeWidth="1" opacity=".85"/>
  <path d="M27 61L89 36" stroke="#c3d5d9" strokeWidth="1.3"/>
 </g>;
 if(type==="windkraftanlage")return <g>{base}
  <path d="M66 98L71 32H81L85 98Z" fill="#788e9d" stroke="#d3dfe2" strokeWidth="1.6"/>
  <path d="M76 37L89 37L92 43H77Z" fill="#bed0d4" stroke="#6b8795"/>
  <g transform="translate(78 39)" fill="#b9c9cf" stroke="#728b9a" strokeWidth="1">
   <path d="M-3 -5L-9 -34Q-3 -44 3 -32L3 0Z"/>
   <path d="M4 -2L32 10Q38 22 24 16L0 5Z"/>
   <path d="M0 5L-26 24Q-40 20 -29 10L0 -3Z"/>
   <circle r="5" fill="#dbe5e8"/>
  </g></g>;
 if(type==="wasserkraftanlage")return <g>{base}
  <path d="M16 79L54 61L111 85L72 104Z" fill="#275b76" stroke="#6c9aaf"/>
  <path d="M29 51L53 40L70 48L47 62Z" fill="#93a7ae"/>
  <path d="M29 51L47 62V88L29 78Z" fill="#466479" stroke="#a3b8c2"/>
  <path d="M47 62L70 48V74L47 88Z" fill="#253e52" stroke="#768c9e"/>
  <circle cx="87" cy="69" r="22" fill="#3c596a" stroke="#acbdc4" strokeWidth="3"/>
  {Array.from({length:8},(_,i)=><path key={i} d="M87 61L93 44L101 50L92 68Z" fill="#a2c2cb" stroke="#446679" strokeWidth=".8" transform={`rotate(${i*45} 87 69)`}/>)}
  <circle cx="87" cy="69" r="7" fill="#d2e0e0"/>
  <path d="M25 92Q68 77 119 95" stroke="#4ab7d0" strokeWidth="2" fill="none" opacity=".55"/>
 </g>;
 if(type==="wassertank")return <g>{base}
  {/* Three-dimensional outdoor water cistern: translucent water level, lip, ribs and pipework. */}
  <path d="M32 36Q32 29 72 29Q111 29 111 36V88Q111 103 72 104Q32 104 32 88Z" fill="#345b6c" stroke="#a3bbc4" strokeWidth="1.8"/>
  <path d="M37 40Q72 53 106 40V86Q103 99 72 100Q40 100 37 86Z" fill="#568b96" opacity=".35"/>
  <path d="M37 68Q72 79 106 68V88Q103 99 72 100Q40 99 37 88Z" fill="#2c90aa" fillOpacity=".65"/>
  <path d="M37 68Q72 80 106 68" fill="none" stroke="#9cdef0" strokeWidth="1.7"/>
  {[49,61,73,86].map(y=><path key={y} d={`M34 ${y}Q72 ${y+13} 109 ${y}`} fill="none" stroke="#afc7c9" strokeOpacity=".36" strokeWidth="1.8"/>)}
  <path d="M47 48V87" stroke="#d4e4e0" opacity=".3" strokeWidth="5"/>
  <path d="M98 46V91" stroke="#182d42" opacity=".25" strokeWidth="5"/>
  <ellipse cx="72" cy="35" rx="40" ry="12" fill="#8aa7ae" stroke="#d0dedb" strokeWidth="1.9"/>
  <ellipse cx="72" cy="34" rx="32" ry="8" fill="#334e60" stroke="#c3d6d5" strokeWidth="1"/>
  <ellipse cx="72" cy="34" rx="19" ry="5" fill="#223b4b" stroke="#a1b9c3" strokeWidth=".9"/>
  <ellipse cx="72" cy="34" rx="9" ry="2.7" fill="#648b98"/>
  <path d="M103 73H118V90H130" fill="none" stroke="#9ab6c2" strokeWidth="6" strokeLinejoin="round"/>
  <path d="M105 71H118V90H130" fill="none" stroke="#d6e5df" strokeOpacity=".32" strokeWidth="2.2"/>
  <rect x="57" y="47" width="30" height="29" rx="3" fill="#1d3d50" fillOpacity=".71" stroke="#a0bcc2"/>
  <path d="M64 68V53L72 61L78 52L82 59V69Z" fill="#7bd5e6"/>
 </g>;
 if(type==="waermepumpe")return box("#7d949e",<g>
  <rect x="36" y="49" width="45" height="49" rx="3" fill="#354d5e" stroke="#a1bbc4" strokeWidth="2"/>
  <circle cx="58" cy="72" r="19" fill="#172f40" stroke="#a4bdc4" strokeWidth="2.5"/>
  {Array.from({length:5},(_,i)=><path key={i} d="M58 67Q66 49 73 60L60 75Z" fill="#91afbb" transform={`rotate(${i*72} 58 72)`}/>)}
  <circle cx="58" cy="72" r="4" fill="#d2e1e3"/>
  <path d="M94 61L103 57M94 67L103 63M94 73L103 69" stroke="#718e9d"/>
 </g>);
 if(type==="batteriespeicher")return box("#536b79",<g>
  <rect x="39" y="51" width="39" height="43" rx="4" fill="#243f4e" stroke="#8aa7b0" strokeWidth="1.5"/>
  <path d="M45 79V64H72V79Z" fill="#68b49f" fillOpacity=".22" stroke="#79cbbb"/>
  <path d="M49 73H65M59 68L65 73L59 78" stroke="#9ee6bf" strokeWidth="2" fill="none" strokeLinecap="round"/>
  <circle cx="79" cy="95" r="3" fill="#8cdbc0"/>
 </g>,true);
 if(type==="wechselrichter")return box("#647f89",<g>
  <rect x="38" y="51" width="42" height="30" rx="3" fill="#1e3949" stroke="#8da9b3"/>
  <path d="M42 70C49 56 56 80 63 68S75 62 77 66" fill="none" stroke="#78d8bf" strokeWidth="2.6"/>
  <circle cx="54" cy="91" r="3" fill="#83d3b3"/><path d="M68 90H78" stroke="#b0c5ca"/>
 </g>);
 if(type==="stromzaehler")return box("#6a8191",<g>
  <rect x="41" y="48" width="36" height="43" rx="3" fill="#253c4c" stroke="#a2b9c3"/>
  <rect x="45" y="54" width="28" height="16" rx="2" fill="#85b5b4" opacity=".8"/>
  <text x="59" y="65" fontSize="8" textAnchor="middle" fill="#142e3a" fontWeight="700">kWh</text>
  <circle cx="49" cy="82" r="3" fill="#9ad7c0"/><circle cx="69" cy="82" r="3" fill="#a2b7c8"/>
 </g>);
 if(type==="wallbox")return <g>{base}
  <path d="M48 33L61 24L91 24L79 33Z" fill="#91a8b1"/>
  <path d="M79 33L91 24V91L79 100Z" fill="#263f51"/>
  <rect x="48" y="33" width="31" height="67" rx="5" fill="#54707e" stroke="#9ebbc3" strokeWidth="1.4"/>
  <rect x="54" y="43" width="19" height="25" rx="4" fill="#263d4c"/>
  <circle cx="64" cy="53" r="7" fill="#76c4aa" opacity=".85"/>
  <path d="M81 63Q103 61 95 92L103 96" stroke="#25343c" strokeWidth="4" fill="none" strokeLinecap="round"/>
  <path d="M60 81H68" stroke="#cee1d6" strokeWidth="2"/>
 </g>;
 if(type==="verbraucher")return box("#516c7d",<g><rect x="38" y="53" width="41" height="31" rx="3" fill="#2e4657" stroke="#9fbdc4"/>
  <path d="M45 74L53 62L62 71L71 59" stroke="#f3c58b" strokeWidth="2.5" fill="none"/>
  <path d="M45 90H75" stroke="#c3d4d7" opacity=".6"/></g>);
 if(["pelletheizung","holzvergaser","gasheizung","oelheizung"].includes(type)){
  const flame=type==="pelletheizung"?"#eac07e":type==="holzvergaser"?"#efa46e":type==="gasheizung"?"#89cde4":"#e7b37b";
  return box("#566e7b",<g>
    <rect x="36" y="53" width="36" height="43" rx="3" fill="#25394b" stroke="#9eb4bd" strokeWidth="1.4"/>
    <path d="M54 91Q36 78 52 62Q49 75 60 72Q73 83 54 91Z" fill={flame}/>
    <path d="M74 60H85M74 68H85M74 76H85" stroke="#8ca4b0" strokeWidth="2"/>
    <circle cx="80" cy="92" r="3" fill="#83cfae"/>
    {type==="pelletheizung"&&<path d="M92 26V9H102V31" stroke="#7c909c" strokeWidth="4" fill="none"/>}
  </g>);
 }
 if(type==="heizstab")return <g>{base}<path d="M42 69L64 56L94 72L72 84Z" fill="#516879"/>
  <path d="M48 56V88M61 49V81M74 54V87" stroke="#b2c9ca" strokeWidth="6" strokeLinecap="round"/>
  <path d="M45 58L57 49L79 60L67 70Z" fill="#dbb58a" stroke="#e5cda9"/>
  <path d="M48 77L71 89" stroke="#ebbf8a" strokeWidth="3"/>
 </g>;
 if(type==="pumpe")return <g>{base}
  <path d="M24 64H52V79H24M89 64H116V79H89" fill="#668ba0" stroke="#a9c1cb" strokeWidth="1.5"/>
  <path d="M46 63L56 52H82L93 63V83L81 96H55L46 83Z" fill="#3f6977" stroke="#a5bec7" strokeWidth="1.8"/>
  <circle cx="67" cy="74" r="23" fill="#254353" stroke="#90b5c5" strokeWidth="3"/>
  <circle cx="67" cy="74" r="16" fill="#416d7b"/>
  <path d="M61 64L79 74L61 84Z" fill="#d3e2e3"/>
  <path d="M53 54L62 46H81L75 53" fill="#a2bac5" stroke="#d5ddde"/>
 </g>;
 if(["mischventil","absperrventil","t_stueck","waermemengenzaehler"].includes(type))return <g>{base}
  <path d="M17 72H116" stroke="#607f90" strokeWidth="13"/><path d="M17 69H116" stroke="#b1c6cd" strokeWidth="4" opacity=".8"/>
  {type==="t_stueck"?<path d="M67 70V39" stroke="#94afbb" strokeWidth="13"/>:
  type==="waermemengenzaehler"?<g><path d="M49 61L63 47H93L79 61V91L49 91Z" fill="#486577" stroke="#a2bbc3"/>
    <rect x="55" y="63" width="18" height="13" rx="2" fill="#7cc6bc"/><text x="64" y="73" fontSize="6" textAnchor="middle" fill="#173340">m³</text></g>:
  <g><path d="M49 60L67 47L85 60V83L67 97L49 83Z" fill="#526f7b" stroke="#a9c2c7" strokeWidth="2"/>
    <path d={type==="mischventil"?"M59 62L76 81M76 62L59 81":"M58 72H77"} stroke="#d7e2e1" strokeWidth="4"/>
    <path d="M67 49V31" stroke="#9bb6c0" strokeWidth="6"/><path d="M52 31H82" stroke="#b3cbd0" strokeWidth="5" strokeLinecap="round"/></g>}
 </g>;
 if(type==="waermetauscher")return <g>{base}
  <path d="M34 56L57 42H107L84 56Z" fill="#9bb0b8"/>
  <path d="M84 56L107 42V93L84 105Z" fill="#29465a"/>
  {Array.from({length:7},(_,i)=><path key={i} d={`M${35+i*7} 58v45l5 -3V55`} fill="#537b8c" stroke="#c4d0d1" strokeWidth="1.4"/>)}
  <path d="M16 71H36M97 86H122" stroke="#e9a381" strokeWidth="5"/>
 </g>;
 if(type==="heizkreis")return <g>{base}
  <path d="M27 71L72 49L112 70L68 94Z" fill="#3b596c" stroke="#8ca7b4"/>
  <path d="M36 68L72 53L104 70L68 87Z" fill="none" stroke="#e9a17f" strokeWidth="3"/>
  <path d="M37 68L69 80L90 71L60 60L47 64L77 75" stroke="#f1c098" fill="none" strokeWidth="3" strokeLinejoin="round"/>
  <circle cx="32" cy="68" r="4" fill="#e69a72"/><circle cx="105" cy="71" r="4" fill="#77bce7"/>
 </g>;
 if(type==="temperatursensor"||type==="messwertanzeige"||type==="statusanzeige"||type==="diagramm"||type==="textfeld")return box("#4c6676",<g>
  <rect x="38" y="51" width="41" height="37" rx="5" fill="#233d4d" stroke="#a3bcc3"/>
  {type==="diagramm"?<path d="M44 76L50 71L57 78L66 59L74 65" stroke="#7ed8be" strokeWidth="2.6" fill="none"/>:
    type==="textfeld"?<path d="M45 60H72M45 67H65M45 74H70" stroke="#c9d6d8" strokeWidth="2.4"/>:
    type==="statusanzeige"?<circle cx="58" cy="68" r="8" fill="#7acdab"/>:
    type==="temperatursensor"?<g><path d="M57 58V75" stroke="#dbad8c" strokeWidth="6" strokeLinecap="round"/><circle cx="57" cy="77" r="6" fill="#eca276"/></g>:
    <text x="58" y="76" fontSize="13" textAnchor="middle" fill="#9be5ca" fontWeight="700">42</text>}
 </g>);
 if(type==="solarthermie")return g("solarthermie");
 return box("#556d7b",<g><circle cx="59" cy="73" r="17" fill="#2f5468" stroke="#a4c4ca"/>
   <circle cx="59" cy="73" r="6" fill={copper}/></g>);
}

// Deterministic RM-01 renderer. No dependencies. Run: node identity/render.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const dna = JSON.parse(readFileSync(new URL('./dna.json', import.meta.url), 'utf8'));
function render(dna, kind, theme){
  const d=dna,p=d.pigment[theme],dark=theme==="dark",profile=kind==="profile",W=1200,H=profile?420:430,TAU=2*Math.PI;
  const rnd=(n)=>{let x=(d.seed+Math.imul(n+1,0x9e3779b9))>>>0;x^=x>>>16;x=Math.imul(x,0x7feb352d);x^=x>>>15;x=Math.imul(x,0x846ca68b);x^=x>>>16;return (x>>>0)/4294967296};
  const cx=profile?913:600,cy=profile?205:152,scale=profile?112:69;
  const num=n=>Number(n.toFixed(2));
  function project(u,s){
    const {p:np,q,majorRadius:R,minorRadius:r,bandWidth:b,twist}=d.topology;
    const g=d.geometry,ph=q*u+g.phase,az=np*u;
    const width=b*s;
    const alpha=twist*u+g.phase;
    const radial=R+(r+width*Math.cos(alpha))*Math.cos(ph)-width*Math.sin(alpha)*Math.sin(ph)+g.asymmetry*Math.sin(5*u+g.phase);
    let x=radial*Math.cos(az),y=radial*Math.sin(az),z=(r+width*Math.cos(alpha))*Math.sin(ph)+width*Math.sin(alpha)*Math.cos(ph)+g.axialWave*Math.sin(4*u+.35);
    let X=x*Math.cos(g.yaw)+z*Math.sin(g.yaw),Z=-x*Math.sin(g.yaw)+z*Math.cos(g.yaw);
    let Y=y*Math.cos(g.tilt)-Z*Math.sin(g.tilt);Z=y*Math.sin(g.tilt)+Z*Math.cos(g.tilt);
    const perspective=4.8/(4.8-Z);
    return [cx+X*scale*perspective,cy+Y*scale*perspective,Z];
  }
  const path=points=>points.map((v,i)=>`${i?"L":"M"}${num(v[0])} ${num(v[1])}`).join(" ");
  const segments=[],fil=d.topology.filaments,steps=d.topology.steps;
  for(let j=0;j<fil;j++){
    const s=2*j/(fil-1)-1;
    const points=Array.from({length:steps+1},(_,i)=>project(i*TAU/steps,s));
    for(let i=0;i<steps;i+=12){
      const part=points.slice(i,i+13),z=part.reduce((a,x)=>a+x[2],0)/part.length;
      const edge=j===0||j===fil-1,shimmer=.5+.5*Math.sin(i/steps*TAU*3+2*s+d.geometry.phase);
      const front=Math.min(1,Math.max(0,(z+1.25)/2.5));
      const opacity=(dark?.13:.16)+front*(edge?.64:.38)+shimmer*.05;
      segments.push({z,markup:`<path d="${path(part)}" stroke="${edge?p.light:p.metal}" stroke-width="${edge?1.95:1.05}" stroke-opacity="${num(opacity)}" fill="none" stroke-linecap="round"/>`});
    }
  }
  segments.sort((a,b)=>a.z-b.z);
  const streams=[-.83,-.38,.06,.48,.9].map((s,i)=>{
    const points=Array.from({length:steps+1},(_,j)=>project(j*TAU/steps,s));
    const opacity=dark?.74:.54;
    return `<path d="${path(points)}Z" pathLength="100" fill="none" stroke="${p.light}" stroke-width="${i===2?2.25:1.55}" stroke-opacity="${opacity}" stroke-linecap="round" stroke-dasharray="3 97" stroke-dashoffset="${num(-rnd(i)*100)}"><animate attributeName="stroke-dashoffset" from="${num(-rnd(i)*100)}" to="${num(-100-rnd(i)*100)}" dur="${d.motion.periodSeconds}s" repeatCount="indefinite"/></path>`;
  }).join("");
  const particles=Array.from({length:36},(_,i)=>{const a=rnd(i+71)*TAU,r=scale*(1.35+.62*rnd(i+93));return `<circle cx="${num(cx+Math.cos(a)*r)}" cy="${num(cy+Math.sin(a)*r*.88)}" r="${num(.65+1.1*rnd(i+12))}" fill="${p.metal}" opacity="${num(.13+.33*rnd(i+25))}"/>`}).join("");
  const fold=`<g>${particles}<circle cx="${cx}" cy="${cy}" r="${scale*1.9}" fill="url(#aura)"/><g>${segments.map(x=>x.markup).join("")}${streams}<animateTransform attributeName="transform" type="rotate" values="0 ${cx} ${cy};${d.motion.rotationDegrees} ${cx} ${cy};0 ${cx} ${cy};${-d.motion.rotationDegrees} ${cx} ${cy};0 ${cx} ${cy}" keyTimes="0;.25;.5;.75;1" dur="${d.motion.periodSeconds}s" repeatCount="indefinite"/></g></g>`;
  let layout;
  if(profile){
    layout=`<path d="M54 54H87M54 54V87M1146 54H1113M1146 54V87M54 366H87M54 366V333M1146 366H1113M1146 366V333" fill="none" stroke="${p.line}" stroke-width="1.5"/>
${fold}
<g font-family="Arial, Helvetica, sans-serif">
<text x="64" y="70" fill="${p.muted}" font-size="17" font-weight="bold" letter-spacing="4">SNE LABS / APPLIED COMPUTING</text>
<text x="60" y="169" fill="${p.ink}" font-size="80" font-weight="bold" letter-spacing="-2.7">RENAN MELO</text>
<text x="64" y="220" fill="${p.light}" font-size="30" font-weight="bold" letter-spacing="2.3">COMPUTATIONAL SYSTEMS</text>
<text x="65" y="266" fill="${p.muted}" font-size="24">AI research · Agentic systems</text>
<text x="65" y="298" fill="${p.muted}" font-size="24">Computational infrastructure</text>
<path d="M64 329H1136" stroke="${p.line}"/>
<text x="64" y="359" fill="${p.muted}" font-size="16" font-weight="bold" letter-spacing="2.2">RESEARCH → ENGINEERING → REALITY</text>
<text x="1136" y="359" text-anchor="end" fill="${p.muted}" font-size="15" letter-spacing="2">RM-01 / CAUSAL FOLD</text>
</g>`;
  }else{
    const stages=[["01","PROBLEM"],["02","RESEARCH"],["03","SYSTEM"],["04","EXECUTION"],["05","EVIDENCE"]];
    const nodes=stages.map(([n,label],i)=>{const x=120+i*240;return `<g><circle cx="${x}" cy="288" r="21" fill="${p.surface}" stroke="${p.metal}" stroke-width="1.5"/><text x="${x}" y="294" text-anchor="middle" fill="${p.ink}" font-size="16" font-weight="bold">${n}</text><text x="${x}" y="340" text-anchor="middle" fill="${p.ink}" font-size="24" font-weight="bold" letter-spacing="1">${label}</text></g>`}).join("");
    const connectors=Array.from({length:4},(_,i)=>{const x=146+i*240;return `<path d="M${x} 288H${x+188}m-8 -5 8 5-8 5" fill="none" stroke="${p.metal}" stroke-width="1.5" opacity=".75"/>`}).join("");
    layout=`<g font-family="Arial, Helvetica, sans-serif">
<text x="56" y="55" font-size="16" fill="${p.muted}" font-weight="bold" letter-spacing="3">SYSTEM PHILOSOPHY</text>
<text x="1144" y="55" text-anchor="end" font-size="16" fill="${p.muted}" letter-spacing="2">RM-01 / CAUSAL FOLD</text>
${fold}
<text x="56" y="131" font-size="32" fill="${p.ink}" font-weight="bold">From research</text>
<text x="56" y="169" font-size="32" fill="${p.ink}" font-weight="bold">to reality.</text>
<text x="1144" y="134" text-anchor="end" font-size="21" fill="${p.muted}">Intelligence becomes</text>
<text x="1144" y="162" text-anchor="end" font-size="21" fill="${p.muted}">computational capability.</text>
${connectors}${nodes}
<path d="M1080 354V373Q1080 383 1070 383H130Q120 383 120 373V354m-5 8 5-8 5 8" fill="none" stroke="${p.metal}" stroke-width="1.4" stroke-dasharray="4 5"/>
<rect x="362" y="371" width="476" height="25" rx="4" fill="${p.canvas}"/>
<text x="600" y="389" font-size="17" font-weight="bold" letter-spacing="2" fill="${p.muted}" text-anchor="middle">CONTINUOUS KNOWLEDGE ACCUMULATION</text>
</g>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc">
<title id="title">${profile?"Renan Melo — computational systems":"From research to reality"}</title>
<desc id="desc">${profile?"A deterministic three-dimensional woven fold with five luminous flows. AI research, agentic systems and computational infrastructure.":"Problem, research, system, execution and evidence form a feedback loop. The same RM-01 Causal Fold represents continuity."}</desc>
<metadata>RM-01 / ${d.schema} / deterministic geometry / ${theme}</metadata>
<defs><linearGradient id="background" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${p.canvas}"/><stop offset="1" stop-color="${p.surface}"/></linearGradient><radialGradient id="aura"><stop stop-color="${p.metal}" stop-opacity="${dark?.12:.15}"/><stop offset="1" stop-color="${p.canvas}" stop-opacity="0"/></radialGradient></defs>
<rect x="1" y="1" width="${W-2}" height="${H-2}" rx="12" fill="url(#background)" stroke="${p.line}" stroke-width="2"/>
${layout}
</svg>\n`;
}
for (const kind of ['profile','philosophy']) for (const theme of ['dark','light']) writeFileSync(new URL('../assets/rm01-'+kind+'-'+theme+'.svg', import.meta.url), render(dna,kind,theme));

const sl=n=>`<span class="lec">${ic("doc")}במצגת: ${n}</span>`;
const svgX=(vb,label,body)=>`<svg viewBox="${vb}" role="img" aria-label="${label}">${body}</svg>`;
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" font-size="${o.s||14}" font-weight="${o.w||700}" ${o.fill?`fill="${o.fill}"`:`class="${o.c||"f-ink"}"`}>${t}</text>`;
const box=(x,y,w,h,t,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r||10}" class="${o.on?"f-c":"f-soft"}"/>${(Array.isArray(t)?t:[t]).map((l,i,a)=>tx(x+w/2,y+h/2+5-(a.length-1)*9+i*18,l,{s:o.s||14,c:o.on?"f-inv":"f-ink",w:i&&o.sub?400:700})).join("")}`;
const arr=(d)=>`<path d="${d}" style="stroke:var(--ink);stroke-width:1.8;fill:none" marker-end="url(#ah)"/>`;
const defsA=`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--ink)"/></marker></defs>`;
const curve=(pts,o={})=>`<path d="M${pts.map(p=>p.join(" ")).join("L")}" style="stroke:${o.c||"var(--c)"};stroke-width:3;fill:none;stroke-linejoin:round"/>`;
const bell=(x0,y0,w,h,skew)=>{let p=[];for(let i=0;i<=40;i++){const t=i/40;let u=t;if(skew)u=skew>0?Math.pow(t,2.6):1-Math.pow(1-t,2.6);const y=Math.exp(-Math.pow((u-0.5)*4.2,2));p.push([x0+t*w,y0-y*h])}return p};
const FIG={
 cover112:()=>svgX("0 0 400 228","פיזור",`<rect x="0" y="0" width="400" height="228" class="f-soft"/><path d="M40 190H360" style="stroke:var(--ink);stroke-width:2"/>${curve(bell(130,188,140,150,0))}${curve(bell(50,188,300,70,0),{c:"var(--ink)"})}`),
 spread112:()=>svgX("0 0 360 200","אותו ממוצע, פיזור שונה",`<path d="M20 160H340" style="stroke:var(--ink);stroke-width:1.4"/>${curve(bell(120,158,120,120,0))}${curve(bell(30,158,300,52,0),{c:"var(--ink)"})}<path d="M180 160V30" style="stroke:var(--ink);stroke-width:1.4;stroke-dasharray:5 4"/>${tx(180,180,"אותו ממוצע",{s:12})}${tx(250,60,"פיזור קטן",{s:12,c:"f-c",a:"end"})}${tx(320,130,"פיזור גדול",{s:12,a:"start"})}`),
 zcmp112:()=>svgX("0 0 360 190","השוואה בעזרת ציון תקן",`${[["מתמטיקה","ממוצע 70, סטיית תקן 10","הציון: 85","Z = 1.5",0],["אנגלית","ממוצע 80, סטיית תקן 4","הציון: 88","Z = 2",1]].map(([a,b,c,d,on],i)=>box(190-i*170,14,150,116,[a,b,c,d],{on,s:12,sub:1})).join("")}${tx(180,160,"ציון גבוה יותר ביחס לכיתה: אנגלית",{s:13})}`)
};

const sl=n=>`<span class="lec">${ic("doc")}במצגת: ${n}</span>`;
const svgX=(vb,label,body)=>`<svg viewBox="${vb}" role="img" aria-label="${label}">${body}</svg>`;
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" font-size="${o.s||14}" font-weight="${o.w||700}" ${o.fill?`fill="${o.fill}"`:`class="${o.c||"f-ink"}"`}>${t}</text>`;
const box=(x,y,w,h,t,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r||10}" class="${o.on?"f-c":"f-soft"}"/>${(Array.isArray(t)?t:[t]).map((l,i,a)=>tx(x+w/2,y+h/2+5-(a.length-1)*9+i*18,l,{s:o.s||14,c:o.on?"f-inv":"f-ink",w:i&&o.sub?400:700})).join("")}`;
const arr=(d)=>`<path d="${d}" style="stroke:var(--ink);stroke-width:1.8;fill:none" marker-end="url(#ah)"/>`;
const defsA=`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--ink)"/></marker></defs>`;
const sc=(x0,y0,w,h,pts)=>`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="8" class="f-soft"/>`+pts.map(([a,b])=>`<circle cx="${x0+8+a*(w-16)}" cy="${y0+h-8-b*(h-16)}" r="3.2" class="f-ink"/>`).join("");
const R=(n,seed,f,noise)=>{let s=seed,out=[];for(let i=0;i<n;i++){s=(s*9301+49297)%233280;const r1=s/233280;s=(s*9301+49297)%233280;const r2=s/233280;const x=r1;out.push([x,Math.min(1,Math.max(0,f(x)+(r2-0.5)*noise))])}return out};
const FIG={
 cover114:()=>svgX("0 0 400 228","מתאם",`<rect x="0" y="0" width="400" height="228" class="f-soft"/>${R(26,7,x=>0.1+0.8*x,0.25).map(([a,b])=>`<circle cx="${70+a*260}" cy="${200-b*170}" r="5" class="f-ink"/>`).join("")}<path d="M70 183L330 47" style="stroke:var(--c);stroke-width:4"/>`),
 scat114:()=>svgX("0 0 360 274","גרפי פיזור",`${[["חיובי חזק · r ≈ 0.9",R(22,3,x=>0.1+0.8*x,0.22)],["חיובי בינוני · r ≈ 0.5",R(22,5,x=>0.2+0.6*x,0.6)],["שלילי חזק · r ≈ −0.9",R(22,9,x=>0.9-0.8*x,0.22)],["אין קשר · r ≈ 0",R(22,11,x=>0.5,0.9)]].map(([n,p],i)=>{const x=10+(i%2)*175,y=6+Math.floor(i/2)*134;return sc(x,y,165,96,p)+tx(x+82,y+110,n.split(" · ")[0],{s:11})+tx(x+82,y+124,n.split(" · ")[1],{s:11,w:400})}).join("")}`),
 choose114:()=>svgX("0 0 360 200","איזה מתאם",`${defsA}${box(110,6,140,40,"שני המשתנים…",{on:1,s:13})}${box(220,92,130,56,["כמותיים","פירסון r"],{s:13,sub:1})}${box(10,92,200,56,["לפחות אחד בסולם סדר","ספירמן ρ"],{s:13,sub:1})}${arr("M210 46L270 90")}${arr("M150 46L110 90")}${tx(180,180,"שמיים (איכותיים) ← חי בריבוע וקרמר, במצגת הבאה",{s:11,w:400,c:"f-mut"})}`)
};

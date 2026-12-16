const sl=n=>`<span class="lec">${ic("doc")}במצגת: ${n}</span>`;
const svgX=(vb,label,body)=>`<svg viewBox="${vb}" role="img" aria-label="${label}">${body}</svg>`;
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" font-size="${o.s||14}" font-weight="${o.w||700}" ${o.fill?`fill="${o.fill}"`:`class="${o.c||"f-ink"}"`}>${t}</text>`;
const box=(x,y,w,h,t,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r||10}" class="${o.on?"f-c":"f-soft"}"/>${(Array.isArray(t)?t:[t]).map((l,i,a)=>tx(x+w/2,y+h/2+5-(a.length-1)*9+i*18,l,{s:o.s||14,c:o.on?"f-inv":"f-ink",w:i&&o.sub?400:700})).join("")}`;
const arr=(d)=>`<path d="${d}" style="stroke:var(--ink);stroke-width:1.8;fill:none" marker-end="url(#ah)"/>`;
const defsA=`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--ink)"/></marker></defs>`;
const circ=(x,y,r,t,o={})=>`<circle cx="${x}" cy="${y}" r="${r}" class="${o.on?"f-c":"f-soft"}" ${o.op?`opacity="${o.op}"`:""} style="stroke:var(--line);stroke-width:1.2"/>${tx(x,y+5,t,{s:o.s||13,c:o.on?"f-inv":"f-ink"})}`;
const FIG={
 cover78:()=>svgX("0 0 400 228","העצמי",`<rect x="0" y="0" width="400" height="228" class="f-soft"/><circle cx="200" cy="114" r="54" class="f-c"/>${[[90,60],[310,60],[90,170],[310,170],[200,22],[200,206]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="18" class="f-c" opacity=".4"/><line x1="${x}" y1="${y}" x2="200" y2="114" style="stroke:var(--ink);stroke-width:1.2;opacity:.3"/>`).join("")}${tx(200,121,"אני",{s:22,c:"f-inv"})}`),
 src78:()=>svgX("0 0 360 300","מקורות העצמי החברתי",`${["תפקידים","השוואות חברתיות","זהויות קבוצתיות","קשרים חברתיים","התנסויות","פידבק מאחרים"].map((t,i)=>{const a=-Math.PI/2+i*Math.PI/3,x=180+118*Math.cos(a),y=150+108*Math.sin(a);return `<line x1="180" y1="150" x2="${x}" y2="${y}" style="stroke:var(--line);stroke-width:1.5"/>`+box(x-62,y-20,124,40,t,{s:13})}).join("")}${circ(180,150,46,"אני ____",{on:1,s:15})}`),
 indep78:()=>svgX("0 0 360 250","עצמי עצמאי מול עצמי מקושר",`${tx(270,236,"עצמי עצמאי",{s:14})}${tx(90,236,"עצמי מקושר",{s:14})}
  ${circ(270,120,40,"עצמי",{s:14})}${[["אם",225,48],["אב",315,48],["אחות",330,140],["חבר",205,170],["חברה",270,195]].map(([t,x,y])=>circ(x,y,22,t,{s:11.5,op:.9})).join("")}
  <circle cx="90" cy="120" r="44" class="f-c" opacity=".25"/>${tx(90,125,"עצמי",{s:14})}${[["אם",58,82],["אב",118,80],["אחות",132,128],["חבר",48,140],["חברה",96,165]].map(([t,x,y])=>`<circle cx="${x}" cy="${y}" r="22" class="f-soft" opacity=".85" style="stroke:var(--line);stroke-width:1.2"/>`+tx(x,y+4,t,{s:11.5})).join("")}
  <line x1="180" y1="20" x2="180" y2="215" style="stroke:var(--line);stroke-width:1.5"/>`),
 schema78:()=>svgX("0 0 360 280","ארבעה סוגי סכמות",`${[["על אנשים","איך הבוס יגיב?"],["על העצמי","מי אני? מה מאפיין אותי?"],["על תפקידים","איך מתנהג רופא?"],["על מצבים (תסריטים)","איך מתנהלת חתונה?"]].map(([h,d],i)=>box(i%2?10:185,10+Math.floor(i/2)*135,165,122,[h,d],{on:i==1,s:14,sub:1})).join("")}`),
 prophecy78:()=>svgX("0 0 360 300","מעגל אשליית השקיפות",`${defsA}${box(110,10,140,54,"מודעות עצמית",{on:1,s:14})}${box(220,123,135,54,"חרדה",{s:14})}${box(110,236,140,54,["אמונה שאחרים","רואים את החרדה"],{s:13})}${box(5,123,135,54,"עוד חרדה",{on:1,s:14})}
  ${arr("M252 50Q300 70 290 118")}${arr("M290 182Q300 230 254 260")}${arr("M106 260Q60 230 70 182")}${arr("M70 118Q60 70 106 50")}`)
};

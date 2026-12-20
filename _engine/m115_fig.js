const sl=n=>`<span class="lec">${ic("doc")}במצגת: ${n}</span>`;
const svgX=(vb,label,body)=>`<svg viewBox="${vb}" role="img" aria-label="${label}">${body}</svg>`;
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" font-size="${o.s||14}" font-weight="${o.w||700}" ${o.fill?`fill="${o.fill}"`:`class="${o.c||"f-ink"}"`}>${t}</text>`;
const box=(x,y,w,h,t,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r||10}" class="${o.on?"f-c":"f-soft"}"/>${(Array.isArray(t)?t:[t]).map((l,i,a)=>tx(x+w/2,y+h/2+5-(a.length-1)*9+i*18,l,{s:o.s||14,c:o.on?"f-inv":"f-ink",w:i&&o.sub?400:700})).join("")}`;
const arr=(d)=>`<path d="${d}" style="stroke:var(--ink);stroke-width:1.8;fill:none" marker-end="url(#ah)"/>`;
const defsA=`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--ink)"/></marker></defs>`;
const FIG={
 cover115:()=>svgX("0 0 400 228","חי בריבוע",`<rect x="0" y="0" width="400" height="228" class="f-soft"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${100+c*68}" y="${34+r*54}" width="60" height="46" rx="8" class="${r==1&&c==1?"f-c":"f-ink"}" style="opacity:${r==1&&c==1?1:.18}"/>`).join("")).join("")}${tx(200,212,"נצפה מול צפוי",{s:16})}`),
 steps115:()=>svgX("0 0 360 240","השלבים",`${defsA}${[["1. ערכים צפויים","שורה כפול עמודה, חלקי גודל המדגם"],["2. בדיקת תנאים","כל הצפויים מעל 1, ורובם מעל 5"],["3. חי בריבוע","סכום ההפרשים בריבוע, חלקי הצפוי"],["4. מובהקות","מהפלט: מובהקות עד 5% ← יש קשר"]].map(([a,b],i)=>box(30,6+i*58,300,46,[a,b],{on:i==3,s:13,sub:1})+(i<3?arr(`M180 ${52+i*58}V${62+i*58}`):"")).join("")}`)
};

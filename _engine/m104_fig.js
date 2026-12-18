const sl=n=>`<span class="lec">${ic("doc")}במצגת: ${n}</span>`;
const svgX=(vb,label,body)=>`<svg viewBox="${vb}" role="img" aria-label="${label}">${body}</svg>`;
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" font-size="${o.s||14}" font-weight="${o.w||700}" ${o.fill?`fill="${o.fill}"`:`class="${o.c||"f-ink"}"`}>${t}</text>`;
const box=(x,y,w,h,t,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r||10}" class="${o.on?"f-c":"f-soft"}"/>${(Array.isArray(t)?t:[t]).map((l,i,a)=>tx(x+w/2,y+h/2+5-(a.length-1)*9+i*18,l,{s:o.s||14,c:o.on?"f-inv":"f-ink",w:i&&o.sub?400:700})).join("")}`;
const arr=(d)=>`<path d="${d}" style="stroke:var(--ink);stroke-width:1.8;fill:none" marker-end="url(#ah)"/>`;
const defsA=`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--ink)"/></marker></defs>`;
const JX=(x)=>40+x*0.27, JY=(y)=>230-y*0.2;
const FIG={
 cover104:()=>svgX("0 0 400 228","עקומה משותפת",`<rect x="0" y="0" width="400" height="228" class="f-soft"/><path d="M60 200V30M60 200H360" style="stroke:var(--ink);stroke-width:2"/><path d="M60 45L260 95L320 200" style="stroke:var(--c);stroke-width:6;fill:none;stroke-linejoin:round"/><circle cx="260" cy="95" r="8" class="f-ink"/>`),
 joint104:()=>svgX("0 0 360 260","העקומה המשותפת של צפון ודרום",`<path d="M40 20V230H350" style="stroke:var(--ink);stroke-width:1.4;fill:none"/>${tx(44,14,"תה (y)",{s:12,w:500,a:"end"})}${tx(345,252,"קפה (x)",{s:12,w:500,a:"start"})}<path d="M${JX(0)} ${JY(1000)}L${JX(800)} ${JY(600)}L${JX(1100)} ${JY(0)}" style="stroke:var(--c);stroke-width:3.5;fill:none;stroke-linejoin:round"/>${[["A",0,1000],["G",800,600],["B",1100,0]].map(([n,x,y])=>`<circle cx="${JX(x)}" cy="${JY(y)}" r="5" class="f-ink"/>`+tx(n=="A"?26:JX(x)+(n=="B"?-12:12),n=="A"?JY(y)+5:JY(y)-9,n,{s:13})).join("")}${tx(JX(800)-6,JY(600)+20,"\u200E(800, 600)\u200E",{s:11,a:"start"})}${tx(125,102,"צפון מייצר קפה · שיפוע 0.5",{s:11,c:"f-mut",w:400})}${tx(JX(950)-12,JY(330),"דרום מצטרף · שיפוע 2",{s:11,c:"f-mut",w:400,a:"start"})}`),
 rule104:()=>svgX("0 0 360 170","כלל ההקצאה",`${box(10,10,340,60,["כל עובד הולך למקום הפנוי","שבו התפוקה השולית הכי גבוהה"],{on:1,s:14})}${tx(180,100,"MP = TP(n) − TP(n − 1)",{s:14})}${tx(180,128,"מה שהעובד ה־n הוסיף לחלקה",{s:12,w:400,c:"f-mut"})}`)
};

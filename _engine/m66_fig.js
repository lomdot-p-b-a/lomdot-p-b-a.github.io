const sl=n=>`<span class="lec">${ic("doc")}במצגת: ${n}</span>`;
const svgX=(vb,label,body)=>`<svg viewBox="${vb}" role="img" aria-label="${label}">${body}</svg>`;
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" font-size="${o.s||14}" font-weight="${o.w||700}" ${o.fill?`fill="${o.fill}"`:`class="${o.c||"f-ink"}"`}>${t}</text>`;
const box=(x,y,w,h,t,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r||10}" class="${o.on?"f-c":"f-soft"}"/>${(Array.isArray(t)?t:[t]).map((l,i,a)=>tx(x+w/2,y+h/2+5-(a.length-1)*9+i*18,l,{s:o.s||14,c:o.on?"f-inv":"f-ink",w:i&&o.sub?400:700})).join("")}`;
const arr=(d)=>`<path d="${d}" style="stroke:var(--ink);stroke-width:1.8;fill:none" marker-end="url(#ah)"/>`;
const defsA=`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--ink)"/></marker></defs>`;
const axes=(xl,xr,yt,yb)=>`<path d="M180 20V250M30 135H330" style="stroke:var(--muted);stroke-width:1.8"/>${tx(180,14,yt,{s:13})}${tx(180,268,yb,{s:13})}${tx(330,128,xr,{s:13,a:"start"})}${tx(30,128,xl,{s:13,a:"end"})}`;
const FIG={
 cover66:()=>svgX("0 0 400 228","מפה תפיסתית",`<path d="M200 20V210M60 115H340" style="stroke:var(--line);stroke-width:3"/><circle cx="270" cy="60" r="16" class="f-c"/><circle cx="130" cy="160" r="12" class="f-soft"/><circle cx="250" cy="170" r="12" class="f-soft"/><circle cx="140" cy="70" r="12" class="f-soft"/>`),
 stp66:()=>svgX("0 0 360 230","שיווק מטרה: אנחנו בשלב המיצוב",`${defsA}${[["פילוח","על איזה בסיס נפלח?"],["טרגוט (כיסוי)","באיזה פלח להתמקד?"],["מיצוב","איך לתאר את המוצר לפלח שנבחר?"]].map(([a,b],i)=>box(10+i*20,8+i*76,340-i*40,58,[a,b],{s:15,sub:1,on:i===2})+(i<2?arr(`M180 ${66+i*76}V${80+i*76}`):"")).join("")}`),
 venn66:()=>svgX("0 0 360 200","נקודת הבידול",`<circle cx="140" cy="100" r="80" class="f-soft" style="opacity:.9"/><circle cx="220" cy="100" r="80" class="f-c" style="opacity:.55"/>${tx(100,96,"הלקוחות",{s:14})}${tx(100,114,"רוצים בשוני",{s:14})}${tx(262,96,"הפירמה יכולה",{s:14})}${tx(262,114,"לספק את השוני",{s:14})}${tx(180,104,"נקודת",{s:13})}${tx(180,120,"בידול",{s:13})}`),
 aware66:()=>svgX("0 0 360 250","מבחן היכר מול מבחן היזכרות",`${box(185,8,165,70,["מבחן היכר","מודעות נעזרת (זיהוי)","בודק זיהוי עם רמז"],{s:14,sub:1,on:1})}${box(10,8,165,70,["מבחן היזכרות","מודעות בלתי נעזרת","בודק זכירה בלי רמז"],{s:14,sub:1})}
  ${box(185,90,165,44,"קל יותר להשגה",{s:13.5})}${box(10,90,165,44,"קשה יותר להשגה",{s:13.5})}
  ${box(185,146,165,92,["חשוב במעורבות","נמוכה: ההחלטה","מתקבלת מול המדף"],{s:13.5})}${box(10,146,165,92,["חשוב במעורבות","גבוהה: ההחלטה","מתקבלת בבית"],{s:13.5})}`),
 basic66:()=>svgX("0 0 360 290","מיצוב בסיסי: מחיר מול איכות",`${defsA}<path d="M40 260V20M40 260H340" style="stroke:var(--ink);stroke-width:1.8" marker-end="url(#ah)"/><path d="M40 260L330 30" style="stroke:var(--c);stroke-width:30;opacity:.25"/>
  ${tx(40,14,"מחיר ↑",{s:13})}${tx(300,282,"תועלת/איכות →",{s:13})}
  ${[["עממי",100,212],["אמצעי",185,145],["יוקרתי",270,78]].map(([t,x,y])=>`<rect x="${x-34}" y="${y-14}" width="68" height="26" rx="8" class="f-c"/>${tx(x,y+5,t,{s:13,c:"f-inv"})}`).join("")}
  ${tx(110,80,"נחות",{s:15})}${tx(110,100,"(יקר ואיכות נמוכה)",{s:12,w:400,c:"f-mut"})}${tx(270,200,"מועדף",{s:15})}${tx(270,220,"(זול ואיכות גבוהה)",{s:12,w:400,c:"f-mut"})}`),
 map66:()=>svgX("0 0 360 280","מפה תפיסתית: מחיר ואיכות",`${axes("מחיר נמוך","מחיר גבוה","איכות גבוהה","איכות נמוכה")}
  ${[["A",280,70,1],["B",240,95,0],["C",150,110,0],["D",110,190,0]].map(([l,x,y,on])=>`<circle cx="${x}" cy="${y}" r="15" class="${on?"f-c":"f-soft"}"/>${tx(x,y+5,l,{s:13,c:on?"f-inv":"f-ink"})}`).join("")}
  <circle cx="110" cy="70" r="20" style="fill:none;stroke:var(--c);stroke-width:2;stroke-dasharray:4 4"/>${tx(110,75,"חור?",{s:12})}${tx(180,290,"(המחשה)",{s:11,w:400,c:"f-mut"})}`),
 vp66:()=>svgX("0 0 360 200","תבנית הצהרת המיצוב",`${box(10,8,340,50,["ה___ (המותג/המוצר שלנו) הוא ___","(הצעת הערך החשובה ביותר)"],{s:14,sub:1,on:1})}${box(10,72,340,50,["והוא הטוב ביותר מכל ה___","(המתחרים)"],{s:14,sub:1})}${box(10,136,340,50,["מכיוון ש___","(הסבר)"],{s:14,sub:1})}`)
};

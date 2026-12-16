const sl=n=>`<span class="lec">${ic("doc")}במצגת: ${n}</span>`;
const svg60=(vb,label,body)=>`<svg viewBox="${vb}" role="img" aria-label="${label}">${body}</svg>`;
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" font-size="${o.s||12}" font-weight="${o.w||700}" ${o.fill?`fill="${o.fill}"`:`class="${o.c||"f-ink"}"`}>${t}</text>`;
/* the lecturer's three rings, with the current level lit */
const rings60=on=>{const lit=k=>on===0||on===k;
  const row=(y,k,t,d1,d2)=>`${tx(180,y,t,{s:16})}${tx(180,y+19,d1,{s:13.5,w:400,c:"f-mut"})}${d2?tx(180,y+36,d2,{s:13.5,w:400,c:"f-mut"}):""}`;
  return svg60("0 0 360 390","שלוש רמות של ניתוח סביבות",
  `<circle cx="180" cy="120" r="115" class="${lit(3)?"f-c":"f-soft"}" opacity="${lit(3)?.45:1}"/>
   <circle cx="180" cy="120" r="78" class="${lit(2)?"f-c":"f-soft"}" opacity="${lit(2)?.75:1}" style="stroke:var(--surface);stroke-width:3"/>
   <circle cx="180" cy="120" r="40" class="${lit(1)?"f-c":"f-surf"}" style="stroke:var(--surface);stroke-width:3"/>
   ${tx(180,125,"חברה",{s:15,c:on===0||on===1?"f-inv":"f-ink"})}${tx(180,65,"קרובה",{s:15})}${tx(180,28,"רחוקה",{s:15})}
   ${row(262,3,"סביבה רחוקה","כלכלית · פוליטית · חוקית","טבעית · טכנולוגית · חברתית")}
   ${row(318,2,"סביבה קרובה","לקוחות · ספקים · שותפים · מפיצים · מתחרים")}
   ${row(362,1,"חברה","חזון · ייעוד · בעלים · משאבים")}`)};
/* porter cross; on = 0 all, 1 rivalry, 2 entrants, 3 suppliers, 4 customers, 5 substitutes */
const porter60=on=>{const N=(k,cx,cy,a,b)=>{const h=on===k;return `<ellipse cx="${cx}" cy="${cy}" rx="62" ry="33" class="${h?"f-c":"f-soft"}" style="stroke:var(--c);stroke-width:1.5"/>${tx(cx,cy-3,a,{s:13.5,c:h?"f-inv":"f-ink"})}${tx(cx,cy+13,b,{s:13.5,c:h?"f-inv":"f-ink"})}`};
  return svg60("0 0 400 250","חמשת הכוחות של פורטר",
  `<g style="stroke:var(--muted);stroke-width:2;fill:none"><path d="M200 74v16M200 176v-16M122 125h14M278 125h-14"/></g>
   ${N(2,200,40,"מתמודדים","חדשים")}${N(4,62,125,"כוח המיקוח","של הלקוחות")}${N(1,200,125,"יריבות בין","המתחרים")}${N(3,338,125,"כוח המיקוח","של הספקים")}${N(5,200,210,"מוצרים","תחליפיים")}`)};
const FIG={
 cover60:()=>svg60("0 0 400 228","שלוש טבעות של סביבה עסקית",`<circle cx="200" cy="114" r="100" class="f-soft"/><circle cx="200" cy="114" r="68" class="f-c" opacity=".45"/><circle cx="200" cy="114" r="34" class="f-c"/>`),
 plan60:()=>svg60("0 0 400 190","ארבעה שלבים: ניתוח, אסטרטגיה, טקטיקה ובקרה",
  `${[[268,"1. ניתוח","5C · SWOT","פורטר · לקוחות"],[139,"2. אסטרטגיה","פילוח · טרגוט","מיצוב"],[10,"3. טקטיקה","תמהיל השיווק","4P"]].map(([x,t,a,b])=>`<rect x="${x}" y="16" width="122" height="84" rx="10" class="f-soft"/>${tx(x+61,42,t,{s:15})}${tx(x+61,66,a,{s:13,w:400})}${tx(x+61,86,b,{s:13,w:400})}`).join("")}
   <g style="stroke:var(--ink);stroke-width:1.8;fill:none"><path d="M269 58h-7M140 58h-7M71 100v48h258v-44"/><path d="M325 110l4-8 4 8M266 54l-5 4 5 4M137 54l-5 4 5 4"/></g>
   ${tx(200,170,"4. בקרה: חוזרים לניתוח",{s:15})}`),
 rings60:()=>rings60(0), rings60c:()=>rings60(1), rings60n:()=>rings60(2), rings60f:()=>rings60(3),
 trend60:()=>svg60("0 0 400 200","מגמת על, מגמה ואופנה לאורך זמן",
  `<path d="M20 170H385M20 170V15" style="stroke:var(--line);stroke-width:1.5;fill:none"/>
   <path d="M20 150C120 140 250 100 385 45" style="stroke:var(--c);stroke-width:4;fill:none"/>
   <path d="M20 165C90 160 140 125 210 112S300 105 330 118" style="stroke:var(--c);stroke-width:2.5;fill:none;opacity:.7"/>
   <path d="M55 168C75 165 85 40 105 40S130 160 155 168" style="stroke:var(--c);stroke-width:2.5;fill:none;stroke-dasharray:6 4"/>
   ${tx(105,30,"אופנה",{s:15})}${tx(268,140,"מגמה",{s:15})}${tx(340,32,"מגמת על",{s:15})}${tx(200,191,"זמן",{s:14,w:400,c:"f-mut"})}`),
 pestel60:()=>svg60("0 0 402 150","ששת התחומים של PESTEL",
  [["P","פוליטי","#aec2e8"],["E","כלכלי","#8fd3ea"],["S","חברתי","#83e0d0"],["T","טכנולוגי","#bfee90"],["E","סביבתי","#f9da78"],["L","משפטי","#f98a85"]].map(([l,h,f],i)=>{const x=3+i*66;return `<path d="M${x} 8h62v108l-31 30-31-30z" fill="${f}"/><circle cx="${x+31}" cy="46" r="22" fill="#fff"/>${tx(x+31,56,l,{s:28,fill:"#1d2330"})}${tx(x+31,102,h,{s:12,fill:"#1d2330"})}`}).join("")),
 porter60:()=>porter60(0), porter60r:()=>porter60(1), porter60e:()=>porter60(2),
 market60:()=>svg60("0 0 400 135","מבנה הענף לפי מספר המתחרים ורמת הבידול",
  `<rect x="10" y="50" width="380" height="26" rx="13" class="f-soft"/>
   ${[[345,"מונופול","חברה אחת"],[200,"אוליגופול","מעט חברות גדולות"],[58,"תחרות","מתחרים רבים"]].map(([x,a,b])=>`<circle cx="${x}" cy="63" r="9" class="f-c"/>${tx(x,34,a,{s:16})}${tx(x,102,b,{s:13.5,w:400,c:"f-mut"})}`).join("")}
   ${tx(200,126,"ככל שזזים שמאלה: יותר מתחרים",{s:13.5,w:400,c:"f-mut"})}`),
 mobil60:()=>svg60("0 0 400 215","ניידות בענף לפי חסמי כניסה וחסמי יציאה",
  `${tx(215,18,"חסמי יציאה נמוכים",{s:13.5})}${tx(92,18,"חסמי יציאה גבוהים",{s:13.5})}
   <rect x="155" y="30" width="120" height="80" rx="8" class="f-c"/><rect x="32" y="30" width="120" height="80" rx="8" class="f-soft"/>
   <rect x="155" y="113" width="120" height="80" rx="8" class="f-soft"/><rect x="32" y="113" width="120" height="80" rx="8" class="f-surf"/>
   ${tx(215,66,"הניידות",{s:14.5,c:"f-inv"})}${tx(215,84,"הכי גבוהה",{s:14.5,c:"f-inv"})}
   ${tx(92,66,"קל להיכנס",{s:14.5})}${tx(92,84,"קשה לצאת",{s:14.5})}${tx(215,149,"קשה להיכנס",{s:14.5})}${tx(215,167,"קל לצאת",{s:14.5})}
   ${tx(92,149,"הניידות",{s:14.5})}${tx(92,167,"הכי נמוכה",{s:14.5})}
   ${tx(337,66,"חסמי כניסה",{s:13.5})}${tx(337,82,"נמוכים",{s:13.5})}${tx(337,149,"חסמי כניסה",{s:13.5})}${tx(337,165,"גבוהים",{s:13.5})}`),
 fivec60:()=>{const P=[[200,32,"Company","החברה",1],[322,98,"Customers","הלקוחות"],[275,186,"Context","ההקשר"],[125,186,"Collaborators","השותפים"],[78,98,"Competition","התחרות"]];
  return svg60("0 0 400 220","מודל 5C",`<circle cx="200" cy="118" r="86" style="fill:none;stroke:var(--line);stroke-width:2"/>${P.map(([x,y,e,h,on])=>`<rect x="${x-56}" y="${y-22}" width="112" height="44" rx="10" class="${on?"f-c":"f-soft"}"/>${tx(x,y-3,e,{s:14,c:on?"f-inv":"f-ink"})}${tx(x,y+15,h,{s:13,w:400,c:on?"f-inv":"f-ink"})}`).join("")}${tx(200,124,"5C",{s:24})}`)}
};

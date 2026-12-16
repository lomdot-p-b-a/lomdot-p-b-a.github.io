const sl=n=>`<span class="lec">${ic("doc")}במצגת: ${n}</span>`;
const svgX=(vb,label,body)=>`<svg viewBox="${vb}" role="img" aria-label="${label}">${body}</svg>`;
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" font-size="${o.s||14}" font-weight="${o.w||700}" ${o.fill?`fill="${o.fill}"`:`class="${o.c||"f-ink"}"`}>${t}</text>`;
const box=(x,y,w,h,t,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r||10}" class="${o.on?"f-c":"f-soft"}"/>${(Array.isArray(t)?t:[t]).map((l,i,a)=>tx(x+w/2,y+h/2+5-(a.length-1)*9+i*18,l,{s:o.s||14,c:o.on?"f-inv":"f-ink",w:i&&o.sub?400:700})).join("")}`;
const arr=(d)=>`<path d="${d}" style="stroke:var(--ink);stroke-width:1.8;fill:none" marker-end="url(#ah)"/>`;
const defsA=`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--ink)"/></marker></defs>`;
const FIG={
 cover61:()=>svgX("0 0 400 228","פירמה ולקוח בעסקת חליפין",`<circle cx="130" cy="114" r="62" class="f-c"/><circle cx="270" cy="114" r="62" class="f-soft"/><path d="M150 50Q200 15 250 50M250 178Q200 213 150 178" style="stroke:var(--c);stroke-width:5;fill:none"/>`),
 exch61:()=>svgX("0 0 400 200","שני הצדדים מפיקים ערך",`${defsA}${box(225,80,130,46,"לקוח",{on:1,s:16})}${box(45,80,130,46,"פירמה",{s:16})}
  ${arr("M290 74Q200 10 115 72")}${arr("M110 132Q200 192 285 134")}
  ${tx(200,30,"ערך הלקוח לפירמה",{s:14})}${tx(200,190,"ערך מסופק ללקוח",{s:14})}`),
 flow61:()=>svgX("0 0 360 250","זרימה בין הפירמות ללקוחות",`${defsA}${box(240,90,115,66,["פירמות","(ענף)"],{on:1,sub:1,s:16})}${box(5,90,115,66,["לקוחות","(שוק)"],{sub:1,s:16})}
  ${arr("M238 108H124")}${tx(180,100,"סחורות / שירותים",{s:14})}
  ${arr("M297 88V32H62V86")}${tx(180,24,"תקשורת",{s:15})}
  ${arr("M122 140H236")}${tx(180,134,"כסף",{s:15})}
  ${arr("M62 158V216H297V160")}${tx(180,240,"מידע",{s:15})}`),
 chain61:()=>svgX("0 0 360 470","שרשרת תהליך ניהול השיווק ובסיס 5C",`${defsA}
  ${[["אסטרטגיה",0],["טקטיקה",1],["ערך ללקוח",2],["ניהול לקוחות",3],["רווח",4]].map(([t,i])=>box(150,10+i*56,200,42,t,{s:16,on:i===2})+(i<4?arr(`M250 ${52+i*56}V${64+i*56}`):"")).join("")}
  <path d="M140 14V104M140 178V268" style="stroke:var(--muted);stroke-width:2;fill:none"/>
  ${tx(70,55,"פעולות שיווק",{s:14,c:"f-mut"})}${tx(70,73,"של הפירמה",{s:14,c:"f-mut"})}${tx(70,219,"ערך הלקוח",{s:14,c:"f-mut"})}${tx(70,237,"לפירמה",{s:14,c:"f-mut"})}
  <path d="M10 296H350" style="stroke:var(--line);stroke-width:2"/>
  ${tx(180,322,"הבסיס (Libai, 2015): 5C",{s:16})}
  ${box(125,336,110,50,["לקוח","Customer"],{s:15,sub:1,on:1})}
  ${box(245,336,110,50,["חברה","Company"],{s:15,sub:1})}${box(5,336,110,50,["תחרות","Competitor"],{s:15,sub:1})}
  ${box(185,400,170,50,["סביבה","Context"],{s:15,sub:1})}${box(5,400,170,50,["ספקים / מפיצים","Collaborators"],{s:15,sub:1})}`),
 nwd61:()=>svgX("0 0 360 300","צורך, רצון וביקוש",`${defsA}
  ${box(10,8,340,76,["צורך (Need)","מחסור בסיפוק בסיסי","הפער בין המצוי לרצוי"],{sub:1,s:15})}
  ${box(35,110,290,76,["רצון (Want)","פתרון ספציפי לצורך","מעוצב בידי החברה והתרבות"],{sub:1,s:15})}
  ${box(60,212,240,76,["ביקוש (Demand)","רצון + מוכנות","ויכולת לקנות"],{sub:1,s:15,on:1})}
  ${arr("M180 84V106")}${arr("M180 186V208")}`),
 phil61:()=>svgX("0 0 360 300","חמש גישות שיווקיות לפי התפתחות היסטורית",`${defsA}<path d="M300 14V282" style="stroke:var(--line);stroke-width:3" marker-end="url(#ah)"/>
  ${[["ייצור","זמינות ועלות נמוכה"],["מוצר","איכות ובידול"],["מכירה","שכנוע ודחיפה"],["שיווק","צורכי הלקוח"],["שיווק־חברתית","לקוח + טובת הציבור"]].map(([t,d],i)=>`<circle cx="300" cy="${30+i*56}" r="11" class="${i>=3?"f-c":"f-soft"}" style="stroke:var(--c);stroke-width:2"/>${tx(280,36+i*56,"גישת ה"+t,{s:16,a:"start"})}${tx(280,54+i*56,d,{s:13.5,w:400,c:"f-mut",a:"start"})}`).join("")}
  ${tx(330,24,"מוקדם",{s:12,c:"f-mut"})}${tx(330,296,"מאוחר",{s:12,c:"f-mut"})}`),
 plan61:()=>svgX("0 0 360 330","תוכנית הקורס לפי שקף 25",`${box(10,6,340,40,"ניתוח הסביבה: 5C · SWOT · פורטר · BCG",{s:14.5})}
  ${[["אסטרטגיה","פילוח · קהל יעד · מיצוב (STP)"],["טקטיקה","Product · Price · Promotion · Place"],["ערך ללקוח","CB · Needs · Values"],["ניהול לקוחות","ROI · Pricing Policy · CRM"],["רווח","ניהול תשואה · CLV"]].map(([h,t],i)=>`${box(230,58+i*54,120,44,h,{s:15,on:1})}${tx(222,86+i*54,t,{s:13.5,w:400,a:"start"})}`).join("")}`)
};

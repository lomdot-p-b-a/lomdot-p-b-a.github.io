const sl=n=>`<span class="lec">${ic("doc")}במצגת: ${n}</span>`;
const svgX=(vb,label,body)=>`<svg viewBox="${vb}" role="img" aria-label="${label}">${body}</svg>`;
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" font-size="${o.s||14}" font-weight="${o.w||700}" ${o.fill?`fill="${o.fill}"`:`class="${o.c||"f-ink"}"`}>${t}</text>`;
const box=(x,y,w,h,t,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r||10}" class="${o.on?"f-c":"f-soft"}"/>${(Array.isArray(t)?t:[t]).map((l,i,a)=>tx(x+w/2,y+h/2+5-(a.length-1)*9+i*18,l,{s:o.s||14,c:o.on?"f-inv":"f-ink",w:i&&o.sub?400:700})).join("")}`;
const arr=(d)=>`<path d="${d}" style="stroke:var(--ink);stroke-width:1.8;fill:none" marker-end="url(#ah)"/>`;
const defsA=`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--ink)"/></marker></defs>`;
const FIG={
 cover75:()=>svgX("0 0 400 228","קרחון",`<rect x="0" y="90" width="400" height="138" class="f-soft"/><path d="M200 30L250 90H150Z" class="f-c"/><path d="M150 90H250L300 200H100Z" class="f-c" opacity=".5"/>`),
 ice75:()=>svgX("0 0 360 360","הקרחון של שיין",`<rect x="0" y="108" width="360" height="252" class="f-soft" opacity=".6"/>${tx(180,100,"קו המים",{s:11.5,c:"f-mut"})}
  <path d="M180 10L250 104H110Z" class="f-c"/>${tx(180,62,"גלוי",{s:14,c:"f-inv"})}${tx(180,82,"תוצרים",{s:13,c:"f-inv"})}
  <path d="M106 112H254L300 220H60Z" class="f-c" opacity=".55"/>${tx(180,160,"ערכים",{s:15})}${tx(180,182,"(סמוי חלקית)",{s:12.5,w:400})}
  <path d="M56 228H304L350 350H10Z" class="f-c" opacity=".3"/>${tx(180,280,"הנחות בסיסיות",{s:15})}${tx(180,302,"(סמוי לגמרי)",{s:12.5,w:400})}`),
 keep75:()=>svgX("0 0 360 230","איך נשמרת תרבות",`${["מיון עובדים","סוציאליזציה","סיפורים ומיתוסים","טקסים","סמלים פיזיים","שפה"].map((t,i)=>box(i%2?10:185,8+Math.floor(i/2)*72,165,60,`${i+1}. ${t}`,{s:14.5,on:i<2})).join("")}`),
 adizes75:()=>svgX("0 0 360 300","טיפוסי מנהלים לפי אדיג׳ס",`${tx(240,18,"מיקוד החוצה",{s:13,c:"f-mut"})}${tx(120,18,"מיקוד פנימה",{s:13,c:"f-mut"})}${tx(180,284,"למעלה: גמישות · למטה: בקרה",{s:13,c:"f-mut"})}
  ${box(185,26,110,110,["E · יזמות","יצירתיות, תעוזה,","לקיחת סיכונים"],{s:13,sub:1,on:1})}${box(65,26,110,110,["I · יחסי אנוש","שיתוף, הקשבה,","אכפתיות"],{s:13,sub:1})}${box(185,146,110,110,["P · ביצועיזם","הישגיות, יעדים,","תוצאות, רווח"],{s:13,sub:1})}${box(65,146,110,110,["A · ארגון","תכנון, בקרה,","שיטתיות"],{s:13,sub:1})}`)
};

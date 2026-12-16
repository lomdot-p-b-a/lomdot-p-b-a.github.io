const sl=n=>`<span class="lec">${ic("doc")}במצגת: ${n}</span>`;
const svgX=(vb,label,body)=>`<svg viewBox="${vb}" role="img" aria-label="${label}">${body}</svg>`;
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" font-size="${o.s||14}" font-weight="${o.w||700}" ${o.fill?`fill="${o.fill}"`:`class="${o.c||"f-ink"}"`}>${t}</text>`;
const box=(x,y,w,h,t,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r||10}" class="${o.on?"f-c":"f-soft"}"/>${(Array.isArray(t)?t:[t]).map((l,i,a)=>tx(x+w/2,y+h/2+5-(a.length-1)*9+i*18,l,{s:o.s||14,c:o.on?"f-inv":"f-ink",w:i&&o.sub?400:700})).join("")}`;
const arr=(d)=>`<path d="${d}" style="stroke:var(--ink);stroke-width:1.8;fill:none" marker-end="url(#ah)"/>`;
const defsA=`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--ink)"/></marker></defs>`;
const FIG={
 cover76:()=>svgX("0 0 400 228","אנשים ומחשבות",`<rect x="0" y="0" width="400" height="228" class="f-soft"/><circle cx="160" cy="114" r="70" class="f-c" opacity=".55"/><circle cx="240" cy="114" r="70" class="f-c" opacity=".35"/>${tx(200,122,"אני ↔ אחרים",{s:22,c:"f-ink"})}`),
 areas76:()=>svgX("0 0 360 250","שלושת התחומים של הפסיכולוגיה החברתית",`${[["חשיבה חברתית",["תפיסת האני","תפיסת האחר","אמונות ועמדות"]],["השפעה חברתית",["שכנוע","לחצים חברתיים","השפעת הקבוצה"]],["יחסים חברתיים",["תוקפנות","משיכה","יחסים בין קבוצות"]]].map(([h,l],i)=>{const x=244-i*117;return box(x,8,108,52,h,{on:1,s:14})+l.map((t,j)=>box(x,72+j*58,108,48,t,{s:13.5})).join("")}).join("")}`),
 method76:()=>svgX("0 0 360 300","השיטה המחקרית",`${defsA}${box(200,10,150,70,["תיאוריה","הסבר + ניבוי"],{on:1,s:15,sub:1})}${box(10,10,150,70,["השערה","ניבוי שניתן למדוד"],{on:1,s:15,sub:1})}${box(105,150,150,70,["מחקר","מאשש או מפריך"],{on:1,s:15,sub:1})}
  ${arr("M198 45H166")}${arr("M85 84L150 146")}${arr("M220 146L272 84")}${tx(180,262,"תוצאות המחקר מחזקות את התיאוריה",{s:13,c:"f-mut",w:400})}${tx(180,282,"או מובילות לתיקון או לדחייה שלה",{s:13,c:"f-mut",w:400})}`),
 corr76:()=>svgX("0 0 360 300","מחקר מתאמי מול מחקר ניסויי",`${defsA}${box(185,8,165,46,"מחקר מתאמי",{on:1,s:15})}${box(10,8,165,46,"מחקר ניסויי",{on:1,s:15})}
  ${tx(225,140,"X",{s:22})}${tx(310,140,"Y",{s:22})}<path d="M240 133H292" style="stroke:var(--ink);stroke-width:1.8;fill:none" marker-end="url(#ah)" marker-start="url(#ah)"/>${tx(267,175,"מודדים את שניהם",{s:12.5,w:400})}${tx(267,195,"קשר, בלי כיוון",{s:12.5,w:400})}${tx(267,250,"מנבא ↔ מנובא",{s:13.5})}
  ${tx(140,140,"ב״ת",{s:18})}${tx(45,140,"תלוי",{s:18})}${arr("M118 133H72")}${tx(92,175,"החוקר מתפעל",{s:12.5,w:400})}${tx(92,195,"+ הקצאה מקרית",{s:12.5,w:400})}${tx(92,250,"מסיקים סיבתיות",{s:13.5})}<line x1="180" y1="64" x2="180" y2="280" class="f-mut" style="stroke:var(--line);stroke-width:1.5"/>`)
};

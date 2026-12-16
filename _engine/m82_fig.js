const sl=n=>`<span class="lec">${ic("doc")}במצגת: ${n}</span>`;
const svgX=(vb,label,body)=>`<svg viewBox="${vb}" role="img" aria-label="${label}">${body}</svg>`;
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" font-size="${o.s||14}" font-weight="${o.w||700}" ${o.fill?`fill="${o.fill}"`:`class="${o.c||"f-ink"}"`}>${t}</text>`;
const box=(x,y,w,h,t,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r||10}" class="${o.on?"f-c":"f-soft"}"/>${(Array.isArray(t)?t:[t]).map((l,i,a)=>tx(x+w/2,y+h/2+5-(a.length-1)*9+i*18,l,{s:o.s||14,c:o.on?"f-inv":"f-ink",w:i&&o.sub?400:700})).join("")}`;
const arr=(d)=>`<path d="${d}" style="stroke:var(--ink);stroke-width:1.8;fill:none" marker-end="url(#ah)"/>`;
const defsA=`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--ink)"/></marker></defs>`;
const FIG={
 cover82:()=>svgX("0 0 400 228","מה אילו",`<rect x="0" y="0" width="400" height="228" class="f-soft"/><path d="M200 210V120" style="stroke:var(--ink);stroke-width:6"/><path d="M200 120L110 40M200 120L290 40" style="stroke:var(--ink);stroke-width:6;stroke-dasharray:10 8"/><circle cx="110" cy="40" r="16" class="f-c" opacity=".5"/><circle cx="290" cy="40" r="16" class="f-c"/>${tx(300,180,"אילו...",{s:22})}`),
 conf82:()=>svgX("0 0 360 280","ארבעת הביטויים של הטיית האישוש",`${[["מחפשים","מידע שתומך בעמדה"],["מעדיפים","מידע כזה"],["זוכרים","אותו טוב יותר"],["מפרשים","עמום/סותר כתומך"]].map(([h,d],i)=>box(i%2?10:185,10+Math.floor(i/2)*135,165,122,[h,d],{on:i==3,s:15,sub:1})).join("")}`),
 mem82:()=>svgX("0 0 360 230","הזיכרון כקובץ",`${box(200,20,150,70,["לא מחסן","ולא הקלטה"],{s:15})}${box(10,20,150,70,["קובץ שנערך","בכל פתיחה"],{on:1,s:15})}${tx(85,116,"נערך על ידינו",{s:13,w:400})}${tx(85,136,"וגם על ידי אחרים",{s:13,w:400})}${[["השלכות","משפטיות"],["אמונות ועמדות","עבר"],["רגשות והתנהגויות","עבר"]].map((t,i)=>box(244-i*117,166,108,56,t,{s:12})).join("")}`)
};

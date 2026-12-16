const sl=n=>`<span class="lec">${ic("doc")}במצגת: ${n}</span>`;
const svgX=(vb,label,body)=>`<svg viewBox="${vb}" role="img" aria-label="${label}">${body}</svg>`;
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" font-size="${o.s||14}" font-weight="${o.w||700}" ${o.fill?`fill="${o.fill}"`:`class="${o.c||"f-ink"}"`}>${t}</text>`;
const box=(x,y,w,h,t,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r||10}" class="${o.on?"f-c":"f-soft"}"/>${(Array.isArray(t)?t:[t]).map((l,i,a)=>tx(x+w/2,y+h/2+5-(a.length-1)*9+i*18,l,{s:o.s||14,c:o.on?"f-inv":"f-ink",w:i&&o.sub?400:700})).join("")}`;
const arr=(d)=>`<path d="${d}" style="stroke:var(--ink);stroke-width:1.8;fill:none" marker-end="url(#ah)"/>`;
const defsA=`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--ink)"/></marker></defs>`;
const grid=(on,x0=0,label="")=>{let g="";for(let r=0;r<3;r++)for(let c=0;c<3;c++){const k=r*3+c;g+=`<rect x="${x0+32+c*30}" y="${22+r*26}" width="28" height="24" rx="4" class="${on.includes(k)?"f-c":"f-soft"}"/>`}
 return g+["M1","M2","M3"].map((m,c)=>tx(x0+46+c*30,16,m,{s:11,w:400,c:"f-mut"})).join("")+["P1","P2","P3"].map((p,r)=>tx(x0+16,39+r*26,p,{s:11,w:400,c:"f-mut"})).join("")+(label?tx(x0+76,118,label,{s:12.5}):"")};
const FIG={
 cover65:()=>svgX("0 0 400 228","מטריצת מוצרים ושווקים",`<g transform="translate(110,40) scale(1.6)">${grid([0,3,6])}</g>`),
 three65:()=>svgX("0 0 360 230","שיווק המוני, שיווק מטרה ושיווק יחידני",`${[["שיווק המוני","הצעה אחידה, תמהיל אחד לכולם"],["שיווק מטרה","הצעה מותאמת לכל פלח"],["שיווק יחידני","הצעה ותמהיל לכל לקוח בנפרד"]].map(([a,b],i)=>box(10,8+i*74,340,62,[a,b],{s:15,sub:1,on:i===1})).join("")}`)
};
FIG.cover5=()=>svgX("0 0 360 400","חמש אסטרטגיות כיסוי שוק",`<g>${grid([6],190,"1. פלח יחיד")}</g><g>${grid([0,4,8],10,"2. בררנית")}</g><g transform="translate(0,130)">${grid([0,1,2],190,"3. במוצר")}</g><g transform="translate(0,130)">${grid([0,3,6],10,"4. בשוק")}</g><g transform="translate(90,260)">${grid([0,1,2,3,4,5,6,7,8],10,"5. שוק מלא")}</g>${tx(180,394,"M = שוק (פלח) · P = מוצר",{s:12.5,w:400,c:"f-mut"})}`);
FIG.levels65=()=>svgX("0 0 360 130","רמות פילוח",`${defsA}${["המוני","לפלחים","נישתי","יחידני"].map((t,i)=>box(272-i*88,10,82,48,t,{s:14,on:i===3})).join("")}<path d="M352 84H14" style="stroke:var(--ink);stroke-width:1.8" marker-end="url(#ah)"/>${tx(180,78,"התמקדות בפרט ועלות: נמוכה ← גבוהה",{s:13})}${tx(180,114,"לפילוח משמעות למוצר, לתקשורת, למיקום ולהפצה",{s:12.5,w:400,c:"f-mut"})}`);

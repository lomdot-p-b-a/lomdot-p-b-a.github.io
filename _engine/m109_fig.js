const sl=n=>`<span class="lec">${ic("doc")}במצגת: ${n}</span>`;
const svgX=(vb,label,body)=>`<svg viewBox="${vb}" role="img" aria-label="${label}">${body}</svg>`;
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" font-size="${o.s||14}" font-weight="${o.w||700}" ${o.fill?`fill="${o.fill}"`:`class="${o.c||"f-ink"}"`}>${t}</text>`;
const box=(x,y,w,h,t,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r||10}" class="${o.on?"f-c":"f-soft"}"/>${(Array.isArray(t)?t:[t]).map((l,i,a)=>tx(x+w/2,y+h/2+5-(a.length-1)*9+i*18,l,{s:o.s||14,c:o.on?"f-inv":"f-ink",w:i&&o.sub?400:700})).join("")}`;
const arr=(d)=>`<path d="${d}" style="stroke:var(--ink);stroke-width:1.8;fill:none" marker-end="url(#ah)"/>`;
const defsA=`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--ink)"/></marker></defs>`;
const FIG={
 cover109:()=>svgX("0 0 400 228","דף נוסחאות",`<rect x="0" y="0" width="400" height="228" class="f-soft"/><rect x="110" y="24" width="180" height="180" rx="14" class="f-c" style="opacity:.16"/>${["X̄ = ΣX ÷ n","S² = Σ(X−X̄)² ÷ n","Z = (X−X̄) ÷ S","r , ρ , χ²"].map((t,i)=>tx(200,62+i*38,t,{s:17,c:i==1?"f-c":"f-ink"})).join("")}`),
 which109:()=>svgX("0 0 360 210","איזו נוסחה לפי צורת הנתונים",`${[["רשימת ערכים","סופרים ומסדרים"],["טבלה בדידה","שכיחות f ושכיחות מצטברת F"],["מחלקות (רציף)","L, C, f, F⁻¹ בתוך המחלקה"]].map(([a,b],i)=>box(20,10+i*66,320,54,[a,b],{on:i==2,s:14,sub:1})).join("")}`)
};

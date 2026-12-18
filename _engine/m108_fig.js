const sl=n=>`<span class="lec">${ic("doc")}במצגת: ${n}</span>`;
const svgX=(vb,label,body)=>`<svg viewBox="${vb}" role="img" aria-label="${label}">${body}</svg>`;
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" font-size="${o.s||14}" font-weight="${o.w||700}" ${o.fill?`fill="${o.fill}"`:`class="${o.c||"f-ink"}"`}>${t}</text>`;
const box=(x,y,w,h,t,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r||10}" class="${o.on?"f-c":"f-soft"}"/>${(Array.isArray(t)?t:[t]).map((l,i,a)=>tx(x+w/2,y+h/2+5-(a.length-1)*9+i*18,l,{s:o.s||14,c:o.on?"f-inv":"f-ink",w:i&&o.sub?400:700})).join("")}`;
const arr=(d)=>`<path d="${d}" style="stroke:var(--ink);stroke-width:1.8;fill:none" marker-end="url(#ah)"/>`;
const defsA=`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--ink)"/></marker></defs>`;
const FIG={
 cover108:()=>svgX("0 0 400 228","מבחן 3",`<rect x="0" y="0" width="400" height="228" class="f-soft"/><rect x="120" y="30" width="160" height="170" rx="12" class="f-c" style="opacity:.18"/>${[0,1,2,3,4].map(i=>`<rect x="140" y="${50+i*28}" width="18" height="18" rx="4" class="${i==4?"f-c":"f-ink"}" style="opacity:${i==4?1:.5}"/><rect x="168" y="${56+i*28}" width="${90-i*8}" height="6" rx="3" class="f-ink" style="opacity:.4"/>`).join("")}`)
};

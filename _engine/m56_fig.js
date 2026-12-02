const FIG={
 lvl56:()=>{const R=[[100,"מוצר פוטנציאלי","f-soft",.35],[80,"מוצר מועשר","f-soft",.6],[60,"מוצר צפוי","f-soft",.9],[40,"מוצר בסיסי","f-soft",1],[20,"","f-c",1]];
  return `<svg viewBox="0 0 400 230" role="img" aria-label="חמש רמות המוצר כטבעות">${R.map(([r,t,c,o])=>`<circle cx="200" cy="115" r="${r}" class="${c}" opacity="${o}" style="stroke:var(--c);stroke-opacity:.5;stroke-width:1.5"/>`).join("")}
  ${R.slice(0,4).map(([r,t])=>`<text x="200" y="${115-r+14}" text-anchor="middle" font-size="11.5" font-weight="700" class="f-ink">${t}</text>`).join("")}
  <text x="200" y="112" text-anchor="middle" font-size="10" font-weight="700" class="f-inv">תועלת</text><text x="200" y="124" text-anchor="middle" font-size="10" font-weight="700" class="f-inv">מרכזית</text></svg>`},
 cover56:()=>`<svg viewBox="0 0 400 228" role="img" aria-label="חמש טבעות של רמות מוצר">
  <circle cx="200" cy="114" r="96" class="f-soft"/>
  <circle cx="200" cy="114" r="72" class="f-surf"/><circle cx="200" cy="114" r="54" class="f-soft"/><circle cx="200" cy="114" r="36" class="f-surf"/>
  <circle cx="200" cy="114" r="18" class="f-c"/>
 </svg>`
};

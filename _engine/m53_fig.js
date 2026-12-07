const FIG={
 funnel53:()=>{const S=["מודע","ניסה אי פעם","התנסות באחרונה","משתמש מזדמן","משתמש קבוע","השימוש התכוף ביותר"],A=[96,63,29,18,12,6],B=[97,74,45,32,24,15];
  return `<svg viewBox="0 0 400 250" role="img" aria-label="משפך שיווק לשני מותגים (איור 6.2)">
  <text x="330" y="16" text-anchor="middle" font-size="11" font-weight="700" class="f-ink">שלב</text>
  <rect x="150" y="8" width="12" height="10" rx="2" class="f-c"/><text x="146" y="17" text-anchor="start" font-size="11" class="f-ink">מותג א</text>
  <rect x="70" y="8" width="12" height="10" rx="2" class="f-soft"/><text x="66" y="17" text-anchor="start" font-size="11" class="f-ink">מותג ב</text>
  ${S.map((t,i)=>{const y=34+i*36;return `<text x="392" y="${y+14}" text-anchor="start" font-size="11" class="f-ink">${t}</text>
  <rect x="${270-A[i]*2.3}" y="${y}" width="${A[i]*2.3}" height="13" rx="3" class="f-c"/><text x="${266-A[i]*2.3}" y="${y+11}" text-anchor="start" font-size="10.5" font-weight="700" class="f-ink">${A[i]}</text>
  <rect x="${270-B[i]*2.3}" y="${y+15}" width="${B[i]*2.3}" height="13" rx="3" class="f-soft"/><text x="${266-B[i]*2.3}" y="${y+26}" text-anchor="start" font-size="10.5" class="f-ink">${B[i]}</text>`}).join("")}</svg>`},
 cover53:()=>`<svg viewBox="0 0 400 228" role="img" aria-label="עוגה מחולקת לפלחים ומטרה">
  <circle cx="200" cy="114" r="96" class="f-soft"/>
  <circle cx="200" cy="114" r="62" class="f-surf"/>
  <path d="M200 114 L200 52 M200 114 L254 145 M200 114 L146 145" class="s-c" stroke-width="6" stroke-linecap="round"/>
  <path d="M200 114 L200 52 A62 62 0 0 1 254 145 Z" class="f-c"/>
 </svg>`
};

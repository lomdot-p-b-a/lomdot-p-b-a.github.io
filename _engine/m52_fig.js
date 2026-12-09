const FIG={
 sr51:()=>{const st=[["זיהוי","בעיה"],["חיפוש","מידע"],["הערכת","חלופות"],["החלטת","קנייה"],["התנהגות","אחרי הקנייה"]];
  const box=(x,w,y,h,t,l1,l2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" class="f-surf s-line"/><text x="${x+w/2}" y="${y+22}" text-anchor="middle" font-size="13" font-weight="700" class="f-ink">${t}</text><text x="${x+w/2}" y="${y+41}" text-anchor="middle" font-size="11" class="f-mut">${l1}</text><text x="${x+w/2}" y="${y+56}" text-anchor="middle" font-size="11" class="f-mut">${l2}</text>`;
  return `<svg viewBox="0 0 400 352" role="img" aria-label="מודל הגירוי־תגובה: גירויים, תודעת הצרכן, תהליך ההחלטה והחלטות הקנייה">${arrowDef("sr")}
  ${box(206,184,8,66,"גירויים שיווקיים","מוצר · מחיר","הפצה · תקשורת")}${box(10,184,8,66,"גירויים סביבתיים","כלכליים · טכנולוגיים","פוליטיים · תרבותיים")}
  <line x1="298" y1="76" x2="298" y2="96" class="s-c" stroke-width="2" marker-end="url(#sr)"/><line x1="102" y1="76" x2="102" y2="96" class="s-c" stroke-width="2" marker-end="url(#sr)"/>
  <rect x="4" y="100" width="392" height="104" rx="16" class="f-soft"/><text x="200" y="118" text-anchor="middle" font-size="11.5" font-weight="700" class="f-c">תודעת הצרכן (״הקופסה״)</text>
  ${box(214,168,124,68,"הפסיכולוגיה שלו","הנעה · תפיסה","למידה · זיכרון")}
  ${box(18,168,124,68,"המאפיינים שלו","תרבותיים · חברתיים","אישיים")}
  <line x1="200" y1="206" x2="200" y2="224" class="s-c" stroke-width="2" marker-end="url(#sr)"/>
  <text x="200" y="240" text-anchor="middle" font-size="12" font-weight="700" class="f-ink">תהליך החלטת הקנייה</text>
  ${st.map(([a,b],i)=>{const x=322-i*78;return `<rect x="${x}" y="248" width="72" height="44" rx="10" class="f-surf s-line"/><text x="${x+36}" y="266" text-anchor="middle" font-size="10.5" font-weight="700" class="f-ink">${a}</text><text x="${x+36}" y="281" text-anchor="middle" font-size="10" class="f-ink">${b}</text>`}).join("")}
  <line x1="200" y1="294" x2="200" y2="308" class="s-c" stroke-width="2" marker-end="url(#sr)"/>
  <rect x="10" y="310" width="380" height="38" rx="19" class="f-c"/><text x="200" y="326" text-anchor="middle" font-size="12.5" font-weight="700" class="f-inv">החלטות קנייה</text><text x="200" y="341" text-anchor="middle" font-size="9.5" class="f-inv">מוצר · מותג · סוכן · כמות · הערכת הקנייה · שיטת תשלום</text>
 </svg>`},
 cover52:()=>`<svg viewBox="0 0 400 228" role="img" aria-label="עגלת קניות וצרכן">
  <circle cx="200" cy="114" r="96" class="f-soft"/>
  <path d="M110 70 h26 l22 78 h96 l18-58 h-128" class="s-c" fill="none" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="170" cy="168" r="11" class="f-c"/><circle cx="240" cy="168" r="11" class="f-c"/>
  <rect x="166" y="98" width="22" height="34" rx="4" class="f-surf"/><rect x="194" y="88" width="22" height="44" rx="4" class="f-surf"/><rect x="222" y="104" width="22" height="28" rx="4" class="f-surf"/>
  <circle cx="300" cy="78" r="16" class="f-c"/><path d="M300 98 v40 M284 112 h32" class="s-c" stroke-width="6" stroke-linecap="round"/>
 </svg>`
};

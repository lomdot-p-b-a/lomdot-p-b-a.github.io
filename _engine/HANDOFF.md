# הוראות המשך לשיחה הבאה (Claude)

## עיצוב חדש (נובמבר 2026): קודם כול קראו את זה
- העיצוב של הלומדות ושל דף הבית נמצא ב־`_engine/design/`: `mod-base.css` (לומדות), `hub-base.css` + `hub.html` (דף הבית), `skin.css` (צבעים וטוקנים משותפים), `courses.js` (מערך COURSES של דף הבית).
- `app.js` הוא המקור של התנהגות הלומדה: מושגים לחיצים (tiles / cpt / def הופכים לכרטיסים, חוץ מ״על מה הנושא״), כרטיסיות לימוד, מפת חשיבה, מבחנים והנפשות.
- כרטיסיות ומפות נבנות אוטומטית מההגדרות של הלומדה. קובץ ידני גובר: `mN_cards.js` (`const CARDS=[{t,f,q,b,ex}]`) או `mN_maps.js` (`const MAPS=[{id,topic,title,sub,root:{n,en,d,c:[...]}}]`). דוגמאות: m5_cards.js, m31_maps.js.
- בנייה של הכול: `python _engine/rebuild_all.py` (בונה מחדש את head.html, את כל הלומדות ואת index.html). אין לערוך את index.html ישירות; מוסיפים לומדה ל־`design/courses.js` ובונים מחדש.
- build.py קורא קבצים ב־UTF-8, ו־`node --check` רץ רק אם node מותקן.

## האתר
- רפו: lomdot-p-b-a/lomdot-p-b-a.github.io (GitHub Pages, ענף main). אתר: https://lomdot-p-b-a.github.io
- `index.html` = מרכז הקורסים. מערך `COURSES` עם הקורסים mgmt, intro, social, dev, phys. כל לומדה היא פריט `{title,sub,href,key,total[,type,en]}`.
- קבצי הלומדות: mgmt/, org/, intro/. בפסיכולוגיה התפתחותית יש לשים אותם ב-dev/.

## המנוע (התיקייה הזו)
- לכל לומדה ארבעה קבצים: mN_cfg.js (CONFIG), mN_fig.js (FIG + טבלאות), mN_T.js (נושאים ובלוקים), mN_Q.js (בנק שאלות, 2 גרסאות לכל שאלה).
- בנייה: `python3 build.py mN "לומדת חובת קריאה: <שם>" <repo>/dev/<file>.html site dev`
  - צריך להוסיף ב-build.py ל-COURSE את 'dev' עם צבע (בהאב: --dev).
- הכותרת היא תמיד "לומדת חובת קריאה: <שם>". עובדים בעברית, עם מונחים באנגלית בסוגריים. בתוך SVG בכיוון RTL: text-anchor=start/end מתהפכים, ומספרים עם מקף עוטפים ב-⁦...⁩.
- בשדות q/e של השאלות אין HTML (הם עוברים escape). מחרוזת שיש בה ${...} צריכה להיות בתוך backticks.
- בדיקה: figshot.py לאיורים, allcheck.py (מעבר על כל הנושאים ובדיקת שגיאות ורוחב 400).
- commit עם user Claude / noreply@anthropic.com.

## המשימה הבאה: פסיכולוגיה התפתחותית א'
ספר: ברק, מאיירס, בייט-מרום (עורכות), "פסיכולוגיה התפתחותית: ינקות, ילדות והתבגרות", האוניברסיטה הפתוחה 2022.
נגיש במודל של רופין: moodle.ruppin.ac.il/mod/lti/view.php?id=159812 (רשימת קריאה ← "צפייה אונליין").
עמודים לכל פרק (לומדה אחת לכל פרק):
- פרק 1: 3–13, 34–40, 42–64
- פרק 2: 92–111
- פרק 5: 245–250, 251–274
- פרק 6: 279–297, 311–319
- פרק 7: 341–381

## עוד פתוח
- תרגיל 3 במבוא: Ashton 2020 = m35 (intro/ex3-4.html, בחירה 2/4).
- "ארגונים - מבנים ארגוניים" עמ' 77–115 (סריקה) לקורס הניהול. מחכה ל-PDF מהמשתמש.

## Notes added (dev chapters 2, 5, 6, 7)
- Modules m18–m21 = dev/ch2, ch5, ch6, ch7 (keys lomda-dev-ch2/5/6/7).
- Do NOT run fixq.py on a T file whose html fields are already backtick strings that contain Hebrew quote marks (״ / האו"ם). It mis-pairs quotes. Write html as backticks from the start and use ״ for Hebrew abbreviations inside double-quoted helper args.
- Page ranges with en dash (92–111) render reversed in RTL. Wrap each range in ⁦…⁩ (hub `sub` and CONFIG `cite`), or write "X עד Y" in body text.
- In SVG legends/labels (RTL), text-anchor="start" puts the text to the LEFT of x; "end" to the right.

## Physiology course (phys/)
- Modules m30–m34 = phys/ch1–ch5 (keys lomda-phys-ch1..5): Carlson & Birkett, הפיזיולוגיה של ההתנהגות כרך א (מהד' 12, האו"פ), chapters 1–5 (book pp. 17–226). Book is on lamda (psik) book_id 6293, via Moodle course 2731 reading list (mod/lti/view.php?id=151791).
- build.py COURSE has 'phys' (#b5305a / #f07a9e). Build: python3 build.py mN "<title>" <repo>/phys/chN.html site phys
- Text extraction: pdf.js in the viewer iframe (PDFViewerApplication.pdfDocument), split columns by x; JS results are capped ~50KB, so return arrays of 800-char chunks.

## Weekly bar ("מה לומדים השבוע?")
- Data: /schedule.json — one row per lesson: c (course id), n (lesson #, counted by syllabus week slot), date (YYYY-MM-DD), topic, mods (hub keys), status ("" | "בוטל" | "נדחה"), newDate (for נדחה), note, est (estimated date).
- mgmt dates are estimated (syllabus has topics only; class is on Sundays). intro lectures are Wednesdays (syllabus printed 3.11–24.11 as Tuesdays).
- Module pages accept #sum (open summary) and #quiz (open final exam); patched in app.js startup line.
- A daily scheduled task reads college mail and edits status/newDate in schedule.json, then pushes.

## Difficulty rounds (Nov 2026)
- Optional per-module bank mN_H.js: `const H={...}` same format as Q (keys h1..; build.py includes it before sum). Engine marks them lv:2.
- Round 1 (first topic quiz / first final exam): base Q only. After a topic quiz is done once, its quiz/practice switch to H questions + 2 weak base ones; after the first final exam, later exams draw H first. Progress % still counts base Q only.
- Writing H: understanding questions - short or longer scenarios, "which concept does this represent", distinguish similar concepts; 2 phrasings where possible. Source txt in scratchpad hq2/mN.txt -> newq/mkq.py -> rename const Q to const H. Length check: answer <= 1.1x longest distractor.
- Done: m31 (phys ch2), m43 (Myers ch3B), m18 (dev ch2), m37 (Spielman ch5).
- schedule.json "focus": {hubKey:{sec,t}} -> weekly bar links lomda to #topic-t and summary to #sum-sec (engine scrolls to the h3 starting "sec."). Used for phys ch2 across weeks 3-8.
- #abs view: SUM may contain <div id="abs">…</div> (title + abstract only). Hash #abs shows only that block; weekly bar uses focus {abs:true} (intro lesson 5: singles, ritalin). Full summary keeps everything.
- Myers vol B on Lamda: pdfViewerGlance/7187 (PDF page = book page - 360). Vol A: 7202 (PDF = book + 15).

## Review agent (Nov 30 2026)
- On-demand module review: see _engine/REVIEW_GUIDE.md. First run: m20 (dev ch6): expanded dense text, experiment stories (xp helper in helpers.js = visible .ex box with custom label), new exam-level H (31 questions).
- worker.js now optionally logs helper questions to KV (binding QLOG, read with /log?token=LOG_TOKEN). Needs to be deployed in Cloudflare by Shlomi.

## Presentation modules (מצגות), from Dec 16 2026
- Site entry has two categories: חובות קריאה (#r) and מצגות (#s). Course views: #r-<course> / #s-<course>; a bare #<course> still opens the readings.
- A presentation module: courses.js item with cat:"s"; CONFIG has pre:"לומדת מצגת", slides:1, noCards:1, noMaps:1, sumT:"סיכום המצגת", sumD.
- Source = the lecture slide PDF only (Moodle). Plain-language examples marked as illustration. References say "במצגת שקף N".
- Round 1 (Q): hard but answerable from the module. Round 2 (H): scenario exam; questions beyond the slides start their explanation with "מעבר לחומר המצגת:".
- First one: m60 (marketing lecture 2, mkt/lec2.html). Generator script for questions kept outside repo; Q/H/K are plain JSON files.

## AI helper (2026-12-18)
- ai.js now sends, per lomda: the T content (up to 52k chars), the summary, and the full question bank (Q round 1, H round 2/exam, K quick review) with correct answer, distractors and explanation. If over budget, distractors are dropped first. Total system text stays under 73k (worker cuts at 80k).
- Slide modules (CONFIG.slides) get rules about "שקף N" and "הסבר שלי / מעבר לחומר המצגת".
- Every new module is covered automatically (ai.js is shared). Run `python3 _engine/aicheck.py` after adding modules: it must report 0 problems.

# Module review ("סוכן בדיקה") — runs only when Shlomi asks for it

Trigger examples: "תבדוק את לומדת X", "תריץ בדיקה על פרק 6". Never scheduled.
Fix directly (Shlomi approved direct fixes, Nov 30 2026), then report a short list of what changed.
Text only: never touch design files (design/, mod-base.css, app.js look). A content helper in helpers.js is OK.

## Before
1. Read SUMMARY_GUIDE.md (source rule: only the assigned reading pages; mark everyday illustrations as illustrations).
2. Get the source text (Drive: "מקור - ..." txt for the module) and check every expansion against it.
3. If the helper question log is enabled (see "Helper questions" below), read the questions for this module key.

## Checks (Shlomi's three first)
1. **Unclear or over-dense wording** → expand. A sentence that packs 3+ facts, a list of findings separated by commas,
   or a parenthesis that hides the actual example ("(גרייס מסובבת ומשתמשת במקל)") → split and write it out.
2. **Definitions shortened until they hurt understanding** → expand: definition + "במילים פשוטות" + book example (+ everyday example).
   For two related concepts (assimilation/accommodation, organization/adaptation) add "ההבדל מ..." in one line.
3. **Experiment figures without a story** → before every figure of a study, a visible block
   `${xp("הניסוי: <name>", ...)}` with: who / participants, what they did (① ② ③), what happened, what it teaches.
   Caption says "הניסוי של X (תרשים N)" and how to read it (which side is which).
   Use xp (visible .ex box), NOT def(): def boxes become click-to-open concept cards.
   Charts that are not experiments (bell curve, outcome graphs) get a one-paragraph "איך לקרוא את התרשים".
4. Terms used before they are defined (e.g. "קדם־אופרציונלי") → explain in place.
5. Tables / ideas without an example → add one.
6. Jumps between ideas with no transition → add the question that connects them ("אז למה...?").
7. Text that says the chapter covers things outside the reading pages → say what is in the reading and what is not.
8. Quiz rule: every question must be answerable from the module text, using the module's exact terms.
9. Tiles with only a short line (3-element tiles) for a central idea → give the 5-element form (plain explanation + example).

## Round-2 questions (mN_H.js) — exam level
- Exam style multiple choice, 4 options, one correct. Scenarios, interpreting a study result, distinguishing
  close concepts (same age different concept, swapped pairs), "what follows / what does NOT follow".
- Distractors must be real module concepts that look right. No "all of the above" / letter references (options are shuffled).
- Answer length <= 1.1 x longest distractor (check with a script). 2 phrasings per question where possible.
- Dev psych exam format (lecturer's "דגשים למבחן", in Drive: סיכום שיעורים נעמה והילי): 30 questions, 5 options each,
  knowledge questions (definition / study finding) + application questions (case description). Study questions give
  researcher name + topic and ask for the main finding (no sample size/year). So round 2 for dev = 5 options (a + 4 w),
  with two options close enough that the student must decide between them.
- Every explanation (e) ends with: 📖 לחזרה: בספר עמ׳ <pages> · בלומדה: נושא <n · title>. Pages from the [עמ׳ N] markers in the source txt.
- If the course has sample exam questions in Drive, match their style. (Dev psych: no question bank found Nov 2026;
  "שיעור חזרה למבחן.docx" shows the lecturer's emphasis: equilibrium/disequilibrium, habituation vs dishabituation
  logic in violation-of-expectation, object concept, critical vs sensitive periods.)

### Round-2 audit (do this on EVERY update, not only when adding questions) — added Dec 2026
Shlomi: round 2 must be clearly harder than round 1 ("too obvious" questions are the main complaint).
The end-of-module exam: round 1 = base Q only; round 2+ = H first, then Q. So H is what makes round 2 harder.
1. Audit EVERY existing H question, not just new ones. Mark as too easy if any of these hold:
   - the answer can be picked without the material (only sensible option; distractors absurd/joke/obviously false);
   - the answer echoes words from the stem, or the stem names the concept the answer defines;
   - answer clearly longer/more detailed/more hedged than distractors;
   - it is pure recall of a definition that round 1 (Q) already asks the same way;
   - two options are defensible by the book (then it's broken, not easy — fix).
2. Fix by rewriting (same id, keep t): turn recall into application (new scenario not copied from the module text),
   swap absurd distractors for close module concepts (the classic confusable pair), or test a moderator/condition/
   exception ("when does X NOT hold", "what finding would contradict"). Delete true duplicates of other H/Q items.
3. Target 12–15 hard H questions per module, covering every topic; add new ones until reached.
4. Keep format rules above (options count per course, length ≤1.1×, no HTML in q/a/w/e, 📖 page ref at end of e,
   explanations say why the answer is right AND why the closest distractor is wrong).
5. Tools: /home/claude/work/hfix.py (fix(m, substring, q=,a=,w=,wrep=,e=,erep=,pg=)) for edits;
   hq.py mN pages.json new.py for appending. Log the result in UPDATE_LOG.md (column "סבב 2").

### Sample exams → round-2 questions (Shlomi, Dec 11 2026) — do this on EVERY module update
Before writing round-2 questions, look in Drive for sample exams / sample questions of THAT course. For every sample
question that touches the module's topic: build 1–2 NEW round-2 questions at the same difficulty and style (same kind
of stem, same trap, same number of options) — on the module's material, not copies of the sample. Mention in the
report which sample questions you used.
Drive inventory (checked Dec 11 2026; search again by title: מבחן / לדוגמא / לדוגמה / חזרה / דגשים):
- mgmt (מבוא לניהול והתנהגות ארגונית): folder "מבחנים ושאלות לדוגמא" (id 1E8Lvj10B8vXrW39eF2kSYC-OjXtMUfVC):
  1cJDXZb-Z8X_F7lc2YUa57q5zeiNyxsu8 (שאלות לדוגמא למבחן תשפא), 15YCBRS4nmvqo8PaQ42LOpUj6s64uW5uK (ארגונית 2),
  1StJjxQL_tbN41SYX2PSZbz3Ftee7_wel (ממבחנים בהתנהגות ארגונית), and 105pmCnOt0JAaDE3fm47ox7xY3aEpNiqR (pdf).
- dev: no question bank; lecturer's emphasis: "שיעור חזרה למבחן.docx" (1kYw3MYTrfx7ouqBTLhYcVfR9X8dr-TSO) + the
  "דגשים למבחן" in סיכום שיעורים נעמה והילי. Format: 30 q, 5 options, knowledge + application, researcher+topic → finding.
- social, intro, phys, mkt: none found yet — if none, keep the exam-style rules above; ask Shlomi if he has some.
  (The "מבחנים משנים קודמות" folder is micro-economics, not a site course.)
Also: expand the module text wherever a concept is not clear enough to answer an exam-level question (Shlomi:
"איפה שצריך להרחיב לצורך הסבר יותר טוב").

## Helper questions (optional, free)
worker.js logs each student question (module key + text, no IP, 120 days) when a KV namespace is bound as QLOG.
Live since Nov 30 2026 on worker red-mode-c752 (KV lomdot-qlog). Read with GET https://red-mode-c752.shlomib054.workers.dev/log?token=<LOG_TOKEN>&src=<module key> (ask Shlomi for the token).
NOTE: the deployed worker is newer than _engine/worker.js (it also has the SRC reading-text KV and /stash). Never overwrite it from the repo file; edit in the Cloudflare editor.
Group questions by concept; a concept asked about repeatedly = the module text there is not clear → expand it.

## After
Rebuild the module (build.py), open every block at width 400 (no errors, no horizontal scroll), screenshot the
experiment blocks, commit, push, and send Shlomi a short list of changes per topic.

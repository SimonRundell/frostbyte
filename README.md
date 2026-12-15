# FrostByte Adventures: The Business Survival Challenge

A single-page React app for a 1 hour 15 minute FE lesson on digital technology
and business value. Teams play as a consultancy hired to keep a struggling
winter sports centre, FrostByte Adventures, operational, secure and
profitable — investing a budget, surviving simulated incidents, transforming
the business, and pitching their strategy. Built from
`FrostByte Business Survival Challenge.pptx`.

Live at: deploy to Hostinger (see **Deployment** below). Runs entirely in the
browser — no server, no database, no login.

---

## 1. Teaching notes

### Who this is for

Written for 16–19 Further Education students: NCFE Level 2 Foundation,
BTEC Level 3, and T‑Level Level 3 (IT / Digital / Cybersecurity routes). It
works as a single lesson, a cover lesson, or a revision activity for topics
on digital technology's value to business, risk management and KPIs.

### Session timing (1 hour 15 minutes)

| Time | Stage | What happens |
|---|---|---|
| 0–10 min | Welcome + Starter | Students pick a business type, predict consequences of a digital outage |
| 10–15 min | Client brief + Team setup | Meet FrostByte Adventures, assign IT/Security/Finance/Ops roles |
| 15–30 min | Round 1: Invest | Spend £25,000 on a catalogue of 12 technologies, justify each and defend one they didn't buy |
| 30–45 min | Round 2: Disasters | The app draws 3 of 8 incident cards at random; teams respond using what they bought |
| 45–60 min | Round 3: Transform | Spend a further £10,000 investor fund on growth technologies and set KPIs |
| 60–70 min | Pitch + Assessment | Teams present their strategy; it is scored automatically against five criteria |
| 70–75 min | Exit ticket + Results | Independent written questions, then the leaderboard and final reflection |

The in-app stepper and header always show the current stage, elapsed-stage
timing and remaining budget/survival points, so you can glance at a screen
across the room and see how a team is pacing.

### Running it as a self-directed activity

This version is designed so a team at **one PC, with no teacher input
required**, can play start to finish and produce a result you can mark
afterwards. The things a teacher would traditionally have to do live —
drawing incident cards, awarding a justification bonus, and judging a
spoken pitch — are now handled by the app itself:

- **Incident cards** are drawn at random by the app in Round 2, not chosen by
  the teacher. Every team gets a different combination unless you want to
  force a particular lesson point — see **Changing the rules**, below, if you
  need to.
- **The "exceptional business justification" bonus** (+5 survival points) is
  awarded automatically when a team fully mitigates an incident *and* writes
  a sufficiently detailed explanation (30+ words), rather than a teacher
  judgement call mid-lesson.
- **The pitch and scorecard** no longer assume a live "Dragons' Den" style
  pitch to camera with a teacher clicking 0–5 buttons in real time — that
  doesn't fit a team working alone at a terminal. Instead:
  - The **pitch** screen assembles the team's own answers (what they bought
    and why, how they survived incidents, what they transformed and their
    KPIs) into structured pitch notes. A 2-minute timer is still there, but
    it's optional, for teams who *do* present live to the class.
  - The **scorecard** is marked automatically against the same five criteria
    (business needs, financial decisions, security and risk management,
    digital value, quality of justification), using measurable evidence from
    the team's own choices — budget spent, business functions covered,
    survival points, number of transformation projects, and average length
    of written explanations — with the reasoning shown to the team so it
    isn't a black box.

If you *do* want to run it as a whole-class event with live pitches and your
own judgement, nothing stops you doing that on top: the automatic scorecard
still gives you a starting point and a transparent rationale, and you can
talk through it with the team as part of feedback.

### The end-of-session summary report (PDF)

On the final **Results** screen, the "Download summary report (PDF)" button
generates a one-click PDF containing:

- the team name and combined score,
- every Round 1 purchase with its stated value and risk reduction,
- the Round 2 survival report (each incident's outcome, points lost, and
  whether the automatic bonus was awarded),
- the Round 3 transformation plan and KPIs,
- the automatic pitch assessment and its reasoning,
- the exit ticket questions, answers and any marks you've entered,
- the final reflection.

This is what the opener's "be ready to share this with the class" prompt
(Starter screen) now points to — students know from minute one that their
answers are being compiled into something they'll hand in, not just a
discussion point. Have each team download their PDF at the end of the
lesson and submit it to you (via Teams, email, or however you collect
coursework) rather than relying on them presenting live.

### The exit ticket and teacher marking

The exit ticket (3 short-answer questions) is deliberately kept as an
**independent, unaided assessment** — students answer without the Round 2/3
materials in front of them. Marking guidance is hidden behind a
"Show teacher answer guidance" button with a confirmation prompt, so it is
not visible to students by accident; reveal it once answers are collected
if you want to mark in front of the class, or mark later from the PDF
export and never reveal it in the room at all. Exit ticket marks do **not**
feed into the team's game score — they're a separate, individual check.

### Leaderboard

The **Results** screen keeps a leaderboard in this browser's local storage
(`localStorage`), so if several teams play one after another on the same
classroom PC, each can add their result and see how they rank. It resets
only when "Clear leaderboard" is used (with a confirmation), or if the
browser's site data is cleared — it is per-device, not shared across the
room's machines or saved anywhere centrally. For a leaderboard across
several PCs, screenshot or print each team's final screen, or rely on the
PDF exports instead.

### Changing the rules for your group

Everything a teacher might want to retune for a different class — loss
values, which investments mitigate which incident, the minimum word count
for a "strong" explanation, the bonus size, the scorecard criteria, the
exit ticket questions and mark scheme — lives in one file:
[`src/data/gameData.js`](src/data/gameData.js). It's commented so non-coders
can follow it; ask a colleague in the department if you want to add new
incidents or catalogue items, since the scoring engine in
[`src/state.js`](src/state.js) reads directly from these lists.

---

## 2. Technical notes

### Stack

- React 18 + Vite, plain JavaScript (no TypeScript).
- No backend. All state lives in React state, persisted to
  `localStorage` so a page refresh doesn't lose progress mid-lesson.
- No build-time data fetching, no API calls, no accounts.
- PDF export via [`jsPDF`](https://github.com/parallax/jsPDF) — pure
  client-side, nothing is sent anywhere.

### Project layout

```
src/
  App.jsx              Shell: header/HUD, stage stepper, routes to the current stage
  state.js              Game state: load/save, scoring, automatic bonus/scorecard logic
  report.js             Builds and downloads the end-of-session PDF
  data/gameData.js      All editable content: catalogue, incidents, scorecard, exit ticket, timings
  stages/               One component per stage, in session order:
    Title, Starter, Brief, Team, Round1, Round2, Round3, Pitch, Scorecard, ExitTicket, Final
  components/            Shared UI: Icon, BudgetBar, ItemCard, LockActions, Validation, Footer
  index.css              The only stylesheet; CSS variables in :root, mobile-first, BEM-ish classes
public/
  favicon.png            App icon, used in the header and browser tab
  CC_BY_NC_SA.png         Licence badge, shown in the footer
```

### Game state shape

`newGame()` in `state.js` is the single source of truth for a fresh game.
Each round stores its own slice (`round1`, `round2`, `round3`, `scorecard`,
`exit`, `reflection`), plus `stage`/`maxStage` for navigation and
`savedToBoard` for the leaderboard. The whole object is serialised to
`localStorage` under `frostbyte-game-v1` on every change (see the
`useEffect` in `App.jsx`); the leaderboard is a separate key,
`frostbyte-leaderboard-v1`, so "New game" can clear one without the other.

### Scoring and automation, in one place

All scoring logic is in `src/state.js`, not scattered across stage
components, so it's auditable in one read:

- `scoreIncident(inc, deployed, explanation)` — full / partial / no
  mitigation, based on whether the team deployed a complete "full" or
  "partial" combination from the incident's data, and whether their
  explanation meets `MIN_WORDS_FOR_STRONG`.
- `autoBonus(result, explanation)` — the +5 "exceptional justification"
  bonus, awarded automatically when `result.outcome === 'full'` and the
  explanation is at least `EXCEPTIONAL_WORDS` long (both constants in
  `gameData.js`).
- `drawIncidents()` — picks 3 of the 8 incident cards at random, used once
  by `Round2.jsx`'s `Setup` screen on first entry.
- `survivalPoints(game)` — starting points minus incident losses plus any
  bonuses, recalculated live rather than stored, so it's always consistent.
- `autoScorecard(game)` — the five judging criteria, computed from
  measurable facts about the team's own choices (see `Scorecard.jsx` for how
  it's displayed). Returns both a 0–5 `score` and a human-readable `reason`
  per criterion, which is shown to students and included in the PDF.
- `finalScore(game)` — survival points + pitch score, the number that goes
  on the leaderboard.

If you need to change *how* something is scored, this is the only file to
touch; the stage components just read the results.

### Adding or editing content

All game content — the investment catalogue, incident cards and their
mitigation mappings, transformation projects and KPI suggestions, scorecard
criteria, exit ticket questions and marking guidance, and the session
timings shown in the header — lives in `src/data/gameData.js`. Nothing else
needs to change for a content-only edit (new incident, different budget,
reworded question); the scoring functions in `state.js` read these lists
generically.

### Accessibility

- Colour is never the only signal: every outcome badge, chip and status
  message carries an icon and/or text alongside colour.
- All interactive elements have a visible focus ring; nothing sets
  `outline: none` without a replacement.
- Every form field has a `<label>`; tables have captions and scoped headers.
- `aria-live` is used for the incident outcome result and the pitch timer's
  warning states, so screen reader users get the same real-time feedback.
- Touch targets meet 44×44px minimum (see `--target-min` in `index.css`).
- `prefers-reduced-motion` is respected for the smooth-scroll stage
  transition in `App.jsx`.

### Local development

```
npm install
npm run dev      # Vite dev server, default port 5173
npm run build    # production build to /dist
npm run doctor    # react-doctor diagnostics
```

No `.env` or `.config.json` is needed — there is no backend to point at.

> **Note on this OneDrive-synced folder:** `vite build` can occasionally fail
> with `UNKNOWN: unknown error, read` if OneDrive is mid-sync on a file
> inside `node_modules` or the project root. This is a file-sync timing
> issue, not a code problem — retry the build, or pause OneDrive sync while
> building, if it recurs.

### Deployment (Hostinger)

1. `npm run build` and upload the contents of `/dist` to the web root.
2. Add a root `.htaccess` so a hard refresh on a deep link still resolves
   (this app is a single route today, but this keeps future routing safe):

   ```apache
   RewriteEngine On

   RewriteCond %{REQUEST_FILENAME} -f [OR]
   RewriteCond %{REQUEST_FILENAME} -d
   RewriteRule ^ - [L]

   RewriteRule ^ index.html [L]
   ```

3. There is no `.config.json` and no `/api` in this project, so there is
   nothing further to hide from the browser.

---

## Licence

Released under **Creative Commons Attribution‑NonCommercial‑ShareAlike 4.0
International (CC BY‑NC‑SA 4.0)**. In short: you may share and adapt this
for non‑commercial use, with credit, and any adaptation must carry the same
licence. Full terms: <https://creativecommons.org/licenses/by-nc-sa/4.0/>.
See [`LICENSE`](LICENSE) for the full legal text, and
`public/CC_BY_NC_SA.png` for the licence badge shown in the app's footer.

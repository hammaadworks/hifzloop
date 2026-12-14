# BuildGood pre-judge: criteria (the one source of truth)

The scorer and the reviewer both use this file, and nothing else, to score. No other criteria, no weights, no taste.

**Official source** (read 2026-12-09; the site says that track names and descriptions "may still change", so check again before submitting):
`https://build.launchgood.com/tracks`, `/guide`, `/faq`. A summary is in `../docs/rules.md`.

Every judge scores five questions from 1 to 5 and gives a reason for each:

| # | Criterion | Official question |
|:--|:--|:--|
| U | Useful | Does a real person need this? |
| W | Works | Did we see it work? |
| C | Clear | Does the demo explain it? |
| K | Creative | Is it a fresh take, even on a familiar idea? |
| T | Track | The track's own question (below) |

The official rules also say: no points for code, polish or English. Judges look at what the app does for people. So no check below rewards code quality, visual polish or fluent English.

## How a score is made (this is what keeps it deterministic)

1. **Input** = one idea file (`ideas/<slug>.md`, built from `idea-template.md`), plus the live link, the video and the repo once they exist. The judge reads nothing else and assumes nothing.
2. Every criterion has **10 yes/no checks**. A check is **yes only if the input states or shows it, and you can quote that line**. If it is missing, vague, "planned" with no who/when, or you are in doubt, it is **no**. Never give credit for what the idea *could* become.
3. **Criterion score (0-10)** = the number of yes checks.
4. **Official equivalent (1-5)** = `max(1, ceil(score / 2))`.
5. **Total** = the sum of the five criteria (0-50). All five weigh the same, because the official rules give no weights.
6. **Reconcile**: the scorer and the reviewer answer every check on their own. The **final answer is yes only when both said yes**. `bin/score.mjs` does this arithmetic, never an agent.
7. **Gates** (bottom of this file) are pass/fail rules. A failed gate means the app cannot be judged, whatever the score.

**Mode.** `idea` = nothing is built yet. Then a W or C check counts as yes only when the idea file names the concrete plan that makes it true by the deadline (what exactly is built or recorded, and that it fits the days left). `build` = the app, video and repo exist, and checks are answered from them.

## U · Useful: "Does a real person need this?"
- U1 Names a specific person or group who has the problem (not "Muslims", "everyone" or "users").
- U2 States the problem in that person's own terms (a quote or a concrete scene), not in feature terms.
- U3 Gives evidence that a real, named or described person has the problem: their words, an observed behaviour, or the builder's own lived case.
- U4 States how often it hurts (daily, weekly, every Ramadan night) or how much it costs them when it happens.
- U5 Names today's workaround and says how it falls short.
- U6 The core action of the app removes or shrinks exactly that pain. A side feature does not count.
- U7 The target person can use it without training or setup beyond opening a link (or one simple sign-in).
- U8 It works on the device that person actually has (for most people, a phone browser).
- U9 First benefit comes within the first session (about 2 minutes).
- U10 A real person outside the team has tried it, or [idea] the file names who will try it and by when, before 13 Dec.

## W · Works: "Did we see it work?"
- W1 Opens from a public link without errors. [idea: names the free host and the deploy step.]
- W2 Judges can get in: no sign-in, or a test account with sample data. [idea: says which.]
- W3 The core action runs end to end on real data, not mocked or hard-coded. [idea: names the real data source.]
- W4 The hard or special part is real, not faked. [idea: names it and how it is built.]
- W5 A judge's own input gives a correct result, not only the scripted demo input.
- W6 No dead buttons or placeholder screens anywhere on the shown path. [idea: the scope is small enough to finish; at most about 3 screens.]
- W7 Works on a phone browser and on desktop.
- W8 When an outside service (API, AI) fails, the user sees a message, not a blank screen.
- W9 The video shows the real app being used (a screen recording), not slides or mock-ups, for the core flow.
- W10 The whole core flow fits the time left before the deadline: there is a day-by-day plan with the demo recorded by Sun 13 Dec.

## C · Clear: "Does the demo explain it?"
- C1 The name or one-line tagline says what it does.
- C2 Within the first 20 seconds, the video says who it is for and what problem it solves.
- C3 The app is on screen within the first 45 seconds.
- C4 The video follows one person through one story from start to finish.
- C5 The core value is shown before 2:00, and the video is 4:00 or less.
- C6 Every step is explained in plain words, and any term is explained the first time it is used. (Accent and English level are never judged.)
- C7 The video ends by showing what changed for that person (the outcome).
- C8 A first-time visitor knows what to do on the first screen without the video.
- C9 The short note says who it is for, what problem it solves and what the app does, in 3 sentences or fewer.
- C10 Captions or on-screen text make it understandable with the sound off.

[idea] For C2-C7 and C10 the idea file must contain a video outline with timestamps; checks are judged against that outline.

## K · Creative: "Is it a fresh take, even on a familiar idea?"
- K1 Names at least 2 existing apps or practices that are closest to it.
- K2 States one specific difference from each of them that matters to the user.
- K3 That difference sits in the core action, not in looks or wording.
- K4 Approaches a familiar need from a new angle: a new **who**, a new **moment**, or a new **medium**. It says which one.
- K5 It is not only a known pattern with nicer screens (Quran reader or player, verse of the day, streak or khatm tracker, prayer times, generic chatbot, donation page), unless K3 is yes.
- K6 It has one memorable moment: a specific interaction a judge would retell.
- K7 The new part is visible in the demo, not only claimed.
- K8 The mechanism (not only the theme) would feel new to someone outside the Muslim community.
- K9 The builder's own insight or lived experience shaped the angle, and the file says how.
- K10 It can be said in one sentence that contains both the familiar need and the new angle.

## T · Track question (score only the track chosen in the idea file)

### Quran: "Does it deepen people's connection with the Quran and create lasting benefit for their communities?"
- T1 In the core action, the user engages with the Quran itself (reads, listens, recites, reflects, memorises), not only with information about it.
- T2 It increases understanding (meaning, words, tafsir) or practice, and says which.
- T3 It leads to an action off the screen (amal), and names it.
- T4 It brings people back through meaning or benefit, not through guilt, streak pressure or notifications alone.
- T5 Quran text, translation and recitation come from the Quran Foundation APIs and show their reference (surah:ayah).
- T6 Religious accuracy is protected: AI does not invent tafsir, translations or rulings; it uses established sources and points fiqh questions to scholars.
- T7 Benefit reaches beyond one user: family, halaqa, masjid or sharing.
- T8 Benefit continues after Ramadan, and it says how.
- T9 It serves a named group who is underserved today (non-Arabic speakers, beginners, elders, reverts, kids, low vision).
- T10 The Quran is presented with adab: no ads or gimmicks over the ayat; the text and the reciters are shown with respect.

### Social Good: "How much good does it do: how many people it reaches, and how much it helps each one?"
- T1 Names who is helped (the beneficiary), separate from who uses the app, if they differ.
- T2 Says how much each person is helped (time, money, safety, dignity), with a number or a concrete example.
- T3 Says how many people it can reach and gives the reasoning (where the number comes from).
- T4 Makes giving, volunteering or backing a cause easier than today's way, step for step.
- T5 Money or effort reaches the cause transparently (the user can see where it went).
- T6 A masjid, charity or real cause is named as the first partner or user.
- T7 Trust and safety are built in (verified causes, no exposure of beneficiaries' private data).
- T8 Preserves the beneficiary's dignity.
- T9 Can grow beyond the first community without being rebuilt.
- T10 Shows one real act of good done through it before submission. [idea: names who and when.]

### Productivity: "Does it help people get more of what matters done?"
- T1 Says what "matters" means for the user (deen or dunya goal), in their words.
- T2 Protects or creates time for it in a concrete way (minutes saved, a slot guarded).
- T3 The core action takes less than about 10 seconds a day.
- T4 It reduces decisions or friction; it does not add tracking chores.
- T5 It fits the Ramadan day (suhoor, fasting energy, iftar, taraweeh, last ten nights).
- T6 The user can see progress toward what matters, not only activity.
- T7 There are no guilt mechanics; missing a day is handled with mercy.
- T8 It works with what the user already uses (calendar, phone, masjid timetable).
- T9 It helps after Ramadan too, and says how.
- T10 Shows a real person getting more done with it. [idea: names who and when.]

### Physical Product: "Does the object do its job in real life?"
- T1 Names the object and its one job.
- T2 Used in a real place (home, masjid), named.
- T3 Works without a laptop next to it.
- T4 Shown working in the real place on video.
- T5 Usable by the target person with no instructions.
- T6 Survives normal use (power, handling, noise).
- T7 Uses parts that can be bought, with the cost stated.
- T8 Software, if any, is minimal and reliable.
- T9 Safe for the setting (electric, privacy, adab in the masjid).
- T10 Another unit could be made from the description.

### Moonshot: "Does one hard part really work, and is the idea worth chasing?"
- T1 Names the one hard part.
- T2 That hard part works live in the demo on real input.
- T3 Says why it is hard (why nobody has done it yet).
- T4 States the big vision in one sentence.
- T5 Says who benefits at full scale and how many people.
- T6 There is a credible next step after the hackathon.
- T7 The working part is a necessary step toward the vision, not a side demo.
- T8 Limits and failure cases are stated honestly.
- T9 The vision is halal and beneficial.
- T10 A judge can try the hard part with their own input.

## Gates (pass/fail, from the official rules)
- G1 A new idea, not an existing app, product or business of the builder (organisers check finalists).
- G2 Building started on or after Mon 7 Dec 2026; the commit history shows it.
- G3 A live public link judges can open (not localhost; a free host is fine).
- G4 A code link (a private repo is fine; App-builder projects connect GitHub). Physical Product: only if there is code.
- G5 Demo video of 4:00 or less.
- G6 Judges can get in: no sign-in, or a test account with sample data, with its email and password in the submission.
- G7 The tools used are listed (AI app builder, coding assistant, own code).
- G8 Quran track only: Quran content comes from the Quran Foundation APIs (Content API or MCP server), and Quran ID is used if people sign in.
- G9 The app and code stay frozen as they were at the deadline until winners are announced.
- G10 Submitted before **Sun 13 Dec 2026, 11:59 PM EST** (Mon 14 Dec, 10:29 AM IST).

In idea mode a gate is `pass` (already true), `planned` (the file names how and when) or `fail`.

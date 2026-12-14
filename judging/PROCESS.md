# How to pre-judge (any agent, any tool)

Input: one idea file `ideas/<slug>.md` (made from `idea-template.md`), mode `idea` or `build`.

1. **Freeze the input.** Do not edit the idea file during a run. Let `<run>` be `judgements/<slug>/<YYYY-MM-DD_HHMM>`.
2. **Two independent judges, in parallel.** Start the `bg-scorer` and `bg-reviewer` agents (`.claude/agents/`; in other tools, give a fresh agent the body of that file as its prompt). Give each one only:
   - the path of the idea file, the mode, and the repo root,
   - its output path: `<run>-scorer.json` or `<run>-reviewer.json`.
   Never give either one the other's answers, your opinion, or your hopes for the idea.
3. **Reconcile with code, not judgement:**
   `node bin/score.mjs <run>-scorer.json <run>-reviewer.json <run>-report.md`
   (A check is final yes only when both said yes; the totals and the 1-5 mapping are in `criteria.md`.)
4. **Report to Hammaad:** the table, any gate that failed or is planned, and the top 3 fixes that raise the most checks for the least work. Do not change any score.
5. **Re-judging** after the idea file is improved is a new run; old runs stay so progress is visible.

Rules: `criteria.md` is the only rubric. Never adjust a number by hand. If the two judges disagree on many checks (more than 8), the idea file is too vague: tighten the file, don't argue with the judges.

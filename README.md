# hifzloop

**hifzloop** (renamed from `buildgood`, 2026-12-14): home of **Hafiz**, a voice-only hifz partner (`ideas/hafiz.md`), and the two-judge pre-judge kit built for BuildGood.

Hammaad's workspace for the **Ramadan Global Buildathon 2026** (BuildGood by LaunchGood, 7-13 Dec 2026).
Niyyah: first to please ALLAH SWT alone, following Rasoolullah SAW; then to benefit the Ummah; winning is a by-product.

This folder holds the **pre-judge**: every idea gets scored against the official criteria before we build it, and the build gets scored again before we submit. The app itself will get its own repo once the idea is chosen.

| Path | What |
|:--|:--|
| `docs/rules.md` | Official rules, dates, submission checklist |
| `judging/criteria.md` | The rubric: 5 official questions × 10 yes/no checks = 0-10 each, plus gates |
| `judging/PROCESS.md` | How a run works (any agent, any tool) |
| `judging/idea-template.md` | Copy to `ideas/<slug>.md` for each idea |
| `.claude/agents/bg-scorer.md`, `bg-reviewer.md` | The two independent judges |
| `bin/score.mjs` | Deterministic reconcile: a check counts only if both judges said yes |
| `ideas/` | One file per idea |
| `judgements/<slug>/` | Every run: scorer JSON, reviewer JSON, report |
| `tasks/` | Delegated work briefs (gitignored) |

**Run:** open Claude Code in this folder and type `/judge ideas/<slug>.md` (or say "Hazel, pre-judge ideas/<slug>.md").

**Why it is deterministic:** the judges only answer yes/no questions, each backed by a quoted line; a missing line means no; totals and the 1-5 mapping are computed by code. Re-running on the same idea file gives the same score, apart from the rare check where a judge reads a line differently, and the both-must-agree rule removes that case.

#!/usr/bin/env node
// Reconcile scorer + reviewer JSON into one deterministic score (rules: judging/criteria.md).
// Usage: node bin/score.mjs <scorer.json> <reviewer.json> [report.md]
import { readFileSync, writeFileSync } from "node:fs";

const CRITERIA = { U: "Useful", W: "Works", C: "Clear", K: "Creative", T: "Track" };
const IDS = Object.keys(CRITERIA).flatMap((c) => Array.from({ length: 10 }, (_, i) => `${c}${i + 1}`));
const GATES = Array.from({ length: 10 }, (_, i) => `G${i + 1}`);
const GATE_RANK = { pass: 0, planned: 1, fail: 2 };

function load(path) {
  const j = JSON.parse(readFileSync(path, "utf8"));
  const bad = IDS.filter((id) => typeof j.checks?.[id]?.yes !== "boolean");
  const badGates = GATES.filter((g) => !(j.gates?.[g]?.status in GATE_RANK));
  if (bad.length || badGates.length) throw new Error(`${path}: invalid or missing ${[...bad, ...badGates].join(", ")}`);
  return j;
}

const [scorerPath, reviewerPath, outPath] = process.argv.slice(2);
if (!scorerPath || !reviewerPath) {
  console.error("Usage: node bin/score.mjs <scorer.json> <reviewer.json> [report.md]");
  process.exit(1);
}
const s = load(scorerPath);
const r = load(reviewerPath);
if (s.input !== r.input || s.track !== r.track || s.mode !== r.mode) {
  throw new Error("Scorer and reviewer judged different inputs, tracks or modes.");
}

const officialOf = (n) => Math.max(1, Math.ceil(n / 2));
const count = (j, c) => IDS.filter((id) => id[0] === c && j.checks[id].yes).length;
const final = (id) => s.checks[id].yes && r.checks[id].yes;

const rows = Object.entries(CRITERIA).map(([c, name]) => {
  const f = IDS.filter((id) => id[0] === c && final(id)).length;
  return { c, name, scorer: count(s, c), reviewer: count(r, c), final: f, official: officialOf(f) };
});
const total = rows.reduce((a, x) => a + x.final, 0);
const disagreements = IDS.filter((id) => s.checks[id].yes !== r.checks[id].yes);
const gates = GATES.map((g) => {
  const worst = GATE_RANK[s.gates[g].status] >= GATE_RANK[r.gates[g].status] ? s.gates[g] : r.gates[g];
  return { g, status: worst.status, evidence: worst.evidence };
});
const failedGates = gates.filter((x) => x.status === "fail");
const missed = IDS.filter((id) => !final(id));

const lines = [
  `# Pre-judge: ${s.input}`,
  ``,
  `Track **${s.track}** · mode **${s.mode}** · total **${total}/50** · agreement ${50 - disagreements.length}/50` +
    (failedGates.length ? ` · **GATE FAIL: ${failedGates.map((x) => x.g).join(", ")}**` : ""),
  ``,
  `| Criterion | Scorer | Reviewer | Final (0-10) | Official (1-5) |`,
  `|:--|--:|--:|--:|--:|`,
  ...rows.map((x) => `| ${x.name} | ${x.scorer} | ${x.reviewer} | **${x.final}** | ${x.official} |`),
  ``,
  `## Gates`,
  ...gates.map((x) => `- ${x.g} **${x.status}**: ${x.evidence}`),
  ``,
  `## Disagreements (final = no)`,
  ...(disagreements.length
    ? disagreements.map((id) => `- ${id}: scorer ${s.checks[id].yes ? "yes" : "no"} ("${s.checks[id].evidence}") · reviewer ${r.checks[id].yes ? "yes" : "no"} ("${r.checks[id].evidence}")`)
    : ["- none"]),
  ``,
  `## Checks not earned (${missed.length})`,
  missed.join(", ") || "none",
  ``,
  `## Fixes`,
  // One fix per check id (reviewer's wording wins: it is the stricter judge).
  ...[...new Map([...(s.fixes || []), ...(r.fixes || [])].map((f) => [f.split(":")[0].trim(), f])).values()].map((f) => `- ${f}`),
  ``,
  `## Risks (reviewer)`,
  ...(r.risks?.length ? r.risks.map((x) => `- ${x}`) : ["- none"]),
  ``,
];
const report = lines.join("\n");
if (outPath) writeFileSync(outPath, report);
console.log(report);

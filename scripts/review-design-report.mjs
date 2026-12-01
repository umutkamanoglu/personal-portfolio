/* global process, console */
import fs from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const requiredChecks = [
  "collide", "off-viewport", "spill", "cut-text", "overlap-text",
  "button-styles", "fold-action", "a11y-name", "focus-visible",
  "focus-ring", "focus-hidden", "heading-order", "menu-toggle",
  "hidden-content", "gl-fallback", "reduced-motion", "loop-pause",
  "nav-current", "contrast", "text-contrast", "scroll-reveal",
];

/** A separate project review. Never changes the upstream gate or its verdict. */
export function reviewReports(gate, browser, decisions) {
  if (!Array.isArray(gate.open) || !Array.isArray(browser.widths))
    throw new Error("Missing gate findings or browser widths");
  const accepted = new Set(decisions.findings
    .filter(f => f.status === "design-exception")
    .map(f => JSON.stringify([f.check, f.target])));
  const unknown = gate.open.filter(f =>
    !accepted.has(JSON.stringify([f.check, f.where])));
  const failedChecks = requiredChecks.filter(c => browser.checks?.[c] !== "PASS");
  const errors = browser.widths.flatMap(w => w.errors ?? []);
  const widths = browser.widths.map(w => w.width);
  if (!widths.includes(1440) || !widths.includes(390))
    errors.push("Both desktop 1440 and phone 390 must be checked");
  return {
    pass: !unknown.length && !failedChecks.length && !errors.length,
    exceptions: gate.open.length - unknown.length,
    unknown, failedChecks, errors,
  };
}

if (resolve(process.argv[1] ?? "") === fileURLToPath(import.meta.url)) {
  try {
    const read = path => JSON.parse(fs.readFileSync(path, "utf8"));
    const gate = read(process.argv[2] ?? ".taste-skill/gate.json");
    const browser = read(process.argv[3] ?? ".taste-skill/reviewed-full/report.json");
    const result = reviewReports(gate, browser, read("quality/design-review.json"));
    console.log(`UPSTREAM GATE: ${gate.status.toUpperCase()} — ${gate.open.length} open findings (unchanged)`);
    console.log(`PROJECT REVIEW: ${result.pass ? "PASS" : "FAIL"} — ${result.exceptions} reviewed design exceptions, ${result.unknown.length} unreviewed findings`);
    if (!result.pass) console.error(JSON.stringify(result, null, 2));
    process.exitCode = result.pass ? 0 : 1;
  } catch (error) {
    console.error(`PROJECT REVIEW: FAIL — ${error.message}`);
    process.exitCode = 1;
  }
}

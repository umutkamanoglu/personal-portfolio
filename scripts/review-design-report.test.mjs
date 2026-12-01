import test from "node:test";
import assert from "node:assert/strict";
import { requiredChecks, reviewReports } from "./review-design-report.mjs";

function fixture() {
  return {
    gate: { open: [{ check: "section-height", where: "section#about" }] },
    browser: {
      checks: Object.fromEntries(requiredChecks.map(c => [c, "PASS"])),
      widths: [{ width: 1440, errors: [] }, { width: 390, errors: [] }],
    },
    decisions: { findings: [{ check: "section-height", target: "section#about", status: "design-exception" }] },
  };
}

test("an exact reviewed exception does not waive the same rule elsewhere", () => {
  const { gate, browser, decisions } = fixture();
  assert.equal(reviewReports(gate, browser, decisions).pass, true);
  gate.open.push({ check: "section-height", where: "section#new-content" });
  assert.equal(reviewReports(gate, browser, decisions).pass, false);
});

test("a fixed finding is not an exception if it regresses", () => {
  const { gate, browser, decisions } = fixture();
  decisions.findings[0].status = "fixed";
  assert.equal(reviewReports(gate, browser, decisions).unknown.length, 1);
});

test("missing, failed or errored behavior checks block project acceptance", () => {
  for (const state of ["FAIL", "not checked", undefined]) {
    const { gate, browser, decisions } = fixture();
    browser.checks.collide = state;
    assert.equal(reviewReports(gate, browser, decisions).pass, false);
  }
  const { gate, browser, decisions } = fixture();
  browser.widths[0].errors.push("page crashed");
  assert.equal(reviewReports(gate, browser, decisions).pass, false);
});

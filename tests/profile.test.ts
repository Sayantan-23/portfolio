import test from "node:test";
import assert from "node:assert/strict";
import { yearsSince } from "../lib/profile";

test("years of experience count whole years from the start month", () => {
  assert.equal(yearsSince("2024-01", new Date(2026, 11, 20)), "2+ years");
  assert.equal(yearsSince("2024-01", new Date(2027, 0, 1)), "3+ years");
  assert.equal(yearsSince("2024-01", new Date(2025, 0, 5)), "1+ year");
  assert.equal(yearsSince("2024-01", new Date(2024, 5, 1)), "Under a year");
});

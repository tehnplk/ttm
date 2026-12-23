// Run: npx tsx src/lib/thai-time.check.ts
import assert from "node:assert/strict";
import { isSlotPast } from "./thai-time";

const day = "2026-12-23";
const at = (time: string, date = day) => new Date(`${date}T${time}+07:00`);

// [slot start, last bookable minute, first closed minute]
const rounds = [
  ["08:30", "09:30", "09:31"],
  ["10:30", "11:30", "11:31"],
  ["13:00", "14:00", "14:01"],
  ["15:00", "16:00", "16:01"],
  ["17:00", "18:00", "18:01"],
  ["18:30", "19:30", "19:31"],
];

for (const [start, last, closed] of rounds) {
  assert.equal(isSlotPast(day, start, at(`${last}:59`)), false, `${start} is open through ${last}`);
  assert.equal(isSlotPast(day, start, at(`${closed}:00`)), true, `${start} is closed at ${closed}`);
}

assert.equal(isSlotPast(day, "18:30", at("06:00:00", "2026-12-24")), true, "yesterday is closed");
assert.equal(isSlotPast(day, "08:30", at("23:59:00", "2026-12-22")), false, "tomorrow is open");

console.log("thai-time checks passed");

import fs from "node:fs";
import zlib from "node:zlib";

const file = "public/data/matches.json.gz";
const payload = JSON.parse(zlib.gunzipSync(fs.readFileSync(file, "utf8")));
const { fields, rows } = payload;
const index = Object.fromEntries(fields.map((field, i) => [field, i]));
const count = (status) => rows.filter((row) => row[index.attendance_status] === status).length;
const venues = new Set(rows.map((row) => row[index.venue]));
const ids = rows.map((row) => row[index.id]);

const checks = [
  [rows.length === 684, `Expected 684 matches; found ${rows.length}`],
  [new Set(ids).size === rows.length, "Match IDs must be unique"],
  [venues.size === 21, `Expected 21 canonical venues; found ${venues.size}`],
  [count("recorded") === 677, "Expected 677 positive recorded crowds"],
  [count("zero_closed_doors_covid") === 2, "Expected 2 closed-door zero crowds"],
  [count("not_announced_abandoned_no_play") === 5, "Expected 5 abandoned matches without announced crowds"],
  [!rows.some((row) => [row[index.home_team], row[index.away_team]].includes("Perth Scorchers*")), "Asterisked Perth Scorchers alias should be canonicalised"],
];

for (const [ok, message] of checks) {
  if (!ok) throw new Error(message);
}
console.log(`Dataset valid: ${rows.length} matches, ${venues.size} venues; attendance statuses 677 / 2 / 5.`);

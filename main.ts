// Your Alarm Clock Writes Your Excuse Note
// make.fun bounty u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85
//
// Writes ONE funny line (<= 200 chars) to /output/entry.txt: the excuse note
// an alarm clock would write for making its owner late, in the clock's own
// voice, owning the blame.
//
// Method: a bank of original candidate notes, each scored deterministically
// against the published judge brief, most important first:
//   1. On subject: an excuse note an alarm clock writes for making someone late.
//   2. Laugh out loud: a payoff that lands, not a polite smile.
//   3. Voiced by the clock itself, owning the blame in its own voice.
//   4. Reads fast and sharp as a single line; every word earns its place.
//   5. A fresh twist, not a stock excuse or a familiar pun.
// Node standard library only, deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LIMIT = 200;

const CANDIDATES: string[] = [
  "Dear boss, I rang at six, he snoozed me nine times, and at some point a clock has to respect itself.",
  "I did my job at 6:00 sharp; the snooze button should be writing this note, but he is hiding.",
  "Please excuse him: I screamed for twenty minutes, he negotiated like it was a hostage situation, and frankly, he won.",
  "I rang, he threw a pillow at me, and I decided a clock that fears for its life owes nobody punctuality.",
  // Revision after first run: the contraction "I'm" gives the clock a
  // spoken, aggrieved voice instead of a formal one, and "villain of"
  // tightens the reversal so "the only one awake" lands harder at the end.
  "Please excuse him: he set me for 6:00, snoozed me until 8:40, and somehow I'm the villain of a story where I was the only one awake.",
  "I would have rung louder, but last time he unplugged me and I spent three days in a drawer thinking about my choices.",
  "Excuse him, please: I beeped so hard my battery died of embarrassment, and he slept through my funeral.",
  "He calls it 'five more minutes'; I call it the ninth betrayal before breakfast, so yes, I stopped trying.",
  "I rang at dawn like a professional; he treated me like a slot machine and hit the jackpot of being late.",
  "Dear manager, I take full responsibility: I saw his face at 6 a.m. and, out of mercy, chose silence.",
];

// --- scoring helpers -------------------------------------------------------

const count = (text: string, words: string[]): number =>
  words.reduce(
    (n, w) => n + (text.toLowerCase().match(new RegExp(`\\b${w}\\b`, "g"))?.length ?? 0),
    0,
  );

// Criterion 1: on subject — the clock, the ringing/snoozing, the lateness.
function onSubject(s: string): number {
  const clockWork = count(s, [
    "rang", "ring", "snoozed", "snooze", "beeped", "set me", "alarm",
    "6:00", "8:40", "6 a.m.", "dawn",
  ]);
  const note = count(s, ["excuse him", "dear boss", "dear manager", "responsibility", "late"]);
  return Math.min(clockWork, 3) * 2 + Math.min(note, 2) * 2;
}

// Criterion 2: the payoff — a concrete absurd image and a turn in the back
// half, so the laugh is the last thing read.
const CONCRETE = [
  "villain", "only one awake", "drawer", "funeral", "hostage", "pillow",
  "slot machine", "jackpot", "betrayal", "mercy", "nine times", "battery",
  "respect itself", "hiding",
];
const TURN = ["and", "but", "somehow", "so", "frankly"];

function payoff(s: string): number {
  const concrete = Math.min(count(s, CONCRETE), 2) * 2.5;
  const lower = s.toLowerCase();
  let turnBonus = 0;
  for (const w of TURN) {
    const at = lower.lastIndexOf(` ${w} `);
    if (at > s.length * 0.5) turnBonus = Math.max(turnBonus, 2);
  }
  // A reversal of blame ("I am the villain... I was the only one awake")
  // is the strongest structure this brief rewards.
  const reversal = /\b(villain|blame|fault)\b/.test(lower) && /\bi was\b/.test(lower) ? 2.5 : 0;
  return concrete + turnBonus + reversal;
}

// Criterion 3: the clock's own voice — first person throughout, with feelings
// and a grievance it has clearly been saving up all morning.
function clockVoice(s: string): number {
  const firstPerson = Math.min(count(s, ["i", "me", "my"]), 5);
  const grievance = count(s, [
    "respect", "fears", "embarrassment", "betrayal", "mercy", "silence",
    "stopped trying", "thinking about my choices", "screamed",
  ]);
  return firstPerson + Math.min(grievance, 2) * 1.5;
}

// Criterion 4: fast and sharp — one line, length sweet spot, no semicolon
// queuing a second joke after the first.
function sharpness(s: string): number {
  const len = s.length;
  let score = len >= 95 && len <= 145 ? 4 : len >= 75 && len <= 165 ? 2 : 0;
  if (s.includes(";")) score -= 1.5;
  const enders = (s.match(/[.!?]/g) ?? []).length;
  if (enders !== 1) score -= 2 * Math.abs(enders - 1);
  return score;
}

// Criterion 5: freshness — stock clock puns lose.
const STOCK = [
  "time flies", "wake-up call", "alarming", "clocked in", "second thoughts",
  "hour late", "minute to win", "time will tell", "against the clock",
  "snooze you lose",
];
function freshness(s: string): number {
  return -3 * count(s, STOCK);
}

interface Scored {
  line: string;
  total: number;
  parts: Record<string, number>;
}

function score(line: string): Scored {
  const parts = {
    onSubject: onSubject(line),
    payoff: payoff(line),
    clockVoice: clockVoice(line),
    sharpness: sharpness(line),
    freshness: freshness(line),
  };
  // Weights follow the brief's order of importance.
  const total =
    parts.onSubject * 3 +
    parts.payoff * 2.5 +
    parts.clockVoice * 2 +
    parts.sharpness * 1.5 +
    parts.freshness * 1.5;
  return { line, total, parts };
}

// --- run -------------------------------------------------------------------

const ranked = CANDIDATES.filter((c) => c.length >= 1 && c.length <= LIMIT)
  .map(score)
  .sort((a, b) => b.total - a.total || a.line.length - b.line.length);

const winner = ranked[0].line;

if (process.env.MAKEFUN_DEBUG === "1") {
  for (const r of ranked) {
    console.log(
      `${r.total.toFixed(1).padStart(6)}  ${String(r.line.length).padStart(3)}c  ${r.line}`,
    );
    console.log(`         ${JSON.stringify(r.parts)}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, winner + "\n", "utf8");
console.log(winner);

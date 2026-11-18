import assert from "node:assert/strict";
import { test } from "node:test";
import type { Atlas, WordRef } from "../atlas/types";
import { additionalStudyPlan, buildSession, nextNew, todayPlan } from "./session";
import { dayKey, defaultSettings, emptyProgress } from "./store";
import type { CardState } from "./srs";

const ref = (id: string, order: number, cefr: number): WordRef => ({ id, word: id, zh: id, ipa: "", cefr, topic: 0, media: 0, order });
const words = [ref("g7", 0, 0), ref("g7b", 190, 1), ref("g8", 488, 2), ref("g9", 1178, 3), ref("primary", 1457, 0)];
const atlas = { words } as Atlas;

test("starts new words from the selected textbook stage", () => {
  const settings = { ...defaultSettings, startMode: "textbook" as const, startStage: 2 };
  assert.deepEqual(nextNew(atlas, emptyProgress("x"), settings, 2), ["g8"]);
});

test("keeps the primary supplement separate from junior stages", () => {
  const settings = { ...defaultSettings, startMode: "textbook" as const, startStage: 5 };
  assert.deepEqual(nextNew(atlas, emptyProgress("x"), settings, 2), ["primary"]);
});

test("keeps CEFR starts available as the graded alternative", () => {
  const settings = { ...defaultSettings, startMode: "cefr" as const, startLevel: 2 };
  assert.deepEqual(nextNew(atlas, emptyProgress("x"), settings, 2), ["g8", "g9"]);
});


const card: CardState = { due: Date.now() + 86400000, s: 3, d: 5, el: 0, sd: 1, ls: 0, reps: 2, lapses: 0, st: 2, seen: 1 };
const fullAtlas = { words, byId: new Map(words.map((w) => [w.id, w])) } as Atlas;

test("extra study starts fresh words after the daily quota without changing progress", () => {
  const settings = { ...defaultSettings, dailyNew: 5, startMode: "textbook" as const, startStage: 0 };
  const progress = emptyProgress("x");
  progress.cards.g7 = card;
  progress.days[dayKey()] = { n: 5, r: 5, c: 5, t: 60 };
  const before = structuredClone({ progress, settings });
  assert.deepEqual(todayPlan(fullAtlas, progress, settings).fresh, []);
  const extra = additionalStudyPlan(fullAtlas, progress, settings);
  assert.deepEqual(extra, { ids: ["g7b"], startStage: 1 });
  const session = buildSession(fullAtlas, progress, settings, { ids: extra.ids });
  assert.deepEqual(session.newIds, ["g7b"]);
  assert.equal(session.steps.length, 2);
  assert.deepEqual({ progress, settings }, before);
});

test("extra study stays in the current stage while unseen words remain", () => {
  const settings = { ...defaultSettings, startStage: 0 };
  assert.deepEqual(additionalStudyPlan(fullAtlas, emptyProgress("x"), settings), { ids: ["g7"], startStage: 0 });
});

test("extra study handles exhausted stages and an exhausted word list", () => {
  const progress = emptyProgress("x");
  progress.cards = Object.fromEntries(words.map((w) => [w.id, card]));
  assert.deepEqual(additionalStudyPlan(fullAtlas, progress, defaultSettings).ids, []);
  delete progress.cards.primary;
  assert.deepEqual(additionalStudyPlan(fullAtlas, progress, defaultSettings), { ids: ["primary"], startStage: 5 });
});

test("extra study preserves CEFR mode and can start after more than 100 words today", () => {
  const settings = { ...defaultSettings, startMode: "cefr" as const, startLevel: 2 };
  const progress = emptyProgress("x");
  progress.days[dayKey()] = { n: 100, r: 100, c: 100, t: 100 };
  assert.deepEqual(additionalStudyPlan(fullAtlas, progress, settings, 2).ids, ["g8", "g9"]);
});

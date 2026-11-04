import assert from "node:assert/strict";
import { test } from "node:test";
import type { Atlas, WordRef } from "../atlas/types";
import { nextNew } from "./session";
import { defaultSettings, emptyProgress } from "./store";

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


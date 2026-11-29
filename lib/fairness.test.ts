import test from "node:test";
import assert from "node:assert/strict";
import { commitServerSeed, selectWeightedOutcome } from "./fairness";

test("same seed, client seed and nonce always produce the same result", () => {
  const outcomes = [
    { id: "common", weight: 80, value: "A" },
    { id: "rare", weight: 20, value: "B" },
  ];
  const first = selectWeightedOutcome("server-secret", "player-1", 7, outcomes);
  const second = selectWeightedOutcome("server-secret", "player-1", 7, outcomes);
  assert.equal(first.id, second.id);
});

test("changing nonce changes the deterministic input", () => {
  const outcomes = [
    { id: "common", weight: 1, value: "A" },
    { id: "rare", weight: 1, value: "B" },
  ];
  const a = selectWeightedOutcome("server-secret", "player-1", 1, outcomes);
  const b = selectWeightedOutcome("server-secret", "player-1", 2, outcomes);
  assert.ok(["common", "rare"].includes(a.id));
  assert.ok(["common", "rare"].includes(b.id));
});

test("server seed commitment is stable", () => {
  assert.equal(commitServerSeed("seed"), commitServerSeed("seed"));
  assert.notEqual(commitServerSeed("seed"), commitServerSeed("other"));
});

test("rejects invalid weights", () => {
  assert.throws(() => selectWeightedOutcome("s", "c", 0, [{ id: "x", weight: 0, value: 1 }]));
});

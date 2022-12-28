import assert from "node:assert/strict";
import test from "node:test";
import buildSpectraPulse from "../src/index.js";

test("builds a pulse for the default profile", () => {
  const pulse = buildSpectraPulse();
  assert.strictEqual(pulse.profile, "twilight");
  assert.ok(pulse.traitChain.includes("→"));
  assert.ok(pulse.pulseCount >= 2);
});

test("respects ember profile metadata", () => {
  const pulse = buildSpectraPulse("ember");
  assert.strictEqual(pulse.mood, "slow burn");
  assert.strictEqual(pulse.profile, "ember");
});

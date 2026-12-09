/**
 * Standalone verification test for src/sim/tracks.js and src/sim/kinematics.js.
 * Run with: export PATH="/opt/homebrew/bin:$PATH" && node tests/sim-verify.mjs
 */

import assert from 'node:assert/strict';
import { TRACKS, sampleTrack } from '../src/sim/tracks.js';
import { TracklessTrainSim, compareSteeringModes } from '../src/sim/kinematics.js';

function assertFiniteDeep(obj, path = 'root') {
  if (typeof obj === 'number') {
    assert.ok(Number.isFinite(obj), `Non-finite number at ${path}: ${obj}`);
  } else if (Array.isArray(obj)) {
    for (let i = 0; i < obj.length; i++) {
      assertFiniteDeep(obj[i], `${path}[${i}]`);
    }
  } else if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      if (k === 'minLat' || k === 'maxLat') continue; // null before visited
      assertFiniteDeep(v, `${path}.${k}`);
    }
  }
}

console.log('=== Mali Trackless Train — Physics & Kinematics Verification ===\n');
assert.equal(TRACKS.length, 5, 'Expected exactly 5 tracks');

const summaryRows = [];
let sCurveComparison = null;

for (const track of TRACKS) {
  const sampled = sampleTrack(track.id, 400);
  assert.equal(sampled.samples.length, 400, `${track.id}: expected 400 samples`);
  assert.ok(sampled.totalLengthM > 80, `${track.id}: expected totalLengthM > 80`);
  assertFiniteDeep(sampled.samples, `${track.id}.samples`);
  assertFiniteDeep(sampled.bounds, `${track.id}.bounds`);

  const cmp = compareSteeringModes(track.id, 3, 15);
  if (track.id === 's-curve') {
    sCurveComparison = cmp;
  }

  for (const mode of ['4ws-sync', '2ws-standard']) {
    const sim = new TracklessTrainSim({
      trackId: track.id,
      steeringMode: mode,
      coachCount: 3,
      targetSpeedKmh: 15,
      powertrain: track.id === 'bamako-corridor' ? 'electric' : 'electric'
    });

    const dt = 0.04;
    const maxSteps = Math.ceil((sampled.totalLengthM / (15 / 3.6) + 8) / dt);
    let peakPowerKw = -Infinity;
    let minPowerKw = Infinity;
    let peakBumpJolt = 0;

    for (let stepIdx = 0; stepIdx < maxSteps && !sim.finished; stepIdx++) {
      sim.step(dt);
      const stepTel = sim.getTelemetry();
      if (stepTel.powerKw > peakPowerKw) peakPowerKw = stepTel.powerKw;
      if (stepTel.powerKw < minPowerKw) minPowerKw = stepTel.powerKw;
      if (stepTel.speedBumpJolt > peakBumpJolt) peakBumpJolt = stepTel.speedBumpJolt;
    }

    assert.ok(sim.finished, `${track.id} (${mode}) did not finish track rollout`);
    const state = sim.getState();
    const tel = sim.getTelemetry();

    assertFiniteDeep(tel, `${track.id}.${mode}.telemetry`);
    assertFiniteDeep(state.tractor, `${track.id}.${mode}.tractor`);
    assertFiniteDeep(state.coaches, `${track.id}.${mode}.coaches`);
    assert.equal(state.coaches.length, 3, 'Expected 3 coaches');

    summaryRows.push({
      track: track.id,
      mode,
      maxOffTrackM: tel.maxOffTrackM.toFixed(3),
      sweptWidthM: tel.sweptPathWidthM.toFixed(3),
      roadWidthM: tel.roadWidthM.toFixed(2),
      curbStrike: tel.curbCollision ? 'YES' : 'NO',
      maxHitchDeg: tel.maxHitchAngleDeg.toFixed(1),
      peakPowerKw: peakPowerKw.toFixed(1),
      minPowerKw: minPowerKw.toFixed(1),
      motorTempC: tel.motorTempC.toFixed(1)
    });
  }
}

console.table(summaryRows);

assert.ok(sCurveComparison, 'Missing s-curve comparison result');
console.log('\nS-Curve A/B Summary (3 coaches):', JSON.stringify(sCurveComparison, null, 2));

assert.ok(
  sCurveComparison.fourWs.maxOffTrackM < 0.35,
  `Expected 4ws-sync maxOffTrackM < 0.35 m on s-curve, got ${sCurveComparison.fourWs.maxOffTrackM} m`
);
assert.ok(
  sCurveComparison.fourWs.maxOffTrackM < 0.5 * sCurveComparison.twoWs.maxOffTrackM,
  `Expected 4ws-sync off-tracking (${sCurveComparison.fourWs.maxOffTrackM} m) < 50% of 2ws-standard (${sCurveComparison.twoWs.maxOffTrackM} m)`
);
assert.equal(
  sCurveComparison.fourWs.curbCollision,
  false,
  'Expected 4ws-sync to clear s-curve curbs with zero collision'
);
assert.equal(
  sCurveComparison.twoWs.curbCollision,
  true,
  'Expected 2ws-standard to clip inner curb on narrow s-curve'
);

// Also verify 1..4 coach configurations and diesel powertrain produce finite telemetry
for (const coachCount of [1, 2, 4]) {
  const sim = new TracklessTrainSim({
    trackId: 'bamako-corridor',
    steeringMode: '4ws-sync',
    coachCount,
    targetSpeedKmh: 20,
    powertrain: 'diesel'
  });
  for (let i = 0; i < 150; i++) sim.step(0.05);
  assertFiniteDeep(sim.getTelemetry(), `bamako-diesel-${coachCount}`);
}

console.log('\nALL PHYSICS & KINEMATICS ASSERTIONS PASSED.');

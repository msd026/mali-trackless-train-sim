/**
 * Standalone verification test for src/sim/tracks.js and src/sim/kinematics.js.
 * Covers both 'mali-full' (1:1) and 'us-mini' (1:2.5) scale profiles.
 * Run with: export PATH="/opt/homebrew/bin:$PATH" && node tests/sim-verify.mjs
 */

import assert from 'node:assert/strict';
import { TRACKS, getTracksForProfile, sampleTrack } from '../src/sim/tracks.js';
import { TracklessTrainSim, VEHICLE_PROFILES, compareSteeringModes } from '../src/sim/kinematics.js';

function assertFiniteDeep(obj, path = 'root') {
  if (typeof obj === 'number') {
    assert.ok(Number.isFinite(obj), `Non-finite number at ${path}: ${obj}`);
  } else if (Array.isArray(obj)) {
    for (let i = 0; i < obj.length; i++) {
      assertFiniteDeep(obj[i], `${path}[${i}]`);
    }
  } else if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      if (k === 'minLat' || k === 'maxLat') continue;
      assertFiniteDeep(v, `${path}.${k}`);
    }
  }
}

console.log('=== Mali & US Mini Trackless Train — Physics & Kinematics Verification ===\n');

const maliTracks = getTracksForProfile('mali-full');
const usTracks = getTracksForProfile('us-mini');
assert.equal(maliTracks.length, 5, 'Expected 5 mali-full tracks');
assert.equal(usTracks.length, 2, 'Expected 2 us-mini tracks');
assert.equal(TRACKS.length, 7, 'Expected 7 total tracks');
assert.ok(VEHICLE_PROFILES['mali-full'] && VEHICLE_PROFILES['us-mini'], 'Expected both VEHICLE_PROFILES');

const maliRows = [];
let sCurveComparison = null;

for (const track of maliTracks) {
  const sampled = sampleTrack(track.id, 400);
  assert.equal(sampled.samples.length, 400, `${track.id}: expected 400 samples`);
  assert.ok(sampled.totalLengthM > 80, `${track.id}: expected totalLengthM > 80`);
  assertFiniteDeep(sampled.samples, `${track.id}.samples`);
  assertFiniteDeep(sampled.bounds, `${track.id}.bounds`);

  const cmp = compareSteeringModes(track.id, 3, 15, 'mali-full');
  if (track.id === 's-curve') {
    sCurveComparison = cmp;
  }

  for (const mode of ['4ws-sync', '2ws-standard']) {
    const sim = new TracklessTrainSim({
      scaleProfile: 'mali-full',
      trackId: track.id,
      steeringMode: mode,
      coachCount: 3,
      targetSpeedKmh: 15,
      powertrain: 'electric'
    });

    const dt = 0.04;
    const maxSteps = Math.ceil((sampled.totalLengthM / (15 / 3.6) + 8) / dt);
    let peakPowerKw = -Infinity;
    let minPowerKw = Infinity;

    for (let stepIdx = 0; stepIdx < maxSteps && !sim.finished; stepIdx++) {
      sim.step(dt);
      const stepTel = sim.getTelemetry();
      if (stepTel.powerKw > peakPowerKw) peakPowerKw = stepTel.powerKw;
      if (stepTel.powerKw < minPowerKw) minPowerKw = stepTel.powerKw;
    }

    assert.ok(sim.finished, `${track.id} (${mode}) did not finish track rollout`);
    const state = sim.getState();
    const tel = sim.getTelemetry();

    assertFiniteDeep(tel, `${track.id}.${mode}.telemetry`);
    assertFiniteDeep(state.tractor, `${track.id}.${mode}.tractor`);
    assertFiniteDeep(state.coaches, `${track.id}.${mode}.coaches`);
    assert.equal(state.coaches.length, 3, 'Expected 3 coaches');

    maliRows.push({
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

console.log('--- Mali Full-Size (1:1, 3 coaches, 15 km/h) ---');
console.table(maliRows);

assert.ok(sCurveComparison, 'Missing s-curve comparison result');
assert.ok(
  sCurveComparison.fourWs.maxOffTrackM < 0.35,
  `Expected 4ws-sync maxOffTrackM < 0.35 m on s-curve, got ${sCurveComparison.fourWs.maxOffTrackM} m`
);
assert.ok(
  sCurveComparison.fourWs.maxOffTrackM < 0.5 * sCurveComparison.twoWs.maxOffTrackM,
  `Expected 4ws-sync off-tracking (${sCurveComparison.fourWs.maxOffTrackM} m) < 50% of 2ws-standard (${sCurveComparison.twoWs.maxOffTrackM} m)`
);
assert.equal(sCurveComparison.fourWs.curbCollision, false, 'Expected 4ws-sync to clear s-curve curbs');
assert.equal(sCurveComparison.twoWs.curbCollision, true, 'Expected 2ws-standard to clip s-curve curb');

// US Mini (1:2.5) Verification
const usRows = [];
for (const track of usTracks) {
  const sampled = sampleTrack(track.id, 400);
  assert.equal(sampled.samples.length, 400, `${track.id}: expected 400 samples`);
  assertFiniteDeep(sampled.samples, `${track.id}.samples`);
  assertFiniteDeep(sampled.bounds, `${track.id}.bounds`);

  const coachCounts = track.id === 'us-driveway-scurve' ? [2, 3] : [2];
  for (const coaches of coachCounts) {
    const cmp = compareSteeringModes(track.id, coaches, track.recommendedSpeedKmh, 'us-mini');
    for (const mode of ['4ws-sync', '2ws-standard']) {
      const sim = new TracklessTrainSim({
        scaleProfile: 'us-mini',
        trackId: track.id,
        steeringMode: mode,
        coachCount: coaches,
        targetSpeedKmh: track.recommendedSpeedKmh,
        powertrain: 'electric'
      });

      const dt = 0.04;
      const maxSteps = Math.ceil((sampled.totalLengthM / (track.recommendedSpeedKmh / 3.6) + 8) / dt);
      let peakPowerKw = -Infinity;
      for (let stepIdx = 0; stepIdx < maxSteps && !sim.finished; stepIdx++) {
        sim.step(dt);
        const stepTel = sim.getTelemetry();
        if (stepTel.powerKw > peakPowerKw) peakPowerKw = stepTel.powerKw;
      }

      assert.ok(sim.finished, `${track.id} (${mode}, ${coaches}c) did not finish track rollout`);
      const state = sim.getState();
      const tel = sim.getTelemetry();

      assertFiniteDeep(tel, `${track.id}.${mode}.${coaches}c.telemetry`);
      assertFiniteDeep(state.tractor, `${track.id}.${mode}.${coaches}c.tractor`);
      assertFiniteDeep(state.coaches, `${track.id}.${mode}.${coaches}c.coaches`);
      assert.equal(state.coaches.length, coaches, `Expected ${coaches} coaches`);

      usRows.push({
        track: track.id,
        coaches,
        mode,
        maxOffTrackM: tel.maxOffTrackM.toFixed(3),
        sweptWidthM: tel.sweptPathWidthM.toFixed(3),
        roadWidthM: tel.roadWidthM.toFixed(2),
        curbStrike: tel.curbCollision ? 'YES' : 'NO',
        maxHitchDeg: tel.maxHitchAngleDeg.toFixed(1),
        peakPowerKw: peakPowerKw.toFixed(2),
        motorTempC: tel.motorTempC.toFixed(1)
      });
    }

    if (track.id === 'us-driveway-scurve') {
      assert.ok(
        cmp.fourWs.maxOffTrackM < 0.16,
        `Expected us-driveway-scurve (${coaches}c) 4ws-sync maxOffTrackM < 0.16 m, got ${cmp.fourWs.maxOffTrackM} m`
      );
      assert.ok(
        cmp.offTrackReductionPct > 75,
        `Expected us-driveway-scurve (${coaches}c) off-tracking reduction > 75%, got ${cmp.offTrackReductionPct}%`
      );
      assert.equal(
        cmp.fourWs.curbCollision,
        false,
        `Expected us-driveway-scurve (${coaches}c) 4ws-sync to clear 2.3 m driveway`
      );
      if (coaches === 3) {
        assert.equal(
          cmp.twoWs.curbCollision,
          true,
          `Expected us-driveway-scurve (3c) 2ws-standard to strike 2.3 m driveway curb`
        );
      }
    }
  }
}

console.log('\n--- US Mini Prototype (1:2.5) ---');
console.table(usRows);

// Verify diesel (mali-full) and gas (us-mini) powertrains + coach counts 1..4
for (const coachCount of [1, 2, 4]) {
  const maliSim = new TracklessTrainSim({
    scaleProfile: 'mali-full',
    trackId: 'bamako-corridor',
    steeringMode: '4ws-sync',
    coachCount,
    targetSpeedKmh: 20,
    powertrain: 'diesel'
  });
  for (let i = 0; i < 150; i++) maliSim.step(0.05);
  assertFiniteDeep(maliSim.getTelemetry(), `bamako-diesel-${coachCount}`);

  const usSim = new TracklessTrainSim({
    scaleProfile: 'us-mini',
    trackId: 'us-parking-slalom',
    steeringMode: '4ws-sync',
    coachCount: Math.min(coachCount, 3),
    targetSpeedKmh: 12,
    powertrain: 'gas'
  });
  for (let i = 0; i < 120; i++) usSim.step(0.05);
  assertFiniteDeep(usSim.getTelemetry(), `us-gas-${coachCount}`);
}

console.log('\nALL MALI FULL-SIZE & US MINI PHYSICS ASSERTIONS PASSED.');

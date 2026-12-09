/**
 * Multi-body articulated trackless train kinematics & longitudinal/thermal dynamics.
 * Zero external dependencies — pure ES module.
 *
 * Vehicle geometry (meters):
 * - Tractor: wheelbase 3.2 m, length 4.6 m (front/rear overhangs 0.7 m), width 2.05 m, rear hitch overhang 1.1 m
 * - Coach:   wheelbase 3.2 m, length 5.2 m (front/rear overhangs 1.0 m), width 2.05 m, rear hitch overhang 1.1 m, front drawbar 1.2 m
 */

import { sampleTrack } from './tracks.js';

export const VEHICLE_DIMS = {
  tractor: {
    wheelbaseM: 3.2,
    lengthM: 4.6,
    widthM: 2.05,
    frontOverhangM: 0.7,
    rearOverhangM: 0.7,
    hitchOverhangM: 1.1,
    maxSteerRad: (38 * Math.PI) / 180
  },
  coach: {
    wheelbaseM: 3.2,
    lengthM: 5.2,
    widthM: 2.05,
    frontOverhangM: 1.0,
    rearOverhangM: 1.0,
    hitchOverhangM: 1.1,
    drawbarLengthM: 1.2,
    maxSteerRad: (42 * Math.PI) / 180
  }
};

const GRAVITY = 9.81;
const AIR_DENSITY_BAMAKO = 1.12; // kg/m^3 at ~42 C
const AMBIENT_TEMP_C = 42.0;

function wrapAngle(a) {
  let r = a;
  while (r > Math.PI) r -= 2 * Math.PI;
  while (r < -Math.PI) r += 2 * Math.PI;
  return r;
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function radToDeg(r) {
  return (r * 180) / Math.PI;
}

/**
 * Compute 4 world-space body corners [FL, FR, RR, RL] given rear-axle position & heading.
 */
function computeCorners(rearX, rearY, heading, dims) {
  const cosH = Math.cos(heading);
  const sinH = Math.sin(heading);
  const halfW = dims.widthM / 2;
  const frontX = dims.wheelbaseM + dims.frontOverhangM;
  const backX = -dims.rearOverhangM;

  const toWorld = (lx, ly) => ({
    x: rearX + lx * cosH - ly * sinH,
    y: rearY + lx * sinH + ly * cosH
  });

  return [
    toWorld(frontX, halfW),  // FL
    toWorld(frontX, -halfW), // FR
    toWorld(backX, -halfW),  // RR
    toWorld(backX, halfW)    // RL
  ];
}

/**
 * Compute 4 wheel positions and orientations [FL, FR, RL, RR].
 */
function computeWheels(rearX, rearY, heading, frontSteerRad, rearSteerRad, dims) {
  const cosH = Math.cos(heading);
  const sinH = Math.sin(heading);
  const trackHalf = (dims.widthM - 0.28) / 2;

  const makeWheel = (lx, ly, steerRad, isFront) => ({
    x: rearX + lx * cosH - ly * sinH,
    y: rearY + lx * sinH + ly * cosH,
    heading: heading + steerRad,
    steerRad,
    isFront
  });

  return [
    makeWheel(dims.wheelbaseM, trackHalf, frontSteerRad, true),
    makeWheel(dims.wheelbaseM, -trackHalf, frontSteerRad, true),
    makeWheel(0, trackHalf, rearSteerRad, false),
    makeWheel(0, -trackHalf, rearSteerRad, false)
  ];
}

/**
 * Find closest point on sampled track polyline within a local arc-length window
 * (or globally when windowStartIdx < 0).
 */
function projectToTrack(samples, px, py, hintIdx = -1, windowRadius = 35) {
  const n = samples.length;
  let start = 0;
  let end = n - 2;
  if (hintIdx >= 0) {
    start = Math.max(0, hintIdx - windowRadius);
    end = Math.min(n - 2, hintIdx + windowRadius);
  }

  let bestDistSq = Infinity;
  let bestIdx = start;
  let bestT = 0;
  let bestX = samples[start].x;
  let bestY = samples[start].y;

  for (let i = start; i <= end; i++) {
    const a = samples[i];
    const b = samples[i + 1];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const lenSq = dx * dx + dy * dy;
    let t = 0;
    if (lenSq > 1e-12) {
      t = clamp(((px - a.x) * dx + (py - a.y) * dy) / lenSq, 0, 1);
    }
    const cx = a.x + t * dx;
    const cy = a.y + t * dy;
    const distSq = (px - cx) * (px - cx) + (py - cy) * (py - cy);
    if (distSq < bestDistSq) {
      bestDistSq = distSq;
      bestIdx = i;
      bestT = t;
      bestX = cx;
      bestY = cy;
    }
  }

  const a = samples[bestIdx];
  const b = samples[bestIdx + 1];
  const s = a.s + bestT * (b.s - a.s);
  const heading = a.heading + bestT * wrapAngle(b.heading - a.heading);
  const nx = -Math.sin(heading);
  const ny = Math.cos(heading);
  const signedLateral = (px - bestX) * nx + (py - bestY) * ny;

  return {
    idx: bestIdx,
    s,
    heading,
    closestX: bestX,
    closestY: bestY,
    signedLateral,
    absLateral: Math.abs(signedLateral),
    curvature: a.curvature + bestT * (b.curvature - a.curvature),
    gradePct: a.gradePct + bestT * (b.gradePct - a.gradePct),
    surface: bestT < 0.5 ? a.surface : b.surface,
    isSpeedBump: a.isSpeedBump || b.isSpeedBump
  };
}

function interpolateSampleAtS(samples, sQuery) {
  const n = samples.length;
  if (sQuery <= samples[0].s) return samples[0];
  if (sQuery >= samples[n - 1].s) return samples[n - 1];

  let lo = 0;
  let hi = n - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (samples[mid].s <= sQuery) lo = mid;
    else hi = mid;
  }
  const a = samples[lo];
  const b = samples[hi];
  const span = b.s - a.s;
  const t = span > 1e-9 ? (sQuery - a.s) / span : 0;
  return {
    x: a.x + t * (b.x - a.x),
    y: a.y + t * (b.y - a.y),
    s: sQuery,
    heading: a.heading + t * wrapAngle(b.heading - a.heading),
    curvature: a.curvature + t * (b.curvature - a.curvature),
    gradePct: a.gradePct + t * (b.gradePct - a.gradePct),
    surface: t < 0.5 ? a.surface : b.surface,
    isSpeedBump: a.isSpeedBump || b.isSpeedBump
  };
}

export class TracklessTrainSim {
  constructor(config = {}) {
    this.config = {
      trackId: 's-curve',
      steeringMode: '4ws-sync', // '4ws-sync' | '2ws-standard'
      coachCount: 3,            // 1..4
      targetSpeedKmh: 15,       // 5..30
      powertrain: 'electric',   // 'electric' | 'diesel'
      surfaceOverride: 'auto',  // 'auto' | 'asphalt' | 'laterite'
      ...config
    };
    this.reset(this.config);
  }

  reset(newConfig = null) {
    if (newConfig) {
      this.config = { ...this.config, ...newConfig };
    }
    this.config.coachCount = clamp(Math.round(this.config.coachCount ?? 3), 1, 4);
    this.config.targetSpeedKmh = clamp(Number(this.config.targetSpeedKmh ?? 15), 2, 35);

    this.trackData = sampleTrack(this.config.trackId, 420);
    const samples = this.trackData.samples;
    const nCoaches = this.config.coachCount;

    // Place tractor far enough along the 38 m entry straight that all coaches start straight on track
    const dDraw = VEHICLE_DIMS.coach.drawbarLengthM;
    const lCoach = VEHICLE_DIMS.coach.wheelbaseM;
    const dHitchCoach = VEHICLE_DIMS.coach.hitchOverhangM;
    const dHitchTractor = VEHICLE_DIMS.tractor.hitchOverhangM;
    const startTractorS = Math.min(35.0, this.trackData.totalLengthM * 0.3);

    const p0 = interpolateSampleAtS(samples, startTractorS);
    this.tractor = {
      x: p0.x,
      y: p0.y,
      heading: p0.heading,
      frontSteerRad: 0,
      rearSteerRad: 0,
      hitchAngleDeg: 0,
      offTrackM: 0,
      trackIdx: Math.floor((startTractorS / this.trackData.totalLengthM) * (samples.length - 1))
    };

    this.coaches = [];
    let prevHitchX = p0.x - dHitchTractor * Math.cos(p0.heading);
    let prevHitchY = p0.y - dHitchTractor * Math.sin(p0.heading);
    let prevHeading = p0.heading;

    for (let i = 0; i < nCoaches; i++) {
      const thetaDraw = prevHeading;
      const fx = prevHitchX - dDraw * Math.cos(thetaDraw);
      const fy = prevHitchY - dDraw * Math.sin(thetaDraw);
      const rx = fx - lCoach * Math.cos(prevHeading);
      const ry = fy - lCoach * Math.sin(prevHeading);
      const proj = projectToTrack(samples, rx, ry, -1);

      this.coaches.push({
        index: i,
        x: rx,
        y: ry,
        heading: prevHeading,
        drawbarAngleRad: thetaDraw,
        frontSteerRad: 0,
        rearSteerRad: 0,
        hitchAngleDeg: 0,
        offTrackM: 0,
        trackIdx: proj.idx
      });

      prevHitchX = rx - dHitchCoach * Math.cos(prevHeading);
      prevHitchY = ry - dHitchCoach * Math.sin(prevHeading);
    }

    // Dynamic & telemetry state
    this.speedMs = this.config.targetSpeedKmh / 3.6;
    this.elapsedS = 0;
    this.distanceM = 0;
    this.startS = startTractorS;
    this.tractorS = startTractorS;
    this.finished = false;
    this.lapCount = 0;

    this.maxOffTrackM = 0;
    this.currentOffTrackM = 0;
    this.maxHitchAngleDeg = 0;
    this.curbCollision = false;
    this.curbStrikes = []; // { x, y, s, vehicleIndex }

    this.batterySocPct = 88.0; // % of 96 kWh LFP pack
    this.batteryCapacityKwh = 96.0;
    this.fuelRemainingL = 115.0; // L of 120 L diesel tank
    this.fuelTankL = 120.0;
    this.fuelLPer100Km = 18.5;
    this.motorTempC = 46.0; // warm operational start at 42 C Bamako ambient
    this.powerKw = 0;
    this.torqueNm = 0;
    this.gradePct = 0;
    this.activeSurface = p0.surface;
    this.speedBumpJolt = 0;

    // Trails & swept-envelope buffers along track samples
    this.trails = {
      tractor: [{ x: this.tractor.x, y: this.tractor.y }],
      coaches: this.coaches.map((c) => [{ x: c.x, y: c.y }])
    };
    this._lastTrailDist = 0;

    this.envelopeBuckets = samples.map((sp) => ({
      s: sp.s,
      x: sp.x,
      y: sp.y,
      heading: sp.heading,
      minLat: null,
      maxLat: null,
      curbStrike: false
    }));
    this._recordEnvelopeSnapshot();
  }

  updateConfig(partial = {}) {
    const prevTrack = this.config.trackId;
    const prevCoaches = this.config.coachCount;
    const prevMode = this.config.steeringMode;

    this.config = { ...this.config, ...partial };
    this.config.coachCount = clamp(Math.round(this.config.coachCount ?? 3), 1, 4);
    this.config.targetSpeedKmh = clamp(Number(this.config.targetSpeedKmh ?? 15), 2, 35);

    if (
      this.config.trackId !== prevTrack ||
      this.config.coachCount !== prevCoaches ||
      this.config.steeringMode !== prevMode
    ) {
      this.reset(this.config);
    }
  }

  _recordEnvelopeSnapshot() {
    const samples = this.trackData.samples;
    const halfRoad = this.trackData.roadWidthM / 2;

    const processCorners = (corners, hintIdx, vehicleIndex) => {
      for (let c = 0; c < corners.length; c++) {
        const pt = corners[c];
        const proj = projectToTrack(samples, pt.x, pt.y, hintIdx, 30);
        const b = this.envelopeBuckets[proj.idx];
        const lat = proj.signedLateral;
        if (b.minLat === null || lat < b.minLat) b.minLat = lat;
        if (b.maxLat === null || lat > b.maxLat) b.maxLat = lat;

        if (Math.abs(lat) > halfRoad) {
          this.curbCollision = true;
          b.curbStrike = true;
          if (
            this.curbStrikes.length === 0 ||
            Math.abs(this.curbStrikes[this.curbStrikes.length - 1].s - proj.s) > 1.2
          ) {
            if (this.curbStrikes.length < 120) {
              this.curbStrikes.push({ x: pt.x, y: pt.y, s: proj.s, vehicleIndex });
            }
          }
        }
      }
    };

    processCorners(
      computeCorners(this.tractor.x, this.tractor.y, this.tractor.heading, VEHICLE_DIMS.tractor),
      this.tractor.trackIdx,
      0
    );

    for (let i = 0; i < this.coaches.length; i++) {
      const coach = this.coaches[i];
      processCorners(
        computeCorners(coach.x, coach.y, coach.heading, VEHICLE_DIMS.coach),
        coach.trackIdx,
        i + 1
      );
    }
  }

  _subStep(dt) {
    const samples = this.trackData.samples;
    const totalLen = this.trackData.totalLengthM;

    // 1. Longitudinal speed control
    const targetMs = this.config.targetSpeedKmh / 3.6;
    const speedErr = targetMs - this.speedMs;
    const accel = clamp(speedErr * 2.5, -1.8, 1.4);
    this.speedMs = clamp(this.speedMs + accel * dt, 0.2, 11.0);

    // 2. Tractor steering controller (curvature feedforward + cross-track/heading feedback)
    const tProj = projectToTrack(samples, this.tractor.x, this.tractor.y, this.tractor.trackIdx, 40);
    this.tractor.trackIdx = tProj.idx;
    this.tractorS = tProj.s;

    const frontAxleS = Math.min(totalLen, tProj.s + VEHICLE_DIMS.tractor.wheelbaseM * 0.52);
    const laSample = interpolateSampleAtS(samples, frontAxleS);
    const deltaFF = Math.atan(VEHICLE_DIMS.tractor.wheelbaseM * laSample.curvature);

    const headingErr = wrapAngle(tProj.heading - this.tractor.heading);
    const crossTrackErr = -tProj.signedLateral; // positive if tractor is to right of track -> steer left (+)
    const stanleyTerm = Math.atan2(2.6 * crossTrackErr, Math.max(2.0, this.speedMs));
    const desiredSteer = clamp(
      deltaFF + 1.15 * headingErr + stanleyTerm,
      -VEHICLE_DIMS.tractor.maxSteerRad,
      VEHICLE_DIMS.tractor.maxSteerRad
    );

    const maxSteerRate = 2.6; // rad/s
    const steerDiff = clamp(desiredSteer - this.tractor.frontSteerRad, -maxSteerRate * dt, maxSteerRate * dt);
    this.tractor.frontSteerRad += steerDiff;

    // Tractor kinematic update (rear axle reference)
    const v = this.speedMs;
    const lt = VEHICLE_DIMS.tractor.wheelbaseM;
    const psi0 = this.tractor.heading;
    const omega0 = (v / lt) * Math.tan(this.tractor.frontSteerRad);

    this.tractor.x += v * Math.cos(psi0) * dt;
    this.tractor.y += v * Math.sin(psi0) * dt;
    this.tractor.heading = wrapAngle(psi0 + omega0 * dt);
    this.tractor.offTrackM = tProj.absLateral;

    // Tractor hitch velocity & position (at rear hitch overhang 1.1 m behind rear axle)
    const dHitchT = VEHICLE_DIMS.tractor.hitchOverhangM;
    const psi0New = this.tractor.heading;
    let prevHitchX = this.tractor.x - dHitchT * Math.cos(psi0New);
    let prevHitchY = this.tractor.y - dHitchT * Math.sin(psi0New);
    let prevHitchVx = v * Math.cos(psi0New) + dHitchT * omega0 * Math.sin(psi0New);
    let prevHitchVy = v * Math.sin(psi0New) - dHitchT * omega0 * Math.cos(psi0New);
    let prevBodyHeading = psi0New;

    // 3. Multi-coach articulated kinematic chain
    const lCoach = VEHICLE_DIMS.coach.wheelbaseM;
    const dDraw = VEHICLE_DIMS.coach.drawbarLengthM;
    const dHitchC = VEHICLE_DIMS.coach.hitchOverhangM;
    const is4WS = this.config.steeringMode === '4ws-sync';

    // Ackermann pantograph linkage constants for 4WS follow-the-leader geometry:
    // Chosen so every coach's front axle and rear hitch lie on the same turning radius
    // (x_ICR + d_hitch = L_c - x_ICR => x_ICR = (L_c - d_hitch) / 2 = 1.05 m),
    // preventing outward cumulative drift across coaches 1..4 on tight S-curves.
    const xIcr = (lCoach - dHitchC) * 0.5; // 1.05 m ahead of rear axle
    const frontArm = lCoach - xIcr;       // 2.15 m
    const gainFront4WS = frontArm / (frontArm + 0.5 * dDraw); // 2.15 / 2.75 = 0.7818
    const ratioRear4WS = xIcr / frontArm;                     // 1.05 / 2.15 = 0.4884

    let stepMaxOffTrack = 0;
    let stepBumpHit = tProj.isSpeedBump;

    for (let i = 0; i < this.coaches.length; i++) {
      const coach = this.coaches[i];
      const thetaDraw = coach.drawbarAngleRad;
      const psi = coach.heading;

      const uDrawX = Math.cos(thetaDraw);
      const uDrawY = Math.sin(thetaDraw);
      const nDrawX = -uDrawY;
      const nDrawY = uDrawX;

      const vHAlong = prevHitchVx * uDrawX + prevHitchVy * uDrawY;
      const vHPerp = prevHitchVx * nDrawX + prevHitchVy * nDrawY;

      let dThetaDraw = 0;
      let dPsi = 0;
      let vFrontX = 0;
      let vFrontY = 0;

      if (!is4WS) {
        // 2WS-Standard: turntable drawbar steers front axle directly; rear axle is fixed (0 steer)
        const alpha = wrapAngle(thetaDraw - psi);
        const vFront = vHAlong;
        dThetaDraw = vHPerp / dDraw;
        dPsi = (vFront / lCoach) * Math.sin(alpha);
        vFrontX = vFront * uDrawX;
        vFrontY = vFront * uDrawY;

        coach.frontSteerRad = clamp(alpha, -1.25, 1.25);
        coach.rearSteerRad = 0;
      } else {
        // 4WS-Sync: crossed pantograph linkage steers front toward drawbar and counter-steers rear
        const alpha = wrapAngle(thetaDraw - psi);
        const deltaF = clamp(
          gainFront4WS * alpha,
          -VEHICLE_DIMS.coach.maxSteerRad,
          VEHICLE_DIMS.coach.maxSteerRad
        );
        const deltaR = clamp(
          -ratioRear4WS * deltaF,
          -VEHICLE_DIMS.coach.maxSteerRad,
          VEHICLE_DIMS.coach.maxSteerRad
        );

        const frontAngle = psi + deltaF;
        const cosRel = Math.max(0.25, Math.cos(thetaDraw - frontAngle));
        const vFront = vHAlong / cosRel;
        vFrontX = vFront * Math.cos(frontAngle);
        vFrontY = vFront * Math.sin(frontAngle);

        const vFPerpDraw = vFrontX * nDrawX + vFrontY * nDrawY;
        dThetaDraw = (vHPerp - vFPerpDraw) / dDraw;

        const vBody = vFront * Math.cos(deltaF);
        dPsi = (vBody / lCoach) * (Math.tan(deltaF) - Math.tan(deltaR));

        coach.frontSteerRad = deltaF;
        coach.rearSteerRad = deltaR;
      }

      const thetaDrawNew = wrapAngle(thetaDraw + dThetaDraw * dt);
      const psiNew = wrapAngle(psi + dPsi * dt);

      // Exact rigid-link reconstruction from updated previous hitch point
      const frontX = prevHitchX - dDraw * Math.cos(thetaDrawNew);
      const frontY = prevHitchY - dDraw * Math.sin(thetaDrawNew);
      const rearX = frontX - lCoach * Math.cos(psiNew);
      const rearY = frontY - lCoach * Math.sin(psiNew);

      coach.drawbarAngleRad = thetaDrawNew;
      coach.heading = psiNew;
      coach.x = rearX;
      coach.y = rearY;

      // Hitch angle (drawbar relative to preceding vehicle body)
      const hitchDeg = radToDeg(wrapAngle(thetaDrawNew - prevBodyHeading));
      coach.hitchAngleDeg = hitchDeg;
      if (Math.abs(hitchDeg) > this.maxHitchAngleDeg) {
        this.maxHitchAngleDeg = Math.abs(hitchDeg);
      }

      // Compute coach off-tracking from rear axle, center, and front axle
      const cProjRear = projectToTrack(samples, rearX, rearY, coach.trackIdx, 40);
      const midX = (rearX + frontX) * 0.5;
      const midY = (rearY + frontY) * 0.5;
      const cProjMid = projectToTrack(samples, midX, midY, cProjRear.idx, 20);
      const cProjFront = projectToTrack(samples, frontX, frontY, cProjRear.idx, 20);

      coach.trackIdx = cProjRear.idx;
      coach.offTrackM = Math.max(cProjRear.absLateral, cProjMid.absLateral, cProjFront.absLateral);
      if (coach.offTrackM > stepMaxOffTrack) stepMaxOffTrack = coach.offTrackM;
      if (cProjRear.isSpeedBump || cProjFront.isSpeedBump) stepBumpHit = true;

      // Propagate rear hitch position and velocity to next coach
      const nPsiNewX = -Math.sin(psiNew);
      const nPsiNewY = Math.cos(psiNew);
      prevHitchX = rearX - dHitchC * Math.cos(psiNew);
      prevHitchY = rearY - dHitchC * Math.sin(psiNew);
      prevHitchVx = vFrontX - (lCoach + dHitchC) * dPsi * nPsiNewX;
      prevHitchVy = vFrontY - (lCoach + dHitchC) * dPsi * nPsiNewY;
      prevBodyHeading = psiNew;
    }

    this.currentOffTrackM = stepMaxOffTrack;
    if (stepMaxOffTrack > this.maxOffTrackM) {
      this.maxOffTrackM = stepMaxOffTrack;
    }

    // 4. Longitudinal & Thermal Dynamics
    const surface =
      this.config.surfaceOverride && this.config.surfaceOverride !== 'auto'
        ? this.config.surfaceOverride
        : tProj.surface;
    this.activeSurface = surface;
    this.gradePct = tProj.gradePct;

    const crr = surface === 'laterite' ? 0.035 : 0.014;
    const isElectric = this.config.powertrain !== 'diesel';
    const tractorMass = isElectric ? 3350 : 3000;
    const coachGrossMass = 3110;
    const totalMass = tractorMass + this.coaches.length * coachGrossMass;

    const thetaGrade = Math.atan(this.gradePct / 100);
    const fRoll = totalMass * GRAVITY * crr * Math.cos(thetaGrade);
    const fAero = 0.5 * AIR_DENSITY_BAMAKO * 0.72 * 4.6 * v * v;
    const fGrade = totalMass * GRAVITY * Math.sin(thetaGrade);
    const fAccel = totalMass * accel;
    const fTraction = fRoll + fAero + fGrade + fAccel;

    const pMechKw = (fTraction * v) / 1000;
    const effDrive = isElectric ? 0.89 : 0.82;
    const effRegen = 0.65;

    let pSourceKw;
    if (pMechKw >= 0) {
      pSourceKw = pMechKw / effDrive;
    } else {
      // Electric regenerative braking recovers energy on downhill; diesel uses engine braking
      pSourceKw = isElectric ? pMechKw * effRegen : 0;
    }

    const auxLoadKw = isElectric ? 2.4 : 1.2;
    this.powerKw = pSourceKw + auxLoadKw;

    const wheelRadius = 0.36;
    const gearRatio = 11.5;
    this.torqueNm = (fTraction * wheelRadius) / (gearRatio * effDrive);

    if (isElectric) {
      const deltaKwh = (this.powerKw * dt) / 3600;
      this.batterySocPct = clamp(
        this.batterySocPct - (deltaKwh / this.batteryCapacityKwh) * 100,
        0,
        100
      );
    } else {
      // Diesel BSFC ~ 225 g/kWh, diesel density ~ 0.835 kg/L
      const fuelRateLh = Math.max(1.8, (Math.max(2.5, this.powerKw) * 0.225) / 0.835);
      const speedKmh = Math.max(3.0, v * 3.6);
      this.fuelLPer100Km = (fuelRateLh / speedKmh) * 100;
      this.fuelRemainingL = Math.max(0, this.fuelRemainingL - (fuelRateLh * dt) / 3600);
    }

    // Motor / drivetrain thermal rise above Bamako 42 C ambient
    const pLossKw = Math.abs(pSourceKw) * (1 - effDrive) + 0.000018 * this.torqueNm * this.torqueNm;
    const coolingWPerK = 95 + 18 * v; // forced air cooling increases with speed
    const thermalCapJPerK = 42000;
    const dTemp = ((pLossKw * 1000 - coolingWPerK * (this.motorTempC - AMBIENT_TEMP_C)) / thermalCapJPerK) * dt;
    this.motorTempC = clamp(this.motorTempC + dTemp, AMBIENT_TEMP_C, 120);

    // Speed bump suspension jolt decay & trigger
    if (stepBumpHit) {
      const targetJolt = clamp((v / 4.2) * (v / 4.2) * 0.85, 0.2, 1.0);
      this.speedBumpJolt = Math.max(this.speedBumpJolt, targetJolt);
    } else {
      this.speedBumpJolt = Math.max(0, this.speedBumpJolt - dt * 1.8);
    }

    this.elapsedS += dt;
    this.distanceM += v * dt;

    if (this.tractorS >= totalLen - 3.0) {
      this.finished = true;
    }
  }

  /**
   * Advance the simulation by dt seconds (using stable sub-steps <= 0.01 s).
   */
  step(dt = 0.016) {
    const safeDt = clamp(Number(dt) || 0, 0, 0.25);
    if (safeDt <= 0) return;

    const maxSub = 0.01;
    const steps = Math.max(1, Math.ceil(safeDt / maxSub));
    const subDt = safeDt / steps;

    for (let s = 0; s < steps; s++) {
      this._subStep(subDt);
    }

    // Record trails every ~0.35 m of travel
    if (this.distanceM - this._lastTrailDist >= 0.35) {
      this._lastTrailDist = this.distanceM;
      this.trails.tractor.push({ x: this.tractor.x, y: this.tractor.y });
      if (this.trails.tractor.length > 600) this.trails.tractor.shift();

      for (let i = 0; i < this.coaches.length; i++) {
        this.trails.coaches[i].push({ x: this.coaches[i].x, y: this.coaches[i].y });
        if (this.trails.coaches[i].length > 600) this.trails.coaches[i].shift();
      }
      this._recordEnvelopeSnapshot();
    }
  }

  getState() {
    const tDims = VEHICLE_DIMS.tractor;
    const cDims = VEHICLE_DIMS.coach;

    const tractorState = {
      x: this.tractor.x,
      y: this.tractor.y,
      heading: this.tractor.heading,
      frontSteerRad: this.tractor.frontSteerRad,
      rearSteerRad: 0,
      hitchAngleDeg: 0,
      offTrackM: this.tractor.offTrackM,
      hitchPoint: {
        x: this.tractor.x - tDims.hitchOverhangM * Math.cos(this.tractor.heading),
        y: this.tractor.y - tDims.hitchOverhangM * Math.sin(this.tractor.heading)
      },
      wheels: computeWheels(
        this.tractor.x,
        this.tractor.y,
        this.tractor.heading,
        this.tractor.frontSteerRad,
        0,
        tDims
      ),
      corners: computeCorners(this.tractor.x, this.tractor.y, this.tractor.heading, tDims)
    };

    let prevHitch = tractorState.hitchPoint;
    const coachStates = this.coaches.map((c) => {
      const frontAxle = {
        x: c.x + cDims.wheelbaseM * Math.cos(c.heading),
        y: c.y + cDims.wheelbaseM * Math.sin(c.heading)
      };
      const hitchPoint = {
        x: c.x - cDims.hitchOverhangM * Math.cos(c.heading),
        y: c.y - cDims.hitchOverhangM * Math.sin(c.heading)
      };
      const state = {
        index: c.index,
        x: c.x,
        y: c.y,
        heading: c.heading,
        frontSteerRad: c.frontSteerRad,
        rearSteerRad: c.rearSteerRad,
        hitchAngleDeg: c.hitchAngleDeg,
        offTrackM: c.offTrackM,
        drawbarAngleRad: c.drawbarAngleRad,
        frontAxle,
        rearAxle: { x: c.x, y: c.y },
        drawbarStart: { x: prevHitch.x, y: prevHitch.y },
        drawbarEnd: frontAxle,
        hitchPoint,
        wheels: computeWheels(c.x, c.y, c.heading, c.frontSteerRad, c.rearSteerRad, cDims),
        corners: computeCorners(c.x, c.y, c.heading, cDims)
      };
      prevHitch = hitchPoint;
      return state;
    });

    // Build swept-envelope left/right ribbons from populated buckets
    const sweptLeft = [];
    const sweptRight = [];
    const sweptSamples = [];
    for (let i = 0; i < this.envelopeBuckets.length; i++) {
      const b = this.envelopeBuckets[i];
      if (b.minLat === null || b.maxLat === null) continue;
      const nx = -Math.sin(b.heading);
      const ny = Math.cos(b.heading);
      sweptLeft.push({ x: b.x + nx * b.maxLat, y: b.y + ny * b.maxLat, curbStrike: b.curbStrike });
      sweptRight.push({ x: b.x + nx * b.minLat, y: b.y + ny * b.minLat, curbStrike: b.curbStrike });
      sweptSamples.push({
        s: b.s,
        widthM: b.maxLat - b.minLat,
        curbStrike: b.curbStrike
      });
    }

    return {
      config: { ...this.config },
      trackData: this.trackData,
      finished: this.finished,
      tractor: tractorState,
      coaches: coachStates,
      trails: this.trails,
      sweptEnvelope: {
        left: sweptLeft,
        right: sweptRight,
        samples: sweptSamples
      },
      curbStrikes: this.curbStrikes
    };
  }

  getTelemetry() {
    let sweptPathWidthM = VEHICLE_DIMS.tractor.widthM;
    for (let i = 0; i < this.envelopeBuckets.length; i++) {
      const b = this.envelopeBuckets[i];
      if (b.minLat !== null && b.maxLat !== null) {
        const w = b.maxLat - b.minLat;
        if (w > sweptPathWidthM) sweptPathWidthM = w;
      }
    }

    const isElectric = this.config.powertrain !== 'diesel';
    const speedKmh = this.speedMs * 3.6;
    const jackknifeRisk =
      this.maxHitchAngleDeg > 45 ? 'HIGH' : this.maxHitchAngleDeg > 30 ? 'MODERATE' : 'LOW';

    const usableKwh = (this.batterySocPct / 100) * this.batteryCapacityKwh;
    const avgKwhPerKm = this.activeSurface === 'laterite' ? 1.38 : 0.86;
    const rangeRemainingKm = isElectric
      ? usableKwh / avgKwhPerKm
      : (this.fuelRemainingL / Math.max(8, this.fuelLPer100Km)) * 100;

    const progressDenom = Math.max(1, this.trackData.totalLengthM - 3.0 - this.startS);
    const progressPct = clamp(((this.tractorS - this.startS) / progressDenom) * 100, 0, 100);

    return {
      speedKmh,
      distanceM: this.distanceM,
      progressPct,
      maxOffTrackM: this.maxOffTrackM,
      currentOffTrackM: this.currentOffTrackM,
      sweptPathWidthM,
      roadWidthM: this.trackData.roadWidthM,
      curbCollision: this.curbCollision,
      maxHitchAngleDeg: this.maxHitchAngleDeg,
      jackknifeRisk,
      gradePct: this.gradePct,
      surface: this.activeSurface,
      powerKw: this.powerKw,
      torqueNm: this.torqueNm,
      batterySocPct: this.batterySocPct,
      fuelRemainingL: this.fuelRemainingL,
      fuelLPer100Km: this.fuelLPer100Km,
      rangeRemainingKm,
      motorTempC: this.motorTempC,
      ambientTempC: AMBIENT_TEMP_C,
      speedBumpJolt: this.speedBumpJolt,
      coachOffTracksM: this.coaches.map((c) => c.offTrackM),
      finished: this.finished
    };
  }

  /**
   * Fast deterministic headless rollout comparing '4ws-sync' vs '2ws-standard'
   * on any track and coach count without mutating the live simulation.
   */
  compareSteeringModes(trackId = this.config.trackId, coachCount = this.config.coachCount) {
    return compareSteeringModes(trackId, coachCount, this.config.targetSpeedKmh);
  }
}

/**
 * Standalone deterministic A/B steering-mode comparison helper.
 */
export function compareSteeringModes(trackId = 's-curve', coachCount = 3, speedKmh = 15) {
  const runMode = (steeringMode) => {
    const sim = new TracklessTrainSim({
      trackId,
      steeringMode,
      coachCount,
      targetSpeedKmh: speedKmh
    });

    const dt = 0.04;
    const maxTicks = Math.ceil((sim.trackData.totalLengthM / (speedKmh / 3.6) + 10) / dt);
    for (let t = 0; t < maxTicks && !sim.finished; t++) {
      sim.step(dt);
    }

    const tel = sim.getTelemetry();
    return {
      mode: steeringMode,
      maxOffTrackM: Number(tel.maxOffTrackM.toFixed(3)),
      sweptPathWidthM: Number(tel.sweptPathWidthM.toFixed(3)),
      roadWidthM: tel.roadWidthM,
      curbCollision: tel.curbCollision,
      clearanceMarginM: Number(((tel.roadWidthM - tel.sweptPathWidthM) / 2).toFixed(3)),
      maxHitchAngleDeg: Number(tel.maxHitchAngleDeg.toFixed(1)),
      coachOffTracksM: tel.coachOffTracksM.map((v) => Number(v.toFixed(3)))
    };
  };

  const fourWs = runMode('4ws-sync');
  const twoWs = runMode('2ws-standard');
  const offTrackReductionPct =
    twoWs.maxOffTrackM > 1e-6
      ? Number(((1 - fourWs.maxOffTrackM / twoWs.maxOffTrackM) * 100).toFixed(1))
      : 0;

  return {
    trackId,
    coachCount,
    fourWs,
    twoWs,
    offTrackReductionPct
  };
}

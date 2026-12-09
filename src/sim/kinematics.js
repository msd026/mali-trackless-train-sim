/**
 * Multi-body articulated trackless train kinematics & longitudinal/thermal dynamics.
 * Supports both 'mali-full' (1:1 commercial) and 'us-mini' (1:2.5 US garage prototype) profiles.
 * Zero external dependencies — pure ES module.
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

export const VEHICLE_PROFILES = {
  'mali-full': VEHICLE_DIMS,
  'us-mini': {
    tractor: {
      wheelbaseM: 1.25,
      lengthM: 1.85,
      widthM: 0.98,
      frontOverhangM: 0.30,
      rearOverhangM: 0.30,
      hitchOverhangM: 0.44,
      maxSteerRad: (38 * Math.PI) / 180
    },
    coach: {
      wheelbaseM: 1.25,
      lengthM: 2.05,
      widthM: 0.98,
      frontOverhangM: 0.40,
      rearOverhangM: 0.40,
      hitchOverhangM: 0.44,
      drawbarLengthM: 0.48,
      maxSteerRad: (42 * Math.PI) / 180
    }
  }
};

const PROFILE_PHYSICS = {
  'mali-full': {
    tractorMassElectricKg: 3350,
    tractorMassIceKg: 3000,
    coachGrossMassKg: 3110, // 1850 curb + 1260 payload
    frontalAreaM2: 4.6,
    airDensityKgM3: 1.12, // ~42 C Bamako
    ambientTempC: 42.0,
    initialMotorTempC: 46.0,
    wheelRadiusM: 0.36,
    gearRatio: 11.5,
    batteryCapacityKwh: 96.0,
    fuelTankL: 120.0,
    initialFuelL: 115.0,
    avgKwhPerKmAsphalt: 0.86,
    avgKwhPerKmLaterite: 1.38,
    auxLoadElectricKw: 2.4,
    auxLoadIceKw: 1.2,
    coolingBaseWPerK: 95,
    coolingVelWPerK: 18,
    thermalCapJPerK: 42000,
    torqueLossCoeff: 0.000018,
    startSMax: 35.0,
    trailStepM: 0.35,
    strikeSpacingM: 1.2,
    finishMarginM: 3.0,
    stanleyGain: 2.6,
    minSpeedFloorMs: 2.0
  },
  'us-mini': {
    tractorMassElectricKg: 165,
    tractorMassIceKg: 165,
    coachGrossMassKg: 365, // 115 curb + 250 payload
    frontalAreaM2: 1.1,
    airDensityKgM3: 1.20, // ~22 C US garage
    ambientTempC: 22.0,
    initialMotorTempC: 25.0,
    wheelRadiusM: 0.203, // 16" OD turf tire
    gearRatio: 8.5,
    batteryCapacityKwh: 5.12, // 48V 100Ah LiFePO4
    fuelTankL: 6.5,
    initialFuelL: 6.2,
    avgKwhPerKmAsphalt: 0.135,
    avgKwhPerKmLaterite: 0.22,
    auxLoadElectricKw: 0.08,
    auxLoadIceKw: 0.05,
    coolingBaseWPerK: 28,
    coolingVelWPerK: 6,
    thermalCapJPerK: 8500,
    torqueLossCoeff: 0.00045,
    startSMax: 12.5,
    trailStepM: 0.15,
    strikeSpacingM: 0.5,
    finishMarginM: 1.5,
    stanleyGain: 3.2,
    minSpeedFloorMs: 1.2
  }
};

const GRAVITY = 9.81;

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

function getProfileKey(scaleProfile) {
  return scaleProfile === 'us-mini' ? 'us-mini' : 'mali-full';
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
    toWorld(frontX, halfW),
    toWorld(frontX, -halfW),
    toWorld(backX, -halfW),
    toWorld(backX, halfW)
  ];
}

/**
 * Compute 4 wheel positions and orientations [FL, FR, RL, RR].
 */
function computeWheels(rearX, rearY, heading, frontSteerRad, rearSteerRad, dims, trackInset = 0.28) {
  const cosH = Math.cos(heading);
  const sinH = Math.sin(heading);
  const trackHalf = (dims.widthM - trackInset) / 2;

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
      scaleProfile: 'mali-full', // 'mali-full' | 'us-mini'
      trackId: 's-curve',
      steeringMode: '4ws-sync',  // '4ws-sync' | '2ws-standard'
      coachCount: 3,             // 1..4
      targetSpeedKmh: 15,        // 5..30 (or 3..16 in us-mini)
      powertrain: 'electric',    // 'electric' | 'diesel' | 'gas'
      surfaceOverride: 'auto',   // 'auto' | 'asphalt' | 'laterite'
      ...config
    };
    this.reset(this.config);
  }

  _dims() {
    return VEHICLE_PROFILES[getProfileKey(this.config.scaleProfile)];
  }

  _phys() {
    return PROFILE_PHYSICS[getProfileKey(this.config.scaleProfile)];
  }

  reset(newConfig = null) {
    if (newConfig) {
      this.config = { ...this.config, ...newConfig };
    }
    this.config.scaleProfile = getProfileKey(this.config.scaleProfile);
    this.config.coachCount = clamp(Math.round(this.config.coachCount ?? 3), 1, 4);
    this.config.targetSpeedKmh = clamp(Number(this.config.targetSpeedKmh ?? 15), 2, 35);

    const dims = this._dims();
    const phys = this._phys();

    this.trackData = sampleTrack(this.config.trackId, 420);
    const samples = this.trackData.samples;
    const nCoaches = this.config.coachCount;

    const dDraw = dims.coach.drawbarLengthM;
    const lCoach = dims.coach.wheelbaseM;
    const dHitchCoach = dims.coach.hitchOverhangM;
    const dHitchTractor = dims.tractor.hitchOverhangM;
    const startTractorS = Math.min(phys.startSMax, this.trackData.totalLengthM * 0.3);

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
    this.curbStrikes = [];

    this.batterySocPct = 88.0;
    this.batteryCapacityKwh = phys.batteryCapacityKwh;
    this.fuelRemainingL = phys.initialFuelL;
    this.fuelTankL = phys.fuelTankL;
    this.fuelLPer100Km = this.config.scaleProfile === 'us-mini' ? 3.8 : 18.5;
    this.motorTempC = phys.initialMotorTempC;
    this.powerKw = 0;
    this.torqueNm = 0;
    this.gradePct = 0;
    this.activeSurface = p0.surface;
    this.speedBumpJolt = 0;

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
    const prevProfile = this.config.scaleProfile;
    const prevTrack = this.config.trackId;
    const prevCoaches = this.config.coachCount;
    const prevMode = this.config.steeringMode;

    this.config = { ...this.config, ...partial };
    this.config.scaleProfile = getProfileKey(this.config.scaleProfile);
    this.config.coachCount = clamp(Math.round(this.config.coachCount ?? 3), 1, 4);
    this.config.targetSpeedKmh = clamp(Number(this.config.targetSpeedKmh ?? 15), 2, 35);

    if (
      this.config.scaleProfile !== prevProfile ||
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
    const dims = this._dims();
    const phys = this._phys();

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
            Math.abs(this.curbStrikes[this.curbStrikes.length - 1].s - proj.s) > phys.strikeSpacingM
          ) {
            if (this.curbStrikes.length < 120) {
              this.curbStrikes.push({ x: pt.x, y: pt.y, s: proj.s, vehicleIndex });
            }
          }
        }
      }
    };

    processCorners(
      computeCorners(this.tractor.x, this.tractor.y, this.tractor.heading, dims.tractor),
      this.tractor.trackIdx,
      0
    );

    for (let i = 0; i < this.coaches.length; i++) {
      const coach = this.coaches[i];
      processCorners(
        computeCorners(coach.x, coach.y, coach.heading, dims.coach),
        coach.trackIdx,
        i + 1
      );
    }
  }

  _subStep(dt) {
    const samples = this.trackData.samples;
    const totalLen = this.trackData.totalLengthM;
    const dims = this._dims();
    const phys = this._phys();

    // 1. Longitudinal speed control
    const targetMs = this.config.targetSpeedKmh / 3.6;
    const speedErr = targetMs - this.speedMs;
    const accel = clamp(speedErr * 2.5, -1.8, 1.4);
    this.speedMs = clamp(this.speedMs + accel * dt, 0.2, 11.0);

    // 2. Tractor steering controller
    const tProj = projectToTrack(samples, this.tractor.x, this.tractor.y, this.tractor.trackIdx, 40);
    this.tractor.trackIdx = tProj.idx;
    this.tractorS = tProj.s;

    const frontAxleS = Math.min(totalLen, tProj.s + dims.tractor.wheelbaseM * 0.52);
    const laSample = interpolateSampleAtS(samples, frontAxleS);
    const deltaFF = Math.atan(dims.tractor.wheelbaseM * laSample.curvature);

    const headingErr = wrapAngle(tProj.heading - this.tractor.heading);
    const crossTrackErr = -tProj.signedLateral;
    const stanleyTerm = Math.atan2(
      phys.stanleyGain * crossTrackErr,
      Math.max(phys.minSpeedFloorMs, this.speedMs)
    );
    const desiredSteer = clamp(
      deltaFF + 1.15 * headingErr + stanleyTerm,
      -dims.tractor.maxSteerRad,
      dims.tractor.maxSteerRad
    );

    const maxSteerRate = 2.6;
    const steerDiff = clamp(desiredSteer - this.tractor.frontSteerRad, -maxSteerRate * dt, maxSteerRate * dt);
    this.tractor.frontSteerRad += steerDiff;

    const v = this.speedMs;
    const lt = dims.tractor.wheelbaseM;
    const psi0 = this.tractor.heading;
    const omega0 = (v / lt) * Math.tan(this.tractor.frontSteerRad);

    this.tractor.x += v * Math.cos(psi0) * dt;
    this.tractor.y += v * Math.sin(psi0) * dt;
    this.tractor.heading = wrapAngle(psi0 + omega0 * dt);
    this.tractor.offTrackM = tProj.absLateral;

    const dHitchT = dims.tractor.hitchOverhangM;
    const psi0New = this.tractor.heading;
    let prevHitchX = this.tractor.x - dHitchT * Math.cos(psi0New);
    let prevHitchY = this.tractor.y - dHitchT * Math.sin(psi0New);
    let prevHitchVx = v * Math.cos(psi0New) + dHitchT * omega0 * Math.sin(psi0New);
    let prevHitchVy = v * Math.sin(psi0New) - dHitchT * omega0 * Math.cos(psi0New);
    let prevBodyHeading = psi0New;

    // 3. Multi-coach articulated kinematic chain
    const lCoach = dims.coach.wheelbaseM;
    const dDraw = dims.coach.drawbarLengthM;
    const dHitchC = dims.coach.hitchOverhangM;
    const is4WS = this.config.steeringMode === '4ws-sync';

    const xIcr = (lCoach - dHitchC) * 0.5;
    const frontArm = lCoach - xIcr;
    const gainFront4WS = frontArm / (frontArm + 0.5 * dDraw);
    const ratioRear4WS = xIcr / frontArm;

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
        const alpha = wrapAngle(thetaDraw - psi);
        const vFront = vHAlong;
        dThetaDraw = vHPerp / dDraw;
        dPsi = (vFront / lCoach) * Math.sin(alpha);
        vFrontX = vFront * uDrawX;
        vFrontY = vFront * uDrawY;

        coach.frontSteerRad = clamp(alpha, -1.25, 1.25);
        coach.rearSteerRad = 0;
      } else {
        const alpha = wrapAngle(thetaDraw - psi);
        const deltaF = clamp(
          gainFront4WS * alpha,
          -dims.coach.maxSteerRad,
          dims.coach.maxSteerRad
        );
        const deltaR = clamp(
          -ratioRear4WS * deltaF,
          -dims.coach.maxSteerRad,
          dims.coach.maxSteerRad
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

      const frontX = prevHitchX - dDraw * Math.cos(thetaDrawNew);
      const frontY = prevHitchY - dDraw * Math.sin(thetaDrawNew);
      const rearX = frontX - lCoach * Math.cos(psiNew);
      const rearY = frontY - lCoach * Math.sin(psiNew);

      coach.drawbarAngleRad = thetaDrawNew;
      coach.heading = psiNew;
      coach.x = rearX;
      coach.y = rearY;

      const hitchDeg = radToDeg(wrapAngle(thetaDrawNew - prevBodyHeading));
      coach.hitchAngleDeg = hitchDeg;
      if (Math.abs(hitchDeg) > this.maxHitchAngleDeg) {
        this.maxHitchAngleDeg = Math.abs(hitchDeg);
      }

      const cProjRear = projectToTrack(samples, rearX, rearY, coach.trackIdx, 40);
      const midX = (rearX + frontX) * 0.5;
      const midY = (rearY + frontY) * 0.5;
      const cProjMid = projectToTrack(samples, midX, midY, cProjRear.idx, 20);
      const cProjFront = projectToTrack(samples, frontX, frontY, cProjRear.idx, 20);

      coach.trackIdx = cProjRear.idx;
      coach.offTrackM = Math.max(cProjRear.absLateral, cProjMid.absLateral, cProjFront.absLateral);
      if (coach.offTrackM > stepMaxOffTrack) stepMaxOffTrack = coach.offTrackM;
      if (cProjRear.isSpeedBump || cProjFront.isSpeedBump) stepBumpHit = true;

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
    const isElectric = this.config.powertrain === 'electric';
    const tractorMass = isElectric ? phys.tractorMassElectricKg : phys.tractorMassIceKg;
    const totalMass = tractorMass + this.coaches.length * phys.coachGrossMassKg;

    const thetaGrade = Math.atan(this.gradePct / 100);
    const fRoll = totalMass * GRAVITY * crr * Math.cos(thetaGrade);
    const fAero = 0.5 * phys.airDensityKgM3 * 0.72 * phys.frontalAreaM2 * v * v;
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
      pSourceKw = isElectric ? pMechKw * effRegen : 0;
    }

    const auxLoadKw = isElectric ? phys.auxLoadElectricKw : phys.auxLoadIceKw;
    this.powerKw = pSourceKw + auxLoadKw;

    this.torqueNm = (fTraction * phys.wheelRadiusM) / (phys.gearRatio * effDrive);

    if (isElectric) {
      const deltaKwh = (this.powerKw * dt) / 3600;
      this.batterySocPct = clamp(
        this.batterySocPct - (deltaKwh / this.batteryCapacityKwh) * 100,
        0,
        100
      );
    } else {
      const isGas = this.config.powertrain === 'gas';
      const bsfcKgPerKwh = isGas ? 0.31 : 0.225;
      const densityKgPerL = isGas ? 0.745 : 0.835;
      const minIdleLh = isGas ? 0.55 : 1.8;
      const minLoadKw = isGas ? 0.8 : 2.5;
      const fuelRateLh = Math.max(minIdleLh, (Math.max(minLoadKw, this.powerKw) * bsfcKgPerKwh) / densityKgPerL);
      const speedKmh = Math.max(2.0, v * 3.6);
      this.fuelLPer100Km = (fuelRateLh / speedKmh) * 100;
      this.fuelRemainingL = Math.max(0, this.fuelRemainingL - (fuelRateLh * dt) / 3600);
    }

    const pLossKw =
      Math.abs(pSourceKw) * (1 - effDrive) +
      phys.torqueLossCoeff * this.torqueNm * this.torqueNm;
    const coolingWPerK = phys.coolingBaseWPerK + phys.coolingVelWPerK * v;
    const dTemp =
      ((pLossKw * 1000 - coolingWPerK * (this.motorTempC - phys.ambientTempC)) /
        phys.thermalCapJPerK) *
      dt;
    this.motorTempC = clamp(this.motorTempC + dTemp, phys.ambientTempC, 120);

    if (stepBumpHit) {
      const vRef = this.config.scaleProfile === 'us-mini' ? 2.8 : 4.2;
      const targetJolt = clamp((v / vRef) * (v / vRef) * 0.85, 0.2, 1.0);
      this.speedBumpJolt = Math.max(this.speedBumpJolt, targetJolt);
    } else {
      this.speedBumpJolt = Math.max(0, this.speedBumpJolt - dt * 1.8);
    }

    this.elapsedS += dt;
    this.distanceM += v * dt;

    if (this.tractorS >= totalLen - phys.finishMarginM) {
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

    const phys = this._phys();
    if (this.distanceM - this._lastTrailDist >= phys.trailStepM) {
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
    const dims = this._dims();
    const tDims = dims.tractor;
    const cDims = dims.coach;
    const trackInset = this.config.scaleProfile === 'us-mini' ? 0.12 : 0.28;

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
        tDims,
        trackInset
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
        wheels: computeWheels(
          c.x,
          c.y,
          c.heading,
          c.frontSteerRad,
          c.rearSteerRad,
          cDims,
          trackInset
        ),
        corners: computeCorners(c.x, c.y, c.heading, cDims)
      };
      prevHitch = hitchPoint;
      return state;
    });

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
      dims,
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
    const dims = this._dims();
    const phys = this._phys();

    let sweptPathWidthM = dims.tractor.widthM;
    for (let i = 0; i < this.envelopeBuckets.length; i++) {
      const b = this.envelopeBuckets[i];
      if (b.minLat !== null && b.maxLat !== null) {
        const w = b.maxLat - b.minLat;
        if (w > sweptPathWidthM) sweptPathWidthM = w;
      }
    }

    const isElectric = this.config.powertrain === 'electric';
    const speedKmh = this.speedMs * 3.6;
    const jackknifeRisk =
      this.maxHitchAngleDeg > 45 ? 'HIGH' : this.maxHitchAngleDeg > 30 ? 'MODERATE' : 'LOW';

    const usableKwh = (this.batterySocPct / 100) * this.batteryCapacityKwh;
    const avgKwhPerKm =
      this.activeSurface === 'laterite' ? phys.avgKwhPerKmLaterite : phys.avgKwhPerKmAsphalt;
    const minFuelFloor = this.config.scaleProfile === 'us-mini' ? 2.0 : 8.0;
    const rangeRemainingKm = isElectric
      ? usableKwh / avgKwhPerKm
      : (this.fuelRemainingL / Math.max(minFuelFloor, this.fuelLPer100Km)) * 100;

    const progressDenom = Math.max(1, this.trackData.totalLengthM - phys.finishMarginM - this.startS);
    const progressPct = clamp(((this.tractorS - this.startS) / progressDenom) * 100, 0, 100);

    return {
      scaleProfile: this.config.scaleProfile,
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
      ambientTempC: phys.ambientTempC,
      speedBumpJolt: this.speedBumpJolt,
      coachOffTracksM: this.coaches.map((c) => c.offTrackM),
      finished: this.finished
    };
  }

  /**
   * Fast deterministic headless rollout comparing '4ws-sync' vs '2ws-standard'
   * on any track, coach count, and scale profile without mutating the live simulation.
   */
  compareSteeringModes(
    trackId = this.config.trackId,
    coachCount = this.config.coachCount,
    speedKmh = this.config.targetSpeedKmh,
    scaleProfile = this.config.scaleProfile
  ) {
    return compareSteeringModes(trackId, coachCount, speedKmh, scaleProfile);
  }
}

/**
 * Standalone deterministic A/B steering-mode comparison helper.
 */
export function compareSteeringModes(
  trackId = 's-curve',
  coachCount = 3,
  speedKmh = 15,
  scaleProfile = 'mali-full'
) {
  const resolvedProfile =
    scaleProfile || (String(trackId).startsWith('us-') ? 'us-mini' : 'mali-full');

  const runMode = (steeringMode) => {
    const sim = new TracklessTrainSim({
      scaleProfile: resolvedProfile,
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
    scaleProfile: getProfileKey(resolvedProfile),
    trackId,
    coachCount,
    fourWs,
    twoWs,
    offTrackReductionPct
  };
}

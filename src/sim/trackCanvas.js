/**
 * Responsive High-DPI HTML5 Canvas Renderer & Playback Controller for TracklessTrainSim.
 * Supports both 'mali-full' (1:1) and 'us-mini' (1:2.5 US garage prototype) profiles.
 * Zero external dependencies — pure ES module + HTML5 2D Canvas.
 */

import { TracklessTrainSim, VEHICLE_PROFILES, compareSteeringModes } from './kinematics.js';

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function formatImperialMeters(meters) {
  const totalIn = Math.round(meters * 39.3701);
  const ft = Math.floor(totalIn / 12);
  const inches = totalIn % 12;
  return inches > 0 ? `${ft} ft ${inches} in` : `${ft} ft`;
}

/**
 * Create and mount an interactive trackless train simulator canvas inside containerEl.
 *
 * @param {HTMLElement} containerEl
 * @param {object} [initialConfig]
 * @param {(telemetry: object, state: object) => void} [onTelemetry]
 */
export function createTrackSimulatorView(containerEl, initialConfig = {}, onTelemetry = null) {
  if (!containerEl) {
    throw new Error('createTrackSimulatorView requires a valid container element.');
  }

  const config = {
    scaleProfile: 'mali-full',
    trackId: initialConfig.scaleProfile === 'us-mini' ? 'us-driveway-scurve' : 's-curve',
    steeringMode: '4ws-sync',
    coachCount: initialConfig.scaleProfile === 'us-mini' ? 2 : 3,
    targetSpeedKmh: initialConfig.scaleProfile === 'us-mini' ? 10 : 15,
    powertrain: 'electric',
    surfaceOverride: 'auto',
    ...initialConfig
  };

  const sim = new TracklessTrainSim(config);

  containerEl.innerHTML = '';
  const computedPos = window.getComputedStyle(containerEl).position;
  if (computedPos === 'static' || !computedPos) {
    containerEl.style.position = 'relative';
  }

  const canvas = document.createElement('canvas');
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  canvas.style.borderRadius = 'inherit';
  containerEl.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  let playing = initialConfig.autoPlay !== false;
  let cameraMode = initialConfig.cameraMode === 'follow' ? 'follow' : 'fit';
  let showEnvelope = initialConfig.showEnvelope !== false;
  let speedMultiplier = Number(initialConfig.speedMultiplier) || 1.0;

  let widthCss = 800;
  let heightCss = 500;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const cam = {
    x: 0,
    y: 0,
    scale: 10,
    initialized: false
  };

  let comparisonCacheKey = '';
  let comparisonCache = null;

  let rafId = null;
  let lastFrameMs = performance.now();
  let finishHoldS = 0;
  let telemetryAccumS = 0;

  function updateCanvasSize() {
    const rect = containerEl.getBoundingClientRect();
    widthCss = Math.max(320, Math.floor(rect.width || containerEl.clientWidth || 800));
    heightCss = Math.max(260, Math.floor(rect.height || containerEl.clientHeight || 500));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(widthCss * dpr);
    canvas.height = Math.floor(heightCss * dpr);
  }

  const resizeObserver =
    typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          updateCanvasSize();
          render();
        })
      : null;
  if (resizeObserver) resizeObserver.observe(containerEl);
  updateCanvasSize();

  function getComparisonSummary() {
    const key = `${sim.config.scaleProfile}|${sim.config.trackId}|${sim.config.coachCount}|${Math.round(sim.config.targetSpeedKmh)}`;
    if (key !== comparisonCacheKey || !comparisonCache) {
      comparisonCacheKey = key;
      comparisonCache = compareSteeringModes(
        sim.config.trackId,
        sim.config.coachCount,
        sim.config.targetSpeedKmh,
        sim.config.scaleProfile
      );
    }
    return comparisonCache;
  }

  function updateCamera(dt, state) {
    const isMini = state.config.scaleProfile === 'us-mini';
    const { bounds } = state.trackData;
    const minSpan = isMini ? 8 : 20;
    const spanX = Math.max(minSpan, bounds.maxX - bounds.minX);
    const spanY = Math.max(minSpan, bounds.maxY - bounds.minY);

    let targetX, targetY, targetScale;
    if (cameraMode === 'follow') {
      const midCoach = state.coaches.length > 0 ? state.coaches[0] : state.tractor;
      targetX = (state.tractor.x + midCoach.x) * 0.5;
      targetY = (state.tractor.y + midCoach.y) * 0.5;
      if (isMini) {
        targetScale = Math.min(widthCss, heightCss) / 11;
        targetScale = Math.max(24, Math.min(62, targetScale));
      } else {
        targetScale = Math.min(widthCss, heightCss) / 26;
        targetScale = Math.max(11, Math.min(26, targetScale));
      }
    } else {
      const padX = 76;
      const padY = 84;
      const availW = Math.max(120, widthCss - padX * 2);
      const availH = Math.max(120, heightCss - padY * 2);
      targetScale = Math.min(availW / spanX, availH / spanY);
      targetX = (bounds.minX + bounds.maxX) * 0.5;
      targetY = (bounds.minY + bounds.maxY) * 0.5;
    }

    if (!cam.initialized) {
      cam.x = targetX;
      cam.y = targetY;
      cam.scale = targetScale;
      cam.initialized = true;
    } else {
      const alpha = Math.min(1, dt * 6.5);
      cam.x += (targetX - cam.x) * alpha;
      cam.y += (targetY - cam.y) * alpha;
      cam.scale += (targetScale - cam.scale) * alpha;
    }
  }

  function drawGrid(isMini) {
    ctx.save();
    ctx.fillStyle = '#0c1322';
    ctx.fillRect(0, 0, widthCss, heightCss);

    const gridStepM = isMini ? (cam.scale > 34 ? 1 : 2) : cam.scale > 12 ? 5 : 10;
    const halfW = widthCss / (2 * cam.scale);
    const halfH = heightCss / (2 * cam.scale);
    const minGX = Math.floor((cam.x - halfW) / gridStepM) * gridStepM;
    const maxGX = Math.ceil((cam.x + halfW) / gridStepM) * gridStepM;
    const minGY = Math.floor((cam.y - halfH) / gridStepM) * gridStepM;
    const maxGY = Math.ceil((cam.y + halfH) / gridStepM) * gridStepM;

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let gx = minGX; gx <= maxGX; gx += gridStepM) {
      const sx = widthCss * 0.5 + (gx - cam.x) * cam.scale;
      ctx.moveTo(sx, 0);
      ctx.lineTo(sx, heightCss);
    }
    for (let gy = minGY; gy <= maxGY; gy += gridStepM) {
      const sy = heightCss * 0.5 - (gy - cam.y) * cam.scale;
      ctx.moveTo(0, sy);
      ctx.lineTo(widthCss, sy);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawRoad(state) {
    const isMini = state.config.scaleProfile === 'us-mini';
    const sScale = isMini ? 0.45 : 1.0;
    const { samples, roadWidthM, track, obstacles } = state.trackData;
    const halfRoad = roadWidthM / 2;
    const surfaceOverride = state.config.surfaceOverride;

    const leftPts = [];
    const rightPts = [];
    for (let i = 0; i < samples.length; i++) {
      const sp = samples[i];
      const nx = -Math.sin(sp.heading);
      const ny = Math.cos(sp.heading);
      leftPts.push({ x: sp.x + nx * halfRoad, y: sp.y + ny * halfRoad, sp });
      rightPts.push({ x: sp.x - nx * halfRoad, y: sp.y - ny * halfRoad, sp });
    }

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(samples[0].x, samples[0].y);
    for (let i = 1; i < samples.length; i++) ctx.lineTo(samples[i].x, samples[i].y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = roadWidthM + 1.1 * sScale;
    ctx.strokeStyle = 'rgba(2, 6, 23, 0.65)';
    ctx.stroke();

    let chunkStart = 0;
    const getSurf = (sp) =>
      surfaceOverride && surfaceOverride !== 'auto' ? surfaceOverride : sp.surface;

    while (chunkStart < samples.length - 1) {
      const surf = getSurf(samples[chunkStart]);
      let chunkEnd = chunkStart + 1;
      while (chunkEnd < samples.length - 1 && getSurf(samples[chunkEnd]) === surf) {
        chunkEnd++;
      }
      ctx.beginPath();
      ctx.moveTo(samples[chunkStart].x, samples[chunkStart].y);
      for (let i = chunkStart + 1; i <= chunkEnd; i++) {
        ctx.lineTo(samples[i].x, samples[i].y);
      }
      ctx.lineCap = 'butt';
      ctx.lineJoin = 'round';
      ctx.lineWidth = roadWidthM;
      ctx.strokeStyle = surf === 'laterite' ? '#8c4a2b' : '#2a3342';
      ctx.stroke();

      if (surf === 'laterite') {
        ctx.lineWidth = roadWidthM * 0.85;
        ctx.strokeStyle = 'rgba(217, 119, 6, 0.14)';
        ctx.setLineDash([0.7 * sScale, 1.1 * sScale]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      chunkStart = chunkEnd;
    }

    if (track.id === 'roundabout') {
      let sumX = 0;
      let sumY = 0;
      let cnt = 0;
      for (let i = 0; i < samples.length; i++) {
        if (samples[i].s > 50 && samples[i].s < 85) {
          sumX += samples[i].x;
          sumY += samples[i].y;
          cnt++;
        }
      }
      if (cnt > 0) {
        const cx = sumX / cnt;
        const cy = sumY / cnt;
        ctx.beginPath();
        ctx.arc(cx, cy, 4.9, 0, Math.PI * 2);
        ctx.fillStyle = '#1e293b';
        ctx.fill();
        ctx.lineWidth = 0.35;
        ctx.strokeStyle = '#ef4444';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, 3.6, 0, Math.PI * 2);
        ctx.fillStyle = '#14532d';
        ctx.fill();
      }
    }

    const drawCurb = (pts) => {
      const curbWidth = isMini ? 0.14 : 0.28;
      const curbPitch = isMini ? 0.7 : 1.6;
      for (let i = 0; i < pts.length - 1; i += 2) {
        const p0 = pts[i];
        const p1 = pts[Math.min(pts.length - 1, i + 2)];
        const isRed = Math.floor(p0.sp.s / curbPitch) % 2 === 0;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.lineWidth = curbWidth;
        ctx.lineCap = 'butt';
        ctx.strokeStyle = isRed ? '#dc2626' : '#f1f5f9';
        ctx.stroke();
      }
    };
    drawCurb(leftPts);
    drawCurb(rightPts);

    if (track.speedBumps && track.speedBumps.length > 0) {
      for (const sb of track.speedBumps) {
        const idx = samples.findIndex((sp) => sp.s >= sb.s);
        if (idx >= 0) {
          const sp = samples[idx];
          ctx.save();
          ctx.translate(sp.x, sp.y);
          ctx.rotate(sp.heading);
          ctx.fillStyle = '#facc15';
          ctx.fillRect(
            -0.55 * sScale,
            -halfRoad + 0.25 * sScale,
            1.1 * sScale,
            roadWidthM - 0.5 * sScale
          );
          ctx.fillStyle = '#111827';
          const stripeStep = 0.7 * sScale;
          for (let y = -halfRoad + 0.35 * sScale; y < halfRoad - 0.5 * sScale; y += stripeStep) {
            ctx.fillRect(-0.45 * sScale, y, 0.9 * sScale, 0.28 * sScale);
          }
          ctx.restore();
        }
      }
    }

    for (let i = 10; i < samples.length - 10; i += 22) {
      const sp = samples[i];
      if (Math.abs(sp.gradePct) >= 3.0) {
        ctx.save();
        ctx.translate(sp.x, sp.y);
        ctx.rotate(sp.heading);
        ctx.strokeStyle = sp.gradePct > 0 ? 'rgba(251, 191, 36, 0.55)' : 'rgba(52, 211, 153, 0.55)';
        ctx.lineWidth = 0.16 * sScale;
        ctx.beginPath();
        ctx.moveTo(-0.45 * sScale, -0.45 * sScale);
        ctx.lineTo(0.45 * sScale, 0);
        ctx.lineTo(-0.45 * sScale, 0.45 * sScale);
        ctx.stroke();
        ctx.restore();
      }
    }

    ctx.beginPath();
    ctx.moveTo(samples[0].x, samples[0].y);
    for (let i = 1; i < samples.length; i++) ctx.lineTo(samples[i].x, samples[i].y);
    ctx.lineWidth = 0.12 * sScale;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.72)';
    ctx.setLineDash([0.9 * sScale, 0.7 * sScale]);
    ctx.stroke();
    ctx.setLineDash([]);

    if (obstacles && obstacles.length > 0) {
      for (const ob of obstacles) {
        ctx.beginPath();
        ctx.arc(ob.x, ob.y, isMini ? 0.22 : 0.42, 0, Math.PI * 2);
        ctx.fillStyle = '#f97316';
        ctx.fill();
        ctx.lineWidth = isMini ? 0.07 : 0.14;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();
      }
    }

    if (track.landmarks) {
      ctx.save();
      const fontSize = 11 / cam.scale;
      ctx.font = `600 ${fontSize}px ui-sans-serif, system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const lm of track.landmarks) {
        const sp = samples.find((p) => p.s >= lm.s);
        if (!sp) continue;
        const nx = -Math.sin(sp.heading);
        const ny = Math.cos(sp.heading);
        const lx = sp.x + nx * (halfRoad + (isMini ? 1.1 : 2.2));
        const ly = sp.y + ny * (halfRoad + (isMini ? 1.1 : 2.2));
        ctx.save();
        ctx.translate(lx, ly);
        ctx.scale(1, -1);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        const textW = ctx.measureText(lm.label).width + fontSize * 0.9;
        drawRoundedRect(ctx, -textW / 2, -fontSize * 0.85, textW, fontSize * 1.7, fontSize * 0.4);
        ctx.fill();
        ctx.fillStyle = '#cbd5e1';
        ctx.fillText(lm.label, 0, 0);
        ctx.restore();
      }
      ctx.restore();
    }

    ctx.restore();
  }

  function drawSweptEnvelope(state) {
    if (!showEnvelope) return;
    const isMini = state.config.scaleProfile === 'us-mini';
    const sScale = isMini ? 0.48 : 1.0;
    const { left, right } = state.sweptEnvelope;
    if (left.length < 2 || right.length < 2) return;

    ctx.save();
    for (let i = 0; i < left.length - 1; i++) {
      const isStrike = left[i].curbStrike || left[i + 1].curbStrike;
      ctx.beginPath();
      ctx.moveTo(left[i].x, left[i].y);
      ctx.lineTo(left[i + 1].x, left[i + 1].y);
      ctx.lineTo(right[i + 1].x, right[i + 1].y);
      ctx.lineTo(right[i].x, right[i].y);
      ctx.closePath();
      ctx.fillStyle = isStrike
        ? 'rgba(239, 68, 68, 0.36)'
        : 'rgba(56, 189, 248, 0.22)';
      ctx.fill();
    }

    ctx.lineWidth = 0.12 * sScale;
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.65)';
    ctx.beginPath();
    ctx.moveTo(left[0].x, left[0].y);
    for (let i = 1; i < left.length; i++) ctx.lineTo(left[i].x, left[i].y);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(right[0].x, right[0].y);
    for (let i = 1; i < right.length; i++) ctx.lineTo(right[i].x, right[i].y);
    ctx.stroke();

    if (state.curbStrikes && state.curbStrikes.length > 0) {
      const pulse = 0.55 + 0.45 * Math.sin(performance.now() * 0.008);
      for (const st of state.curbStrikes) {
        ctx.beginPath();
        ctx.arc(st.x, st.y, (0.35 + 0.12 * pulse) * sScale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(239, 68, 68, ${0.45 + 0.35 * pulse})`;
        ctx.fill();
        ctx.lineWidth = 0.1 * sScale;
        ctx.strokeStyle = '#fecaca';
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawTrails(state) {
    const isMini = state.config.scaleProfile === 'us-mini';
    const sScale = isMini ? 0.5 : 1.0;
    const { trails } = state;
    ctx.save();
    if (trails.tractor.length > 1) {
      ctx.beginPath();
      ctx.moveTo(trails.tractor[0].x, trails.tractor[0].y);
      for (let i = 1; i < trails.tractor.length; i++) {
        ctx.lineTo(trails.tractor[i].x, trails.tractor[i].y);
      }
      ctx.lineWidth = 0.1 * sScale;
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.65)';
      ctx.stroke();
    }

    const lastCoachTrail = trails.coaches[trails.coaches.length - 1];
    if (lastCoachTrail && lastCoachTrail.length > 1) {
      ctx.beginPath();
      ctx.moveTo(lastCoachTrail[0].x, lastCoachTrail[0].y);
      for (let i = 1; i < lastCoachTrail.length; i++) {
        ctx.lineTo(lastCoachTrail[i].x, lastCoachTrail[i].y);
      }
      ctx.lineWidth = 0.11 * sScale;
      ctx.strokeStyle =
        state.config.steeringMode === '4ws-sync'
          ? 'rgba(52, 211, 153, 0.85)'
          : 'rgba(248, 113, 113, 0.85)';
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawWheels(wheels, is4ws, isMini) {
    const tireLen = isMini ? 0.40 : 0.72;
    const tireWid = isMini ? 0.16 : 0.25;
    for (const w of wheels) {
      ctx.save();
      ctx.translate(w.x, w.y);
      ctx.rotate(w.heading);
      ctx.fillStyle = '#0f172a';
      drawRoundedRect(ctx, -tireLen / 2, -tireWid / 2, tireLen, tireWid, tireWid * 0.25);
      ctx.fill();
      ctx.lineWidth = isMini ? 0.035 : 0.06;
      ctx.strokeStyle = !w.isFront && is4ws && Math.abs(w.steerRad) > 0.02 ? '#22d3ee' : '#94a3b8';
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawTrain(state, tel) {
    const isMini = state.config.scaleProfile === 'us-mini';
    const sScale = isMini ? 0.42 : 1.0;
    const is4ws = state.config.steeringMode === '4ws-sync';
    const isElectric = state.config.powertrain === 'electric';
    const dims = state.dims || VEHICLE_PROFILES[isMini ? 'us-mini' : 'mali-full'];
    const tDims = dims.tractor;
    const cDims = dims.coach;

    // 1. Drawbars & 4WS pantograph linkages underneath bodies
    ctx.save();
    for (const coach of state.coaches) {
      ctx.beginPath();
      ctx.moveTo(coach.drawbarStart.x, coach.drawbarStart.y);
      ctx.lineTo(coach.drawbarEnd.x, coach.drawbarEnd.y);
      ctx.lineWidth = 0.16 * sScale;
      ctx.strokeStyle = '#cbd5e1';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(coach.drawbarStart.x, coach.drawbarStart.y, 0.16 * sScale, 0, Math.PI * 2);
      ctx.fillStyle = '#facc15';
      ctx.fill();

      if (is4ws) {
        const rearAxle = coach.rearAxle;
        const frontAxle = coach.frontAxle;
        const cosH = Math.cos(coach.heading);
        const sinH = Math.sin(coach.heading);
        const halfTrack = isMini ? 0.21 : 0.42;
        const fL = { x: frontAxle.x - sinH * halfTrack, y: frontAxle.y + cosH * halfTrack };
        const fR = { x: frontAxle.x + sinH * halfTrack, y: frontAxle.y - cosH * halfTrack };
        const rL = { x: rearAxle.x - sinH * halfTrack, y: rearAxle.y + cosH * halfTrack };
        const rR = { x: rearAxle.x + sinH * halfTrack, y: rearAxle.y - cosH * halfTrack };

        ctx.lineWidth = 0.065 * sScale;
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.78)';
        ctx.beginPath();
        ctx.moveTo(fL.x, fL.y);
        ctx.lineTo(rR.x, rR.y);
        ctx.moveTo(fR.x, fR.y);
        ctx.lineTo(rL.x, rL.y);
        ctx.stroke();
      }
    }
    ctx.restore();

    // 2. Passenger Coaches
    for (let i = state.coaches.length - 1; i >= 0; i--) {
      const coach = state.coaches[i];
      drawWheels(coach.wheels, is4ws, isMini);

      ctx.save();
      ctx.translate(coach.x, coach.y);
      ctx.rotate(coach.heading);

      const xBack = -cDims.rearOverhangM;
      const len = cDims.lengthM;
      const wid = cDims.widthM;

      if (tel.speedBumpJolt > 0.15) {
        ctx.fillStyle = `rgba(250, 204, 21, ${tel.speedBumpJolt * 0.35})`;
        drawRoundedRect(
          ctx,
          xBack - 0.15 * sScale,
          -wid / 2 - 0.15 * sScale,
          len + 0.3 * sScale,
          wid + 0.3 * sScale,
          0.38 * sScale
        );
        ctx.fill();
      }

      ctx.fillStyle = isMini ? '#0369a1' : '#0f766e';
      drawRoundedRect(ctx, xBack, -wid / 2, len, wid, 0.3 * sScale);
      ctx.fill();
      ctx.lineWidth = 0.09 * sScale;
      const strikeThresh = isMini ? 0.35 : 0.85;
      ctx.strokeStyle =
        coach.offTrackM > strikeThresh ? '#f87171' : isMini ? '#7dd3fc' : '#5eead4';
      ctx.stroke();

      if (isElectric) {
        ctx.fillStyle = '#1e3a8a';
        drawRoundedRect(
          ctx,
          xBack + 0.45 * sScale,
          -wid / 2 + 0.22 * sScale,
          len - 0.9 * sScale,
          wid - 0.44 * sScale,
          0.12 * sScale
        );
        ctx.fill();
        ctx.strokeStyle = 'rgba(147, 197, 253, 0.45)';
        ctx.lineWidth = 0.04 * sScale;
        const stepX = 0.85 * sScale;
        for (let sx = xBack + 1.1 * sScale; sx < xBack + len - 0.7 * sScale; sx += stepX) {
          ctx.beginPath();
          ctx.moveTo(sx, -wid / 2 + 0.22 * sScale);
          ctx.lineTo(sx, wid / 2 - 0.22 * sScale);
          ctx.stroke();
        }
      } else {
        ctx.fillStyle = isMini ? '#075985' : '#115e59';
        drawRoundedRect(
          ctx,
          xBack + 0.45 * sScale,
          -wid / 2 + 0.25 * sScale,
          len - 0.9 * sScale,
          wid - 0.5 * sScale,
          0.15 * sScale
        );
        ctx.fill();
      }

      ctx.save();
      ctx.translate(cDims.wheelbaseM * 0.5, 0);
      ctx.scale(1, -1);
      ctx.fillStyle = '#f8fafc';
      ctx.font = `bold ${(0.75 * sScale).toFixed(3)}px ui-sans-serif, system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`C${i + 1}`, 0, 0);
      ctx.restore();

      ctx.restore();
    }

    // 3. Locomotive Tractor
    const tr = state.tractor;
    drawWheels(tr.wheels, false, isMini);

    ctx.save();
    ctx.translate(tr.x, tr.y);
    ctx.rotate(tr.heading);

    const txBack = -tDims.rearOverhangM;
    const tLen = tDims.lengthM;
    const tWid = tDims.widthM;

    ctx.fillStyle = isElectric ? (isMini ? '#0284c7' : '#0d9488') : '#b45309';
    drawRoundedRect(ctx, txBack, -tWid / 2, tLen, tWid, 0.42 * sScale);
    ctx.fill();
    ctx.lineWidth = 0.1 * sScale;
    ctx.strokeStyle = isMini ? '#f8fafc' : '#fde047';
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    drawRoundedRect(
      ctx,
      txBack + tLen - 1.45 * sScale,
      -tWid / 2 + 0.22 * sScale,
      0.9 * sScale,
      tWid - 0.44 * sScale,
      0.18 * sScale
    );
    ctx.fill();

    ctx.fillStyle = isMini ? '#38bdf8' : '#eab308';
    ctx.fillRect(
      txBack + 0.35 * sScale,
      -0.14 * sScale,
      tLen - 2.1 * sScale,
      0.28 * sScale
    );

    ctx.fillStyle = '#fef08a';
    ctx.fillRect(
      txBack + tLen - 0.12 * sScale,
      -tWid / 2 + 0.28 * sScale,
      0.14 * sScale,
      0.3 * sScale
    );
    ctx.fillRect(
      txBack + tLen - 0.12 * sScale,
      tWid / 2 - 0.58 * sScale,
      0.14 * sScale,
      0.3 * sScale
    );

    ctx.restore();
  }

  function drawOverlayHUD(state, tel) {
    const isMini = state.config.scaleProfile === 'us-mini';
    ctx.save();

    // 1. Top-left mode, profile & curb status pills
    const is4ws = state.config.steeringMode === '4ws-sync';
    const scaleTag = isMini ? '1:2.5 US MINI' : '1:1 MALI';
    const modeLabel = is4ws ? '4WS FOLLOW-THE-LEADER' : '2WS FIXED-REAR TRAILER';
    const curbLabel = tel.curbCollision ? 'CURB STRIKE!' : 'CURBS CLEAR';

    ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
    const sW = ctx.measureText(scaleTag).width + 18;
    const mW = ctx.measureText(modeLabel).width + 20;
    const cW = ctx.measureText(curbLabel).width + 20;

    drawRoundedRect(ctx, 12, 12, sW, 26, 6);
    ctx.fillStyle = isMini ? 'rgba(30, 64, 175, 0.92)' : 'rgba(51, 65, 85, 0.92)';
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.textBaseline = 'middle';
    ctx.fillText(scaleTag, 21, 25);

    drawRoundedRect(ctx, 12 + sW + 6, 12, mW, 26, 6);
    ctx.fillStyle = is4ws ? 'rgba(13, 148, 136, 0.9)' : 'rgba(217, 119, 6, 0.9)';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillText(modeLabel, 22 + sW + 6, 25);

    drawRoundedRect(ctx, 12 + sW + mW + 12, 12, cW, 26, 6);
    ctx.fillStyle = tel.curbCollision ? 'rgba(220, 38, 38, 0.94)' : 'rgba(21, 128, 61, 0.9)';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillText(curbLabel, 22 + sW + mW + 12, 25);

    // 2. Bottom-left mini-legend
    const legendItems = [
      { color: '#38bdf8', label: 'Ideal Centerline' },
      { color: 'rgba(56, 189, 248, 0.55)', label: 'Swept Envelope' },
      { color: '#ef4444', label: 'Curb Strike' },
      { color: '#22d3ee', label: '4WS Linkage' }
    ];
    const legH = 26;
    const legY = heightCss - legH - 12;
    drawRoundedRect(ctx, 12, legY, 392, legH, 6);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.24)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.font = '500 10.5px ui-sans-serif, system-ui, sans-serif';
    let lx = 22;
    for (const item of legendItems) {
      ctx.fillStyle = item.color;
      ctx.fillRect(lx, legY + 9, 10, 8);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(item.label, lx + 14, legY + 13.5);
      lx += ctx.measureText(item.label).width + 28;
    }

    // 3. Bottom-right metric (+ imperial in us-mini) scale bar
    const barMeters = isMini ? (cam.scale > 30 ? 2 : 5) : cam.scale > 12 ? 5 : 10;
    const barPx = barMeters * cam.scale;
    const labelText = isMini
      ? `${barMeters} m (${formatImperialMeters(barMeters)})`
      : `${barMeters} m`;
    ctx.font = '600 10px ui-monospace, monospace';
    const labelW = ctx.measureText(labelText).width;
    const boxW = Math.max(barPx, labelW) + 20;
    const bx = widthCss - boxW / 2 - 12 - barPx / 2;
    const by = heightCss - 22;

    drawRoundedRect(ctx, widthCss - boxW - 12, by - 18, boxW, 28, 6);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fill();

    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + barPx, by);
    ctx.moveTo(bx, by - 4);
    ctx.lineTo(bx, by + 2);
    ctx.moveTo(bx + barPx, by - 4);
    ctx.lineTo(bx + barPx, by + 2);
    ctx.stroke();

    ctx.fillStyle = '#e2e8f0';
    ctx.textAlign = 'center';
    ctx.fillText(labelText, widthCss - boxW / 2 - 12, by - 9);

    ctx.restore();
  }

  function render() {
    const state = sim.getState();
    const tel = sim.getTelemetry();
    const isMini = state.config.scaleProfile === 'us-mini';

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawGrid(isMini);

    ctx.save();
    ctx.translate(widthCss * 0.5, heightCss * 0.5);
    ctx.scale(cam.scale, -cam.scale);
    ctx.translate(-cam.x, -cam.y);

    drawRoad(state);
    drawSweptEnvelope(state);
    drawTrails(state);
    drawTrain(state, tel);

    ctx.restore();

    drawOverlayHUD(state, tel);
    ctx.restore();
  }

  function emitTelemetry() {
    if (typeof onTelemetry === 'function') {
      onTelemetry(sim.getTelemetry(), sim.getState());
    }
  }

  function tick(nowMs) {
    const rawDt = Math.min(0.05, Math.max(0.001, (nowMs - lastFrameMs) / 1000));
    lastFrameMs = nowMs;

    if (playing) {
      if (sim.finished) {
        finishHoldS += rawDt;
        if (finishHoldS >= 1.4) {
          finishHoldS = 0;
          sim.reset();
        }
      } else {
        sim.step(rawDt * speedMultiplier);
      }
    }

    const state = sim.getState();
    updateCamera(rawDt, state);
    render();

    telemetryAccumS += rawDt;
    if (telemetryAccumS >= 0.08) {
      telemetryAccumS = 0;
      emitTelemetry();
    }

    rafId = requestAnimationFrame(tick);
  }

  updateCamera(1, sim.getState());
  render();
  emitTelemetry();
  rafId = requestAnimationFrame(tick);

  return {
    setConfig(partial = {}) {
      const mapped = { ...partial };
      if (partial.surface !== undefined && partial.surfaceOverride === undefined) {
        mapped.surfaceOverride = partial.surface;
      }
      sim.updateConfig(mapped);
      finishHoldS = 0;
      cam.initialized = false;
      updateCamera(1, sim.getState());
      render();
      emitTelemetry();
    },
    play() {
      playing = true;
      lastFrameMs = performance.now();
    },
    pause() {
      playing = false;
    },
    reset() {
      finishHoldS = 0;
      sim.reset();
      cam.initialized = false;
      updateCamera(1, sim.getState());
      render();
      emitTelemetry();
    },
    setCameraMode(mode) {
      cameraMode = mode === 'follow' ? 'follow' : 'fit';
      cam.initialized = false;
      updateCamera(1, sim.getState());
      render();
    },
    setShowEnvelope(bool) {
      showEnvelope = Boolean(bool);
      render();
    },
    setSpeedMultiplier(mult) {
      speedMultiplier = Math.max(0.25, Math.min(5, Number(mult) || 1));
    },
    getComparisonSummary() {
      return getComparisonSummary();
    },
    destroy() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      if (canvas.parentNode === containerEl) {
        containerEl.removeChild(canvas);
      }
    }
  };
}

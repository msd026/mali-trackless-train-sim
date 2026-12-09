/**
 * Responsive High-DPI HTML5 Canvas Renderer & Playback Controller for TracklessTrainSim.
 * Zero external dependencies — pure ES module + HTML5 2D Canvas.
 */

import { TracklessTrainSim, VEHICLE_DIMS, compareSteeringModes } from './kinematics.js';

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
    trackId: 's-curve',
    steeringMode: '4ws-sync',
    coachCount: 3,
    targetSpeedKmh: 15,
    powertrain: 'electric',
    surfaceOverride: 'auto',
    ...initialConfig
  };

  const sim = new TracklessTrainSim(config);

  // Wrapper & canvas setup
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

  // Camera state (world center & pixels per meter)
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
    const key = `${sim.config.trackId}|${sim.config.coachCount}|${Math.round(sim.config.targetSpeedKmh)}`;
    if (key !== comparisonCacheKey || !comparisonCache) {
      comparisonCacheKey = key;
      comparisonCache = compareSteeringModes(
        sim.config.trackId,
        sim.config.coachCount,
        sim.config.targetSpeedKmh
      );
    }
    return comparisonCache;
  }

  function updateCamera(dt, state) {
    const { bounds } = state.trackData;
    const spanX = Math.max(20, bounds.maxX - bounds.minX);
    const spanY = Math.max(20, bounds.maxY - bounds.minY);

    let targetX, targetY, targetScale;
    if (cameraMode === 'follow') {
      const midCoach =
        state.coaches.length > 0 ? state.coaches[0] : state.tractor;
      targetX = (state.tractor.x + midCoach.x) * 0.5;
      targetY = (state.tractor.y + midCoach.y) * 0.5;
      targetScale = Math.min(widthCss, heightCss) / 26;
      targetScale = Math.max(11, Math.min(26, targetScale));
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

  function drawGrid() {
    ctx.save();
    ctx.fillStyle = '#0c1322';
    ctx.fillRect(0, 0, widthCss, heightCss);

    // Subtle CAD coordinate grid in world meters
    const gridStepM = cam.scale > 12 ? 5 : 10;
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

    // Road shoulder shadow
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(samples[0].x, samples[0].y);
    for (let i = 1; i < samples.length; i++) ctx.lineTo(samples[i].x, samples[i].y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = roadWidthM + 1.1;
    ctx.strokeStyle = 'rgba(2, 6, 23, 0.65)';
    ctx.stroke();

    // Draw surface in contiguous chunks (asphalt vs laterite)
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

      // Subtle texture stripe on laterite
      if (surf === 'laterite') {
        ctx.lineWidth = roadWidthM * 0.85;
        ctx.strokeStyle = 'rgba(217, 119, 6, 0.14)';
        ctx.setLineDash([0.7, 1.1]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      chunkStart = chunkEnd;
    }

    // Roundabout central island
    if (track.id === 'roundabout') {
      // Find approximate center of the 270 deg loop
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

    // Alternating red/white curbs along left and right edges
    const drawCurb = (pts) => {
      const curbWidth = 0.28;
      for (let i = 0; i < pts.length - 1; i += 2) {
        const p0 = pts[i];
        const p1 = pts[Math.min(pts.length - 1, i + 2)];
        const isRed = Math.floor(p0.sp.s / 1.6) % 2 === 0;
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

    // Speed bumps (Dos d'âne) chevron bars
    if (track.speedBumps && track.speedBumps.length > 0) {
      for (const sb of track.speedBumps) {
        const idx = samples.findIndex((sp) => sp.s >= sb.s);
        if (idx >= 0) {
          const sp = samples[idx];
          ctx.save();
          ctx.translate(sp.x, sp.y);
          ctx.rotate(sp.heading);
          ctx.fillStyle = '#facc15';
          ctx.fillRect(-0.55, -halfRoad + 0.25, 1.1, roadWidthM - 0.5);
          ctx.fillStyle = '#111827';
          for (let y = -halfRoad + 0.35; y < halfRoad - 0.5; y += 0.7) {
            ctx.fillRect(-0.45, y, 0.9, 0.28);
          }
          ctx.restore();
        }
      }
    }

    // Grade section highlight arrows (Bamako corridor 6% bridge climb)
    for (let i = 10; i < samples.length - 10; i += 22) {
      const sp = samples[i];
      if (Math.abs(sp.gradePct) >= 3.0) {
        ctx.save();
        ctx.translate(sp.x, sp.y);
        ctx.rotate(sp.heading);
        ctx.strokeStyle = sp.gradePct > 0 ? 'rgba(251, 191, 36, 0.55)' : 'rgba(52, 211, 153, 0.55)';
        ctx.lineWidth = 0.16;
        ctx.beginPath();
        ctx.moveTo(-0.45, -0.45);
        ctx.lineTo(0.45, 0);
        ctx.lineTo(-0.45, 0.45);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Ideal dashed centerline
    ctx.beginPath();
    ctx.moveTo(samples[0].x, samples[0].y);
    for (let i = 1; i < samples.length; i++) ctx.lineTo(samples[i].x, samples[i].y);
    ctx.lineWidth = 0.12;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.72)';
    ctx.setLineDash([0.9, 0.7]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Slalom obstacle bollards
    if (obstacles && obstacles.length > 0) {
      for (const ob of obstacles) {
        ctx.beginPath();
        ctx.arc(ob.x, ob.y, 0.42, 0, Math.PI * 2);
        ctx.fillStyle = '#f97316';
        ctx.fill();
        ctx.lineWidth = 0.14;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();
      }
    }

    // World-space landmark labels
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
        const lx = sp.x + nx * (halfRoad + 2.2);
        const ly = sp.y + ny * (halfRoad + 2.2);
        ctx.save();
        ctx.translate(lx, ly);
        ctx.scale(1, -1); // unflip text in world coords
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        const textW = ctx.measureText(lm.label).width + 0.9;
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
    const { left, right } = state.sweptEnvelope;
    if (left.length < 2 || right.length < 2) return;

    ctx.save();
    // Draw quad segments so curb-strike sections light up in red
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

    // Crisp outer boundary edges of swept envelope
    ctx.lineWidth = 0.12;
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.65)';
    ctx.beginPath();
    ctx.moveTo(left[0].x, left[0].y);
    for (let i = 1; i < left.length; i++) ctx.lineTo(left[i].x, left[i].y);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(right[0].x, right[0].y);
    for (let i = 1; i < right.length; i++) ctx.lineTo(right[i].x, right[i].y);
    ctx.stroke();

    // Curb strike warning highlights
    if (state.curbStrikes && state.curbStrikes.length > 0) {
      const pulse = 0.55 + 0.45 * Math.sin(performance.now() * 0.008);
      for (const st of state.curbStrikes) {
        ctx.beginPath();
        ctx.arc(st.x, st.y, 0.35 + 0.12 * pulse, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(239, 68, 68, ${0.45 + 0.35 * pulse})`;
        ctx.fill();
        ctx.lineWidth = 0.1;
        ctx.strokeStyle = '#fecaca';
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawTrails(state) {
    const { trails } = state;
    ctx.save();
    if (trails.tractor.length > 1) {
      ctx.beginPath();
      ctx.moveTo(trails.tractor[0].x, trails.tractor[0].y);
      for (let i = 1; i < trails.tractor.length; i++) {
        ctx.lineTo(trails.tractor[i].x, trails.tractor[i].y);
      }
      ctx.lineWidth = 0.1;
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
      ctx.lineWidth = 0.11;
      ctx.strokeStyle =
        state.config.steeringMode === '4ws-sync'
          ? 'rgba(52, 211, 153, 0.85)'
          : 'rgba(248, 113, 113, 0.85)';
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawWheels(wheels, is4ws) {
    const tireLen = 0.72;
    const tireWid = 0.25;
    for (const w of wheels) {
      ctx.save();
      ctx.translate(w.x, w.y);
      ctx.rotate(w.heading);
      ctx.fillStyle = '#0f172a';
      drawRoundedRect(ctx, -tireLen / 2, -tireWid / 2, tireLen, tireWid, 0.06);
      ctx.fill();
      ctx.lineWidth = 0.06;
      ctx.strokeStyle = !w.isFront && is4ws && Math.abs(w.steerRad) > 0.02 ? '#22d3ee' : '#94a3b8';
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawTrain(state, tel) {
    const is4ws = state.config.steeringMode === '4ws-sync';
    const isElectric = state.config.powertrain !== 'diesel';
    const tDims = VEHICLE_DIMS.tractor;
    const cDims = VEHICLE_DIMS.coach;

    // 1. Drawbars & 4WS pantograph linkages underneath bodies
    ctx.save();
    for (const coach of state.coaches) {
      // Main tow drawbar
      ctx.beginPath();
      ctx.moveTo(coach.drawbarStart.x, coach.drawbarStart.y);
      ctx.lineTo(coach.drawbarEnd.x, coach.drawbarEnd.y);
      ctx.lineWidth = 0.16;
      ctx.strokeStyle = '#cbd5e1';
      ctx.stroke();

      // Hitch coupling pin
      ctx.beginPath();
      ctx.arc(coach.drawbarStart.x, coach.drawbarStart.y, 0.16, 0, Math.PI * 2);
      ctx.fillStyle = '#facc15';
      ctx.fill();

      // 4WS Crossed Pantograph Linkage visual indicator along coach chassis
      if (is4ws) {
        const rearAxle = coach.rearAxle;
        const frontAxle = coach.frontAxle;
        const cosH = Math.cos(coach.heading);
        const sinH = Math.sin(coach.heading);
        const halfTrack = 0.42;
        const fL = { x: frontAxle.x - sinH * halfTrack, y: frontAxle.y + cosH * halfTrack };
        const fR = { x: frontAxle.x + sinH * halfTrack, y: frontAxle.y - cosH * halfTrack };
        const rL = { x: rearAxle.x - sinH * halfTrack, y: rearAxle.y + cosH * halfTrack };
        const rR = { x: rearAxle.x + sinH * halfTrack, y: rearAxle.y - cosH * halfTrack };

        ctx.lineWidth = 0.065;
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

    // 2. Passenger Coaches (draw back-to-front)
    for (let i = state.coaches.length - 1; i >= 0; i--) {
      const coach = state.coaches[i];
      drawWheels(coach.wheels, is4ws);

      ctx.save();
      ctx.translate(coach.x, coach.y);
      ctx.rotate(coach.heading);

      const xBack = -cDims.rearOverhangM;
      const len = cDims.lengthM;
      const wid = cDims.widthM;

      // Speed bump jolt highlight
      if (tel.speedBumpJolt > 0.15) {
        ctx.fillStyle = `rgba(250, 204, 21, ${tel.speedBumpJolt * 0.35})`;
        drawRoundedRect(ctx, xBack - 0.15, -wid / 2 - 0.15, len + 0.3, wid + 0.3, 0.38);
        ctx.fill();
      }

      // Coach chassis shell (Mali emerald & sand gold trim)
      ctx.fillStyle = '#0f766e';
      drawRoundedRect(ctx, xBack, -wid / 2, len, wid, 0.3);
      ctx.fill();
      ctx.lineWidth = 0.09;
      ctx.strokeStyle = coach.offTrackM > 0.85 ? '#f87171' : '#5eead4';
      ctx.stroke();

      // Roof canopy / solar PV array in electric mode
      if (isElectric) {
        ctx.fillStyle = '#1e3a8a';
        drawRoundedRect(ctx, xBack + 0.45, -wid / 2 + 0.22, len - 0.9, wid - 0.44, 0.12);
        ctx.fill();
        ctx.strokeStyle = 'rgba(147, 197, 253, 0.45)';
        ctx.lineWidth = 0.04;
        for (let sx = xBack + 1.1; sx < xBack + len - 0.7; sx += 0.85) {
          ctx.beginPath();
          ctx.moveTo(sx, -wid / 2 + 0.22);
          ctx.lineTo(sx, wid / 2 - 0.22);
          ctx.stroke();
        }
      } else {
        ctx.fillStyle = '#115e59';
        drawRoundedRect(ctx, xBack + 0.45, -wid / 2 + 0.25, len - 0.9, wid - 0.5, 0.15);
        ctx.fill();
      }

      // Coach number badge
      ctx.save();
      ctx.translate(cDims.wheelbaseM * 0.5, 0);
      ctx.scale(1, -1);
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 0.75px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`C${i + 1}`, 0, 0);
      ctx.restore();

      ctx.restore();
    }

    // 3. Locomotive Tractor
    const tr = state.tractor;
    drawWheels(tr.wheels, false);

    ctx.save();
    ctx.translate(tr.x, tr.y);
    ctx.rotate(tr.heading);

    const txBack = -tDims.rearOverhangM;
    const tLen = tDims.lengthM;
    const tWid = tDims.widthM;

    // Tractor body
    ctx.fillStyle = isElectric ? '#0d9488' : '#b45309';
    drawRoundedRect(ctx, txBack, -tWid / 2, tLen, tWid, 0.42);
    ctx.fill();
    ctx.lineWidth = 0.1;
    ctx.strokeStyle = '#fde047';
    ctx.stroke();

    // Nose & windshield cab
    ctx.fillStyle = '#0f172a';
    drawRoundedRect(ctx, txBack + tLen - 1.45, -tWid / 2 + 0.22, 0.9, tWid - 0.44, 0.18);
    ctx.fill();

    // Gold Mali racing stripe
    ctx.fillStyle = '#eab308';
    ctx.fillRect(txBack + 0.35, -0.14, tLen - 2.1, 0.28);

    // Headlights
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(txBack + tLen - 0.12, -tWid / 2 + 0.28, 0.14, 0.3);
    ctx.fillRect(txBack + tLen - 0.12, tWid / 2 - 0.58, 0.14, 0.3);

    ctx.restore();
  }

  function drawOverlayHUD(state, tel) {
    ctx.save();

    // 1. Top-left mode & curb status pill
    const is4ws = state.config.steeringMode === '4ws-sync';
    const modeLabel = is4ws ? '4WS FOLLOW-THE-LEADER' : '2WS FIXED-REAR TRAILER';
    const curbLabel = tel.curbCollision ? 'CURB STRIKE!' : 'CURBS CLEAR';

    ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
    const mW = ctx.measureText(modeLabel).width + 20;
    const cW = ctx.measureText(curbLabel).width + 20;

    drawRoundedRect(ctx, 12, 12, mW, 26, 6);
    ctx.fillStyle = is4ws ? 'rgba(13, 148, 136, 0.9)' : 'rgba(217, 119, 6, 0.9)';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.textBaseline = 'middle';
    ctx.fillText(modeLabel, 22, 25);

    drawRoundedRect(ctx, 12 + mW + 8, 12, cW, 26, 6);
    ctx.fillStyle = tel.curbCollision ? 'rgba(220, 38, 38, 0.94)' : 'rgba(21, 128, 61, 0.9)';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillText(curbLabel, 22 + mW + 8, 25);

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

    // 3. Bottom-right metric scale bar (5 m or 10 m)
    const barMeters = cam.scale > 12 ? 5 : 10;
    const barPx = barMeters * cam.scale;
    const bx = widthCss - barPx - 20;
    const by = heightCss - 22;

    drawRoundedRect(ctx, bx - 10, by - 18, barPx + 20, 28, 6);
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
    ctx.font = '600 10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${barMeters} m`, bx + barPx / 2, by - 9);

    ctx.restore();
  }

  function render() {
    const state = sim.getState();
    const tel = sim.getTelemetry();

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawGrid();

    // World transform (Y-up engineering coordinates)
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

  // Initial frame & callback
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

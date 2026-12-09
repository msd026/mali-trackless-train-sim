/**
 * Interactive 2D Vector SVG Engineering Blueprint for the Trackless Train:
 *   - 'mali-full' : 1:1 Mali Commercial Chassis (S355 160x80x6, 3200 mm WB, 260 mm clr, 2650 mm height)
 *   - 'us-mini'   : 1:2.5 US Small-Scale Garage Prototype (2x2" 11ga A36, 5/8" DOM + 1/2"-20 Heim, Imperial + Metric)
 *
 * Views:
 *   - 'all'      : Full engineering drawing sheet (Top Plan + Side Elevation + 4WS Detail)
 *   - 'top'      : Top Plan View
 *   - 'side'     : Side Elevation View
 *   - 'steering' : Enlarged 4WS Synchronized Crossed-Rod Steering Schematic (+alpha -> -alpha)
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

const VIEWBOXES = {
  all: '0 0 1400 940',
  top: '18 14 1364 416',
  side: '18 424 824 468',
  steering: '846 424 536 468',
};

const PROFILE_SPECS = {
  'mali-full': {
    topScale: 92,
    sideScale: 60,
    tractorFrontM: 5.45,
    tractorRearM: 0.95,
    tractorFrontAxM: 4.70,
    tractorRearAxM: 1.70,
    hitchM: 0.72,
    coachFrontM: -0.60,
    coachRearM: -5.80,
    coachFrontAxM: -1.60,
    coachRearAxM: -4.80,
    overallWidthM: 2.05,
    trackWidthM: 1.85,
    frameWidthM: 0.92,
    railThickM: 0.08,
    tireRadiusM: 0.36,
    groundClearanceM: 0.26,
    couplerHeightM: 0.48,
    bodyTopM: 2.44,
    overallHeightM: 2.65,
    halfWheelbaseForTurnM: 1.60,
    topTitle: '1. TOP PLAN VIEW — TRACTOR + COACH #1 CHASSIS & 4WS KINEMATICS (SCALE 1:11)',
    sideTitle: '2. SIDE ELEVATION — CLEARANCE (260 mm), BREAKOVER & SOLAR CANOPY',
    steerTitle: '3. 4WS CROSSED-ROD STEERING SCHEMATIC (S355 + 42CrMo4)',
    titleBlock: 'DWG NO: MTT-CH-001  |  PROJECT: MALI TRACKLESS TRAIN (BAMAKO CORRIDOR)  |  CHASSIS: S355 160x80x6 LADDER + 4WS SYNC  |  ALL DIMENSIONS IN MM',
    dimCoachWB: 'WHEELBASE 3200 mm',
    dimCoachLen: 'COACH LENGTH 5200 mm',
    dimTractorWB: 'TRACTOR WB 3000 mm',
    dimTractorLen: 'TRACTOR 4500 mm',
    dimWidth: 'WIDTH 2050 mm',
    dimTrack: 'TRACK 1850 mm',
    dimHeight: 'HEIGHT 2650 mm',
    dimClearance: '260 mm CLR',
    dimCoupler: 'COUPLER 480 mm',
    bumpLabel: "BAMAKO DOS D'ÂNE (120 mm) — CLEAR",
    steerNote1: 'Crossed X-rods invert front bellcrank motion: +α front steer pulls',
    steerNote2: 'rear axle into -α counter-steer so rear wheels track the front path.',
    pins: [
      { id: 'ladder-frame', num: '1', label: 'S355 Ladder Frame', x: 560, y: 170 },
      { id: 'steering-4ws', num: '2', label: '4WS Crossed Linkage', x: 1110, y: 612 },
      { id: 'front-axle', num: '3', label: 'Front Steering Axle', x: 1142, y: 120 },
      { id: 'leaf-suspension', num: '4', label: 'Leaf Springs + Dampers', x: 174, y: 744 },
      { id: 'tow-coupler', num: '5', label: 'A-Frame Tow Coupler', x: 785, y: 215 },
      { id: 'battery-bay', num: '6', label: 'IP65 LFP Battery Bay', x: 266, y: 760 },
      { id: 'traction-motor', num: '7', label: 'PMSM Motor + Diff', x: 938, y: 215 },
      { id: 'brake-system', num: '8', label: 'Dual Brake Reservoirs', x: 1002, y: 158 },
      { id: 'solar-canopy', num: '9', label: 'Solar PV Canopy', x: 266, y: 616 },
    ],
  },
  'us-mini': {
    // Scaled up cleanly on the drawing sheet so the 1:2.5 prototype fills the blueprint comfortably
    topScale: 215,
    sideScale: 138,
    tractorFrontM: 2.285,
    tractorRearM: 0.435,
    tractorFrontAxM: 1.985,
    tractorRearAxM: 0.735,
    hitchM: 0.30,
    coachFrontM: -0.18,
    coachRearM: -2.23,
    coachFrontAxM: -0.58,
    coachRearAxM: -1.83,
    overallWidthM: 0.98,
    trackWidthM: 0.86,
    frameWidthM: 0.48,
    railThickM: 0.0508,
    tireRadiusM: 0.203,
    groundClearanceM: 0.145,
    couplerHeightM: 0.28,
    bodyTopM: 1.54,
    overallHeightM: 1.65,
    halfWheelbaseForTurnM: 0.625,
    topTitle: '1. TOP PLAN VIEW — KALA-TRAIN MINI-US (1:2.5 GARAGE BUILD, 2x2" 11ga A36 + 5/8" DOM 4WS)',
    sideTitle: '2. SIDE ELEVATION — CLEARANCE 5.7" (145 mm), 1-7/8" BALL HITCH 11.0" (280 mm) & 200W SOLAR',
    steerTitle: '3. 4WS CROSSED-ROD SCHEMATIC (5/8" DOM + 1/2"-20 HEIM)',
    titleBlock: 'DWG NO: KALA-MINI-US-001  |  KALA-TRAIN MINI-US (1:2.5 GARAGE)  |  RAILS: 2x2" 11ga A36  |  RODS: 5/8" DOM + 1/2"-20 HEIM  |  IN / MM',
    dimCoachWB: 'COACH WB 49.2" / 1250 mm',
    dimCoachLen: 'COACH 80.7" / 2050 mm',
    dimTractorWB: 'TRACTOR WB 49.2" / 1250 mm',
    dimTractorLen: 'TRACTOR 72.8" / 1850 mm',
    dimWidth: 'WIDTH 38.6" / 980 mm',
    dimTrack: 'TRACK 33.9" / 860 mm',
    dimHeight: 'CANOPY 65.0" / 1650 mm',
    dimClearance: '5.7" / 145 mm CLR',
    dimCoupler: '11.0" / 280 mm BALL',
    bumpLabel: 'DRIVEWAY APRON / 2" BUMP — CLEAR',
    steerNote1: '5/8" DOM crossed rods + 1/2"-20 Heim joints invert front bellcrank (+α)',
    steerNote2: 'into -α rear counter-steer for tight 2.4 m (7.9 ft) cul-de-sac turns.',
    pins: [
      { id: 'ladder-frame', num: '1', label: '2x2" 11ga A36 Frame', x: 560, y: 170 },
      { id: 'steering-4ws', num: '2', label: '5/8" DOM + Heim 4WS', x: 1110, y: 612 },
      { id: 'front-axle', num: '3', label: '16x6.50-8 Turf Axles', x: 1126, y: 116 },
      { id: 'leaf-suspension', num: '4', label: 'Trailer Leaf + Damper', x: 192, y: 744 },
      { id: 'tow-coupler', num: '5', label: '1-7/8" Ball + 19" A-Frame', x: 760, y: 215 },
      { id: 'battery-bay', num: '6', label: '48V 100Ah LFP Pack', x: 965, y: 215 },
      { id: 'traction-motor', num: '7', label: '5 kW BLDC / 420cc Gas', x: 878, y: 215 },
      { id: 'brake-system', num: '8', label: 'Hyd. Disc Brakes', x: 1002, y: 158 },
      { id: 'solar-canopy', num: '9', label: '200W Renogy Canopy', x: 280, y: 566 },
    ],
  },
};

function el(tag, attrs = {}, parent = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v !== undefined && v !== null) {
      node.setAttribute(k, String(v));
    }
  }
  if (parent) parent.appendChild(node);
  return node;
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function drawDimensionLine(parent, x1, y1, x2, y2, labelText, {
  extOffset = 0,
  textOffset = -8,
  vertical = false,
  color = '#38bdf8',
  fontSize = 11,
} = {}) {
  const g = el('g', { class: 'bp-dim' }, parent);

  if (vertical) {
    const lx = x1 + extOffset;
    el('line', { x1, y1, x2: lx + (extOffset >= 0 ? 6 : -6), y2: y1, stroke: color, 'stroke-width': 0.75, 'stroke-opacity': 0.55 }, g);
    el('line', { x1: x2, y1: y2, x2: lx + (extOffset >= 0 ? 6 : -6), y2: y2, stroke: color, 'stroke-width': 0.75, 'stroke-opacity': 0.55 }, g);
    el('line', {
      x1: lx, y1, x2: lx, y2,
      stroke: color, 'stroke-width': 1.1,
      'marker-start': 'url(#bp-arrow-start)',
      'marker-end': 'url(#bp-arrow-end)',
    }, g);
    const tx = lx + textOffset;
    const ty = (y1 + y2) * 0.5;
    const txt = el('text', {
      x: tx, y: ty,
      fill: color,
      'font-size': fontSize,
      'font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
      'font-weight': '600',
      'text-anchor': 'middle',
      transform: `rotate(-90 ${tx} ${ty})`,
    }, g);
    txt.textContent = labelText;
  } else {
    const ly = y1 + extOffset;
    el('line', { x1, y1, x2: x1, y2: ly + (extOffset >= 0 ? 6 : -6), stroke: color, 'stroke-width': 0.75, 'stroke-opacity': 0.55 }, g);
    el('line', { x1: x2, y1: y2, x2: x2, y2: ly + (extOffset >= 0 ? 6 : -6), stroke: color, 'stroke-width': 0.75, 'stroke-opacity': 0.55 }, g);
    el('line', {
      x1, y1: ly, x2, y2: ly,
      stroke: color, 'stroke-width': 1.1,
      'marker-start': 'url(#bp-arrow-start)',
      'marker-end': 'url(#bp-arrow-end)',
    }, g);
    const txt = el('text', {
      x: (x1 + x2) * 0.5,
      y: ly + textOffset,
      fill: color,
      'font-size': fontSize,
      'font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
      'font-weight': '600',
      'text-anchor': 'middle',
    }, g);
    txt.textContent = labelText;
  }
  return g;
}

export function createChassisBlueprintView(containerEl, onSelectCallout) {
  if (!containerEl) {
    throw new Error('createChassisBlueprintView requires a valid container element.');
  }

  let currentAngleDeg = 0;
  let currentView = 'all';
  let activeCalloutId = null;
  let activeProfile = 'mali-full';

  const wrapper = document.createElement('div');
  wrapper.style.width = '100%';
  wrapper.style.height = '100%';
  wrapper.style.minHeight = '460px';
  wrapper.style.background = '#07111f';
  wrapper.style.borderRadius = '8px';
  wrapper.style.overflow = 'hidden';
  wrapper.style.position = 'relative';
  containerEl.appendChild(wrapper);

  const svg = el('svg', {
    viewBox: VIEWBOXES.all,
    width: '100%',
    height: '100%',
    preserveAspectRatio: 'xMidYMid meet',
    style: 'display:block; user-select:none;',
  }, wrapper);

  // --- SVG Defs ---
  const defs = el('defs', {}, svg);
  const minorGrid = el('pattern', { id: 'bp-grid-minor', width: 20, height: 20, patternUnits: 'userSpaceOnUse' }, defs);
  el('path', { d: 'M 20 0 L 0 0 0 20', fill: 'none', stroke: '#10243e', 'stroke-width': 0.6 }, minorGrid);

  const majorGrid = el('pattern', { id: 'bp-grid-major', width: 100, height: 100, patternUnits: 'userSpaceOnUse' }, defs);
  el('rect', { width: 100, height: 100, fill: 'url(#bp-grid-minor)' }, majorGrid);
  el('path', { d: 'M 100 0 L 0 0 0 100', fill: 'none', stroke: '#1a385c', 'stroke-width': 1.1 }, majorGrid);

  const makeArrowMarker = (id, refX, pathD) => {
    const m = el('marker', {
      id, viewBox: '0 0 10 10', refX, refY: 5,
      markerWidth: 6, markerHeight: 6, orient: 'auto',
    }, defs);
    el('path', { d: pathD, fill: '#38bdf8' }, m);
  };
  makeArrowMarker('bp-arrow-start', 1, 'M 9 2 L 1 5 L 9 8 z');
  makeArrowMarker('bp-arrow-end', 9, 'M 1 2 L 9 5 L 1 8 z');

  el('rect', { x: 0, y: 0, width: 1400, height: 940, fill: '#071426' }, svg);
  el('rect', { x: 0, y: 0, width: 1400, height: 940, fill: 'url(#bp-grid-major)' }, svg);
  el('rect', { x: 14, y: 12, width: 1372, height: 916, fill: 'none', stroke: '#2563eb', 'stroke-opacity': 0.55, 'stroke-width': 1.5 }, svg);

  // Layer roots rebuilt on profile change
  const topPanel = el('g', { id: 'bp-view-top' }, svg);
  const sidePanel = el('g', { id: 'bp-view-side' }, svg);
  const steerPanel = el('g', { id: 'bp-view-steering' }, svg);
  const titleBlock = el('g', { id: 'bp-title-block' }, svg);
  const pinsLayer = el('g', { id: 'bp-callout-pins' }, svg);

  let turningCircleGroup = null;
  let towbarDynamicGroup = null;
  let topSteerDynamicGroup = null;
  let steerDetailDynamicGroup = null;
  let steerReadoutLine1 = null;
  let steerReadoutLine2 = null;
  const pinNodes = new Map();

  function highlightPin(id) {
    activeCalloutId = id || null;
    pinNodes.forEach((nodes, pinId) => {
      const isSelected = pinId === activeCalloutId;
      nodes.circle.setAttribute('stroke', isSelected ? '#38bdf8' : '#f59e0b');
      nodes.circle.setAttribute('fill', isSelected ? '#0284c7' : '#0f172a');
      nodes.ring.setAttribute('stroke-opacity', isSelected ? '1' : '0');
      nodes.tagBg.setAttribute('stroke', isSelected ? '#38bdf8' : '#334155');
    });
  }

  function buildStaticPanelsForProfile() {
    const S = PROFILE_SPECS[activeProfile];
    topPanel.innerHTML = '';
    sidePanel.innerHTML = '';
    steerPanel.innerHTML = '';
    titleBlock.innerHTML = '';
    pinsLayer.innerHTML = '';
    pinNodes.clear();

    // =========================================================================
    // VIEW 1: TOP PLAN VIEW
    // =========================================================================
    el('rect', { x: 24, y: 20, width: 1352, height: 398, fill: '#071426', 'fill-opacity': 0.35, stroke: '#1e3a5f', 'stroke-width': 1.1 }, topPanel);
    const topTitle = el('text', {
      x: 38, y: 42, fill: '#7dd3fc',
      'font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
      'font-size': 13, 'font-weight': '700', 'letter-spacing': '0.07em',
    }, topPanel);
    topTitle.textContent = S.topTitle;

    const TOP_SCALE = S.topScale;
    const topX = (m) => 720 + m * TOP_SCALE;
    el('line', {
      x1: 120, y1: 215, x2: 1300, y2: 215,
      stroke: '#38bdf8', 'stroke-opacity': 0.38, 'stroke-width': 1,
      'stroke-dasharray': '14 4 3 4',
    }, topPanel);

    turningCircleGroup = el('g', { id: 'bp-turning-circles' }, topPanel);

    const cX0 = topX(S.coachRearM);
    const cLenPx = (S.coachFrontM - S.coachRearM) * TOP_SCALE;
    const cHalfW = (S.overallWidthM * 0.5) * TOP_SCALE;

    el('rect', {
      x: cX0, y: 215 - cHalfW, width: cLenPx, height: cHalfW * 2,
      fill: '#0c213d', 'fill-opacity': 0.45,
      stroke: '#60a5fa', 'stroke-width': 1.2, 'stroke-dasharray': '6 3',
    }, topPanel);

    const railHalf = (S.frameWidthM * 0.5) * TOP_SCALE;
    const railThick = S.railThickM * TOP_SCALE;
    [-railHalf, railHalf - railThick].forEach((dy) => {
      el('rect', {
        x: cX0 + 8, y: 215 + dy, width: cLenPx - 16, height: railThick,
        fill: '#1e3a5f', stroke: '#93c5fd', 'stroke-width': 1.1,
      }, topPanel);
    });

    const coachMid = (S.coachFrontM + S.coachRearM) * 0.5;
    for (let i = 0; i < 5; i++) {
      const cx = S.coachRearM + 0.16 * (S.coachFrontM - S.coachRearM) + (i / 4) * 0.68 * (S.coachFrontM - S.coachRearM);
      el('rect', {
        x: topX(cx) - 4, y: 215 - railHalf, width: 8, height: railHalf * 2,
        fill: '#1e3a5f', stroke: '#93c5fd', 'stroke-width': 0.9,
      }, topPanel);
    }

    if (activeProfile === 'mali-full') {
      el('rect', {
        x: topX(-4.32), y: 215 - 0.39 * TOP_SCALE, width: 2.25 * TOP_SCALE, height: 0.78 * TOP_SCALE,
        fill: '#0f766e', 'fill-opacity': 0.28, stroke: '#2dd4bf', 'stroke-width': 1.1, 'stroke-dasharray': '4 2',
      }, topPanel);
    }

    // Tractor body & frame
    const tX0 = topX(S.tractorRearM);
    const tLenPx = (S.tractorFrontM - S.tractorRearM) * TOP_SCALE;
    el('rect', {
      x: tX0, y: 215 - cHalfW * 0.94, width: tLenPx, height: cHalfW * 1.88,
      rx: 12,
      fill: '#0c213d', 'fill-opacity': 0.45,
      stroke: '#60a5fa', 'stroke-width': 1.2, 'stroke-dasharray': '6 3',
    }, topPanel);

    [-railHalf, railHalf - railThick].forEach((dy) => {
      el('rect', {
        x: tX0 + 6, y: 215 + dy, width: tLenPx - 12, height: railThick,
        fill: '#1e3a5f', stroke: '#93c5fd', 'stroke-width': 1.1,
      }, topPanel);
    });

    for (let i = 0; i < 5; i++) {
      const tx = S.tractorRearM + 0.14 * (S.tractorFrontM - S.tractorRearM) + (i / 4) * 0.72 * (S.tractorFrontM - S.tractorRearM);
      el('rect', {
        x: topX(tx) - 4, y: 215 - railHalf, width: 8, height: railHalf * 2,
        fill: '#1e3a5f', stroke: '#93c5fd', 'stroke-width': 0.9,
      }, topPanel);
    }

    // Powertrain footprint on Tractor
    const motorX = activeProfile === 'mali-full' ? topX(2.42) : topX(1.02);
    el('rect', {
      x: motorX, y: 215 - 15, width: 42, height: 30, rx: 4,
      fill: '#0284c7', 'fill-opacity': 0.35, stroke: '#38bdf8', 'stroke-width': 1.1,
    }, topPanel);
    el('line', {
      x1: motorX, y1: 215, x2: topX(S.tractorRearAxM), y2: 215,
      stroke: '#bae6fd', 'stroke-width': 3,
    }, topPanel);
    el('circle', {
      cx: topX(S.tractorRearAxM), cy: 215, r: 12,
      fill: '#1e293b', stroke: '#38bdf8', 'stroke-width': 1.2,
    }, topPanel);

    if (activeProfile === 'us-mini') {
      // 48V 100Ah battery box under tractor seat
      el('rect', {
        x: topX(1.18), y: 215 - 24, width: 64, height: 48, rx: 4,
        fill: '#1d4ed8', 'fill-opacity': 0.32, stroke: '#60a5fa', 'stroke-width': 1.1, 'stroke-dasharray': '4 2',
      }, topPanel);
    } else {
      el('rect', {
        x: topX(2.96), y: 215 - 64, width: 52, height: 14, rx: 6,
        fill: '#1d4ed8', 'fill-opacity': 0.4, stroke: '#60a5fa', 'stroke-width': 1,
      }, topPanel);
    }

    towbarDynamicGroup = el('g', { id: 'bp-top-towbar' }, topPanel);

    const halfTrackPx = (S.trackWidthM * 0.5) * TOP_SCALE;
    [S.tractorFrontAxM, S.tractorRearAxM, S.coachFrontAxM, S.coachRearAxM].forEach((axM) => {
      el('line', {
        x1: topX(axM), y1: 215 - halfTrackPx + 10,
        x2: topX(axM), y2: 215 + halfTrackPx - 10,
        stroke: '#94a3b8', 'stroke-width': 5,
      }, topPanel);
    });

    topSteerDynamicGroup = el('g', { id: 'bp-top-steering' }, topPanel);

    drawDimensionLine(topPanel, topX(S.coachRearAxM), 215 + cHalfW + 10, topX(S.coachFrontAxM), 215 + cHalfW + 10, S.dimCoachWB, { extOffset: 24, textOffset: 14 });
    drawDimensionLine(topPanel, topX(S.coachRearM), 215 + cHalfW + 10, topX(S.coachFrontM), 215 + cHalfW + 10, S.dimCoachLen, { extOffset: 54, textOffset: 14 });
    drawDimensionLine(topPanel, topX(S.tractorRearAxM), 215 + cHalfW + 10, topX(S.tractorFrontAxM), 215 + cHalfW + 10, S.dimTractorWB, { extOffset: 24, textOffset: 14 });
    drawDimensionLine(topPanel, topX(S.tractorRearM), 215 + cHalfW + 10, topX(S.tractorFrontM), 215 + cHalfW + 10, S.dimTractorLen, { extOffset: 54, textOffset: 14 });
    drawDimensionLine(topPanel, topX(S.coachRearM) - 10, 215 - cHalfW, topX(S.coachRearM) - 10, 215 + cHalfW, S.dimWidth, { vertical: true, extOffset: -42, textOffset: -8 });
    drawDimensionLine(topPanel, topX(S.tractorFrontAxM) + 28, 215 - halfTrackPx, topX(S.tractorFrontAxM) + 28, 215 + halfTrackPx, S.dimTrack, { vertical: true, extOffset: 38, textOffset: 14 });

    // =========================================================================
    // VIEW 2: SIDE ELEVATION VIEW
    // =========================================================================
    el('rect', { x: 24, y: 430, width: 812, height: 456, fill: '#071426', 'fill-opacity': 0.35, stroke: '#1e3a5f', 'stroke-width': 1.1 }, sidePanel);
    const sideTitle = el('text', {
      x: 38, y: 452, fill: '#7dd3fc',
      'font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
      'font-size': 12.5, 'font-weight': '700', 'letter-spacing': '0.06em',
    }, sidePanel);
    sideTitle.textContent = S.sideTitle;

    const SIDE_SCALE = S.sideScale;
    const sideX = (m) => 445 + m * SIDE_SCALE;
    const sideY = (m) => 795 - m * SIDE_SCALE;

    el('line', { x1: 48, y1: sideY(0), x2: 810, y2: sideY(0), stroke: '#94a3b8', 'stroke-width': 1.6 }, sidePanel);
    const bumpX = sideX(coachMid);
    const bumpPeak = activeProfile === 'mali-full' ? 0.20 : 0.08;
    el('path', {
      d: `M ${bumpX - 36} ${sideY(0)} Q ${bumpX} ${sideY(bumpPeak)} ${bumpX + 36} ${sideY(0)} Z`,
      fill: '#f59e0b', 'fill-opacity': 0.25, stroke: '#fbbf24', 'stroke-width': 1.3,
    }, sidePanel);
    const bumpLbl = el('text', {
      x: bumpX, y: sideY(0) + 16, fill: '#fbbf24',
      'font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
      'font-size': 9.5, 'text-anchor': 'middle',
    }, sidePanel);
    bumpLbl.textContent = S.bumpLabel;

    el('line', {
      x1: sideX(S.coachRearAxM), y1: sideY(0), x2: sideX(coachMid), y2: sideY(S.groundClearanceM),
      stroke: '#2dd4bf', 'stroke-width': 1, 'stroke-dasharray': '4 3',
    }, sidePanel);
    el('line', {
      x1: sideX(S.coachFrontAxM), y1: sideY(0), x2: sideX(coachMid), y2: sideY(S.groundClearanceM),
      stroke: '#2dd4bf', 'stroke-width': 1, 'stroke-dasharray': '4 3',
    }, sidePanel);

    el('line', {
      x1: sideX(S.coachRearM + 0.15), y1: sideY(S.groundClearanceM),
      x2: sideX(S.tractorFrontM - 0.15), y2: sideY(S.groundClearanceM),
      stroke: '#2dd4bf', 'stroke-opacity': 0.45, 'stroke-width': 0.9, 'stroke-dasharray': '8 4',
    }, sidePanel);

    // Coach side body & frame
    const frameBotM = activeProfile === 'mali-full' ? 0.48 : 0.28;
    const frameTopM = activeProfile === 'mali-full' ? 0.64 : 0.33;
    el('rect', {
      x: sideX(S.coachRearM), y: sideY(S.bodyTopM),
      width: (S.coachFrontM - S.coachRearM) * SIDE_SCALE,
      height: (S.bodyTopM - frameTopM) * SIDE_SCALE,
      fill: '#0c213d', 'fill-opacity': 0.35, stroke: '#60a5fa', 'stroke-width': 1.2,
    }, sidePanel);
    el('rect', {
      x: sideX(S.coachRearM), y: sideY(frameTopM),
      width: (S.coachFrontM - S.coachRearM) * SIDE_SCALE,
      height: (frameTopM - frameBotM) * SIDE_SCALE,
      fill: '#1e3a5f', stroke: '#93c5fd', 'stroke-width': 1.1,
    }, sidePanel);

    if (activeProfile === 'mali-full') {
      el('rect', {
        x: sideX(-4.32), y: sideY(0.48), width: 2.25 * SIDE_SCALE, height: 0.22 * SIDE_SCALE,
        fill: '#0f766e', 'fill-opacity': 0.45, stroke: '#2dd4bf', 'stroke-width': 1.3,
      }, sidePanel);
    } else {
      // Under-seat 48V 100Ah LFP pack on Tractor
      el('rect', {
        x: sideX(1.06), y: sideY(0.50), width: 0.52 * SIDE_SCALE, height: 0.22 * SIDE_SCALE,
        fill: '#1d4ed8', 'fill-opacity': 0.55, stroke: '#60a5fa', 'stroke-width': 1.3,
      }, sidePanel);
    }

    // Coach Solar Canopy
    el('rect', {
      x: sideX(S.coachRearM + 0.15), y: sideY(S.overallHeightM),
      width: (S.coachFrontM - S.coachRearM - 0.30) * SIDE_SCALE,
      height: (S.overallHeightM - S.bodyTopM) * SIDE_SCALE,
      fill: '#0f172a', stroke: '#38bdf8', 'stroke-width': 1.2,
    }, sidePanel);

    // Tractor frame & cab
    el('rect', {
      x: sideX(S.tractorRearM), y: sideY(frameTopM),
      width: (S.tractorFrontM - S.tractorRearM) * SIDE_SCALE,
      height: (frameTopM - frameBotM) * SIDE_SCALE,
      fill: '#1e3a5f', stroke: '#93c5fd', 'stroke-width': 1.1,
    }, sidePanel);
    const cabBackM = activeProfile === 'mali-full' ? 2.70 : 0.85;
    const cabMidM = activeProfile === 'mali-full' ? 4.30 : 1.85;
    const hoodM = activeProfile === 'mali-full' ? 4.60 : 2.02;
    const hoodY = activeProfile === 'mali-full' ? 1.42 : 0.72;
    el('path', {
      d: `M ${sideX(cabBackM)} ${sideY(frameTopM)} L ${sideX(S.tractorFrontM)} ${sideY(frameTopM)} L ${sideX(S.tractorFrontM)} ${sideY(hoodY - 0.05)} L ${sideX(hoodM)} ${sideY(hoodY)} L ${sideX(cabMidM)} ${sideY(S.bodyTopM)} L ${sideX(cabBackM)} ${sideY(S.bodyTopM)} Z`,
      fill: '#0c213d', 'fill-opacity': 0.4, stroke: '#60a5fa', 'stroke-width': 1.2,
    }, sidePanel);

    // Coupler
    el('line', { x1: sideX(S.coachFrontM), y1: sideY(frameBotM + 0.02), x2: sideX(S.hitchM), y2: sideY(S.couplerHeightM), stroke: '#f97316', 'stroke-width': 4 }, sidePanel);
    el('circle', { cx: sideX(S.hitchM), cy: sideY(S.couplerHeightM), r: 5, fill: '#f97316', stroke: '#fff7ed', 'stroke-width': 1 }, sidePanel);
    el('line', { x1: sideX(S.hitchM), y1: sideY(S.couplerHeightM), x2: sideX(S.tractorRearM), y2: sideY(frameBotM + 0.04), stroke: '#f97316', 'stroke-width': 3.5 }, sidePanel);

    // Wheels & suspension
    [S.coachRearAxM, S.coachFrontAxM, S.tractorRearAxM, S.tractorFrontAxM].forEach((wx) => {
      const cx = sideX(wx);
      const cy = sideY(S.tireRadiusM);
      const r = S.tireRadiusM * SIDE_SCALE;
      el('path', {
        d: `M ${cx - 22} ${sideY(frameBotM)} Q ${cx} ${sideY(S.tireRadiusM + 0.02)} ${cx + 22} ${sideY(frameBotM)}`,
        fill: 'none', stroke: '#60a5fa', 'stroke-width': 3,
      }, sidePanel);
      el('line', { x1: cx + 4, y1: sideY(S.tireRadiusM + 0.02), x2: cx + 14, y2: sideY(frameTopM + 0.05), stroke: '#38bdf8', 'stroke-width': 2.5 }, sidePanel);
      el('circle', { cx, cy, r, fill: '#0b1526', stroke: '#cbd5e1', 'stroke-width': 2 }, sidePanel);
      el('circle', { cx, cy, r: r * 0.52, fill: '#1e293b', stroke: '#94a3b8', 'stroke-width': 1.4 }, sidePanel);
      el('circle', { cx, cy, r: 3.5, fill: '#38bdf8' }, sidePanel);
    });

    drawDimensionLine(sidePanel, sideX(S.coachRearM) - 6, sideY(S.overallHeightM), sideX(S.coachRearM) - 6, sideY(0), S.dimHeight, { vertical: true, extOffset: -36, textOffset: -8 });
    drawDimensionLine(sidePanel, sideX(coachMid + 0.35), sideY(S.groundClearanceM), sideX(coachMid + 0.35), sideY(0), S.dimClearance, { vertical: true, extOffset: 16, textOffset: 14, fontSize: 10, color: '#2dd4bf' });
    drawDimensionLine(sidePanel, sideX(S.hitchM), sideY(S.couplerHeightM), sideX(S.hitchM), sideY(0), S.dimCoupler, { vertical: true, extOffset: 18, textOffset: 14, fontSize: 10, color: '#fb923c' });

    // =========================================================================
    // VIEW 3: 4WS SYNCHRONIZED STEERING DETAIL
    // =========================================================================
    el('rect', { x: 852, y: 430, width: 524, height: 456, fill: '#071426', 'fill-opacity': 0.35, stroke: '#1e3a5f', 'stroke-width': 1.1 }, steerPanel);
    const steerTitle = el('text', {
      x: 866, y: 452, fill: '#7dd3fc',
      'font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
      'font-size': 12.5, 'font-weight': '700', 'letter-spacing': '0.06em',
    }, steerPanel);
    steerTitle.textContent = S.steerTitle;

    steerDetailDynamicGroup = el('g', { id: 'bp-steer-detail-dynamic' }, steerPanel);

    el('rect', {
      x: 868, y: 766, width: 492, height: 106, rx: 4,
      fill: '#0a1c34', stroke: '#1e3a5f', 'stroke-width': 1,
    }, steerPanel);

    steerReadoutLine1 = el('text', {
      x: 882, y: 790, fill: '#fbbf24',
      'font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
      'font-size': 12, 'font-weight': '700',
    }, steerPanel);

    steerReadoutLine2 = el('text', {
      x: 882, y: 811, fill: '#38bdf8',
      'font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
      'font-size': 11,
    }, steerPanel);

    const steerNoteLine1 = el('text', {
      x: 882, y: 834, fill: '#cbd5e1',
      'font-family': 'ui-sans-serif, system-ui, sans-serif',
      'font-size': 11,
    }, steerPanel);
    steerNoteLine1.textContent = S.steerNote1;

    const steerNoteLine2 = el('text', {
      x: 882, y: 852, fill: '#cbd5e1',
      'font-family': 'ui-sans-serif, system-ui, sans-serif',
      'font-size': 11,
    }, steerPanel);
    steerNoteLine2.textContent = S.steerNote2;

    // =========================================================================
    // TITLE BLOCK
    // =========================================================================
    el('rect', { x: 24, y: 894, width: 1352, height: 28, fill: '#0a192f', stroke: '#1e3a5f', 'stroke-width': 1 }, titleBlock);
    const tbText = el('text', {
      x: 38, y: 912, fill: '#94a3b8',
      'font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
      'font-size': 10.5,
    }, titleBlock);
    tbText.textContent = S.titleBlock;

    // =========================================================================
    // CALLOUT PINS
    // =========================================================================
    S.pins.forEach((pin) => {
      const g = el('g', { style: 'cursor: pointer;', 'data-callout-id': pin.id }, pinsLayer);
      const ring = el('circle', { cx: pin.x, cy: pin.y, r: 15, fill: 'none', stroke: '#38bdf8', 'stroke-width': 1.5, 'stroke-opacity': 0 }, g);
      const circle = el('circle', { cx: pin.x, cy: pin.y, r: 11, fill: '#0f172a', stroke: '#f59e0b', 'stroke-width': 1.8 }, g);
      const numTxt = el('text', {
        x: pin.x, y: pin.y + 4, fill: '#fef3c7',
        'font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
        'font-size': 11, 'font-weight': '700', 'text-anchor': 'middle',
      }, g);
      numTxt.textContent = pin.num;

      const tagBg = el('rect', {
        x: pin.x + 14, y: pin.y - 10, width: pin.label.length * 6.4 + 12, height: 19, rx: 3,
        fill: '#091526', 'fill-opacity': 0.88, stroke: '#334155', 'stroke-width': 0.9,
      }, g);
      const tagTxt = el('text', {
        x: pin.x + 20, y: pin.y + 3, fill: '#e2e8f0',
        'font-family': 'ui-sans-serif, system-ui, sans-serif',
        'font-size': 10, 'font-weight': '600',
      }, g);
      tagTxt.textContent = pin.label;

      g.addEventListener('mouseenter', () => {
        circle.setAttribute('stroke', '#38bdf8');
        ring.setAttribute('stroke-opacity', '0.7');
      });
      g.addEventListener('mouseleave', () => {
        if (activeCalloutId !== pin.id) {
          circle.setAttribute('stroke', '#f59e0b');
          ring.setAttribute('stroke-opacity', '0');
        }
      });
      g.addEventListener('click', () => {
        highlightPin(pin.id);
        if (typeof onSelectCallout === 'function') {
          onSelectCallout(pin.id);
        }
      });

      pinNodes.set(pin.id, { g, ring, circle, tagBg });
    });

    if (activeCalloutId) {
      highlightPin(activeCalloutId);
    }
  }

  // =========================================================================
  // DYNAMIC STEERING ARTICULATION (TOP PLAN + 4WS DETAIL)
  // =========================================================================
  function renderDynamicSteering(deg) {
    const S = PROFILE_SPECS[activeProfile];
    const TOP_SCALE = S.topScale;
    const topX = (m) => 720 + m * TOP_SCALE;
    const halfTrackPx = (S.trackWidthM * 0.5) * TOP_SCALE;

    const clampedDeg = clamp(Number(deg) || 0, -35, 35);
    const rad = (clampedDeg * Math.PI) / 180;

    topSteerDynamicGroup.innerHTML = '';
    towbarDynamicGroup.innerHTML = '';
    turningCircleGroup.innerHTML = '';

    // Towbar A-frame articulation
    const hitchSvgX = topX(S.hitchM);
    const hitchSvgY = 215;
    const coachEdgeX = topX(S.coachFrontM);
    const towYaw = -rad * 0.25;
    const dxArm = coachEdgeX - hitchSvgX;
    const rotPt = (dx, dy) => ({
      x: hitchSvgX + dx * Math.cos(towYaw) - dy * Math.sin(towYaw),
      y: hitchSvgY + dx * Math.sin(towYaw) + dy * Math.cos(towYaw),
    });
    const armSpreadM = activeProfile === 'mali-full' ? 0.38 : 0.20;
    const pLeftArm = rotPt(dxArm, -armSpreadM * TOP_SCALE);
    const pRightArm = rotPt(dxArm, armSpreadM * TOP_SCALE);
    el('line', { x1: hitchSvgX, y1: hitchSvgY, x2: pLeftArm.x, y2: pLeftArm.y, stroke: '#f97316', 'stroke-width': 3.5 }, towbarDynamicGroup);
    el('line', { x1: hitchSvgX, y1: hitchSvgY, x2: pRightArm.x, y2: pRightArm.y, stroke: '#f97316', 'stroke-width': 3.5 }, towbarDynamicGroup);
    el('circle', { cx: hitchSvgX, cy: hitchSvgY, r: 6, fill: '#f97316', stroke: '#fff7ed', 'stroke-width': 1.2 }, towbarDynamicGroup);

    const draw4WSUnit = (frontM, rearM, steerScale) => {
      const fAlpha = clampedDeg * steerScale;
      const rAlpha = -fAlpha;
      const fX = topX(frontM);
      const rX = topX(rearM);
      const svgSteerFront = -fAlpha;
      const svgSteerRear = -rAlpha;

      const wheelLen = activeProfile === 'mali-full' ? 48 : 54;
      const wheelW = activeProfile === 'mali-full' ? 18 : 24;

      const drawAxleWheels = (axX, svgDeg, isDual) => {
        [-halfTrackPx, halfTrackPx].forEach((dy) => {
          const wy = 215 + dy;
          const wg = el('g', { transform: `rotate(${svgDeg.toFixed(2)} ${axX} ${wy})` }, topSteerDynamicGroup);
          if (isDual) {
            el('rect', { x: axX - 24, y: wy - 14, width: 48, height: 12, rx: 3, fill: '#0f172a', stroke: '#e2e8f0', 'stroke-width': 1.5 }, wg);
            el('rect', { x: axX - 24, y: wy + 2, width: 48, height: 12, rx: 3, fill: '#0f172a', stroke: '#e2e8f0', 'stroke-width': 1.5 }, wg);
          } else {
            el('rect', { x: axX - wheelLen * 0.5, y: wy - wheelW * 0.5, width: wheelLen, height: wheelW, rx: 4, fill: '#0f172a', stroke: '#e2e8f0', 'stroke-width': 1.6 }, wg);
          }
          el('circle', { cx: axX, cy: wy, r: 3, fill: '#f59e0b' }, wg);
        });
      };

      drawAxleWheels(fX, svgSteerFront, false);
      drawAxleWheels(rX, svgSteerRear, activeProfile === 'mali-full' && frontM > 0);

      const bellOffset = 18;
      const fRad = (svgSteerFront * Math.PI) / 180;
      const rRad = (svgSteerRear * Math.PI) / 180;
      const fTop = { x: fX - 16 - Math.sin(fRad) * -bellOffset, y: 215 + Math.cos(fRad) * -bellOffset };
      const fBot = { x: fX - 16 - Math.sin(fRad) * bellOffset, y: 215 + Math.cos(fRad) * bellOffset };
      const rTop = { x: rX + 16 - Math.sin(rRad) * -bellOffset, y: 215 + Math.cos(rRad) * -bellOffset };
      const rBot = { x: rX + 16 - Math.sin(rRad) * bellOffset, y: 215 + Math.cos(rRad) * bellOffset };

      el('line', { x1: fTop.x, y1: fTop.y, x2: fBot.x, y2: fBot.y, stroke: '#fbbf24', 'stroke-width': 2.6 }, topSteerDynamicGroup);
      el('line', { x1: rTop.x, y1: rTop.y, x2: rBot.x, y2: rBot.y, stroke: '#fbbf24', 'stroke-width': 2.6 }, topSteerDynamicGroup);
      el('line', { x1: fTop.x, y1: fTop.y, x2: rBot.x, y2: rBot.y, stroke: '#f59e0b', 'stroke-width': 2, 'stroke-opacity': 0.9 }, topSteerDynamicGroup);
      el('line', { x1: fBot.x, y1: fBot.y, x2: rTop.x, y2: rTop.y, stroke: '#f59e0b', 'stroke-width': 2, 'stroke-opacity': 0.9 }, topSteerDynamicGroup);
    };

    draw4WSUnit(S.tractorFrontAxM, S.tractorRearAxM, 1.0);
    draw4WSUnit(S.coachFrontAxM, S.coachRearAxM, 0.9);

    if (Math.abs(clampedDeg) >= 2) {
      const halfWB = (S.tractorFrontAxM - S.tractorRearAxM) * 0.5;
      const rTurnM = halfWB / Math.tan(Math.abs(rad));
      const signY = clampedDeg > 0 ? -1 : 1;
      const icrX = topX((S.tractorFrontAxM + S.tractorRearAxM) * 0.5);
      const icrY = 215 + signY * rTurnM * TOP_SCALE;
      const rOuterPx = (rTurnM + S.overallWidthM * 0.5) * TOP_SCALE;
      const rInnerPx = Math.max(20, (rTurnM - S.overallWidthM * 0.5) * TOP_SCALE);

      el('circle', {
        cx: icrX, cy: icrY, r: rOuterPx,
        fill: 'none', stroke: '#2dd4bf', 'stroke-width': 1, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.5,
      }, turningCircleGroup);
      el('circle', {
        cx: icrX, cy: icrY, r: rInnerPx,
        fill: 'none', stroke: '#2dd4bf', 'stroke-width': 1, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.4,
      }, turningCircleGroup);
    }

    // View 3: Enlarged 4WS Synchronized Steering Schematic
    steerDetailDynamicGroup.innerHTML = '';
    const schCenterY = 610;
    const frontAxX = 1235;
    const rearAxX = 995;
    const kpHalfY = 92;

    el('line', { x1: frontAxX, y1: schCenterY - kpHalfY, x2: frontAxX, y2: schCenterY + kpHalfY, stroke: '#64748b', 'stroke-width': 7 }, steerDetailDynamicGroup);
    el('line', { x1: rearAxX, y1: schCenterY - kpHalfY, x2: rearAxX, y2: schCenterY + kpHalfY, stroke: '#64748b', 'stroke-width': 7 }, steerDetailDynamicGroup);
    el('line', { x1: 895, y1: schCenterY, x2: 1335, y2: schCenterY, stroke: '#38bdf8', 'stroke-opacity': 0.35, 'stroke-width': 1, 'stroke-dasharray': '10 4 3 4' }, steerDetailDynamicGroup);

    const drawSchematicAxle = (axX, steerDeg, label, color) => {
      const svgDeg = -steerDeg;
      const steerRad = (svgDeg * Math.PI) / 180;
      const armLen = 30;
      const armEnd = [];

      [-kpHalfY, kpHalfY].forEach((dy) => {
        const wy = schCenterY + dy;
        const wg = el('g', { transform: `rotate(${svgDeg.toFixed(2)} ${axX} ${wy})` }, steerDetailDynamicGroup);
        el('rect', { x: axX - 28, y: wy - 11, width: 56, height: 22, rx: 4, fill: '#0f172a', stroke: color, 'stroke-width': 2 }, wg);
        const dir = axX > 1115 ? -1 : 1;
        el('line', { x1: axX, y1: wy, x2: axX + dir * armLen, y2: wy, stroke: '#fbbf24', 'stroke-width': 3 }, wg);
        el('circle', { cx: axX, cy: wy, r: 4, fill: '#fbbf24' }, wg);
        armEnd.push({
          x: axX + dir * armLen * Math.cos(steerRad),
          y: wy + dir * armLen * Math.sin(steerRad),
        });
      });

      el('line', { x1: armEnd[0].x, y1: armEnd[0].y, x2: armEnd[1].x, y2: armEnd[1].y, stroke: '#f59e0b', 'stroke-width': 2.8 }, steerDetailDynamicGroup);
      const lbl = el('text', {
        x: axX, y: schCenterY - kpHalfY - 22, fill: color,
        'font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
        'font-size': 11, 'font-weight': '700', 'text-anchor': 'middle',
      }, steerDetailDynamicGroup);
      lbl.textContent = label;
      return { steerRad };
    };

    const frontSign = clampedDeg >= 0 ? '+' : '';
    const rearDeg = -clampedDeg;
    const rearSign = rearDeg >= 0 ? '+' : '';

    const fSch = drawSchematicAxle(frontAxX, clampedDeg, `FRONT (${frontSign}${clampedDeg.toFixed(1)}°)`, '#38bdf8');
    const rSch = drawSchematicAxle(rearAxX, rearDeg, `REAR (${rearSign}${rearDeg.toFixed(1)}°)`, '#2dd4bf');

    const bellR = 32;
    const fBellPivotX = frontAxX - 42;
    const rBellPivotX = rearAxX + 42;
    const fTop = { x: fBellPivotX + Math.sin(fSch.steerRad) * bellR, y: schCenterY - Math.cos(fSch.steerRad) * bellR };
    const fBot = { x: fBellPivotX - Math.sin(fSch.steerRad) * bellR, y: schCenterY + Math.cos(fSch.steerRad) * bellR };
    const rTop = { x: rBellPivotX + Math.sin(rSch.steerRad) * bellR, y: schCenterY - Math.cos(rSch.steerRad) * bellR };
    const rBot = { x: rBellPivotX - Math.sin(rSch.steerRad) * bellR, y: schCenterY + Math.cos(rSch.steerRad) * bellR };

    el('line', { x1: fTop.x, y1: fTop.y, x2: rBot.x, y2: rBot.y, stroke: '#f97316', 'stroke-width': 3.2 }, steerDetailDynamicGroup);
    el('line', { x1: fBot.x, y1: fBot.y, x2: rTop.x, y2: rTop.y, stroke: '#fbbf24', 'stroke-width': 3.2 }, steerDetailDynamicGroup);
    el('line', { x1: fTop.x, y1: fTop.y, x2: fBot.x, y2: fBot.y, stroke: '#e2e8f0', 'stroke-width': 4 }, steerDetailDynamicGroup);
    el('line', { x1: rTop.x, y1: rTop.y, x2: rBot.x, y2: rBot.y, stroke: '#e2e8f0', 'stroke-width': 4 }, steerDetailDynamicGroup);
    [fTop, fBot, rTop, rBot].forEach((pt) => {
      el('circle', { cx: pt.x, cy: pt.y, r: 4.5, fill: '#f59e0b', stroke: '#0f172a', 'stroke-width': 1.2 }, steerDetailDynamicGroup);
    });
    el('circle', { cx: fBellPivotX, cy: schCenterY, r: 5, fill: '#38bdf8' }, steerDetailDynamicGroup);
    el('circle', { cx: rBellPivotX, cy: schCenterY, r: 5, fill: '#2dd4bf' }, steerDetailDynamicGroup);

    const absRad = Math.abs(rad);
    const halfWB = S.halfWheelbaseForTurnM;
    let turnRadiusStr;
    if (absRad < 0.015) {
      turnRadiusStr = '∞ (STRAIGHT TRACKING)';
    } else if (activeProfile === 'us-mini') {
      const r4 = halfWB / Math.tan(absRad);
      const r2 = (halfWB * 2) / Math.tan(absRad);
      turnRadiusStr = `R = ${r4.toFixed(1)} m / ${(r4 * 3.28084).toFixed(1)} ft (vs ${r2.toFixed(1)} m 2WS)`;
    } else {
      turnRadiusStr = `R = ${(halfWB / Math.tan(absRad)).toFixed(1)} m (vs ${((halfWB * 2) / Math.tan(absRad)).toFixed(1)} m 2WS)`;
    }

    steerReadoutLine1.textContent = `FRONT: ${frontSign}${clampedDeg.toFixed(1)}°  |  REAR: ${rearSign}${rearDeg.toFixed(1)}° (SYNCHRONIZED 4WS)`;
    steerReadoutLine2.textContent = activeProfile === 'us-mini'
      ? `MINI-US 49.2" WB TURN RADIUS: ${turnRadiusStr}`
      : `COACH 3.2m WB TURN RADIUS: ${turnRadiusStr}`;
  }

  buildStaticPanelsForProfile();
  renderDynamicSteering(0);

  return {
    setScaleProfile(profile) {
      const next = profile === 'us-mini' ? 'us-mini' : 'mali-full';
      if (next === activeProfile) return;
      activeProfile = next;
      buildStaticPanelsForProfile();
      renderDynamicSteering(currentAngleDeg);
    },

    setSteeringAngle(deg) {
      currentAngleDeg = clamp(Number(deg) || 0, -35, 35);
      renderDynamicSteering(currentAngleDeg);
    },

    setView(viewName) {
      const next = VIEWBOXES[viewName] ? viewName : 'all';
      currentView = next;
      svg.setAttribute('viewBox', VIEWBOXES[currentView]);
    },

    selectCallout(id) {
      highlightPin(id);
    },

    destroy() {
      if (wrapper.parentNode === containerEl) {
        containerEl.removeChild(wrapper);
      }
    },
  };
}

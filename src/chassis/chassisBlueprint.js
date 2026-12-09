/**
 * Interactive 2D Vector SVG Engineering Blueprint for the Mali Trackless Train.
 *
 * Views:
 *   - 'all'      : Full engineering drawing sheet (Top Plan + Side Elevation + 4WS Detail)
 *   - 'top'      : Top Plan View (4WS crossed pantograph, turning geometry, 2050/1850/3200/5200 mm dims)
 *   - 'side'     : Side Elevation View (260 mm clearance, Bamako dos d'ane breakover, 480 mm coupler, 2650 mm solar height)
 *   - 'steering' : Enlarged 4WS Synchronized Crossed-Rod Steering Schematic (+alpha -> -alpha)
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

const VIEWBOXES = {
  all: '0 0 1400 940',
  top: '18 14 1364 416',
  side: '18 424 824 468',
  steering: '846 424 536 468',
};

const CALLOUT_PINS = [
  { id: 'ladder-frame', num: '1', label: 'S355 Ladder Frame', x: 560, y: 170 },
  { id: 'steering-4ws', num: '2', label: '4WS Crossed Linkage', x: 1110, y: 612 },
  { id: 'front-axle', num: '3', label: 'Front Steering Axle', x: 1142, y: 120 },
  { id: 'leaf-suspension', num: '4', label: 'Leaf Springs + Dampers', x: 174, y: 744 },
  { id: 'tow-coupler', num: '5', label: 'A-Frame Tow Coupler', x: 785, y: 215 },
  { id: 'battery-bay', num: '6', label: 'IP65 LFP Battery Bay', x: 266, y: 760 },
  { id: 'traction-motor', num: '7', label: 'PMSM Motor + Diff', x: 938, y: 215 },
  { id: 'brake-system', num: '8', label: 'Dual Brake Reservoirs', x: 1002, y: 158 },
  { id: 'solar-canopy', num: '9', label: 'Solar PV Canopy', x: 266, y: 616 },
];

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

  // --- SVG Defs: Grid patterns, arrows, glow filters ---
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

  // Blueprint Background
  el('rect', { x: 0, y: 0, width: 1400, height: 940, fill: '#071426' }, svg);
  el('rect', { x: 0, y: 0, width: 1400, height: 940, fill: 'url(#bp-grid-major)' }, svg);

  // Outer CAD drawing border
  el('rect', { x: 14, y: 12, width: 1372, height: 916, fill: 'none', stroke: '#2563eb', 'stroke-opacity': 0.55, 'stroke-width': 1.5 }, svg);

  // =========================================================================
  // VIEW 1: TOP PLAN VIEW (x: 24..1376, y: 20..418)
  // =========================================================================
  const topPanel = el('g', { id: 'bp-view-top' }, svg);
  el('rect', { x: 24, y: 20, width: 1352, height: 398, fill: '#071426', 'fill-opacity': 0.35, stroke: '#1e3a5f', 'stroke-width': 1.1 }, topPanel);
  const topTitle = el('text', {
    x: 38, y: 42, fill: '#7dd3fc',
    'font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
    'font-size': 13, 'font-weight': '700', 'letter-spacing': '0.08em',
  }, topPanel);
  topTitle.textContent = '1. TOP PLAN VIEW — TRACTOR + COACH #1 CHASSIS & 4WS KINEMATICS (SCALE 1:11)';

  // Scale: 1 m = 92 px, center X origin = 720, centerline Y = 215
  const TOP_SCALE = 92;
  const topX = (m) => 720 + m * TOP_SCALE;
  const topY = (m) => 215 + m * TOP_SCALE;

  // Centerline dash-dot
  el('line', {
    x1: 120, y1: 215, x2: 1300, y2: 215,
    stroke: '#38bdf8', 'stroke-opacity': 0.38, 'stroke-width': 1,
    'stroke-dasharray': '14 4 3 4',
  }, topPanel);

  // Dynamic turning circle geometry group (behind chassis)
  const turningCircleGroup = el('g', { id: 'bp-turning-circles' }, topPanel);

  // Coach #1 Body & Ladder Frame (-5.80 to -0.60 m = 5200 mm, width 2.05 m)
  const cX0 = topX(-5.80);
  const cLenPx = 5.20 * TOP_SCALE;
  const cHalfW = (2.05 * 0.5) * TOP_SCALE;
  el('rect', {
    x: cX0, y: 215 - cHalfW, width: cLenPx, height: cHalfW * 2,
    fill: '#0c213d', 'fill-opacity': 0.45,
    stroke: '#60a5fa', 'stroke-width': 1.2, 'stroke-dasharray': '6 3',
  }, topPanel);

  // Coach Ladder Frame rails (width 0.92 m)
  const railHalf = 0.46 * TOP_SCALE;
  const railThick = 0.08 * TOP_SCALE;
  [-railHalf, railHalf - railThick].forEach((dy) => {
    el('rect', {
      x: cX0 + 8, y: 215 + dy, width: cLenPx - 16, height: railThick,
      fill: '#1e3a5f', stroke: '#93c5fd', 'stroke-width': 1.1,
    }, topPanel);
  });
  // Coach cross-members & gussets
  [-5.45, -4.30, -3.20, -2.10, -0.95].forEach((cx) => {
    el('rect', {
      x: topX(cx) - 4, y: 215 - railHalf, width: 8, height: railHalf * 2,
      fill: '#1e3a5f', stroke: '#93c5fd', 'stroke-width': 0.9,
    }, topPanel);
  });
  // Coach IP65 underfloor battery dashed footprint
  el('rect', {
    x: topX(-4.32), y: 215 - 0.39 * TOP_SCALE, width: 2.25 * TOP_SCALE, height: 0.78 * TOP_SCALE,
    fill: '#0f766e', 'fill-opacity': 0.28, stroke: '#2dd4bf', 'stroke-width': 1.1, 'stroke-dasharray': '4 2',
  }, topPanel);

  // Tractor Body & Ladder Frame (+0.95 to +5.45 m = 4500 mm)
  const tX0 = topX(0.95);
  const tLenPx = 4.50 * TOP_SCALE;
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
  [1.35, 2.40, 3.30, 4.30, 5.15].forEach((tx) => {
    el('rect', {
      x: topX(tx) - 4, y: 215 - railHalf, width: 8, height: railHalf * 2,
      fill: '#1e3a5f', stroke: '#93c5fd', 'stroke-width': 0.9,
    }, topPanel);
  });

  // PMSM motor + rear diff + driveshaft outline on Tractor
  el('rect', {
    x: topX(2.42), y: 215 - 15, width: 42, height: 30, rx: 4,
    fill: '#0284c7', 'fill-opacity': 0.35, stroke: '#38bdf8', 'stroke-width': 1.1,
  }, topPanel);
  el('line', {
    x1: topX(2.42), y1: 215, x2: topX(1.70), y2: 215,
    stroke: '#bae6fd', 'stroke-width': 3,
  }, topPanel);
  el('circle', {
    cx: topX(1.70), cy: 215, r: 12,
    fill: '#1e293b', stroke: '#38bdf8', 'stroke-width': 1.2,
  }, topPanel);

  // Brake reservoirs
  el('rect', {
    x: topX(2.96), y: 215 - 64, width: 52, height: 14, rx: 6,
    fill: '#1d4ed8', 'fill-opacity': 0.4, stroke: '#60a5fa', 'stroke-width': 1,
  }, topPanel);

  // A-frame towbar & pintle hitch between Coach (-0.60) and Tractor (+0.95)
  const towbarDynamicGroup = el('g', { id: 'bp-top-towbar' }, topPanel);
  // Axle beams (Tractor: +4.70, +1.70; Coach: -1.60, -4.80)
  const axlePositions = [
    { x: 4.70, name: 'tractorFront', isDual: false },
    { x: 1.70, name: 'tractorRear', isDual: true },
    { x: -1.60, name: 'coachFront', isDual: false },
    { x: -4.80, name: 'coachRear', isDual: false },
  ];
  const halfTrackPx = (1.85 * 0.5) * TOP_SCALE;
  axlePositions.forEach((ax) => {
    el('line', {
      x1: topX(ax.x), y1: 215 - halfTrackPx + 10,
      x2: topX(ax.x), y2: 215 + halfTrackPx - 10,
      stroke: '#94a3b8', 'stroke-width': 5,
    }, topPanel);
  });

  // Dynamic wheels & crossed 4WS pantograph rods group
  const topSteerDynamicGroup = el('g', { id: 'bp-top-steering' }, topPanel);

  // Top Plan CAD Dimensions
  drawDimensionLine(topPanel, topX(-4.80), 215 + cHalfW + 10, topX(-1.60), 215 + cHalfW + 10, 'WHEELBASE 3200 mm', { extOffset: 24, textOffset: 14 });
  drawDimensionLine(topPanel, topX(-5.80), 215 + cHalfW + 10, topX(-0.60), 215 + cHalfW + 10, 'COACH LENGTH 5200 mm', { extOffset: 54, textOffset: 14 });
  drawDimensionLine(topPanel, topX(1.70), 215 + cHalfW + 10, topX(4.70), 215 + cHalfW + 10, 'TRACTOR WB 3000 mm', { extOffset: 24, textOffset: 14 });
  drawDimensionLine(topPanel, topX(-5.80) - 10, 215 - cHalfW, topX(-5.80) - 10, 215 + cHalfW, 'WIDTH 2050 mm', { vertical: true, extOffset: -42, textOffset: -8 });
  drawDimensionLine(topPanel, topX(4.70) + 28, 215 - halfTrackPx, topX(4.70) + 28, 215 + halfTrackPx, 'TRACK 1850 mm', { vertical: true, extOffset: 38, textOffset: 14 });

  // =========================================================================
  // VIEW 2: SIDE ELEVATION VIEW (x: 24..836, y: 430..886)
  // =========================================================================
  const sidePanel = el('g', { id: 'bp-view-side' }, svg);
  el('rect', { x: 24, y: 430, width: 812, height: 456, fill: '#071426', 'fill-opacity': 0.35, stroke: '#1e3a5f', 'stroke-width': 1.1 }, sidePanel);
  const sideTitle = el('text', {
    x: 38, y: 452, fill: '#7dd3fc',
    'font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
    'font-size': 13, 'font-weight': '700', 'letter-spacing': '0.08em',
  }, sidePanel);
  sideTitle.textContent = '2. SIDE ELEVATION — CLEARANCE (260 mm), BREAKOVER & SOLAR CANOPY';

  // Scale: 1 m = 60 px, X origin = 445, Ground Y = 795
  const SIDE_SCALE = 60;
  const sideX = (m) => 445 + m * SIDE_SCALE;
  const sideY = (m) => 795 - m * SIDE_SCALE;

  // Road surface datum
  el('line', { x1: 48, y1: sideY(0), x2: 810, y2: sideY(0), stroke: '#94a3b8', 'stroke-width': 1.6 }, sidePanel);
  // Bamako Speed Bump (Dos d'âne) under Coach mid-wheelbase (X = -3.20 m, height 0.12 m, width 1.1 m)
  const bumpX = sideX(-3.20);
  el('path', {
    d: `M ${bumpX - 36} ${sideY(0)} Q ${bumpX} ${sideY(0.20)} ${bumpX + 36} ${sideY(0)} Z`,
    fill: '#f59e0b', 'fill-opacity': 0.25, stroke: '#fbbf24', 'stroke-width': 1.3,
  }, sidePanel);
  const bumpLbl = el('text', {
    x: bumpX, y: sideY(0) + 16, fill: '#fbbf24',
    'font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
    'font-size': 9.5, 'text-anchor': 'middle',
  }, sidePanel);
  bumpLbl.textContent = "BAMAKO DOS D'ÂNE (120 mm) — CLEAR";

  // Breakover angle dashed tangent lines from coach tire bottoms (-4.80 and -1.60) to underfloor battery skid (Y = 0.26)
  el('line', {
    x1: sideX(-4.80), y1: sideY(0), x2: sideX(-3.20), y2: sideY(0.26),
    stroke: '#2dd4bf', 'stroke-width': 1, 'stroke-dasharray': '4 3',
  }, sidePanel);
  el('line', {
    x1: sideX(-1.60), y1: sideY(0), x2: sideX(-3.20), y2: sideY(0.26),
    stroke: '#2dd4bf', 'stroke-width': 1, 'stroke-dasharray': '4 3',
  }, sidePanel);

  // Ground clearance datum line (260 mm)
  el('line', {
    x1: sideX(-5.6), y1: sideY(0.26), x2: sideX(5.2), y2: sideY(0.26),
    stroke: '#2dd4bf', 'stroke-opacity': 0.45, 'stroke-width': 0.9, 'stroke-dasharray': '8 4',
  }, sidePanel);

  // Coach #1 Side Profile
  el('rect', {
    x: sideX(-5.80), y: sideY(2.44), width: 5.20 * SIDE_SCALE, height: (2.44 - 0.64) * SIDE_SCALE,
    fill: '#0c213d', 'fill-opacity': 0.35, stroke: '#60a5fa', 'stroke-width': 1.2,
  }, sidePanel);
  // Coach ladder frame rail
  el('rect', {
    x: sideX(-5.80), y: sideY(0.64), width: 5.20 * SIDE_SCALE, height: 0.16 * SIDE_SCALE,
    fill: '#1e3a5f', stroke: '#93c5fd', 'stroke-width': 1.1,
  }, sidePanel);
  // Underfloor IP65 LFP Battery Bay (Y = 0.26 to 0.48)
  el('rect', {
    x: sideX(-4.32), y: sideY(0.48), width: 2.25 * SIDE_SCALE, height: 0.22 * SIDE_SCALE,
    fill: '#0f766e', 'fill-opacity': 0.45, stroke: '#2dd4bf', 'stroke-width': 1.3,
  }, sidePanel);
  // Coach Solar PV Canopy (top at 2.65 m)
  el('rect', {
    x: sideX(-5.65), y: sideY(2.65), width: 4.90 * SIDE_SCALE, height: 0.12 * SIDE_SCALE,
    fill: '#0f172a', stroke: '#38bdf8', 'stroke-width': 1.2,
  }, sidePanel);

  // Tractor Side Profile
  el('rect', {
    x: sideX(0.95), y: sideY(0.64), width: 4.50 * SIDE_SCALE, height: 0.16 * SIDE_SCALE,
    fill: '#1e3a5f', stroke: '#93c5fd', 'stroke-width': 1.1,
  }, sidePanel);
  // Tractor cab & nose
  el('path', {
    d: `M ${sideX(2.70)} ${sideY(0.64)} L ${sideX(5.45)} ${sideY(0.64)} L ${sideX(5.45)} ${sideY(1.36)} L ${sideX(4.60)} ${sideY(1.42)} L ${sideX(4.30)} ${sideY(2.40)} L ${sideX(2.70)} ${sideY(2.40)} Z`,
    fill: '#0c213d', 'fill-opacity': 0.4, stroke: '#60a5fa', 'stroke-width': 1.2,
  }, sidePanel);
  // Tractor Solar Canopy (top at 2.65 m)
  el('rect', {
    x: sideX(2.75), y: sideY(2.65), width: 1.50 * SIDE_SCALE, height: 0.12 * SIDE_SCALE,
    fill: '#0f172a', stroke: '#38bdf8', 'stroke-width': 1.2,
  }, sidePanel);

  // A-frame Coupler at Y = 0.48 m (480 mm)
  el('line', {
    x1: sideX(-0.60), y1: sideY(0.52), x2: sideX(0.72), y2: sideY(0.48),
    stroke: '#f97316', 'stroke-width': 4,
  }, sidePanel);
  el('circle', {
    cx: sideX(0.72), cy: sideY(0.48), r: 5,
    fill: '#f97316', stroke: '#fff7ed', 'stroke-width': 1,
  }, sidePanel);
  el('line', {
    x1: sideX(0.72), y1: sideY(0.48), x2: sideX(0.95), y2: sideY(0.54),
    stroke: '#f97316', 'stroke-width': 3.5,
  }, sidePanel);

  // Leaf spring packs & wheels in Side Elevation
  [-4.80, -1.60, 1.70, 4.70].forEach((wx) => {
    const cx = sideX(wx);
    const cy = sideY(0.36);
    const r = 0.36 * SIDE_SCALE;
    // Leaf spring arc
    el('path', {
      d: `M ${cx - 24} ${sideY(0.48)} Q ${cx} ${sideY(0.37)} ${cx + 24} ${sideY(0.48)}`,
      fill: 'none', stroke: '#60a5fa', 'stroke-width': 3,
    }, sidePanel);
    // Hydraulic damper
    el('line', {
      x1: cx + 4, y1: sideY(0.38), x2: cx + 14, y2: sideY(0.58),
      stroke: '#38bdf8', 'stroke-width': 2.5,
    }, sidePanel);
    // Tire & Rim
    el('circle', { cx, cy, r, fill: '#0b1526', stroke: '#cbd5e1', 'stroke-width': 2 }, sidePanel);
    el('circle', { cx, cy, r: r * 0.54, fill: '#1e293b', stroke: '#94a3b8', 'stroke-width': 1.4 }, sidePanel);
    el('circle', { cx, cy, r: 3.5, fill: '#38bdf8' }, sidePanel);
  });

  // Side Elevation Dimensions
  drawDimensionLine(sidePanel, sideX(-5.80) - 6, sideY(2.65), sideX(-5.80) - 6, sideY(0), 'HEIGHT 2650 mm', { vertical: true, extOffset: -36, textOffset: -8 });
  drawDimensionLine(sidePanel, sideX(-2.55), sideY(0.26), sideX(-2.55), sideY(0), '260 mm CLR', { vertical: true, extOffset: 16, textOffset: 14, fontSize: 10, color: '#2dd4bf' });
  drawDimensionLine(sidePanel, sideX(0.72), sideY(0.48), sideX(0.72), sideY(0), 'COUPLER 480 mm', { vertical: true, extOffset: 18, textOffset: 14, fontSize: 10, color: '#fb923c' });

  // =========================================================================
  // VIEW 3: 4WS SYNCHRONIZED STEERING DETAIL (x: 852..1376, y: 430..886)
  // =========================================================================
  const steerPanel = el('g', { id: 'bp-view-steering' }, svg);
  el('rect', { x: 852, y: 430, width: 524, height: 456, fill: '#071426', 'fill-opacity': 0.35, stroke: '#1e3a5f', 'stroke-width': 1.1 }, steerPanel);
  const steerTitle = el('text', {
    x: 866, y: 452, fill: '#7dd3fc',
    'font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
    'font-size': 13, 'font-weight': '700', 'letter-spacing': '0.08em',
  }, steerPanel);
  steerTitle.textContent = '3. 4WS CROSSED-ROD STEERING SCHEMATIC';

  const steerDetailDynamicGroup = el('g', { id: 'bp-steer-detail-dynamic' }, steerPanel);

  // Telemetry & Explanation Box inside View 3
  el('rect', {
    x: 868, y: 766, width: 492, height: 106, rx: 4,
    fill: '#0a1c34', stroke: '#1e3a5f', 'stroke-width': 1,
  }, steerPanel);

  const steerReadoutLine1 = el('text', {
    x: 882, y: 790, fill: '#fbbf24',
    'font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
    'font-size': 12, 'font-weight': '700',
  }, steerPanel);

  const steerReadoutLine2 = el('text', {
    x: 882, y: 811, fill: '#38bdf8',
    'font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
    'font-size': 11,
  }, steerPanel);

  const steerReadoutLine3 = el('text', {
    x: 882, y: 834, fill: '#cbd5e1',
    'font-family': 'ui-sans-serif, system-ui, sans-serif',
    'font-size': 11,
  }, steerPanel);
  steerReadoutLine3.textContent = 'Crossed X-rods invert front bellcrank motion: +α front steer pulls';

  const steerReadoutLine4 = el('text', {
    x: 882, y: 852, fill: '#cbd5e1',
    'font-family': 'ui-sans-serif, system-ui, sans-serif',
    'font-size': 11,
  }, steerPanel);
  steerReadoutLine4.textContent = 'rear axle into -α counter-steer so rear wheels track the front path.';

  // =========================================================================
  // TITLE BLOCK (Bottom strip y: 894..924)
  // =========================================================================
  const titleBlock = el('g', { id: 'bp-title-block' }, svg);
  el('rect', { x: 24, y: 894, width: 1352, height: 28, fill: '#0a192f', stroke: '#1e3a5f', 'stroke-width': 1 }, titleBlock);
  const tbText = el('text', {
    x: 38, y: 912, fill: '#94a3b8',
    'font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
    'font-size': 11,
  }, titleBlock);
  tbText.textContent = 'DWG NO: MTT-CH-001  |  PROJECT: MALI TRACKLESS TRAIN (BAMAKO CORRIDOR)  |  CHASSIS: S355 160x80x6 LADDER + 4WS SYNC  |  ALL DIMENSIONS IN MM';

  // =========================================================================
  // CLICKABLE CALLOUT PINS (all 9 required IDs)
  // =========================================================================
  const pinsLayer = el('g', { id: 'bp-callout-pins' }, svg);
  const pinNodes = new Map();

  CALLOUT_PINS.forEach((pin) => {
    const g = el('g', {
      style: 'cursor: pointer;',
      'data-callout-id': pin.id,
    }, pinsLayer);

    const ring = el('circle', {
      cx: pin.x, cy: pin.y, r: 15,
      fill: 'none', stroke: '#38bdf8', 'stroke-width': 1.5, 'stroke-opacity': 0,
    }, g);

    const circle = el('circle', {
      cx: pin.x, cy: pin.y, r: 11,
      fill: '#0f172a', stroke: '#f59e0b', 'stroke-width': 1.8,
    }, g);

    const numTxt = el('text', {
      x: pin.x, y: pin.y + 4,
      fill: '#fef3c7',
      'font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
      'font-size': 11, 'font-weight': '700', 'text-anchor': 'middle',
    }, g);
    numTxt.textContent = pin.num;

    const tagBg = el('rect', {
      x: pin.x + 14, y: pin.y - 10, width: pin.label.length * 6.4 + 12, height: 19, rx: 3,
      fill: '#091526', 'fill-opacity': 0.88, stroke: '#334155', 'stroke-width': 0.9,
    }, g);

    const tagTxt = el('text', {
      x: pin.x + 20, y: pin.y + 3,
      fill: '#e2e8f0',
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

  // =========================================================================
  // DYNAMIC STEERING ARTICULATION (TOP PLAN + 4WS DETAIL)
  // =========================================================================
  function renderDynamicSteering(deg) {
    const clampedDeg = clamp(Number(deg) || 0, -35, 35);
    const rad = (clampedDeg * Math.PI) / 180;

    // 1. Update Top Plan View steering wheels, crossed X-rods, towbar & turning circles
    topSteerDynamicGroup.innerHTML = '';
    towbarDynamicGroup.innerHTML = '';
    turningCircleGroup.innerHTML = '';

    // Towbar A-frame articulation
    const hitchSvgX = topX(0.72);
    const hitchSvgY = 215;
    const coachEdgeX = topX(-0.60);
    const towYaw = -rad * 0.25;
    const dxArm = coachEdgeX - hitchSvgX;
    const rotPt = (dx, dy) => ({
      x: hitchSvgX + dx * Math.cos(towYaw) - dy * Math.sin(towYaw),
      y: hitchSvgY + dx * Math.sin(towYaw) + dy * Math.cos(towYaw),
    });
    const pLeftArm = rotPt(dxArm, -0.38 * TOP_SCALE);
    const pRightArm = rotPt(dxArm, 0.38 * TOP_SCALE);
    el('line', { x1: hitchSvgX, y1: hitchSvgY, x2: pLeftArm.x, y2: pLeftArm.y, stroke: '#f97316', 'stroke-width': 3.5 }, towbarDynamicGroup);
    el('line', { x1: hitchSvgX, y1: hitchSvgY, x2: pRightArm.x, y2: pRightArm.y, stroke: '#f97316', 'stroke-width': 3.5 }, towbarDynamicGroup);
    el('circle', { cx: hitchSvgX, cy: hitchSvgY, r: 6, fill: '#f97316', stroke: '#fff7ed', 'stroke-width': 1.2 }, towbarDynamicGroup);

    // Draw articulated wheels & crossed X-rods for Tractor and Coach #1
    const draw4WSUnit = (frontM, rearM, steerScale) => {
      const fAlpha = clampedDeg * steerScale;
      const rAlpha = -fAlpha;
      const fX = topX(frontM);
      const rX = topX(rearM);

      // SVG rotation sign: positive deg (left turn) turns nose upward (-Y), which is negative SVG angle!
      const svgSteerFront = -fAlpha;
      const svgSteerRear = -rAlpha;

      const drawAxleWheels = (axX, svgDeg, isDual) => {
        [-halfTrackPx, halfTrackPx].forEach((dy) => {
          const wy = 215 + dy;
          const wg = el('g', { transform: `rotate(${svgDeg.toFixed(2)} ${axX} ${wy})` }, topSteerDynamicGroup);
          if (isDual) {
            el('rect', { x: axX - 24, y: wy - 14, width: 48, height: 12, rx: 3, fill: '#0f172a', stroke: '#e2e8f0', 'stroke-width': 1.5 }, wg);
            el('rect', { x: axX - 24, y: wy + 2, width: 48, height: 12, rx: 3, fill: '#0f172a', stroke: '#e2e8f0', 'stroke-width': 1.5 }, wg);
          } else {
            el('rect', { x: axX - 24, y: wy - 9, width: 48, height: 18, rx: 4, fill: '#0f172a', stroke: '#e2e8f0', 'stroke-width': 1.6 }, wg);
          }
          // Kingpin dot
          el('circle', { cx: axX, cy: wy, r: 3, fill: '#f59e0b' }, wg);
        });
      };

      drawAxleWheels(fX, svgSteerFront, false);
      drawAxleWheels(rX, svgSteerRear, frontM > 0);

      // Crossed pantograph tie-rods in Top Plan View
      const bellOffset = 18;
      const fRad = (svgSteerFront * Math.PI) / 180;
      const rRad = (svgSteerRear * Math.PI) / 180;

      const fTop = { x: fX - 16 - Math.sin(fRad) * -bellOffset, y: 215 + Math.cos(fRad) * -bellOffset };
      const fBot = { x: fX - 16 - Math.sin(fRad) * bellOffset, y: 215 + Math.cos(fRad) * bellOffset };
      const rTop = { x: rX + 16 - Math.sin(rRad) * -bellOffset, y: 215 + Math.cos(rRad) * -bellOffset };
      const rBot = { x: rX + 16 - Math.sin(rRad) * bellOffset, y: 215 + Math.cos(rRad) * bellOffset };

      // Bellcranks
      el('line', { x1: fTop.x, y1: fTop.y, x2: fBot.x, y2: fBot.y, stroke: '#fbbf24', 'stroke-width': 2.6 }, topSteerDynamicGroup);
      el('line', { x1: rTop.x, y1: rTop.y, x2: rBot.x, y2: rBot.y, stroke: '#fbbf24', 'stroke-width': 2.6 }, topSteerDynamicGroup);
      // Crossed X-rods
      el('line', { x1: fTop.x, y1: fTop.y, x2: rBot.x, y2: rBot.y, stroke: '#f59e0b', 'stroke-width': 2, 'stroke-opacity': 0.9 }, topSteerDynamicGroup);
      el('line', { x1: fBot.x, y1: fBot.y, x2: rTop.x, y2: rTop.y, stroke: '#f59e0b', 'stroke-width': 2, 'stroke-opacity': 0.9 }, topSteerDynamicGroup);
    };

    draw4WSUnit(4.70, 1.70, 1.0);
    draw4WSUnit(-1.60, -4.80, 0.9);

    // Turning circle geometry arc around Tractor mid-wheelbase (X = 3.20 m)
    if (Math.abs(clampedDeg) >= 2) {
      const halfWB = 1.50; // Tractor half-wheelbase
      const rTurnM = halfWB / Math.tan(Math.abs(rad));
      const signY = clampedDeg > 0 ? -1 : 1; // Left turn center is above (-Y in SVG)
      const icrX = topX(3.20);
      const icrY = 215 + signY * rTurnM * TOP_SCALE;
      const rOuterPx = (rTurnM + 1.025) * TOP_SCALE;
      const rInnerPx = Math.max(20, (rTurnM - 1.025) * TOP_SCALE);

      // Show dashed arc portion across visible top plan
      el('circle', {
        cx: icrX, cy: icrY, r: rOuterPx,
        fill: 'none', stroke: '#2dd4bf', 'stroke-width': 1, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.5,
      }, turningCircleGroup);
      el('circle', {
        cx: icrX, cy: icrY, r: rInnerPx,
        fill: 'none', stroke: '#2dd4bf', 'stroke-width': 1, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.4,
      }, turningCircleGroup);
    }

    // 2. Update View 3: Enlarged 4WS Synchronized Steering Schematic
    steerDetailDynamicGroup.innerHTML = '';

    const schCenterY = 610;
    const frontAxX = 1235;
    const rearAxX = 995;
    const kpHalfY = 92;

    // Axle beams
    el('line', { x1: frontAxX, y1: schCenterY - kpHalfY, x2: frontAxX, y2: schCenterY + kpHalfY, stroke: '#64748b', 'stroke-width': 7 }, steerDetailDynamicGroup);
    el('line', { x1: rearAxX, y1: schCenterY - kpHalfY, x2: rearAxX, y2: schCenterY + kpHalfY, stroke: '#64748b', 'stroke-width': 7 }, steerDetailDynamicGroup);

    // Centerline
    el('line', {
      x1: 895, y1: schCenterY, x2: 1335, y2: schCenterY,
      stroke: '#38bdf8', 'stroke-opacity': 0.35, 'stroke-width': 1, 'stroke-dasharray': '10 4 3 4',
    }, steerDetailDynamicGroup);

    const drawSchematicAxle = (axX, steerDeg, label, color) => {
      const svgDeg = -steerDeg;
      const steerRad = (svgDeg * Math.PI) / 180;
      const armLen = 30;
      const armEnd = [];

      [-kpHalfY, kpHalfY].forEach((dy) => {
        const wy = schCenterY + dy;
        const wg = el('g', { transform: `rotate(${svgDeg.toFixed(2)} ${axX} ${wy})` }, steerDetailDynamicGroup);
        el('rect', { x: axX - 28, y: wy - 11, width: 56, height: 22, rx: 4, fill: '#0f172a', stroke: color, 'stroke-width': 2 }, wg);
        // Steering arm pointing toward centerline (-X for front, +X for rear? Let's point inward toward center of vehicle)
        const dir = axX > 1115 ? -1 : 1;
        el('line', { x1: 0 + axX, y1: wy, x2: axX + dir * armLen, y2: wy, stroke: '#fbbf24', 'stroke-width': 3 }, wg);
        el('circle', { cx: axX, cy: wy, r: 4, fill: '#fbbf24' }, wg);

        armEnd.push({
          x: axX + dir * armLen * Math.cos(steerRad),
          y: wy + dir * armLen * Math.sin(steerRad),
        });
      });

      // Tie-rod connecting top & bottom steering arms
      el('line', {
        x1: armEnd[0].x, y1: armEnd[0].y,
        x2: armEnd[1].x, y2: armEnd[1].y,
        stroke: '#f59e0b', 'stroke-width': 2.8,
      }, steerDetailDynamicGroup);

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

    // Enlarged Bellcranks & Crossed X-Rods
    const bellR = 32;
    const fBellPivotX = frontAxX - 42;
    const rBellPivotX = rearAxX + 42;

    const fTop = {
      x: fBellPivotX + Math.sin(fSch.steerRad) * bellR,
      y: schCenterY - Math.cos(fSch.steerRad) * bellR,
    };
    const fBot = {
      x: fBellPivotX - Math.sin(fSch.steerRad) * bellR,
      y: schCenterY + Math.cos(fSch.steerRad) * bellR,
    };
    const rTop = {
      x: rBellPivotX + Math.sin(rSch.steerRad) * bellR,
      y: schCenterY - Math.cos(rSch.steerRad) * bellR,
    };
    const rBot = {
      x: rBellPivotX - Math.sin(rSch.steerRad) * bellR,
      y: schCenterY + Math.cos(rSch.steerRad) * bellR,
    };

    // Crossed X-rods (Top-Front -> Bot-Rear & Bot-Front -> Top-Rear)
    el('line', { x1: fTop.x, y1: fTop.y, x2: rBot.x, y2: rBot.y, stroke: '#f97316', 'stroke-width': 3.2 }, steerDetailDynamicGroup);
    el('line', { x1: fBot.x, y1: fBot.y, x2: rTop.x, y2: rTop.y, stroke: '#fbbf24', 'stroke-width': 3.2 }, steerDetailDynamicGroup);

    // Bellcrank levers & pins
    el('line', { x1: fTop.x, y1: fTop.y, x2: fBot.x, y2: fBot.y, stroke: '#e2e8f0', 'stroke-width': 4 }, steerDetailDynamicGroup);
    el('line', { x1: rTop.x, y1: rTop.y, x2: rBot.x, y2: rBot.y, stroke: '#e2e8f0', 'stroke-width': 4 }, steerDetailDynamicGroup);
    [fTop, fBot, rTop, rBot].forEach((pt) => {
      el('circle', { cx: pt.x, cy: pt.y, r: 4.5, fill: '#f59e0b', stroke: '#0f172a', 'stroke-width': 1.2 }, steerDetailDynamicGroup);
    });
    el('circle', { cx: fBellPivotX, cy: schCenterY, r: 5, fill: '#38bdf8' }, steerDetailDynamicGroup);
    el('circle', { cx: rBellPivotX, cy: schCenterY, r: 5, fill: '#2dd4bf' }, steerDetailDynamicGroup);

    // Turning radius readout
    const absRad = Math.abs(rad);
    const turnRadiusStr = absRad < 0.015
      ? '∞ (STRAIGHT TRACKING)'
      : `R = ${(1.60 / Math.tan(absRad)).toFixed(1)} m (vs ${(3.20 / Math.tan(absRad)).toFixed(1)} m 2WS)`;

    steerReadoutLine1.textContent = `FRONT: ${frontSign}${clampedDeg.toFixed(1)}°  |  REAR: ${rearSign}${rearDeg.toFixed(1)}° (SYNCHRONIZED 4WS)`;
    steerReadoutLine2.textContent = `COACH 3.2m WB TURN RADIUS: ${turnRadiusStr}`;
  }

  renderDynamicSteering(0);

  // =========================================================================
  // PUBLIC API
  // =========================================================================
  return {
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

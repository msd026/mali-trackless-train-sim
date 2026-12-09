/**
 * Track definitions and arc-length geometric sampler for the Mali Trackless Train simulator.
 * Zero external dependencies — pure ES module.
 *
 * Units: meters, radians, degrees (in segment definitions), percent grade.
 */

const DEG_TO_RAD = Math.PI / 180;

/**
 * Metadata and parametric geometric segments for all 5 test tracks.
 * Every track begins with a 38 m straight entry corridor so a tractor + up to 4 coaches
 * (~34.6 m total length) spawns fully aligned on the track with zero initial articulation error.
 */
export const TRACKS = [
  {
    id: 's-curve',
    name: 'S-Curve / Double Chicane',
    shortName: 'S-Curve Chicane',
    description:
      'Tight opposing R 9.0 m curves inside a narrow 4.2 m curbed corridor. Designed to expose 2WS inner-curb clipping vs. 4WS follow-the-leader tracking.',
    roadWidthM: 4.2,
    recommendedSpeedKmh: 14,
    defaultSurface: 'asphalt',
    ambientTempC: 42,
    segments: [
      { type: 'straight', length: 38, gradePct: 0, surface: 'asphalt' },
      { type: 'arc', radius: 9.0, angleDeg: 115, gradePct: 0, surface: 'asphalt' },
      { type: 'straight', length: 5.5, gradePct: 0, surface: 'asphalt' },
      { type: 'arc', radius: 9.0, angleDeg: -135, gradePct: 0, surface: 'asphalt' },
      { type: 'straight', length: 5.5, gradePct: 0, surface: 'asphalt' },
      { type: 'arc', radius: 9.2, angleDeg: 85, gradePct: 0, surface: 'asphalt' },
      { type: 'straight', length: 26, gradePct: 0, surface: 'asphalt' }
    ],
    speedBumps: [],
    landmarks: [
      { label: 'Chicane Apex 1 (R 8.8 m)', s: 47 },
      { label: 'Reversal Apex 2 (R 8.8 m)', s: 69 }
    ]
  },
  {
    id: 'roundabout',
    name: 'Bamako Tight Roundabout & U-Turn',
    shortName: 'Bamako Roundabout',
    description:
      'Tight R 7.8 m urban roundabout loop (Place CAN / Badalabougou style) with entry/exit fillets and return boulevard.',
    roadWidthM: 4.8,
    recommendedSpeedKmh: 12,
    defaultSurface: 'asphalt',
    ambientTempC: 42,
    segments: [
      { type: 'straight', length: 38, gradePct: 0, surface: 'asphalt' },
      { type: 'arc', radius: 9.5, angleDeg: -45, gradePct: 0.5, surface: 'asphalt' },
      { type: 'arc', radius: 7.8, angleDeg: 270, gradePct: 1.0, surface: 'asphalt' },
      { type: 'arc', radius: 9.5, angleDeg: -45, gradePct: -0.5, surface: 'asphalt' },
      { type: 'straight', length: 34, gradePct: 0, surface: 'asphalt' }
    ],
    speedBumps: [{ s: 34, label: 'Entry Dos d\'Âne' }],
    landmarks: [{ label: 'Roundabout Island (R 7.8 m)', s: 63 }]
  },
  {
    id: 'bamako-corridor',
    name: 'Bamako ACI 2000 → Parc National Route',
    shortName: 'ACI 2000 → Parc National',
    description:
      'Representative Bamako shuttle route: paved Avenue du Mali, 6% bridge/hill grade, dos d\'âne speed bumps, and a high-resistance laterite shoulder section.',
    roadWidthM: 5.4,
    recommendedSpeedKmh: 18,
    defaultSurface: 'asphalt',
    ambientTempC: 42,
    segments: [
      { type: 'straight', length: 44, gradePct: 0, surface: 'asphalt' },
      { type: 'arc', radius: 15.0, angleDeg: -60, gradePct: 2.5, surface: 'asphalt' },
      { type: 'straight', length: 34, gradePct: 6.0, surface: 'asphalt' },
      { type: 'arc', radius: 13.0, angleDeg: 75, gradePct: -4.5, surface: 'asphalt' },
      { type: 'straight', length: 18, gradePct: -1.5, surface: 'laterite' },
      { type: 'arc', radius: 14.5, angleDeg: 38, gradePct: 0, surface: 'laterite' },
      { type: 'arc', radius: 14.5, angleDeg: -38, gradePct: 0, surface: 'laterite' },
      { type: 'straight', length: 14, gradePct: 0, surface: 'asphalt' },
      { type: 'arc', radius: 13.5, angleDeg: -50, gradePct: 1.0, surface: 'asphalt' },
      { type: 'straight', length: 28, gradePct: 0, surface: 'asphalt' }
    ],
    speedBumps: [
      { s: 40, label: 'Dos d\'Âne — ACI 2000' },
      { s: 170, label: 'Dos d\'Âne — Parc National' }
    ],
    landmarks: [
      { label: '6% Bridge Climb', s: 76 },
      { label: 'Laterite Shoulder Section', s: 126 }
    ]
  },
  {
    id: 'figure-8',
    name: 'Figure-8 Reversal Loop',
    shortName: 'Figure-8 Loop',
    description:
      'Continuous 250° left-to-right steering transition through a central crossover, testing multi-coach articulation stability.',
    roadWidthM: 4.8,
    recommendedSpeedKmh: 14,
    defaultSurface: 'asphalt',
    ambientTempC: 42,
    segments: [
      { type: 'straight', length: 38, gradePct: 0, surface: 'asphalt' },
      { type: 'arc', radius: 9.5, angleDeg: 245, gradePct: 0, surface: 'asphalt' },
      { type: 'straight', length: 15, gradePct: 0, surface: 'asphalt' },
      { type: 'arc', radius: 9.5, angleDeg: -245, gradePct: 0, surface: 'asphalt' },
      { type: 'straight', length: 28, gradePct: 0, surface: 'asphalt' }
    ],
    speedBumps: [],
    landmarks: [{ label: 'Crossover Bridge', s: 86 }]
  },
  {
    id: 'slalom',
    name: 'Obstacle Bollard Slalom',
    shortName: 'Bollard Slalom',
    description:
      'Alternating R 9.0 m chicane gates lined with safety bollards to verify rear-coach centerline fidelity and tail-swing clearance.',
    roadWidthM: 4.6,
    recommendedSpeedKmh: 14,
    defaultSurface: 'asphalt',
    ambientTempC: 42,
    segments: [
      { type: 'straight', length: 38, gradePct: 0, surface: 'asphalt' },
      { type: 'arc', radius: 9.0, angleDeg: 68, gradePct: 0, surface: 'asphalt' },
      { type: 'straight', length: 2.5, gradePct: 0, surface: 'asphalt' },
      { type: 'arc', radius: 9.0, angleDeg: -132, gradePct: 0, surface: 'asphalt' },
      { type: 'straight', length: 2.5, gradePct: 0, surface: 'asphalt' },
      { type: 'arc', radius: 9.0, angleDeg: 132, gradePct: 0, surface: 'asphalt' },
      { type: 'straight', length: 2.5, gradePct: 0, surface: 'asphalt' },
      { type: 'arc', radius: 9.0, angleDeg: -132, gradePct: 0, surface: 'asphalt' },
      { type: 'straight', length: 2.5, gradePct: 0, surface: 'asphalt' },
      { type: 'arc', radius: 9.0, angleDeg: 64, gradePct: 0, surface: 'asphalt' },
      { type: 'straight', length: 28, gradePct: 0, surface: 'asphalt' }
    ],
    speedBumps: [{ s: 33, label: 'Gate Entry Strip' }],
    landmarks: [{ label: 'Bollard Gate Zone', s: 75 }]
  }
];

/**
 * Compile segment endpoints so any arc-length s in [0, totalLength] can be evaluated in O(segments).
 */
function buildCompiledSegments(track) {
  const compiled = [];
  let x = 0;
  let y = 0;
  let heading = 0;
  let sStart = 0;

  for (const seg of track.segments) {
    if (seg.type === 'straight') {
      const len = seg.length;
      const dx = Math.cos(heading) * len;
      const dy = Math.sin(heading) * len;
      compiled.push({
        type: 'straight',
        sStart,
        sEnd: sStart + len,
        length: len,
        x0: x,
        y0: y,
        heading0: heading,
        curvature: 0,
        gradePct: seg.gradePct ?? 0,
        surface: seg.surface ?? track.defaultSurface ?? 'asphalt'
      });
      x += dx;
      y += dy;
      sStart += len;
    } else if (seg.type === 'arc') {
      const angleRad = seg.angleDeg * DEG_TO_RAD;
      const sign = angleRad >= 0 ? 1 : -1;
      const len = Math.abs(angleRad) * seg.radius;
      const curvature = sign / seg.radius;
      // Circle center perpendicular to initial heading
      const cx = x - sign * seg.radius * Math.sin(heading);
      const cy = y + sign * seg.radius * Math.cos(heading);
      const startAngle = Math.atan2(y - cy, x - cx);

      compiled.push({
        type: 'arc',
        sStart,
        sEnd: sStart + len,
        length: len,
        radius: seg.radius,
        sign,
        cx,
        cy,
        startAngle,
        angleRad,
        heading0: heading,
        curvature,
        gradePct: seg.gradePct ?? 0,
        surface: seg.surface ?? track.defaultSurface ?? 'asphalt'
      });

      const endAngle = startAngle + angleRad;
      x = cx + seg.radius * Math.cos(endAngle);
      y = cy + seg.radius * Math.sin(endAngle);
      heading += angleRad;
      sStart += len;
    }
  }

  return { compiled, totalLengthM: sStart };
}

function evaluateAtS(compiled, totalLengthM, speedBumps, sQuery) {
  const s = Math.max(0, Math.min(totalLengthM, sQuery));
  let seg = compiled[compiled.length - 1];
  for (let i = 0; i < compiled.length; i++) {
    if (s <= compiled[i].sEnd || i === compiled.length - 1) {
      seg = compiled[i];
      break;
    }
  }

  const localS = s - seg.sStart;
  let x, y, heading;

  if (seg.type === 'straight') {
    x = seg.x0 + Math.cos(seg.heading0) * localS;
    y = seg.y0 + Math.sin(seg.heading0) * localS;
    heading = seg.heading0;
  } else {
    const theta = seg.startAngle + seg.sign * (localS / seg.radius);
    x = seg.cx + seg.radius * Math.cos(theta);
    y = seg.cy + seg.radius * Math.sin(theta);
    heading = seg.heading0 + seg.sign * (localS / seg.radius);
  }

  // Smooth grade transitions slightly at segment edges
  let gradePct = seg.gradePct;
  const blendDist = 4.0;
  const segIndex = compiled.indexOf(seg);
  if (localS < blendDist && segIndex > 0) {
    const prev = compiled[segIndex - 1];
    const t = 0.5 + 0.5 * (localS / blendDist);
    gradePct = prev.gradePct * (1 - t) + seg.gradePct * t;
  } else if (seg.length - localS < blendDist && segIndex < compiled.length - 1) {
    const next = compiled[segIndex + 1];
    const t = 0.5 + 0.5 * ((seg.length - localS) / blendDist);
    gradePct = next.gradePct * (1 - t) + seg.gradePct * t;
  }

  let isSpeedBump = false;
  for (let i = 0; i < speedBumps.length; i++) {
    if (Math.abs(s - speedBumps[i].s) <= 1.25) {
      isSpeedBump = true;
      break;
    }
  }

  return {
    x,
    y,
    s,
    heading,
    curvature: seg.curvature,
    gradePct,
    surface: seg.surface,
    isSpeedBump
  };
}

/**
 * Look up a track definition by ID (defaults to 's-curve' if unknown).
 */
export function getTrackById(trackId) {
  return TRACKS.find((t) => t.id === trackId) || TRACKS[0];
}

/**
 * Sample a track uniformly along its arc length.
 *
 * @param {string} trackId
 * @param {number} [numSamples=400]
 * @returns {{
 *   track: object,
 *   samples: Array<{ x: number, y: number, s: number, heading: number, curvature: number, gradePct: number, surface: string, isSpeedBump: boolean }>,
 *   totalLengthM: number,
 *   roadWidthM: number,
 *   bounds: { minX: number, maxX: number, minY: number, maxY: number },
 *   obstacles: Array<{ x: number, y: number, s: number, side: number }>
 * }}
 */
export function sampleTrack(trackId, numSamples = 400) {
  const track = getTrackById(trackId);
  const count = Math.max(20, Math.floor(numSamples));
  const { compiled, totalLengthM } = buildCompiledSegments(track);
  const speedBumps = track.speedBumps || [];

  const samples = [];
  const halfRoad = track.roadWidthM / 2;
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  for (let i = 0; i < count; i++) {
    const s = (i / (count - 1)) * totalLengthM;
    const pt = evaluateAtS(compiled, totalLengthM, speedBumps, s);
    samples.push(pt);

    if (pt.x - halfRoad < minX) minX = pt.x - halfRoad;
    if (pt.x + halfRoad > maxX) maxX = pt.x + halfRoad;
    if (pt.y - halfRoad < minY) minY = pt.y - halfRoad;
    if (pt.y + halfRoad > maxY) maxY = pt.y + halfRoad;
  }

  // Generate slalom bollard markers at curve apexes on the inside edge of the corridor
  const obstacles = [];
  if (track.id === 'slalom') {
    for (const seg of compiled) {
      if (seg.type === 'arc' && Math.abs(seg.angleRad) > 0.9) {
        const sMid = (seg.sStart + seg.sEnd) / 2;
        const pt = evaluateAtS(compiled, totalLengthM, speedBumps, sMid);
        const nx = -Math.sin(pt.heading);
        const ny = Math.cos(pt.heading);
        const offset = seg.sign * (halfRoad + 0.35);
        obstacles.push({
          x: pt.x + nx * offset,
          y: pt.y + ny * offset,
          s: sMid,
          side: seg.sign
        });
      }
    }
  }

  return {
    track,
    samples,
    totalLengthM,
    roadWidthM: track.roadWidthM,
    bounds: {
      minX: minX - 2,
      maxX: maxX + 2,
      minY: minY - 2,
      maxY: maxY + 2
    },
    obstacles
  };
}

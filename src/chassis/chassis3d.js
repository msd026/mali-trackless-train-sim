import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

/**
 * Interactive 3D CAD assembly for the Mali Trackless Train
 * (Tractor Chassis + Coupled Coach #1 Chassis).
 *
 * Coordinate system (meters, Y-up):
 *   +X = Forward (Tractor front)
 *   +Y = Up
 *   +Z = Starboard / Right
 */

export const CALLOUT_IDS = [
  'ladder-frame',
  'steering-4ws',
  'front-axle',
  'leaf-suspension',
  'tow-coupler',
  'battery-bay',
  'traction-motor',
  'brake-system',
  'solar-canopy',
];

// Key CAD dimensions (meters, aligned with 2D Blueprint & projectData.js)
const DIM = {
  trackWidth: 1.85,
  overallWidth: 2.05,
  frameWidth: 0.92,       // Center-to-center rail spacing
  railHeight: 0.16,       // 160 mm S355 channel
  railWidth: 0.08,        // 80 mm flange
  frameBottomY: 0.48,     // Top of leaf spring saddle
  tireRadius: 0.36,       // 720 mm OD light-truck tire
  tireWidth: 0.21,
  groundClearance: 0.26,  // 260 mm Bamako speed bump clearance
  couplerY: 0.48,         // 480 mm hitch height
  overallHeight: 2.65,    // 2650 mm with solar canopy

  // Tractor longitudinal layout (+X forward)
  tractorFrontAxleX: 4.70,
  tractorRearAxleX: 1.70, // 3000 mm tractor wheelbase
  tractorFrontEdgeX: 5.45,
  tractorRearEdgeX: 0.95, // 4500 mm tractor frame

  // Coupler between Tractor & Coach #1
  hitchX: 0.72,

  // Coach #1 longitudinal layout (5200 mm length, 3200 mm wheelbase)
  coachFrontEdgeX: -0.60,
  coachFrontAxleX: -1.60,
  coachRearAxleX: -4.80,
  coachRearEdgeX: -5.80,
};

const UP_VEC = new THREE.Vector3(0, 1, 0);

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * Aligns a cylinder mesh (whose local axis is +Y) between two 3D points in the same parent space.
 */
function alignRodBetweenPoints(mesh, pA, pB, radius = 0.016) {
  const diff = new THREE.Vector3().subVectors(pB, pA);
  const len = diff.length();
  if (len < 1e-5) return;
  mesh.position.copy(pA).addScaledVector(diff, 0.5);
  mesh.quaternion.setFromUnitVectors(UP_VEC, diff.normalize());
  mesh.scale.set(radius / 0.016, len, radius / 0.016);
}

/**
 * Computes Ackermann inner/outer wheel steering angles (radians) for a 4WS axle.
 * Positive input deg = left turn (+rotation.y in Three.js).
 */
function compute4WSSteerAngles(steerRad, halfWheelbase, kingpinTrack) {
  if (Math.abs(steerRad) < 1e-4) {
    return { left: 0, right: 0 };
  }
  const sign = Math.sign(steerRad);
  const absAngle = Math.abs(steerRad);
  const turnRadius = halfWheelbase / Math.tan(absAngle);
  const inner = sign * Math.atan(halfWheelbase / Math.max(0.45, turnRadius - kingpinTrack * 0.5));
  const outer = sign * Math.atan(halfWheelbase / (turnRadius + kingpinTrack * 0.5));
  // Left turn (sign > 0): left wheel (-Z) is inner, right wheel (+Z) is outer
  return sign > 0 ? { left: inner, right: outer } : { left: outer, right: inner };
}

export function createChassis3DView(containerEl, onSelectCallout) {
  if (!containerEl) {
    throw new Error('createChassis3DView requires a valid container element.');
  }

  // --- Scene, Camera, Renderer ---
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b1220);
  scene.fog = new THREE.FogExp2(0x0b1220, 0.022);

  const initialWidth = Math.max(1, containerEl.clientWidth || 800);
  const initialHeight = Math.max(1, containerEl.clientHeight || 520);

  const camera = new THREE.PerspectiveCamera(42, initialWidth / initialHeight, 0.1, 120);
  const defaultCamPos = new THREE.Vector3(7.4, 4.4, 8.6);
  const defaultTarget = new THREE.Vector3(-0.2, 0.95, 0);
  camera.position.copy(defaultCamPos);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(initialWidth, initialHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.outline = 'none';
  containerEl.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.minDistance = 2.6;
  controls.maxDistance = 24;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.target.copy(defaultTarget);
  controls.update();

  // --- Lighting ---
  const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.85);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.9);
  keyLight.position.set(10, 14, 9);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 40;
  keyLight.shadow.camera.left = -9;
  keyLight.shadow.camera.right = 9;
  keyLight.shadow.camera.top = 7;
  keyLight.shadow.camera.bottom = -7;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.75);
  rimLight.position.set(-10, 6, -8);
  scene.add(rimLight);

  const underLight = new THREE.DirectionalLight(0x94a3b8, 0.35);
  underLight.position.set(0, -4, 4);
  scene.add(underLight);

  // --- CAD Floor Grid & Ground Catcher ---
  const gridHelper = new THREE.GridHelper(24, 48, 0x334155, 0x1e293b);
  gridHelper.position.y = 0.001;
  scene.add(gridHelper);

  const groundPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(36, 36),
    new THREE.ShadowMaterial({ opacity: 0.34 })
  );
  groundPlane.rotation.x = -Math.PI / 2;
  groundPlane.receiveShadow = true;
  scene.add(groundPlane);

  // --- Shared CAD Materials ---
  const disposables = { geometries: new Set(), materials: new Set() };
  function trackGeo(geo) {
    disposables.geometries.add(geo);
    return geo;
  }
  function trackMat(mat) {
    disposables.materials.add(mat);
    return mat;
  }

  const mats = {
    s355Steel: trackMat(new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.38 })),
    gussetSteel: trackMat(new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.65, roughness: 0.42 })),
    axleBeam: trackMat(new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.45 })),
    machinedSteel: trackMat(new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.88, roughness: 0.22 })),
    chrome: trackMat(new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.96, roughness: 0.12 })),
    steeringRod: trackMat(new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.55, roughness: 0.32 })),
    steeringKnuckle: trackMat(new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.6, roughness: 0.35 })),
    tireRubber: trackMat(new THREE.MeshStandardMaterial({ color: 0x17191d, metalness: 0.06, roughness: 0.88 })),
    wheelRim: trackMat(new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.78, roughness: 0.3 })),
    leafSpring: trackMat(new THREE.MeshStandardMaterial({ color: 0x1e3a5f, metalness: 0.6, roughness: 0.4 })),
    damperBlue: trackMat(new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.5, roughness: 0.35 })),
    couplerOrange: trackMat(new THREE.MeshStandardMaterial({ color: 0xea580c, metalness: 0.55, roughness: 0.35 })),
    batteryHousing: trackMat(new THREE.MeshStandardMaterial({ color: 0x0f766e, metalness: 0.45, roughness: 0.42 })),
    batteryLid: trackMat(new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.55, roughness: 0.35 })),
    hvCable: trackMat(new THREE.MeshStandardMaterial({ color: 0xf97316, metalness: 0.2, roughness: 0.5 })),
    pmsmBody: trackMat(new THREE.MeshStandardMaterial({ color: 0x0ea5e9, metalness: 0.6, roughness: 0.3 })),
    dieselBlock: trackMat(new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.72, roughness: 0.42 })),
    dieselValve: trackMat(new THREE.MeshStandardMaterial({ color: 0xb91c1c, metalness: 0.45, roughness: 0.4 })),
    dieselTank: trackMat(new THREE.MeshStandardMaterial({ color: 0x3f3f46, metalness: 0.65, roughness: 0.38 })),
    brakeTankBlue: trackMat(new THREE.MeshStandardMaterial({ color: 0x2563eb, metalness: 0.45, roughness: 0.38 })),
    brakeCaliper: trackMat(new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.5, roughness: 0.35 })),
    brakeDisc: trackMat(new THREE.MeshStandardMaterial({ color: 0x9ca3af, metalness: 0.85, roughness: 0.25 })),
    bodyShell: trackMat(new THREE.MeshPhysicalMaterial({
      color: 0xf59e0b,
      metalness: 0.15,
      roughness: 0.25,
      transparent: true,
      opacity: 0.26,
      depthWrite: false,
      side: THREE.DoubleSide,
    })),
    bodyGlass: trackMat(new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      metalness: 0.1,
      roughness: 0.1,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    })),
    seatFabric: trackMat(new THREE.MeshStandardMaterial({ color: 0x1e40af, metalness: 0.1, roughness: 0.75 })),
    solarFrame: trackMat(new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.8, roughness: 0.25 })),
    solarCell: trackMat(new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.55, roughness: 0.18 })),
    solarGrid: trackMat(new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.8, roughness: 0.2 })),
    headlight: trackMat(new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfef08a,
      emissiveIntensity: 0.6,
      roughness: 0.2,
    })),
  };

  // --- Root Assembly & Layer Groups ---
  const rootGroup = new THREE.Group();
  scene.add(rootGroup);

  const layers = {
    frame: new THREE.Group(),
    axles4ws: new THREE.Group(),
    suspension: new THREE.Group(),
    powertrain: new THREE.Group(),
    bodyShell: new THREE.Group(),
    solarRoof: new THREE.Group(),
  };

  Object.values(layers).forEach((grp) => rootGroup.add(grp));

  // Sub-groups for exploded view offsets & callout highlighting
  const explodeTargets = [];
  function registerExplodeGroup(group, offsetVec) {
    explodeTargets.push({
      group,
      basePos: group.position.clone(),
      offset: offsetVec.clone(),
    });
  }

  const calloutMeshes = new Map();
  CALLOUT_IDS.forEach((id) => calloutMeshes.set(id, []));

  // Clone material per mesh when needed? Better: store original material and swap or tint emissive via per-callout material clones,
  // OR collect meshes and apply a lightweight highlight wireframe/emissive overlay!
  // Using dedicated material instances per callout group or cloning materials on highlight keeps highlight super clean.
  function tagCallout(obj, calloutId) {
    obj.traverse((child) => {
      if (child.isMesh) {
        child.userData.calloutId = calloutId;
        child.castShadow = true;
        child.receiveShadow = true;
        if (calloutMeshes.has(calloutId)) {
          calloutMeshes.get(calloutId).push(child);
        }
      }
    });
    return obj;
  }

  // Helper geometry builders
  const unitCylGeo = trackGeo(new THREE.CylinderGeometry(0.016, 0.016, 1, 12));
  const unitBoxGeo = trackGeo(new THREE.BoxGeometry(1, 1, 1));

  function makeBox(w, h, d, mat, x = 0, y = 0, z = 0) {
    const mesh = new THREE.Mesh(unitBoxGeo, mat);
    mesh.scale.set(w, h, d);
    mesh.position.set(x, y, z);
    return mesh;
  }

  function makeCyl(rTop, rBot, len, mat, radialSegs = 18) {
    const geo = trackGeo(new THREE.CylinderGeometry(rTop, rBot, len, radialSegs));
    return new THREE.Mesh(geo, mat);
  }

  // =========================================================================
  // 1. LADDER FRAME ('ladder-frame')
  // =========================================================================
  const frameExplodeGrp = new THREE.Group();
  layers.frame.add(frameExplodeGrp);
  registerExplodeGroup(frameExplodeGrp, new THREE.Vector3(0, 0, 0));

  function buildLadderChassis(xFront, xRear, crossMemberXs, calloutId = 'ladder-frame') {
    const grp = new THREE.Group();
    const len = xFront - xRear;
    const centerX = (xFront + xRear) * 0.5;
    const railY = DIM.frameBottomY + DIM.railHeight * 0.5;
    const halfZ = DIM.frameWidth * 0.5;

    // Twin 160x80x6 mm C-channel longitudinal rails (modeled with top/bottom flanges + web)
    [-halfZ, halfZ].forEach((zPos) => {
      const sign = Math.sign(zPos);
      // Vertical web
      grp.add(makeBox(len, DIM.railHeight, 0.012, mats.s355Steel, centerX, railY, zPos));
      // Top & bottom flanges pointing inward
      grp.add(makeBox(len, 0.012, DIM.railWidth, mats.s355Steel, centerX, DIM.frameBottomY + DIM.railHeight - 0.006, zPos - sign * (DIM.railWidth * 0.5 - 0.006)));
      grp.add(makeBox(len, 0.012, DIM.railWidth, mats.s355Steel, centerX, DIM.frameBottomY + 0.006, zPos - sign * (DIM.railWidth * 0.5 - 0.006)));
    });

    // Front & rear bumper/end cross-channels
    grp.add(makeBox(0.08, DIM.railHeight, DIM.frameWidth + 0.14, mats.s355Steel, xFront - 0.04, railY, 0));
    grp.add(makeBox(0.08, DIM.railHeight, DIM.frameWidth + 0.14, mats.s355Steel, xRear + 0.04, railY, 0));

    // Tubular & channel cross-members + triangular gussets
    crossMemberXs.forEach((cx, idx) => {
      if (idx % 2 === 0) {
        const tube = makeCyl(0.036, 0.036, DIM.frameWidth - 0.02, mats.gussetSteel, 16);
        tube.rotation.x = Math.PI / 2;
        tube.position.set(cx, railY, 0);
        grp.add(tube);
      } else {
        grp.add(makeBox(0.09, 0.11, DIM.frameWidth - 0.02, mats.gussetSteel, cx, railY, 0));
      }
      // Corner gusset plates (top & bottom)
      [-1, 1].forEach((s) => {
        const gusset = makeBox(0.16, 0.012, 0.16, mats.gussetSteel, cx, railY + 0.05, s * (halfZ - 0.08));
        gusset.rotation.y = Math.PI / 4;
        grp.add(gusset);
      });
    });

    tagCallout(grp, calloutId);
    return grp;
  }

  frameExplodeGrp.add(
    buildLadderChassis(DIM.tractorFrontEdgeX, DIM.tractorRearEdgeX, [5.15, 4.30, 3.30, 2.40, 1.35])
  );
  frameExplodeGrp.add(
    buildLadderChassis(DIM.coachFrontEdgeX, DIM.coachRearEdgeX, [-0.95, -2.10, -3.20, -4.30, -5.45])
  );

  // =========================================================================
  // 2. TOWBAR & COUPLER ('tow-coupler')
  // =========================================================================
  const couplerGrp = new THREE.Group();
  frameExplodeGrp.add(couplerGrp);

  // Tractor rear drop-hitch bracket & pintle jaw at (hitchX, couplerY, 0)
  couplerGrp.add(makeBox(0.24, 0.14, 0.24, mats.s355Steel, DIM.tractorRearEdgeX - 0.08, DIM.couplerY + 0.06, 0));
  const pintleBase = makeCyl(0.055, 0.065, 0.12, mats.couplerOrange, 16);
  pintleBase.position.set(DIM.hitchX + 0.06, DIM.couplerY, 0);
  pintleBase.rotation.z = Math.PI / 2;
  couplerGrp.add(pintleBase);

  const hitchPin = makeCyl(0.022, 0.022, 0.22, mats.chrome, 14);
  hitchPin.position.set(DIM.hitchX, DIM.couplerY + 0.02, 0);
  couplerGrp.add(hitchPin);

  // Articulated A-frame drawbar pivoting at hitch point
  const towbarPivot = new THREE.Group();
  towbarPivot.position.set(DIM.hitchX, DIM.couplerY, 0);
  couplerGrp.add(towbarPivot);

  const hitchEye = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.055, 0.02, 12, 24)), mats.couplerOrange);
  hitchEye.rotation.x = Math.PI / 2;
  towbarPivot.add(hitchEye);

  // A-frame arms from hitch (0,0,0) back to Coach front rail attachment (X = coachFrontEdgeX - hitchX, z = ±0.38)
  const armBackX = DIM.coachFrontEdgeX - DIM.hitchX; // -1.32 m
  const armLeft = new THREE.Mesh(unitCylGeo, mats.couplerOrange);
  const armRight = new THREE.Mesh(unitCylGeo, mats.couplerOrange);
  alignRodBetweenPoints(armLeft, new THREE.Vector3(-0.08, 0, 0), new THREE.Vector3(armBackX, 0.04, -0.38), 0.032);
  alignRodBetweenPoints(armRight, new THREE.Vector3(-0.08, 0, 0), new THREE.Vector3(armBackX, 0.04, 0.38), 0.032);
  towbarPivot.add(armLeft, armRight);

  // Cross-brace & overrun hydraulic damper boot on A-frame
  towbarPivot.add(makeBox(0.06, 0.05, 0.56, mats.s355Steel, armBackX * 0.55, 0.02, 0));
  const overrunCyl = makeCyl(0.04, 0.04, 0.42, mats.damperBlue, 16);
  overrunCyl.rotation.z = Math.PI / 2;
  overrunCyl.position.set(-0.34, 0.03, 0);
  towbarPivot.add(overrunCyl);

  // Coiled umbilical brake/electrical cable
  const coilPoints = [];
  for (let i = 0; i <= 32; i++) {
    const t = i / 32;
    const x = lerp(0.18, armBackX + 0.05, t);
    const y = 0.14 + Math.sin(t * Math.PI * 10) * 0.035;
    const z = 0.14 + Math.cos(t * Math.PI * 10) * 0.035;
    coilPoints.push(new THREE.Vector3(x, y, z));
  }
  const coilGeo = trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPoints), 40, 0.011, 8, false));
  towbarPivot.add(new THREE.Mesh(coilGeo, mats.hvCable));

  tagCallout(couplerGrp, 'tow-coupler');

  // =========================================================================
  // 3. AXLES, WHEELS, BRAKES & 4WS STEERING LINKAGE
  //    ('front-axle', 'steering-4ws', 'brake-system')
  // =========================================================================
  const axlesExplodeGrp = new THREE.Group();
  layers.axles4ws.add(axlesExplodeGrp);
  registerExplodeGroup(axlesExplodeGrp, new THREE.Vector3(0, -0.45, 0));

  const tireGeo = trackGeo(new THREE.CylinderGeometry(DIM.tireRadius, DIM.tireRadius, DIM.tireWidth, 28));
  const sidewallGeo = trackGeo(new THREE.TorusGeometry(DIM.tireRadius * 0.72, 0.055, 12, 28));
  const rimGeo = trackGeo(new THREE.CylinderGeometry(DIM.tireRadius * 0.54, DIM.tireRadius * 0.54, DIM.tireWidth * 0.86, 20));
  const hubGeo = trackGeo(new THREE.CylinderGeometry(0.085, 0.095, 0.12, 16));
  const discGeo = trackGeo(new THREE.CylinderGeometry(0.175, 0.175, 0.026, 24));

  function createWheelAssembly({ isDual = false, isFrontAxle = false }) {
    const wheelGrp = new THREE.Group();

    const addSingleTire = (zOffset) => {
      const tire = new THREE.Mesh(tireGeo, mats.tireRubber);
      tire.rotation.x = Math.PI / 2;
      tire.position.z = zOffset;
      wheelGrp.add(tire);

      const rim = new THREE.Mesh(rimGeo, mats.wheelRim);
      rim.rotation.x = Math.PI / 2;
      rim.position.z = zOffset;
      wheelGrp.add(rim);

      const treadRing = new THREE.Mesh(sidewallGeo, mats.tireRubber);
      treadRing.position.z = zOffset;
      wheelGrp.add(treadRing);
    };

    if (isDual) {
      addSingleTire(-0.115);
      addSingleTire(0.115);
    } else {
      addSingleTire(0);
    }

    const hub = new THREE.Mesh(hubGeo, mats.axleBeam);
    hub.rotation.x = Math.PI / 2;
    wheelGrp.add(hub);

    // Tag tire/wheel with 'front-axle'
    tagCallout(wheelGrp, 'front-axle');

    // Brake disc/drum + caliper ('brake-system')
    const brakeGrp = new THREE.Group();
    const disc = new THREE.Mesh(discGeo, mats.brakeDisc);
    disc.rotation.x = Math.PI / 2;
    disc.position.z = isDual ? -0.18 : 0;
    brakeGrp.add(disc);

    const caliper = makeBox(0.11, 0.14, 0.08, mats.brakeCaliper, 0.12, 0.09, isDual ? -0.18 : 0);
    brakeGrp.add(caliper);
    tagCallout(brakeGrp, 'brake-system');
    wheelGrp.add(brakeGrp);

    return wheelGrp;
  }

  const steeredAxleConfigs = [];

  function build4WSVehicleAxles({
    frontX,
    rearX,
    isTractor = false,
    steerScale = 1.0,
  }) {
    const vehicleAxleGrp = new THREE.Group();
    axlesExplodeGrp.add(vehicleAxleGrp);

    const halfTrack = DIM.trackWidth * 0.5;
    const kingpinZ = halfTrack - 0.13; // 0.795 m from centerline

    const makeAxle = (axX, isDriveRear) => {
      const axGrp = new THREE.Group();
      axGrp.position.set(axX, DIM.tireRadius, 0);
      vehicleAxleGrp.add(axGrp);

      // Drop-forged steel I-beam / axle housing
      const beam = makeBox(0.09, 0.085, kingpinZ * 2 + 0.04, mats.axleBeam, 0, -0.02, 0);
      axGrp.add(beam);

      // Kingpin yokes at left/right ends
      [-kingpinZ, kingpinZ].forEach((kz) => {
        const kp = makeCyl(0.026, 0.026, 0.16, mats.machinedSteel, 12);
        kp.position.set(0, 0, kz);
        axGrp.add(kp);
      });
      tagCallout(axGrp, 'front-axle');

      // Left & Right steering knuckles + wheels
      const makeCorner = (sideSign) => {
        const pivot = new THREE.Group();
        pivot.position.set(0, 0, sideSign * kingpinZ);
        axGrp.add(pivot);

        // Knuckle body
        const knuckle = makeBox(0.11, 0.11, 0.08, mats.steeringKnuckle, 0, 0, sideSign * 0.03);
        tagCallout(knuckle, 'steering-4ws');
        pivot.add(knuckle);

        // Ackermann steering arm pointing inward/rearward (-X)
        const armEndLocal = new THREE.Vector3(-0.20, -0.03, -sideSign * 0.05);
        const steerArm = new THREE.Mesh(unitCylGeo, mats.steeringKnuckle);
        alignRodBetweenPoints(steerArm, new THREE.Vector3(0, -0.02, 0), armEndLocal, 0.015);
        tagCallout(steerArm, 'steering-4ws');
        pivot.add(steerArm);

        // Wheel mounted outward at trackWidth/2
        const wheel = createWheelAssembly({
          isDual: isTractor && isDriveRear,
          isFrontAxle: !isDriveRear,
        });
        wheel.position.set(0, 0, sideSign * (halfTrack - kingpinZ));
        pivot.add(wheel);

        return { pivot, armEndLocal };
      };

      const leftCorner = makeCorner(-1);
      const rightCorner = makeCorner(1);

      // Tie-rod connecting left & right Ackermann arms
      const tieRod = new THREE.Mesh(unitCylGeo, mats.steeringRod);
      tagCallout(tieRod, 'steering-4ws');
      axGrp.add(tieRod);

      // Central bellcrank lever (rotates with steering to pull/push crossed rods)
      const bellcrank = new THREE.Group();
      bellcrank.position.set(-0.20, -0.03, 0);
      const crankBar = makeBox(0.05, 0.028, 0.34, mats.steeringKnuckle, 0, 0, 0);
      const crankPin = makeCyl(0.022, 0.022, 0.08, mats.machinedSteel, 12);
      bellcrank.add(crankBar, crankPin);
      tagCallout(bellcrank, 'steering-4ws');
      axGrp.add(bellcrank);

      return { axGrp, leftCorner, rightCorner, tieRod, bellcrank };
    };

    const frontAxle = makeAxle(frontX, false);
    const rearAxle = makeAxle(rearX, isTractor);

    // Crossed-rod 4WS pantograph linkage connecting Front bellcrank to Rear bellcrank!
    // Left-front pin -> Right-rear pin, Right-front pin -> Left-rear pin (X-cross!)
    const crossRodA = new THREE.Mesh(unitCylGeo, mats.steeringRod);
    const crossRodB = new THREE.Mesh(unitCylGeo, mats.steeringRod);
    const dragLink = new THREE.Mesh(unitCylGeo, mats.steeringRod);
    tagCallout(crossRodA, 'steering-4ws');
    tagCallout(crossRodB, 'steering-4ws');
    tagCallout(dragLink, 'steering-4ws');
    vehicleAxleGrp.add(crossRodA, crossRodB, dragLink);

    // Center pivot idler post for crossed rods
    const midX = (frontX + rearX) * 0.5;
    const idlerBracket = makeCyl(0.03, 0.035, 0.14, mats.gussetSteel, 12);
    idlerBracket.position.set(midX, DIM.tireRadius + 0.05, 0);
    tagCallout(idlerBracket, 'steering-4ws');
    vehicleAxleGrp.add(idlerBracket);

    steeredAxleConfigs.push({
      frontX,
      rearX,
      wheelbase: frontX - rearX,
      kingpinZ,
      steerScale,
      frontAxle,
      rearAxle,
      crossRodA,
      crossRodB,
      dragLink,
    });
  }

  build4WSVehicleAxles({
    frontX: DIM.tractorFrontAxleX,
    rearX: DIM.tractorRearAxleX,
    isTractor: true,
    steerScale: 1.0,
  });

  build4WSVehicleAxles({
    frontX: DIM.coachFrontAxleX,
    rearX: DIM.coachRearAxleX,
    isTractor: false,
    steerScale: 0.9,
  });

  // =========================================================================
  // 4. LEAF SPRING PACKS & HYDRAULIC DAMPERS ('leaf-suspension')
  // =========================================================================
  const suspExplodeGrp = new THREE.Group();
  layers.suspension.add(suspExplodeGrp);
  registerExplodeGroup(suspExplodeGrp, new THREE.Vector3(0, -0.22, 0));

  function buildLeafSpringCorner(axX, zSide) {
    const grp = new THREE.Group();
    const zPos = zSide * (DIM.frameWidth * 0.5);

    // 5 stacked semi-elliptic parabolic steel leaves
    const leafLengths = [0.88, 0.74, 0.60, 0.46, 0.32];
    leafLengths.forEach((len, idx) => {
      const yOff = DIM.tireRadius + 0.04 + idx * 0.015;
      const arch = makeBox(len, 0.013, 0.065, mats.leafSpring, axX, yOff, zPos);
      grp.add(arch);
    });

    // Twin U-bolts clamping pack to axle
    [-0.045, 0.045].forEach((dx) => {
      grp.add(makeBox(0.016, 0.13, 0.085, mats.chrome, axX + dx, DIM.tireRadius + 0.06, zPos));
    });

    // Front/rear spring shackles anchored to frame rails
    [-0.43, 0.43].forEach((dx) => {
      grp.add(makeBox(0.04, 0.11, 0.08, mats.gussetSteel, axX + dx, DIM.frameBottomY - 0.03, zPos));
    });

    // Angled telescopic hydraulic damper
    const damperBody = new THREE.Mesh(unitCylGeo, mats.damperBlue);
    alignRodBetweenPoints(
      damperBody,
      new THREE.Vector3(axX + 0.09, DIM.tireRadius + 0.02, zPos - zSide * 0.08),
      new THREE.Vector3(axX + 0.23, DIM.frameBottomY + 0.09, zPos - zSide * 0.05),
      0.024
    );
    grp.add(damperBody);

    const damperPiston = new THREE.Mesh(unitCylGeo, mats.chrome);
    alignRodBetweenPoints(
      damperPiston,
      new THREE.Vector3(axX + 0.16, DIM.tireRadius + 0.11, zPos - zSide * 0.065),
      new THREE.Vector3(axX + 0.25, DIM.frameBottomY + 0.11, zPos - zSide * 0.045),
      0.012
    );
    grp.add(damperPiston);

    return grp;
  }

  [DIM.tractorFrontAxleX, DIM.tractorRearAxleX, DIM.coachFrontAxleX, DIM.coachRearAxleX].forEach((axX) => {
    [-1, 1].forEach((side) => {
      const corner = buildLeafSpringCorner(axX, side);
      tagCallout(corner, 'leaf-suspension');
      suspExplodeGrp.add(corner);
    });
  });

  // =========================================================================
  // 5. POWERTRAIN & BRAKE RESERVOIRS
  //    ('battery-bay', 'traction-motor', 'brake-system')
  // =========================================================================
  const powertrainExplodeGrp = new THREE.Group();
  layers.powertrain.add(powertrainExplodeGrp);
  registerExplodeGroup(powertrainExplodeGrp, new THREE.Vector3(0, -0.34, 0));

  // --- Electric Powertrain Group (visible when powertrain === 'electric') ---
  const electricGroup = new THREE.Group();
  powertrainExplodeGrp.add(electricGroup);

  // Coach #1 IP65 Underfloor LFP Battery Pack (between coach rails, 260 mm clearance!)
  const coachBatteryGrp = new THREE.Group();
  coachBatteryGrp.add(makeBox(2.25, 0.20, 0.78, mats.batteryHousing, -3.20, 0.37, 0));
  // Protective skid plate bottom (at Y = 0.265 m -> ~260 mm clearance)
  coachBatteryGrp.add(makeBox(2.34, 0.018, 0.84, mats.s355Steel, -3.20, 0.265, 0));
  // Cooling fins / module lids
  for (let i = -3; i <= 3; i++) {
    coachBatteryGrp.add(makeBox(0.22, 0.03, 0.72, mats.batteryLid, -3.20 + i * 0.30, 0.485, 0));
  }
  // Tractor auxiliary LFP pack
  coachBatteryGrp.add(makeBox(1.05, 0.22, 0.74, mats.batteryHousing, 3.85, 0.46, 0));
  coachBatteryGrp.add(makeBox(1.10, 0.018, 0.78, mats.s355Steel, 3.85, 0.34, 0));
  // HV orange conduit cables
  coachBatteryGrp.add(makeBox(1.20, 0.025, 0.025, mats.hvCable, 3.15, 0.56, 0.25));
  coachBatteryGrp.add(makeBox(1.20, 0.025, 0.025, mats.hvCable, 3.15, 0.56, -0.25));
  tagCallout(coachBatteryGrp, 'battery-bay');
  electricGroup.add(coachBatteryGrp);

  // PMSM Traction Motor + Inverter on Tractor
  const pmsmGrp = new THREE.Group();
  const motorStator = makeCyl(0.16, 0.16, 0.46, mats.pmsmBody, 24);
  motorStator.rotation.z = Math.PI / 2;
  motorStator.position.set(2.65, 0.44, 0);
  pmsmGrp.add(motorStator);
  // Motor cooling ribs
  for (let i = -3; i <= 3; i++) {
    const rib = makeCyl(0.175, 0.175, 0.016, mats.machinedSteel, 24);
    rib.rotation.z = Math.PI / 2;
    rib.position.set(2.65 + i * 0.06, 0.44, 0);
    pmsmGrp.add(rib);
  }
  // Inverter / Motor Controller on top of motor
  pmsmGrp.add(makeBox(0.42, 0.12, 0.38, mats.machinedSteel, 2.80, 0.68, 0));
  pmsmGrp.add(makeBox(0.32, 0.04, 0.30, mats.hvCable, 2.80, 0.75, 0));
  tagCallout(pmsmGrp, 'traction-motor');
  electricGroup.add(pmsmGrp);

  // --- Diesel Powertrain Group (visible when powertrain === 'diesel') ---
  const dieselGroup = new THREE.Group();
  dieselGroup.visible = false;
  powertrainExplodeGrp.add(dieselGroup);

  const dieselEngGrp = new THREE.Group();
  // Inline-4 Turbodiesel block
  dieselEngGrp.add(makeBox(0.82, 0.44, 0.46, mats.dieselBlock, 4.15, 0.66, 0));
  // Red valve cover
  dieselEngGrp.add(makeBox(0.76, 0.08, 0.30, mats.dieselValve, 4.15, 0.91, 0));
  // Front radiator & fan shroud
  dieselEngGrp.add(makeBox(0.10, 0.52, 0.76, mats.axleBeam, 4.95, 0.72, 0));
  // Harmattan cyclone air pre-cleaner snorkel
  const snorkelTube = makeCyl(0.042, 0.042, 0.85, mats.axleBeam, 14);
  snorkelTube.position.set(4.52, 1.18, -0.44);
  dieselEngGrp.add(snorkelTube);
  const cycloneCap = makeCyl(0.085, 0.065, 0.12, mats.dieselValve, 16);
  cycloneCap.position.set(4.52, 1.64, -0.44);
  dieselEngGrp.add(cycloneCap);
  // 5-speed mechanical gearbox feeding cardan shaft
  const gearbox = makeCyl(0.14, 0.11, 0.52, mats.machinedSteel, 16);
  gearbox.rotation.z = Math.PI / 2;
  gearbox.position.set(3.25, 0.48, 0);
  dieselEngGrp.add(gearbox);
  tagCallout(dieselEngGrp, 'traction-motor');
  dieselGroup.add(dieselEngGrp);

  // 120L Diesel fuel tank & exhaust muffler (tagged 'battery-bay' so energy bay callout still inspects energy storage)
  const dieselTankGrp = new THREE.Group();
  dieselTankGrp.add(makeBox(0.95, 0.28, 0.32, mats.dieselTank, 2.90, 0.46, 0.62));
  dieselTankGrp.add(makeBox(0.03, 0.30, 0.34, mats.machinedSteel, 2.65, 0.46, 0.62));
  dieselTankGrp.add(makeBox(0.03, 0.30, 0.34, mats.machinedSteel, 3.15, 0.46, 0.62));
  // Muffler & tailpipe
  const muffler = makeCyl(0.09, 0.09, 0.64, mats.gussetSteel, 16);
  muffler.rotation.z = Math.PI / 2;
  muffler.position.set(2.40, 0.40, -0.58);
  dieselTankGrp.add(muffler);
  tagCallout(dieselTankGrp, 'battery-bay');
  dieselGroup.add(dieselTankGrp);

  // --- Shared Cardan Driveshaft & Rear Differential ('traction-motor') ---
  const drivelineShared = new THREE.Group();
  const cardanShaft = new THREE.Mesh(unitCylGeo, mats.machinedSteel);
  alignRodBetweenPoints(
    cardanShaft,
    new THREE.Vector3(2.42, 0.44, 0),
    new THREE.Vector3(DIM.tractorRearAxleX + 0.14, DIM.tireRadius, 0),
    0.032
  );
  drivelineShared.add(cardanShaft);

  const diffPumpkin = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.155, 20, 16)), mats.axleBeam);
  diffPumpkin.position.set(DIM.tractorRearAxleX, DIM.tireRadius, 0);
  drivelineShared.add(diffPumpkin);

  tagCallout(drivelineShared, 'traction-motor');
  powertrainExplodeGrp.add(drivelineShared);

  // --- Air/Hydraulic Brake Reservoirs & Booster ('brake-system') ---
  const brakeTanksGrp = new THREE.Group();
  // Twin Tractor air/hydraulic reservoirs mounted outboard of left rail
  [-0.58, -0.74].forEach((zOff, idx) => {
    const tank = makeCyl(0.095, 0.095, 0.56, mats.brakeTankBlue, 18);
    tank.rotation.z = Math.PI / 2;
    tank.position.set(3.25 - idx * 0.06, 0.48, zOff);
    brakeTanksGrp.add(tank);
  });
  // Coach #1 trailer brake reservoir & relay valve
  const coachTank = makeCyl(0.09, 0.09, 0.52, mats.brakeTankBlue, 18);
  coachTank.rotation.z = Math.PI / 2;
  coachTank.position.set(-1.30, 0.46, 0.58);
  brakeTanksGrp.add(coachTank);
  // Master cylinder & booster on tractor front bulkhead
  const booster = makeCyl(0.11, 0.11, 0.14, mats.axleBeam, 18);
  booster.rotation.z = Math.PI / 2;
  booster.position.set(4.95, 0.88, -0.32);
  brakeTanksGrp.add(booster);

  tagCallout(brakeTanksGrp, 'brake-system');
  powertrainExplodeGrp.add(brakeTanksGrp);

  // =========================================================================
  // 6. TRANSLUCENT COACH & TRACTOR BODY SHELL ('solar-canopy' / 'bodyShell')
  // =========================================================================
  const bodyExplodeGrp = new THREE.Group();
  layers.bodyShell.add(bodyExplodeGrp);
  registerExplodeGroup(bodyExplodeGrp, new THREE.Vector3(0, 0.65, 0));

  // Tractor Cab Shell
  const tractorCab = new THREE.Group();
  // Front nose & cowling
  tractorCab.add(makeBox(1.15, 0.72, 1.92, mats.bodyShell, 4.92, 1.02, 0));
  // Windshield & roof canopy pillars
  const windshield = makeBox(0.05, 0.76, 1.76, mats.bodyGlass, 4.46, 1.66, 0);
  windshield.rotation.z = 0.24;
  tractorCab.add(windshield);
  // Cab pillars
  [-0.88, 0.88].forEach((zPos) => {
    tractorCab.add(makeBox(0.07, 1.28, 0.07, mats.s355Steel, 4.35, 1.72, zPos));
    tractorCab.add(makeBox(0.07, 1.28, 0.07, mats.s355Steel, 2.95, 1.72, zPos));
  });
  // Cab roof deck
  tractorCab.add(makeBox(1.90, 0.06, 1.94, mats.bodyShell, 3.65, 2.38, 0));
  // LED Headlights
  [-0.72, 0.72].forEach((zPos) => {
    tractorCab.add(makeBox(0.06, 0.14, 0.24, mats.headlight, 5.49, 0.84, zPos));
  });
  // Driver seat + steering column
  tractorCab.add(makeBox(0.45, 0.55, 0.45, mats.seatFabric, 3.85, 1.04, -0.38));
  const steerCol = makeCyl(0.025, 0.025, 0.58, mats.axleBeam, 12);
  steerCol.position.set(4.32, 1.12, -0.38);
  steerCol.rotation.z = 0.45;
  tractorCab.add(steerCol);
  const steerWheel = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.18, 0.022, 10, 24)), mats.axleBeam);
  steerWheel.position.set(4.18, 1.38, -0.38);
  steerWheel.rotation.y = Math.PI / 2;
  steerWheel.rotation.x = 0.45;
  tractorCab.add(steerWheel);
  bodyExplodeGrp.add(tractorCab);

  // Coach #1 Translucent Passenger Body Shell (5200 mm x 2050 mm)
  const coachBody = new THREE.Group();
  const coachCenterX = (DIM.coachFrontEdgeX + DIM.coachRearEdgeX) * 0.5; // -3.20 m
  const coachLen = DIM.coachFrontEdgeX - DIM.coachRearEdgeX; // 5.20 m

  // Floor deck
  coachBody.add(makeBox(coachLen, 0.04, DIM.overallWidth, mats.s355Steel, coachCenterX, 0.66, 0));
  // Lower translucent side skirts
  [-DIM.overallWidth * 0.5 + 0.03, DIM.overallWidth * 0.5 - 0.03].forEach((zPos) => {
    coachBody.add(makeBox(coachLen, 0.54, 0.04, mats.bodyShell, coachCenterX, 0.95, zPos));
  });
  // Front & rear end bulkheads (translucent)
  coachBody.add(makeBox(0.05, 1.70, DIM.overallWidth - 0.08, mats.bodyShell, DIM.coachFrontEdgeX - 0.03, 1.52, 0));
  coachBody.add(makeBox(0.05, 1.70, DIM.overallWidth - 0.08, mats.bodyShell, DIM.coachRearEdgeX + 0.03, 1.52, 0));

  // Canopy vertical stanchions
  [-0.70, -2.35, -4.05, -5.70].forEach((px) => {
    [-0.98, 0.98].forEach((pz) => {
      coachBody.add(makeBox(0.06, 1.72, 0.06, mats.s355Steel, px, 1.54, pz));
    });
  });

  // Translucent roof deck
  coachBody.add(makeBox(coachLen + 0.08, 0.06, DIM.overallWidth + 0.04, mats.bodyShell, coachCenterX, 2.42, 0));

  // 4 rows of passenger seats inside Coach #1 (2+2 seating)
  [-1.25, -2.45, -3.65, -4.85].forEach((sx) => {
    [-0.56, 0.56].forEach((sz) => {
      // Cushion + backrest
      coachBody.add(makeBox(0.42, 0.08, 0.72, mats.seatFabric, sx, 0.96, sz));
      coachBody.add(makeBox(0.08, 0.48, 0.72, mats.seatFabric, sx - 0.18, 1.22, sz));
    });
  });

  tagCallout(coachBody, 'solar-canopy');
  tagCallout(tractorCab, 'solar-canopy');
  bodyExplodeGrp.add(coachBody);

  // =========================================================================
  // 7. ROOFTOP SOLAR PV CANOPY ('solar-canopy', overall height 2650 mm)
  // =========================================================================
  const solarExplodeGrp = new THREE.Group();
  layers.solarRoof.add(solarExplodeGrp);
  registerExplodeGroup(solarExplodeGrp, new THREE.Vector3(0, 1.15, 0));

  function buildSolarArray(centerX, lengthM, widthM) {
    const grp = new THREE.Group();
    const rackY = 2.51;
    const panelY = 2.59; // Top at ~2.63-2.65 m (2650 mm overall height)

    // Aluminum rack rails
    [-widthM * 0.42, widthM * 0.42].forEach((rz) => {
      grp.add(makeBox(lengthM, 0.045, 0.05, mats.solarFrame, centerX, rackY, rz));
    });

    // Individual PV modules
    const count = Math.max(1, Math.floor(lengthM / 1.05));
    const modLen = (lengthM - 0.15) / count - 0.05;
    for (let i = 0; i < count; i++) {
      const mx = centerX - lengthM * 0.5 + 0.08 + (i + 0.5) * ((lengthM - 0.16) / count);
      // Anodized frame
      grp.add(makeBox(modLen, 0.04, widthM, mats.solarFrame, mx, panelY, 0));
      // Dark monocrystalline silicon wafer sheet
      grp.add(makeBox(modLen - 0.06, 0.046, widthM - 0.06, mats.solarCell, mx, panelY + 0.004, 0));
      // Busbar strips
      [-widthM * 0.22, 0, widthM * 0.22].forEach((bz) => {
        grp.add(makeBox(modLen - 0.08, 0.05, 0.012, mats.solarGrid, mx, panelY + 0.006, bz));
      });
    }

    // MPPT junction box
    grp.add(makeBox(0.24, 0.08, 0.22, mats.batteryHousing, centerX + lengthM * 0.38, rackY - 0.02, 0));
    tagCallout(grp, 'solar-canopy');
    return grp;
  }

  solarExplodeGrp.add(buildSolarArray(3.65, 1.75, 1.82));
  solarExplodeGrp.add(buildSolarArray(coachCenterX, 4.90, 1.92));

  // =========================================================================
  // 8. LIVE KINEMATICS & ANIMATION STATE
  // =========================================================================
  let targetSteerDeg = 0;
  let currentSteerDeg = 0;
  let targetExploded = 0;
  let currentExploded = 0;
  let selectedCalloutId = null;
  let activePowertrain = 'electric';

  // Camera reset animation state
  let camAnimActive = false;
  const camStartPos = new THREE.Vector3();
  const camStartTarget = new THREE.Vector3();
  let camAnimT = 0;

  // Highlight ring / emissive overlay management
  const originalMaterials = new Map();
  const highlightMaterials = new Map();

  function getHighlightMaterial(origMat) {
    if (!highlightMaterials.has(origMat)) {
      const cloned = origMat.clone();
      if ('emissive' in cloned) {
        cloned.emissive = new THREE.Color(0x38bdf8);
        cloned.emissiveIntensity = 0.62;
      }
      if (cloned.transparent) {
        cloned.opacity = Math.min(0.65, cloned.opacity + 0.22);
      }
      disposables.materials.add(cloned);
      highlightMaterials.set(origMat, cloned);
    }
    return highlightMaterials.get(origMat);
  }

  function applyCalloutHighlight(id) {
    // Restore previous
    originalMaterials.forEach((origMat, mesh) => {
      mesh.material = origMat;
    });
    originalMaterials.clear();

    selectedCalloutId = id || null;
    if (!id || !calloutMeshes.has(id)) return;

    const meshes = calloutMeshes.get(id);
    meshes.forEach((mesh) => {
      originalMaterials.set(mesh, mesh.material);
      mesh.material = getHighlightMaterial(mesh.material);
    });
  }

  function updateSteeringKinematics(deg) {
    const rad = THREE.MathUtils.degToRad(clamp(deg, -38, 38));

    steeredAxleConfigs.forEach((cfg) => {
      const frontSteer = rad * cfg.steerScale;
      const rearSteer = -frontSteer; // +alpha front -> -alpha rear counter-steer!
      const halfWB = cfg.wheelbase * 0.5;
      const kpTrack = cfg.kingpinZ * 2;

      const fAngles = compute4WSSteerAngles(frontSteer, halfWB, kpTrack);
      const rAngles = compute4WSSteerAngles(rearSteer, halfWB, kpTrack);

      cfg.frontAxle.leftCorner.pivot.rotation.y = fAngles.left;
      cfg.frontAxle.rightCorner.pivot.rotation.y = fAngles.right;
      cfg.rearAxle.leftCorner.pivot.rotation.y = rAngles.left;
      cfg.rearAxle.rightCorner.pivot.rotation.y = rAngles.right;

      cfg.frontAxle.bellcrank.rotation.y = frontSteer;
      cfg.rearAxle.bellcrank.rotation.y = rearSteer;

      // Update tie-rods in axle local space
      const updateTieRod = (ax, rodMesh) => {
        const pL = ax.leftCorner.armEndLocal.clone();
        pL.applyAxisAngle(UP_VEC, ax.leftCorner.pivot.rotation.y);
        pL.add(ax.leftCorner.pivot.position);

        const pR = ax.rightCorner.armEndLocal.clone();
        pR.applyAxisAngle(UP_VEC, ax.rightCorner.pivot.rotation.y);
        pR.add(ax.rightCorner.pivot.position);

        alignRodBetweenPoints(rodMesh, pL, pR, 0.015);
      };

      updateTieRod(cfg.frontAxle, cfg.frontAxle.tieRod);
      updateTieRod(cfg.rearAxle, cfg.rearAxle.tieRod);

      // Update crossed-rod 4WS pantograph rods in vehicleAxleGrp space
      const pinOffsetL = new THREE.Vector3(0, 0, -0.15);
      const pinOffsetR = new THREE.Vector3(0, 0, 0.15);

      const getPinWorldInAxleGrp = (ax, localOffset) => {
        const v = localOffset.clone().applyAxisAngle(UP_VEC, ax.bellcrank.rotation.y);
        v.add(ax.bellcrank.position);
        v.add(ax.axGrp.position);
        return v;
      };

      const fL = getPinWorldInAxleGrp(cfg.frontAxle, pinOffsetL);
      const fR = getPinWorldInAxleGrp(cfg.frontAxle, pinOffsetR);
      const rL = getPinWorldInAxleGrp(cfg.rearAxle, pinOffsetL);
      const rR = getPinWorldInAxleGrp(cfg.rearAxle, pinOffsetR);

      // Crossed X linkage: Front-Left <-> Rear-Right, Front-Right <-> Rear-Left
      // Small Y separation (0.016m) so the two crossed rods pass cleanly without z-fighting
      fL.y += 0.012;
      rR.y += 0.012;
      fR.y -= 0.012;
      rL.y -= 0.012;

      alignRodBetweenPoints(cfg.crossRodA, fL, rR, 0.014);
      alignRodBetweenPoints(cfg.crossRodB, fR, rL, 0.014);

      // Front drag link connecting front left knuckle arm to front bellcrank
      const fArmL = cfg.frontAxle.leftCorner.armEndLocal
        .clone()
        .applyAxisAngle(UP_VEC, cfg.frontAxle.leftCorner.pivot.rotation.y)
        .add(cfg.frontAxle.leftCorner.pivot.position)
        .add(cfg.frontAxle.axGrp.position);
      alignRodBetweenPoints(cfg.dragLink, fArmL, fL, 0.014);
    });

    // Subtle articulation on the A-frame towbar when steering
    towbarPivot.rotation.y = -rad * 0.28;
  }

  updateSteeringKinematics(0);

  // =========================================================================
  // 9. RAYCASTING CLICK-TO-INSPECT
  // =========================================================================
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();
  let pointerDownPos = null;

  function getHitCallout(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObjects(rootGroup.children, true);
    for (const hit of hits) {
      if (!hit.object.visible) continue;
      // Check ancestor visibility (e.g. hidden layer or hidden diesel/electric group)
      let curr = hit.object;
      let allVisible = true;
      while (curr) {
        if (!curr.visible) {
          allVisible = false;
          break;
        }
        curr = curr.parent;
      }
      if (!allVisible) continue;
      if (hit.object.userData && hit.object.userData.calloutId) {
        return hit.object.userData.calloutId;
      }
    }
    return null;
  }

  function onPointerDown(e) {
    pointerDownPos = { x: e.clientX, y: e.clientY };
  }

  function onPointerMove(e) {
    const hitId = getHitCallout(e.clientX, e.clientY);
    renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
  }

  function onPointerUp(e) {
    if (!pointerDownPos) return;
    const dx = e.clientX - pointerDownPos.x;
    const dy = e.clientY - pointerDownPos.y;
    pointerDownPos = null;
    if (Math.hypot(dx, dy) > 5) return; // Was an orbit drag, not a click

    const hitId = getHitCallout(e.clientX, e.clientY);
    if (hitId) {
      applyCalloutHighlight(hitId);
      if (typeof onSelectCallout === 'function') {
        onSelectCallout(hitId);
      }
    }
  }

  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  renderer.domElement.addEventListener('pointermove', onPointerMove);
  renderer.domElement.addEventListener('pointerup', onPointerUp);

  // =========================================================================
  // 10. RESIZE OBSERVER (Prevents 0x0 WebGL canvas when tab becomes visible)
  // =========================================================================
  function resize() {
    const w = containerEl.clientWidth;
    const h = containerEl.clientHeight;
    if (!w || !h || w < 2 || h < 2) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
  }

  const resizeObserver = new ResizeObserver(() => {
    resize();
  });
  resizeObserver.observe(containerEl);
  window.addEventListener('resize', resize);

  // =========================================================================
  // 11. RENDER LOOP
  // =========================================================================
  let rafId = null;
  let lastTime = performance.now();
  let destroyed = false;

  function animate(now) {
    if (destroyed) return;
    rafId = requestAnimationFrame(animate);

    const dt = Math.min(0.05, (now - lastTime) * 0.001);
    lastTime = now;

    // Smooth steering interpolation
    if (Math.abs(targetSteerDeg - currentSteerDeg) > 0.02) {
      currentSteerDeg = lerp(currentSteerDeg, targetSteerDeg, Math.min(1, dt * 12));
      updateSteeringKinematics(currentSteerDeg);
    } else if (currentSteerDeg !== targetSteerDeg) {
      currentSteerDeg = targetSteerDeg;
      updateSteeringKinematics(currentSteerDeg);
    }

    // Smooth exploded view interpolation
    if (Math.abs(targetExploded - currentExploded) > 0.001) {
      currentExploded = lerp(currentExploded, targetExploded, Math.min(1, dt * 8));
      explodeTargets.forEach((item) => {
        item.group.position.copy(item.basePos).addScaledVector(item.offset, currentExploded);
      });
    }

    // Smooth camera reset animation
    if (camAnimActive) {
      camAnimT = Math.min(1, camAnimT + dt * 3.2);
      const ease = 1 - Math.pow(1 - camAnimT, 3);
      camera.position.lerpVectors(camStartPos, defaultCamPos, ease);
      controls.target.lerpVectors(camStartTarget, defaultTarget, ease);
      if (camAnimT >= 1) camAnimActive = false;
    }

    controls.update();
    renderer.render(scene, camera);
  }

  rafId = requestAnimationFrame(animate);

  // =========================================================================
  // 12. PUBLIC API
  // =========================================================================
  return {
    setExploded(bool) {
      targetExploded = bool ? 1 : 0;
    },

    setLayerVisibility(visibility = {}) {
      if ('frame' in visibility) layers.frame.visible = Boolean(visibility.frame);
      if ('axles4ws' in visibility) layers.axles4ws.visible = Boolean(visibility.axles4ws);
      if ('suspension' in visibility) layers.suspension.visible = Boolean(visibility.suspension);
      if ('powertrain' in visibility) layers.powertrain.visible = Boolean(visibility.powertrain);
      if ('bodyShell' in visibility) layers.bodyShell.visible = Boolean(visibility.bodyShell);
      if ('solarRoof' in visibility) layers.solarRoof.visible = Boolean(visibility.solarRoof);
    },

    setSteeringAngle(deg) {
      targetSteerDeg = clamp(Number(deg) || 0, -35, 35);
    },

    setPowertrain(type) {
      activePowertrain = type === 'diesel' ? 'diesel' : 'electric';
      electricGroup.visible = activePowertrain === 'electric';
      dieselGroup.visible = activePowertrain === 'diesel';
      // Re-apply highlight if battery-bay or traction-motor is selected
      if (selectedCalloutId) {
        applyCalloutHighlight(selectedCalloutId);
      }
    },

    selectCallout(id) {
      applyCalloutHighlight(id);
    },

    resetCamera() {
      camStartPos.copy(camera.position);
      camStartTarget.copy(controls.target);
      camAnimT = 0;
      camAnimActive = true;
    },

    resize,

    destroy() {
      destroyed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', resize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      disposables.geometries.forEach((g) => g.dispose());
      disposables.materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === containerEl) {
        containerEl.removeChild(renderer.domElement);
      }
    },
  };
}

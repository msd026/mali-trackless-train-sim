import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

/**
 * Interactive 3D CAD assembly for the Trackless Train:
 *   - 'mali-full' : 1:1 Mali Commercial Tractor + Coach #1 (S355 160x80x6, 50 kW PMSM / Diesel)
 *   - 'us-mini'   : 1:2.5 US Small-Scale Garage Prototype (2x2" 11ga A36, 48V 5 kW BLDC / Predator 420cc Gas)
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

// Mali 1:1 CAD dimensions (meters, aligned with 2D Blueprint & projectData.js)
const DIM_MALI = {
  trackWidth: 1.85,
  overallWidth: 2.05,
  frameWidth: 0.92,
  railHeight: 0.16,
  railWidth: 0.08,
  frameBottomY: 0.48,
  tireRadius: 0.36,
  tireWidth: 0.21,
  groundClearance: 0.26,
  couplerY: 0.48,
  overallHeight: 2.65,

  tractorFrontAxleX: 4.70,
  tractorRearAxleX: 1.70,
  tractorFrontEdgeX: 5.45,
  tractorRearEdgeX: 0.95,

  hitchX: 0.72,

  coachFrontEdgeX: -0.60,
  coachFrontAxleX: -1.60,
  coachRearAxleX: -4.80,
  coachRearEdgeX: -5.80,
};

// US Small-Scale 1:2.5 Garage Prototype dimensions (meters)
// Tractor: 1850x980 mm (WB 1250, Track 860), Coach: 2050x980 mm (WB 1250, Track 860)
// Clearance: 145 mm, Coupler height: 280 mm, Drawbar: 480 mm, Canopy height: 1650 mm
const DIM_MINI = {
  trackWidth: 0.86,
  overallWidth: 0.98,
  frameWidth: 0.48,
  railSize: 0.0508,       // 2"x2"x11ga A36 square tube
  frameBottomY: 0.28,
  tireRadius: 0.203,      // 16x6.50-8 turf tire
  tireWidth: 0.165,
  groundClearance: 0.145, // 5.7"
  couplerY: 0.28,         // 11.0"
  overallHeight: 1.65,    // 65.0"

  tractorFrontAxleX: 1.985,
  tractorRearAxleX: 0.735, // 1250 mm wheelbase
  tractorFrontEdgeX: 2.285,
  tractorRearEdgeX: 0.435, // 1850 mm tractor length

  hitchX: 0.30,

  coachFrontEdgeX: -0.18, // 480 mm drawbar span to hitch
  coachFrontAxleX: -0.58,
  coachRearAxleX: -1.83,  // 1250 mm wheelbase
  coachRearEdgeX: -2.23,  // 2050 mm coach length
};

const UP_VEC = new THREE.Vector3(0, 1, 0);

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function alignRodBetweenPoints(mesh, pA, pB, radius = 0.016) {
  const diff = new THREE.Vector3().subVectors(pB, pA);
  const len = diff.length();
  if (len < 1e-5) return;
  mesh.position.copy(pA).addScaledVector(diff, 0.5);
  mesh.quaternion.setFromUnitVectors(UP_VEC, diff.normalize());
  mesh.scale.set(radius / 0.016, len, radius / 0.016);
}

function compute4WSSteerAngles(steerRad, halfWheelbase, kingpinTrack) {
  if (Math.abs(steerRad) < 1e-4) {
    return { left: 0, right: 0 };
  }
  const sign = Math.sign(steerRad);
  const absAngle = Math.abs(steerRad);
  const turnRadius = halfWheelbase / Math.tan(absAngle);
  const inner = sign * Math.atan(halfWheelbase / Math.max(0.25, turnRadius - kingpinTrack * 0.5));
  const outer = sign * Math.atan(halfWheelbase / (turnRadius + kingpinTrack * 0.5));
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

  const CAM_PRESETS = {
    'mali-full': {
      pos: new THREE.Vector3(7.4, 4.4, 8.6),
      target: new THREE.Vector3(-0.2, 0.95, 0),
      minDist: 2.6,
      maxDist: 24,
    },
    'us-mini': {
      pos: new THREE.Vector3(3.3, 2.05, 3.8),
      target: new THREE.Vector3(-0.05, 0.55, 0),
      minDist: 1.2,
      maxDist: 14,
    },
  };

  let activeProfile = 'mali-full';

  const camera = new THREE.PerspectiveCamera(42, initialWidth / initialHeight, 0.08, 120);
  camera.position.copy(CAM_PRESETS['mali-full'].pos);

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
  controls.minDistance = CAM_PRESETS['mali-full'].minDist;
  controls.maxDistance = CAM_PRESETS['mali-full'].maxDist;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.target.copy(CAM_PRESETS['mali-full'].target);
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
    galvanizedA36: trackMat(new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.78, roughness: 0.28 })),
    gussetSteel: trackMat(new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.65, roughness: 0.42 })),
    axleBeam: trackMat(new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.45 })),
    machinedSteel: trackMat(new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.88, roughness: 0.22 })),
    chrome: trackMat(new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.96, roughness: 0.12 })),
    steeringRod: trackMat(new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.55, roughness: 0.32 })),
    steeringKnuckle: trackMat(new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.6, roughness: 0.35 })),
    tireRubber: trackMat(new THREE.MeshStandardMaterial({ color: 0x17191d, metalness: 0.06, roughness: 0.88 })),
    wheelRim: trackMat(new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.78, roughness: 0.3 })),
    turfRimWhite: trackMat(new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.35, roughness: 0.35 })),
    leafSpring: trackMat(new THREE.MeshStandardMaterial({ color: 0x1e3a5f, metalness: 0.6, roughness: 0.4 })),
    damperBlue: trackMat(new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.5, roughness: 0.35 })),
    couplerOrange: trackMat(new THREE.MeshStandardMaterial({ color: 0xea580c, metalness: 0.55, roughness: 0.35 })),
    batteryHousing: trackMat(new THREE.MeshStandardMaterial({ color: 0x0f766e, metalness: 0.45, roughness: 0.42 })),
    golfBatteryBlue: trackMat(new THREE.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.3, roughness: 0.42 })),
    batteryLid: trackMat(new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.55, roughness: 0.35 })),
    hvCable: trackMat(new THREE.MeshStandardMaterial({ color: 0xf97316, metalness: 0.2, roughness: 0.5 })),
    pmsmBody: trackMat(new THREE.MeshStandardMaterial({ color: 0x0ea5e9, metalness: 0.6, roughness: 0.3 })),
    dieselBlock: trackMat(new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.72, roughness: 0.42 })),
    dieselValve: trackMat(new THREE.MeshStandardMaterial({ color: 0xb91c1c, metalness: 0.45, roughness: 0.4 })),
    predatorRed: trackMat(new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.35, roughness: 0.36 })),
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
    miniBodyShell: trackMat(new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      metalness: 0.2,
      roughness: 0.25,
      transparent: true,
      opacity: 0.24,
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

  // Profile sub-containers inside each layer so layer visibility applies uniformly to both profiles
  const profileContainers = { 'mali-full': [], 'us-mini': [] };
  function makeLayerProfileGroup(layerKey, profile) {
    const g = new THREE.Group();
    g.visible = profile === activeProfile;
    layers[layerKey].add(g);
    profileContainers[profile].push(g);
    return g;
  }

  const explodeTargets = { 'mali-full': [], 'us-mini': [] };
  function registerExplodeGroup(profile, group, offsetVec) {
    explodeTargets[profile].push({
      group,
      basePos: group.position.clone(),
      offset: offsetVec.clone(),
    });
  }

  const calloutMeshesByProfile = {
    'mali-full': new Map(CALLOUT_IDS.map((id) => [id, []])),
    'us-mini': new Map(CALLOUT_IDS.map((id) => [id, []])),
  };

  function tagCallout(profile, obj, calloutId) {
    const map = calloutMeshesByProfile[profile];
    obj.traverse((child) => {
      if (child.isMesh) {
        child.userData.calloutId = calloutId;
        child.castShadow = true;
        child.receiveShadow = true;
        if (map.has(calloutId)) {
          map.get(calloutId).push(child);
        }
      }
    });
    return obj;
  }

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
  // BUILD PROFILE 1: MALI FULL-SIZE (1:1 COMMERCIAL)
  // =========================================================================
  const steeredAxleConfigs = { 'mali-full': [], 'us-mini': [] };
  let maliTowbarPivot = null;
  let miniTowbarPivot = null;
  let maliElectricGroup = null;
  let maliDieselGroup = null;
  let miniElectricGroup = null;
  let miniGasGroup = null;

  (function buildMaliFull() {
    const P = 'mali-full';
    const D = DIM_MALI;

    // 1. Ladder Frame
    const frameGrp = makeLayerProfileGroup('frame', P);
    registerExplodeGroup(P, frameGrp, new THREE.Vector3(0, 0, 0));

    function buildLadderChassis(xFront, xRear, crossMemberXs) {
      const grp = new THREE.Group();
      const len = xFront - xRear;
      const centerX = (xFront + xRear) * 0.5;
      const railY = D.frameBottomY + D.railHeight * 0.5;
      const halfZ = D.frameWidth * 0.5;

      [-halfZ, halfZ].forEach((zPos) => {
        const sign = Math.sign(zPos);
        grp.add(makeBox(len, D.railHeight, 0.012, mats.s355Steel, centerX, railY, zPos));
        grp.add(makeBox(len, 0.012, D.railWidth, mats.s355Steel, centerX, D.frameBottomY + D.railHeight - 0.006, zPos - sign * (D.railWidth * 0.5 - 0.006)));
        grp.add(makeBox(len, 0.012, D.railWidth, mats.s355Steel, centerX, D.frameBottomY + 0.006, zPos - sign * (D.railWidth * 0.5 - 0.006)));
      });

      grp.add(makeBox(0.08, D.railHeight, D.frameWidth + 0.14, mats.s355Steel, xFront - 0.04, railY, 0));
      grp.add(makeBox(0.08, D.railHeight, D.frameWidth + 0.14, mats.s355Steel, xRear + 0.04, railY, 0));

      crossMemberXs.forEach((cx, idx) => {
        if (idx % 2 === 0) {
          const tube = makeCyl(0.036, 0.036, D.frameWidth - 0.02, mats.gussetSteel, 16);
          tube.rotation.x = Math.PI / 2;
          tube.position.set(cx, railY, 0);
          grp.add(tube);
        } else {
          grp.add(makeBox(0.09, 0.11, D.frameWidth - 0.02, mats.gussetSteel, cx, railY, 0));
        }
        [-1, 1].forEach((s) => {
          const gusset = makeBox(0.16, 0.012, 0.16, mats.gussetSteel, cx, railY + 0.05, s * (halfZ - 0.08));
          gusset.rotation.y = Math.PI / 4;
          grp.add(gusset);
        });
      });

      tagCallout(P, grp, 'ladder-frame');
      return grp;
    }

    frameGrp.add(buildLadderChassis(D.tractorFrontEdgeX, D.tractorRearEdgeX, [5.15, 4.30, 3.30, 2.40, 1.35]));
    frameGrp.add(buildLadderChassis(D.coachFrontEdgeX, D.coachRearEdgeX, [-0.95, -2.10, -3.20, -4.30, -5.45]));

    // 2. Towbar & Coupler
    const couplerGrp = new THREE.Group();
    frameGrp.add(couplerGrp);

    couplerGrp.add(makeBox(0.24, 0.14, 0.24, mats.s355Steel, D.tractorRearEdgeX - 0.08, D.couplerY + 0.06, 0));
    const pintleBase = makeCyl(0.055, 0.065, 0.12, mats.couplerOrange, 16);
    pintleBase.position.set(D.hitchX + 0.06, D.couplerY, 0);
    pintleBase.rotation.z = Math.PI / 2;
    couplerGrp.add(pintleBase);

    const hitchPin = makeCyl(0.022, 0.022, 0.22, mats.chrome, 14);
    hitchPin.position.set(D.hitchX, D.couplerY + 0.02, 0);
    couplerGrp.add(hitchPin);

    maliTowbarPivot = new THREE.Group();
    maliTowbarPivot.position.set(D.hitchX, D.couplerY, 0);
    couplerGrp.add(maliTowbarPivot);

    const hitchEye = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.055, 0.02, 12, 24)), mats.couplerOrange);
    hitchEye.rotation.x = Math.PI / 2;
    maliTowbarPivot.add(hitchEye);

    const armBackX = D.coachFrontEdgeX - D.hitchX;
    const armLeft = new THREE.Mesh(unitCylGeo, mats.couplerOrange);
    const armRight = new THREE.Mesh(unitCylGeo, mats.couplerOrange);
    alignRodBetweenPoints(armLeft, new THREE.Vector3(-0.08, 0, 0), new THREE.Vector3(armBackX, 0.04, -0.38), 0.032);
    alignRodBetweenPoints(armRight, new THREE.Vector3(-0.08, 0, 0), new THREE.Vector3(armBackX, 0.04, 0.38), 0.032);
    maliTowbarPivot.add(armLeft, armRight);

    maliTowbarPivot.add(makeBox(0.06, 0.05, 0.56, mats.s355Steel, armBackX * 0.55, 0.02, 0));
    const overrunCyl = makeCyl(0.04, 0.04, 0.42, mats.damperBlue, 16);
    overrunCyl.rotation.z = Math.PI / 2;
    overrunCyl.position.set(-0.34, 0.03, 0);
    maliTowbarPivot.add(overrunCyl);

    const coilPoints = [];
    for (let i = 0; i <= 32; i++) {
      const t = i / 32;
      coilPoints.push(new THREE.Vector3(
        lerp(0.18, armBackX + 0.05, t),
        0.14 + Math.sin(t * Math.PI * 10) * 0.035,
        0.14 + Math.cos(t * Math.PI * 10) * 0.035
      ));
    }
    const coilGeo = trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPoints), 40, 0.011, 8, false));
    maliTowbarPivot.add(new THREE.Mesh(coilGeo, mats.hvCable));
    tagCallout(P, couplerGrp, 'tow-coupler');

    // 3. Axles, Wheels, Brakes & 4WS
    const axlesGrp = makeLayerProfileGroup('axles4ws', P);
    registerExplodeGroup(P, axlesGrp, new THREE.Vector3(0, -0.45, 0));

    const tireGeo = trackGeo(new THREE.CylinderGeometry(D.tireRadius, D.tireRadius, D.tireWidth, 28));
    const sidewallGeo = trackGeo(new THREE.TorusGeometry(D.tireRadius * 0.72, 0.055, 12, 28));
    const rimGeo = trackGeo(new THREE.CylinderGeometry(D.tireRadius * 0.54, D.tireRadius * 0.54, D.tireWidth * 0.86, 20));
    const hubGeo = trackGeo(new THREE.CylinderGeometry(0.085, 0.095, 0.12, 16));
    const discGeo = trackGeo(new THREE.CylinderGeometry(0.175, 0.175, 0.026, 24));

    function createWheelAssembly({ isDual = false }) {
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
      tagCallout(P, wheelGrp, 'front-axle');

      const brakeGrp = new THREE.Group();
      const disc = new THREE.Mesh(discGeo, mats.brakeDisc);
      disc.rotation.x = Math.PI / 2;
      disc.position.z = isDual ? -0.18 : 0;
      brakeGrp.add(disc);
      brakeGrp.add(makeBox(0.11, 0.14, 0.08, mats.brakeCaliper, 0.12, 0.09, isDual ? -0.18 : 0));
      tagCallout(P, brakeGrp, 'brake-system');
      wheelGrp.add(brakeGrp);
      return wheelGrp;
    }

    function build4WSVehicleAxles({ frontX, rearX, isTractor, steerScale }) {
      const vehicleAxleGrp = new THREE.Group();
      axlesGrp.add(vehicleAxleGrp);
      const halfTrack = D.trackWidth * 0.5;
      const kingpinZ = halfTrack - 0.13;

      const makeAxle = (axX, isDriveRear) => {
        const axGrp = new THREE.Group();
        axGrp.position.set(axX, D.tireRadius, 0);
        vehicleAxleGrp.add(axGrp);
        axGrp.add(makeBox(0.09, 0.085, kingpinZ * 2 + 0.04, mats.axleBeam, 0, -0.02, 0));
        [-kingpinZ, kingpinZ].forEach((kz) => {
          const kp = makeCyl(0.026, 0.026, 0.16, mats.machinedSteel, 12);
          kp.position.set(0, 0, kz);
          axGrp.add(kp);
        });
        tagCallout(P, axGrp, 'front-axle');

        const makeCorner = (sideSign) => {
          const pivot = new THREE.Group();
          pivot.position.set(0, 0, sideSign * kingpinZ);
          axGrp.add(pivot);

          const knuckle = makeBox(0.11, 0.11, 0.08, mats.steeringKnuckle, 0, 0, sideSign * 0.03);
          tagCallout(P, knuckle, 'steering-4ws');
          pivot.add(knuckle);

          const armEndLocal = new THREE.Vector3(-0.20, -0.03, -sideSign * 0.05);
          const steerArm = new THREE.Mesh(unitCylGeo, mats.steeringKnuckle);
          alignRodBetweenPoints(steerArm, new THREE.Vector3(0, -0.02, 0), armEndLocal, 0.015);
          tagCallout(P, steerArm, 'steering-4ws');
          pivot.add(steerArm);

          const wheel = createWheelAssembly({ isDual: isTractor && isDriveRear });
          wheel.position.set(0, 0, sideSign * (halfTrack - kingpinZ));
          pivot.add(wheel);
          return { pivot, armEndLocal };
        };

        const leftCorner = makeCorner(-1);
        const rightCorner = makeCorner(1);

        const tieRod = new THREE.Mesh(unitCylGeo, mats.steeringRod);
        tagCallout(P, tieRod, 'steering-4ws');
        axGrp.add(tieRod);

        const bellcrank = new THREE.Group();
        bellcrank.position.set(-0.20, -0.03, 0);
        bellcrank.add(makeBox(0.05, 0.028, 0.34, mats.steeringKnuckle, 0, 0, 0));
        bellcrank.add(makeCyl(0.022, 0.022, 0.08, mats.machinedSteel, 12));
        tagCallout(P, bellcrank, 'steering-4ws');
        axGrp.add(bellcrank);

        return { axGrp, leftCorner, rightCorner, tieRod, bellcrank };
      };

      const frontAxle = makeAxle(frontX, false);
      const rearAxle = makeAxle(rearX, isTractor);
      const crossRodA = new THREE.Mesh(unitCylGeo, mats.steeringRod);
      const crossRodB = new THREE.Mesh(unitCylGeo, mats.steeringRod);
      const dragLink = new THREE.Mesh(unitCylGeo, mats.steeringRod);
      tagCallout(P, crossRodA, 'steering-4ws');
      tagCallout(P, crossRodB, 'steering-4ws');
      tagCallout(P, dragLink, 'steering-4ws');
      vehicleAxleGrp.add(crossRodA, crossRodB, dragLink);

      const midX = (frontX + rearX) * 0.5;
      const idlerBracket = makeCyl(0.03, 0.035, 0.14, mats.gussetSteel, 12);
      idlerBracket.position.set(midX, D.tireRadius + 0.05, 0);
      tagCallout(P, idlerBracket, 'steering-4ws');
      vehicleAxleGrp.add(idlerBracket);

      steeredAxleConfigs[P].push({
        frontX,
        rearX,
        wheelbase: frontX - rearX,
        kingpinZ,
        steerScale,
        rodRadius: 0.014,
        pinOffsetZ: 0.15,
        frontAxle,
        rearAxle,
        crossRodA,
        crossRodB,
        dragLink,
      });
    }

    build4WSVehicleAxles({ frontX: D.tractorFrontAxleX, rearX: D.tractorRearAxleX, isTractor: true, steerScale: 1.0 });
    build4WSVehicleAxles({ frontX: D.coachFrontAxleX, rearX: D.coachRearAxleX, isTractor: false, steerScale: 0.9 });

    // 4. Leaf Springs & Dampers
    const suspGrp = makeLayerProfileGroup('suspension', P);
    registerExplodeGroup(P, suspGrp, new THREE.Vector3(0, -0.22, 0));

    [D.tractorFrontAxleX, D.tractorRearAxleX, D.coachFrontAxleX, D.coachRearAxleX].forEach((axX) => {
      [-1, 1].forEach((zSide) => {
        const grp = new THREE.Group();
        const zPos = zSide * (D.frameWidth * 0.5);
        [0.88, 0.74, 0.60, 0.46, 0.32].forEach((len, idx) => {
          grp.add(makeBox(len, 0.013, 0.065, mats.leafSpring, axX, D.tireRadius + 0.04 + idx * 0.015, zPos));
        });
        [-0.045, 0.045].forEach((dx) => grp.add(makeBox(0.016, 0.13, 0.085, mats.chrome, axX + dx, D.tireRadius + 0.06, zPos)));
        [-0.43, 0.43].forEach((dx) => grp.add(makeBox(0.04, 0.11, 0.08, mats.gussetSteel, axX + dx, D.frameBottomY - 0.03, zPos)));

        const damperBody = new THREE.Mesh(unitCylGeo, mats.damperBlue);
        alignRodBetweenPoints(damperBody, new THREE.Vector3(axX + 0.09, D.tireRadius + 0.02, zPos - zSide * 0.08), new THREE.Vector3(axX + 0.23, D.frameBottomY + 0.09, zPos - zSide * 0.05), 0.024);
        grp.add(damperBody);
        const damperPiston = new THREE.Mesh(unitCylGeo, mats.chrome);
        alignRodBetweenPoints(damperPiston, new THREE.Vector3(axX + 0.16, D.tireRadius + 0.11, zPos - zSide * 0.065), new THREE.Vector3(axX + 0.25, D.frameBottomY + 0.11, zPos - zSide * 0.045), 0.012);
        grp.add(damperPiston);

        tagCallout(P, grp, 'leaf-suspension');
        suspGrp.add(grp);
      });
    });

    // 5. Powertrain & Brakes
    const ptGrp = makeLayerProfileGroup('powertrain', P);
    registerExplodeGroup(P, ptGrp, new THREE.Vector3(0, -0.34, 0));

    maliElectricGroup = new THREE.Group();
    ptGrp.add(maliElectricGroup);

    const coachBatteryGrp = new THREE.Group();
    coachBatteryGrp.add(makeBox(2.25, 0.20, 0.78, mats.batteryHousing, -3.20, 0.37, 0));
    coachBatteryGrp.add(makeBox(2.34, 0.018, 0.84, mats.s355Steel, -3.20, 0.265, 0));
    for (let i = -3; i <= 3; i++) {
      coachBatteryGrp.add(makeBox(0.22, 0.03, 0.72, mats.batteryLid, -3.20 + i * 0.30, 0.485, 0));
    }
    coachBatteryGrp.add(makeBox(1.05, 0.22, 0.74, mats.batteryHousing, 3.85, 0.46, 0));
    coachBatteryGrp.add(makeBox(1.10, 0.018, 0.78, mats.s355Steel, 3.85, 0.34, 0));
    coachBatteryGrp.add(makeBox(1.20, 0.025, 0.025, mats.hvCable, 3.15, 0.56, 0.25));
    coachBatteryGrp.add(makeBox(1.20, 0.025, 0.025, mats.hvCable, 3.15, 0.56, -0.25));
    tagCallout(P, coachBatteryGrp, 'battery-bay');
    maliElectricGroup.add(coachBatteryGrp);

    const pmsmGrp = new THREE.Group();
    const motorStator = makeCyl(0.16, 0.16, 0.46, mats.pmsmBody, 24);
    motorStator.rotation.z = Math.PI / 2;
    motorStator.position.set(2.65, 0.44, 0);
    pmsmGrp.add(motorStator);
    for (let i = -3; i <= 3; i++) {
      const rib = makeCyl(0.175, 0.175, 0.016, mats.machinedSteel, 24);
      rib.rotation.z = Math.PI / 2;
      rib.position.set(2.65 + i * 0.06, 0.44, 0);
      pmsmGrp.add(rib);
    }
    pmsmGrp.add(makeBox(0.42, 0.12, 0.38, mats.machinedSteel, 2.80, 0.68, 0));
    pmsmGrp.add(makeBox(0.32, 0.04, 0.30, mats.hvCable, 2.80, 0.75, 0));
    tagCallout(P, pmsmGrp, 'traction-motor');
    maliElectricGroup.add(pmsmGrp);

    maliDieselGroup = new THREE.Group();
    maliDieselGroup.visible = false;
    ptGrp.add(maliDieselGroup);

    const dieselEngGrp = new THREE.Group();
    dieselEngGrp.add(makeBox(0.82, 0.44, 0.46, mats.dieselBlock, 4.15, 0.66, 0));
    dieselEngGrp.add(makeBox(0.76, 0.08, 0.30, mats.dieselValve, 4.15, 0.91, 0));
    dieselEngGrp.add(makeBox(0.10, 0.52, 0.76, mats.axleBeam, 4.95, 0.72, 0));
    const snorkelTube = makeCyl(0.042, 0.042, 0.85, mats.axleBeam, 14);
    snorkelTube.position.set(4.52, 1.18, -0.44);
    dieselEngGrp.add(snorkelTube);
    const cycloneCap = makeCyl(0.085, 0.065, 0.12, mats.dieselValve, 16);
    cycloneCap.position.set(4.52, 1.64, -0.44);
    dieselEngGrp.add(cycloneCap);
    const gearbox = makeCyl(0.14, 0.11, 0.52, mats.machinedSteel, 16);
    gearbox.rotation.z = Math.PI / 2;
    gearbox.position.set(3.25, 0.48, 0);
    dieselEngGrp.add(gearbox);
    tagCallout(P, dieselEngGrp, 'traction-motor');
    maliDieselGroup.add(dieselEngGrp);

    const dieselTankGrp = new THREE.Group();
    dieselTankGrp.add(makeBox(0.95, 0.28, 0.32, mats.dieselTank, 2.90, 0.46, 0.62));
    dieselTankGrp.add(makeBox(0.03, 0.30, 0.34, mats.machinedSteel, 2.65, 0.46, 0.62));
    dieselTankGrp.add(makeBox(0.03, 0.30, 0.34, mats.machinedSteel, 3.15, 0.46, 0.62));
    const muffler = makeCyl(0.09, 0.09, 0.64, mats.gussetSteel, 16);
    muffler.rotation.z = Math.PI / 2;
    muffler.position.set(2.40, 0.40, -0.58);
    dieselTankGrp.add(muffler);
    tagCallout(P, dieselTankGrp, 'battery-bay');
    maliDieselGroup.add(dieselTankGrp);

    const drivelineShared = new THREE.Group();
    const cardanShaft = new THREE.Mesh(unitCylGeo, mats.machinedSteel);
    alignRodBetweenPoints(cardanShaft, new THREE.Vector3(2.42, 0.44, 0), new THREE.Vector3(D.tractorRearAxleX + 0.14, D.tireRadius, 0), 0.032);
    drivelineShared.add(cardanShaft);
    const diffPumpkin = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.155, 20, 16)), mats.axleBeam);
    diffPumpkin.position.set(D.tractorRearAxleX, D.tireRadius, 0);
    drivelineShared.add(diffPumpkin);
    tagCallout(P, drivelineShared, 'traction-motor');
    ptGrp.add(drivelineShared);

    const brakeTanksGrp = new THREE.Group();
    [-0.58, -0.74].forEach((zOff, idx) => {
      const tank = makeCyl(0.095, 0.095, 0.56, mats.brakeTankBlue, 18);
      tank.rotation.z = Math.PI / 2;
      tank.position.set(3.25 - idx * 0.06, 0.48, zOff);
      brakeTanksGrp.add(tank);
    });
    const coachTank = makeCyl(0.09, 0.09, 0.52, mats.brakeTankBlue, 18);
    coachTank.rotation.z = Math.PI / 2;
    coachTank.position.set(-1.30, 0.46, 0.58);
    brakeTanksGrp.add(coachTank);
    const booster = makeCyl(0.11, 0.11, 0.14, mats.axleBeam, 18);
    booster.rotation.z = Math.PI / 2;
    booster.position.set(4.95, 0.88, -0.32);
    brakeTanksGrp.add(booster);
    tagCallout(P, brakeTanksGrp, 'brake-system');
    ptGrp.add(brakeTanksGrp);

    // 6. Body Shell
    const bodyGrp = makeLayerProfileGroup('bodyShell', P);
    registerExplodeGroup(P, bodyGrp, new THREE.Vector3(0, 0.65, 0));

    const tractorCab = new THREE.Group();
    tractorCab.add(makeBox(1.15, 0.72, 1.92, mats.bodyShell, 4.92, 1.02, 0));
    const windshield = makeBox(0.05, 0.76, 1.76, mats.bodyGlass, 4.46, 1.66, 0);
    windshield.rotation.z = 0.24;
    tractorCab.add(windshield);
    [-0.88, 0.88].forEach((zPos) => {
      tractorCab.add(makeBox(0.07, 1.28, 0.07, mats.s355Steel, 4.35, 1.72, zPos));
      tractorCab.add(makeBox(0.07, 1.28, 0.07, mats.s355Steel, 2.95, 1.72, zPos));
    });
    tractorCab.add(makeBox(1.90, 0.06, 1.94, mats.bodyShell, 3.65, 2.38, 0));
    [-0.72, 0.72].forEach((zPos) => tractorCab.add(makeBox(0.06, 0.14, 0.24, mats.headlight, 5.49, 0.84, zPos)));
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
    bodyGrp.add(tractorCab);

    const coachBody = new THREE.Group();
    const coachCenterX = (D.coachFrontEdgeX + D.coachRearEdgeX) * 0.5;
    const coachLen = D.coachFrontEdgeX - D.coachRearEdgeX;
    coachBody.add(makeBox(coachLen, 0.04, D.overallWidth, mats.s355Steel, coachCenterX, 0.66, 0));
    [-D.overallWidth * 0.5 + 0.03, D.overallWidth * 0.5 - 0.03].forEach((zPos) => {
      coachBody.add(makeBox(coachLen, 0.54, 0.04, mats.bodyShell, coachCenterX, 0.95, zPos));
    });
    coachBody.add(makeBox(0.05, 1.70, D.overallWidth - 0.08, mats.bodyShell, D.coachFrontEdgeX - 0.03, 1.52, 0));
    coachBody.add(makeBox(0.05, 1.70, D.overallWidth - 0.08, mats.bodyShell, D.coachRearEdgeX + 0.03, 1.52, 0));
    [-0.70, -2.35, -4.05, -5.70].forEach((px) => {
      [-0.98, 0.98].forEach((pz) => coachBody.add(makeBox(0.06, 1.72, 0.06, mats.s355Steel, px, 1.54, pz)));
    });
    coachBody.add(makeBox(coachLen + 0.08, 0.06, D.overallWidth + 0.04, mats.bodyShell, coachCenterX, 2.42, 0));
    [-1.25, -2.45, -3.65, -4.85].forEach((sx) => {
      [-0.56, 0.56].forEach((sz) => {
        coachBody.add(makeBox(0.42, 0.08, 0.72, mats.seatFabric, sx, 0.96, sz));
        coachBody.add(makeBox(0.08, 0.48, 0.72, mats.seatFabric, sx - 0.18, 1.22, sz));
      });
    });
    tagCallout(P, coachBody, 'solar-canopy');
    tagCallout(P, tractorCab, 'solar-canopy');
    bodyGrp.add(coachBody);

    // 7. Solar Canopy
    const solarGrp = makeLayerProfileGroup('solarRoof', P);
    registerExplodeGroup(P, solarGrp, new THREE.Vector3(0, 1.15, 0));

    function buildSolarArray(centerX, lengthM, widthM) {
      const grp = new THREE.Group();
      const rackY = 2.51;
      const panelY = 2.59;
      [-widthM * 0.42, widthM * 0.42].forEach((rz) => grp.add(makeBox(lengthM, 0.045, 0.05, mats.solarFrame, centerX, rackY, rz)));
      const count = Math.max(1, Math.floor(lengthM / 1.05));
      const modLen = (lengthM - 0.15) / count - 0.05;
      for (let i = 0; i < count; i++) {
        const mx = centerX - lengthM * 0.5 + 0.08 + (i + 0.5) * ((lengthM - 0.16) / count);
        grp.add(makeBox(modLen, 0.04, widthM, mats.solarFrame, mx, panelY, 0));
        grp.add(makeBox(modLen - 0.06, 0.046, widthM - 0.06, mats.solarCell, mx, panelY + 0.004, 0));
        [-widthM * 0.22, 0, widthM * 0.22].forEach((bz) => grp.add(makeBox(modLen - 0.08, 0.05, 0.012, mats.solarGrid, mx, panelY + 0.006, bz)));
      }
      grp.add(makeBox(0.24, 0.08, 0.22, mats.batteryHousing, centerX + lengthM * 0.38, rackY - 0.02, 0));
      tagCallout(P, grp, 'solar-canopy');
      return grp;
    }

    solarGrp.add(buildSolarArray(3.65, 1.75, 1.82));
    solarGrp.add(buildSolarArray(coachCenterX, 4.90, 1.92));
  })();

  // =========================================================================
  // BUILD PROFILE 2: US SMALL-SCALE 1:2.5 GARAGE PROTOTYPE
  // =========================================================================
  (function buildUSMini() {
    const P = 'us-mini';
    const D = DIM_MINI;

    // 1. Galvanized/Painted 2"x2"x11ga A36 Square Tube Ladder Frame
    const frameGrp = makeLayerProfileGroup('frame', P);
    registerExplodeGroup(P, frameGrp, new THREE.Vector3(0, 0, 0));

    function buildMiniFrame(xFront, xRear, crossXs) {
      const grp = new THREE.Group();
      const len = xFront - xRear;
      const centerX = (xFront + xRear) * 0.5;
      const railY = D.frameBottomY + D.railSize * 0.5;
      const halfZ = D.frameWidth * 0.5;

      [-halfZ, halfZ].forEach((zPos) => {
        grp.add(makeBox(len, D.railSize, D.railSize, mats.galvanizedA36, centerX, railY, zPos));
      });
      // Front & rear 2x2 bumper cross-tubes
      grp.add(makeBox(D.railSize, D.railSize, D.frameWidth + 0.12, mats.galvanizedA36, xFront - 0.025, railY, 0));
      grp.add(makeBox(D.railSize, D.railSize, D.frameWidth + 0.12, mats.galvanizedA36, xRear + 0.025, railY, 0));

      // 1.5"x1.5" cross-members + welded 1/4" corner gussets
      crossXs.forEach((cx) => {
        grp.add(makeBox(0.038, 0.038, D.frameWidth - 0.02, mats.gussetSteel, cx, railY, 0));
        [-1, 1].forEach((s) => {
          const gusset = makeBox(0.08, 0.008, 0.08, mats.galvanizedA36, cx, railY + 0.024, s * (halfZ - 0.045));
          gusset.rotation.y = Math.PI / 4;
          grp.add(gusset);
        });
      });

      tagCallout(P, grp, 'ladder-frame');
      return grp;
    }

    frameGrp.add(buildMiniFrame(D.tractorFrontEdgeX, D.tractorRearEdgeX, [2.05, 1.55, 1.15, 0.68]));
    frameGrp.add(buildMiniFrame(D.coachFrontEdgeX, D.coachRearEdgeX, [-0.40, -0.92, -1.45, -1.98]));

    // 2. Compact 1-7/8" Ball Coupler + 480 mm (19") A-Frame Drawbar
    const couplerGrp = new THREE.Group();
    frameGrp.add(couplerGrp);

    // Tractor rear receiver hitch tongue
    couplerGrp.add(makeBox(0.18, 0.045, 0.055, mats.axleBeam, D.tractorRearEdgeX - 0.06, D.couplerY, 0));
    const ballNeck = makeCyl(0.015, 0.018, 0.045, mats.chrome, 14);
    ballNeck.position.set(D.hitchX, D.couplerY + 0.02, 0);
    couplerGrp.add(ballNeck);
    const ballSphere = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.024, 16, 12)), mats.chrome);
    ballSphere.position.set(D.hitchX, D.couplerY + 0.045, 0);
    couplerGrp.add(ballSphere);

    miniTowbarPivot = new THREE.Group();
    miniTowbarPivot.position.set(D.hitchX, D.couplerY + 0.03, 0);
    couplerGrp.add(miniTowbarPivot);

    // 1-7/8" stamped latch coupler head
    miniTowbarPivot.add(makeBox(0.11, 0.055, 0.06, mats.couplerOrange, -0.02, 0.015, 0));

    const armBackX = D.coachFrontEdgeX - D.hitchX; // -0.48 m (19")
    const armL = new THREE.Mesh(unitCylGeo, mats.couplerOrange);
    const armR = new THREE.Mesh(unitCylGeo, mats.couplerOrange);
    alignRodBetweenPoints(armL, new THREE.Vector3(-0.06, 0, 0), new THREE.Vector3(armBackX, 0.01, -0.20), 0.016);
    alignRodBetweenPoints(armR, new THREE.Vector3(-0.06, 0, 0), new THREE.Vector3(armBackX, 0.01, 0.20), 0.016);
    miniTowbarPivot.add(armL, armR);
    miniTowbarPivot.add(makeBox(0.032, 0.032, 0.30, mats.galvanizedA36, armBackX * 0.55, 0.005, 0));

    // Safety chain + trailer harness
    const miniChain = new THREE.Mesh(unitCylGeo, mats.machinedSteel);
    alignRodBetweenPoints(miniChain, new THREE.Vector3(0.08, -0.03, 0.05), new THREE.Vector3(armBackX * 0.6, -0.04, 0.08), 0.006);
    miniTowbarPivot.add(miniChain);
    tagCallout(P, couplerGrp, 'tow-coupler');

    // 3. 16x6.50-8 Turf Tires on 4x4" Hubs + 5/8" DOM & 1/2"-20 Heim 4WS Linkage
    const axlesGrp = makeLayerProfileGroup('axles4ws', P);
    registerExplodeGroup(P, axlesGrp, new THREE.Vector3(0, -0.24, 0));

    const miniTireGeo = trackGeo(new THREE.CylinderGeometry(D.tireRadius, D.tireRadius, D.tireWidth, 24));
    const miniSidewallGeo = trackGeo(new THREE.TorusGeometry(D.tireRadius * 0.68, 0.045, 10, 24));
    const miniRimGeo = trackGeo(new THREE.CylinderGeometry(D.tireRadius * 0.50, D.tireRadius * 0.50, D.tireWidth * 0.88, 18));
    const miniHubGeo = trackGeo(new THREE.CylinderGeometry(0.052, 0.052, 0.08, 12));
    const miniDiscGeo = trackGeo(new THREE.CylinderGeometry(0.092, 0.092, 0.014, 18));

    function createMiniWheel() {
      const wheelGrp = new THREE.Group();
      const tire = new THREE.Mesh(miniTireGeo, mats.tireRubber);
      tire.rotation.x = Math.PI / 2;
      wheelGrp.add(tire);
      const rim = new THREE.Mesh(miniRimGeo, mats.turfRimWhite);
      rim.rotation.x = Math.PI / 2;
      wheelGrp.add(rim);
      const tread = new THREE.Mesh(miniSidewallGeo, mats.tireRubber);
      wheelGrp.add(tread);
      const hub = new THREE.Mesh(miniHubGeo, mats.axleBeam);
      hub.rotation.x = Math.PI / 2;
      wheelGrp.add(hub);
      tagCallout(P, wheelGrp, 'front-axle');

      const brakeGrp = new THREE.Group();
      const disc = new THREE.Mesh(miniDiscGeo, mats.brakeDisc);
      disc.rotation.x = Math.PI / 2;
      disc.position.z = 0;
      brakeGrp.add(disc);
      brakeGrp.add(makeBox(0.055, 0.068, 0.042, mats.brakeCaliper, 0.065, 0.05, 0));
      tagCallout(P, brakeGrp, 'brake-system');
      wheelGrp.add(brakeGrp);
      return wheelGrp;
    }

    function buildMini4WSUnit({ frontX, rearX, steerScale }) {
      const unitGrp = new THREE.Group();
      axlesGrp.add(unitGrp);
      const halfTrack = D.trackWidth * 0.5;
      const kingpinZ = halfTrack - 0.095;

      const makeMiniAxle = (axX) => {
        const axGrp = new THREE.Group();
        axGrp.position.set(axX, D.tireRadius, 0);
        unitGrp.add(axGrp);
        // 1.5" square tube axle beam
        axGrp.add(makeBox(0.042, 0.042, kingpinZ * 2 + 0.03, mats.axleBeam, 0, -0.01, 0));
        [-kingpinZ, kingpinZ].forEach((kz) => {
          const kp = makeCyl(0.015, 0.015, 0.095, mats.machinedSteel, 10);
          kp.position.set(0, 0, kz);
          axGrp.add(kp);
        });
        tagCallout(P, axGrp, 'front-axle');

        const makeCorner = (sideSign) => {
          const pivot = new THREE.Group();
          pivot.position.set(0, 0, sideSign * kingpinZ);
          axGrp.add(pivot);

          const knuckle = makeBox(0.06, 0.065, 0.045, mats.steeringKnuckle, 0, 0, sideSign * 0.02);
          tagCallout(P, knuckle, 'steering-4ws');
          pivot.add(knuckle);

          const armEndLocal = new THREE.Vector3(-0.11, -0.015, -sideSign * 0.03);
          const arm = new THREE.Mesh(unitCylGeo, mats.steeringKnuckle);
          alignRodBetweenPoints(arm, new THREE.Vector3(0, -0.01, 0), armEndLocal, 0.009);
          tagCallout(P, arm, 'steering-4ws');
          pivot.add(arm);

          const wheel = createMiniWheel();
          wheel.position.set(0, 0, sideSign * (halfTrack - kingpinZ));
          pivot.add(wheel);
          return { pivot, armEndLocal };
        };

        const leftCorner = makeCorner(-1);
        const rightCorner = makeCorner(1);

        const tieRod = new THREE.Mesh(unitCylGeo, mats.steeringRod);
        tagCallout(P, tieRod, 'steering-4ws');
        axGrp.add(tieRod);

        const bellcrank = new THREE.Group();
        bellcrank.position.set(-0.11, -0.015, 0);
        bellcrank.add(makeBox(0.028, 0.016, 0.19, mats.steeringKnuckle, 0, 0, 0));
        bellcrank.add(makeCyl(0.012, 0.012, 0.048, mats.machinedSteel, 10));
        tagCallout(P, bellcrank, 'steering-4ws');
        axGrp.add(bellcrank);

        return { axGrp, leftCorner, rightCorner, tieRod, bellcrank };
      };

      const frontAxle = makeMiniAxle(frontX);
      const rearAxle = makeMiniAxle(rearX);

      // 5/8" DOM crossed pantograph rods + 1/2"-20 Heim joints
      const crossRodA = new THREE.Mesh(unitCylGeo, mats.steeringRod);
      const crossRodB = new THREE.Mesh(unitCylGeo, mats.steeringRod);
      const dragLink = new THREE.Mesh(unitCylGeo, mats.steeringRod);
      tagCallout(P, crossRodA, 'steering-4ws');
      tagCallout(P, crossRodB, 'steering-4ws');
      tagCallout(P, dragLink, 'steering-4ws');
      unitGrp.add(crossRodA, crossRodB, dragLink);

      const midX = (frontX + rearX) * 0.5;
      const idler = makeCyl(0.016, 0.02, 0.08, mats.gussetSteel, 10);
      idler.position.set(midX, D.tireRadius + 0.03, 0);
      tagCallout(P, idler, 'steering-4ws');
      unitGrp.add(idler);

      steeredAxleConfigs[P].push({
        frontX,
        rearX,
        wheelbase: frontX - rearX,
        kingpinZ,
        steerScale,
        rodRadius: 0.0085,
        pinOffsetZ: 0.085,
        frontAxle,
        rearAxle,
        crossRodA,
        crossRodB,
        dragLink,
      });
    }

    buildMini4WSUnit({ frontX: D.tractorFrontAxleX, rearX: D.tractorRearAxleX, steerScale: 1.0 });
    buildMini4WSUnit({ frontX: D.coachFrontAxleX, rearX: D.coachRearAxleX, steerScale: 0.92 });

    // 4. Compact Trailer Leaf Springs & Coil/Hydraulic Dampers
    const suspGrp = makeLayerProfileGroup('suspension', P);
    registerExplodeGroup(P, suspGrp, new THREE.Vector3(0, -0.12, 0));

    [D.tractorFrontAxleX, D.tractorRearAxleX, D.coachFrontAxleX, D.coachRearAxleX].forEach((axX) => {
      [-1, 1].forEach((zSide) => {
        const grp = new THREE.Group();
        const zPos = zSide * (D.frameWidth * 0.5);
        [0.46, 0.36, 0.26].forEach((len, idx) => {
          grp.add(makeBox(len, 0.008, 0.038, mats.leafSpring, axX, D.tireRadius + 0.02 + idx * 0.009, zPos));
        });
        [-0.025, 0.025].forEach((dx) => grp.add(makeBox(0.01, 0.075, 0.048, mats.chrome, axX + dx, D.tireRadius + 0.032, zPos)));
        [-0.23, 0.23].forEach((dx) => grp.add(makeBox(0.024, 0.065, 0.048, mats.gussetSteel, axX + dx, D.frameBottomY - 0.018, zPos)));

        const damper = new THREE.Mesh(unitCylGeo, mats.damperBlue);
        alignRodBetweenPoints(damper, new THREE.Vector3(axX + 0.05, D.tireRadius + 0.015, zPos - zSide * 0.045), new THREE.Vector3(axX + 0.13, D.frameBottomY + 0.04, zPos - zSide * 0.03), 0.013);
        grp.add(damper);
        tagCallout(P, grp, 'leaf-suspension');
        suspGrp.add(grp);
      });
    });

    // 5. Powertrain & Brakes (48V 100Ah LFP + 5kW BLDC OR Predator 420cc Gas)
    const ptGrp = makeLayerProfileGroup('powertrain', P);
    registerExplodeGroup(P, ptGrp, new THREE.Vector3(0, -0.18, 0));

    miniElectricGroup = new THREE.Group();
    ptGrp.add(miniElectricGroup);

    // 48V 100Ah blue/black golf-cart LFP battery box under tractor seat
    const miniBattGrp = new THREE.Group();
    miniBattGrp.add(makeBox(0.52, 0.22, 0.34, mats.golfBatteryBlue, 1.32, 0.39, 0));
    miniBattGrp.add(makeBox(0.54, 0.03, 0.36, mats.batteryLid, 1.32, 0.51, 0));
    // Skid cradle (maintaining 145 mm / 5.7" clearance)
    miniBattGrp.add(makeBox(0.58, 0.014, 0.40, mats.galvanizedA36, 1.32, 0.275, 0));
    miniBattGrp.add(makeBox(0.35, 0.015, 0.015, mats.hvCable, 1.05, 0.34, 0.12));
    tagCallout(P, miniBattGrp, 'battery-bay');
    miniElectricGroup.add(miniBattGrp);

    // 48V 5 kW BLDC/PMSM transaxle motor & controller
    const miniBldcGrp = new THREE.Group();
    const bldcMotor = makeCyl(0.088, 0.088, 0.26, mats.pmsmBody, 20);
    bldcMotor.rotation.z = Math.PI / 2;
    bldcMotor.position.set(0.96, 0.22, 0);
    miniBldcGrp.add(bldcMotor);
    const transDiff = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.095, 16, 12)), mats.axleBeam);
    transDiff.position.set(D.tractorRearAxleX, D.tireRadius, 0);
    miniBldcGrp.add(transDiff);
    miniBldcGrp.add(makeBox(0.24, 0.075, 0.20, mats.machinedSteel, 1.05, 0.38, -0.14));
    tagCallout(P, miniBldcGrp, 'traction-motor');
    miniElectricGroup.add(miniBldcGrp);

    // Predator 420cc Gas Powertrain (active when 'gas' or 'diesel' selected)
    miniGasGroup = new THREE.Group();
    miniGasGroup.visible = false;
    ptGrp.add(miniGasGroup);

    const predEngGrp = new THREE.Group();
    // Red Predator 420cc crank/blower housing + black OHV valve cover
    predEngGrp.add(makeBox(0.42, 0.34, 0.36, mats.predatorRed, 1.48, 0.52, 0));
    predEngGrp.add(makeBox(0.22, 0.10, 0.22, mats.axleBeam, 1.52, 0.72, 0.06));
    const pullStart = makeCyl(0.11, 0.11, 0.06, mats.axleBeam, 16);
    pullStart.rotation.x = Math.PI / 2;
    pullStart.position.set(1.48, 0.52, -0.20);
    predEngGrp.add(pullStart);
    // 40-Series Torque Converter + F-N-R gearbox + chain drive to rear axle
    const tcGuard = makeBox(0.26, 0.16, 0.10, mats.machinedSteel, 1.18, 0.44, 0.21);
    predEngGrp.add(tcGuard);
    const fnrBox = makeBox(0.22, 0.18, 0.20, mats.gussetSteel, 1.02, 0.36, 0);
    predEngGrp.add(fnrBox);
    const miniDriveChain = new THREE.Mesh(unitCylGeo, mats.machinedSteel);
    alignRodBetweenPoints(miniDriveChain, new THREE.Vector3(0.95, 0.32, 0), new THREE.Vector3(D.tractorRearAxleX, D.tireRadius, 0), 0.014);
    predEngGrp.add(miniDriveChain);
    tagCallout(P, predEngGrp, 'traction-motor');
    miniGasGroup.add(predEngGrp);

    // Fuel tank + muffler on Predator 420cc
    const gasTankGrp = new THREE.Group();
    gasTankGrp.add(makeBox(0.26, 0.12, 0.20, mats.dieselTank, 1.45, 0.74, -0.08));
    const gasMuffler = makeCyl(0.045, 0.045, 0.22, mats.gussetSteel, 12);
    gasMuffler.rotation.z = Math.PI / 2;
    gasMuffler.position.set(1.22, 0.62, 0.20);
    gasTankGrp.add(gasMuffler);
    tagCallout(P, gasTankGrp, 'battery-bay');
    miniGasGroup.add(gasTankGrp);

    // Compact hydraulic master cylinder & brake splitter
    const miniBrakeMaster = new THREE.Group();
    miniBrakeMaster.add(makeBox(0.14, 0.08, 0.10, mats.brakeTankBlue, 1.92, 0.40, -0.18));
    miniBrakeMaster.add(makeBox(0.12, 0.07, 0.09, mats.brakeTankBlue, -0.45, 0.34, 0.18));
    tagCallout(P, miniBrakeMaster, 'brake-system');
    ptGrp.add(miniBrakeMaster);

    // 6. Open Garage-Built Canopy & Seats ('bodyShell')
    const bodyGrp = makeLayerProfileGroup('bodyShell', P);
    registerExplodeGroup(P, bodyGrp, new THREE.Vector3(0, 0.38, 0));

    // Tractor compact cowl, driver seat & steering wheel
    const miniTractorBody = new THREE.Group();
    miniTractorBody.add(makeBox(0.56, 0.38, 0.90, mats.miniBodyShell, 2.00, 0.54, 0));
    [-0.36, 0.36].forEach((zPos) => miniTractorBody.add(makeBox(0.03, 0.08, 0.14, mats.headlight, 2.29, 0.48, zPos)));
    // Tubular ROPS/canopy frame (1" square tube)
    [2.10, 0.85].forEach((px) => {
      [-0.44, 0.44].forEach((pz) => miniTractorBody.add(makeBox(0.032, 1.18, 0.032, mats.galvanizedA36, px, 0.94, pz)));
    });
    miniTractorBody.add(makeBox(1.30, 0.03, 0.94, mats.miniBodyShell, 1.48, 1.54, 0));
    miniTractorBody.add(makeBox(0.32, 0.30, 0.36, mats.seatFabric, 1.25, 0.66, 0));
    const miniCol = makeCyl(0.015, 0.015, 0.42, mats.axleBeam, 10);
    miniCol.position.set(1.72, 0.72, 0);
    miniCol.rotation.z = 0.52;
    miniTractorBody.add(miniCol);
    const miniWheel = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.12, 0.015, 8, 20)), mats.axleBeam);
    miniWheel.position.set(1.58, 0.91, 0);
    miniWheel.rotation.y = Math.PI / 2;
    miniWheel.rotation.x = 0.52;
    miniTractorBody.add(miniWheel);
    bodyGrp.add(miniTractorBody);

    // Coach #1 open-side 4-adult / 6-kid ride-on body (2050 x 980 mm)
    const miniCoachBody = new THREE.Group();
    const cMidX = (D.coachFrontEdgeX + D.coachRearEdgeX) * 0.5;
    const cLen = D.coachFrontEdgeX - D.coachRearEdgeX;
    miniCoachBody.add(makeBox(cLen, 0.025, D.overallWidth, mats.galvanizedA36, cMidX, 0.34, 0));
    [-D.overallWidth * 0.5 + 0.02, D.overallWidth * 0.5 - 0.02].forEach((zPos) => {
      miniCoachBody.add(makeBox(cLen, 0.28, 0.025, mats.miniBodyShell, cMidX, 0.49, zPos));
    });
    [-0.25, -1.20, -2.15].forEach((px) => {
      [-0.45, 0.45].forEach((pz) => miniCoachBody.add(makeBox(0.032, 1.18, 0.032, mats.galvanizedA36, px, 0.94, pz)));
    });
    miniCoachBody.add(makeBox(cLen + 0.04, 0.03, D.overallWidth + 0.02, mats.miniBodyShell, cMidX, 1.54, 0));
    // Two facing/forward bench rows (4 adults / 6 kids)
    [-0.65, -1.65].forEach((sx) => {
      miniCoachBody.add(makeBox(0.32, 0.06, 0.78, mats.seatFabric, sx, 0.52, 0));
      miniCoachBody.add(makeBox(0.06, 0.32, 0.78, mats.seatFabric, sx - 0.14, 0.68, 0));
    });
    tagCallout(P, miniCoachBody, 'solar-canopy');
    tagCallout(P, miniTractorBody, 'solar-canopy');
    bodyGrp.add(miniCoachBody);

    // 7. 200W Renogy Solar Canopy Roof (Overall Height 1650 mm / 65.0")
    const solarGrp = makeLayerProfileGroup('solarRoof', P);
    registerExplodeGroup(P, solarGrp, new THREE.Vector3(0, 0.62, 0));

    const renogyGrp = new THREE.Group();
    const rackY = 1.58;
    const panelY = 1.63; // Top at 1.65 m (65.0")
    [-0.38, 0.38].forEach((rz) => renogyGrp.add(makeBox(1.85, 0.026, 0.028, mats.solarFrame, cMidX, rackY, rz)));
    // 2x 100W / 1x 200W Renogy monocrystalline panel on coach roof
    renogyGrp.add(makeBox(1.48, 0.028, 0.76, mats.solarFrame, cMidX, panelY, 0));
    renogyGrp.add(makeBox(1.42, 0.032, 0.70, mats.solarCell, cMidX, panelY + 0.003, 0));
    [-0.16, 0, 0.16].forEach((bz) => renogyGrp.add(makeBox(1.38, 0.035, 0.008, mats.solarGrid, cMidX, panelY + 0.005, bz)));
    // Tractor canopy cap
    renogyGrp.add(makeBox(1.10, 0.026, 0.84, mats.solarFrame, 1.48, rackY, 0));
    tagCallout(P, renogyGrp, 'solar-canopy');
    solarGrp.add(renogyGrp);
  })();

  // =========================================================================
  // KINEMATICS, ANIMATION & STATE
  // =========================================================================
  let targetSteerDeg = 0;
  let currentSteerDeg = 0;
  let targetExploded = 0;
  let currentExploded = 0;
  let selectedCalloutId = null;
  let activePowertrain = 'electric';

  let camAnimActive = false;
  const camStartPos = new THREE.Vector3();
  const camStartTarget = new THREE.Vector3();
  let camGoalPos = CAM_PRESETS['mali-full'].pos.clone();
  let camGoalTarget = CAM_PRESETS['mali-full'].target.clone();
  let camAnimT = 0;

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
    originalMaterials.forEach((origMat, mesh) => {
      mesh.material = origMat;
    });
    originalMaterials.clear();

    selectedCalloutId = id || null;
    const map = calloutMeshesByProfile[activeProfile];
    if (!id || !map || !map.has(id)) return;

    map.get(id).forEach((mesh) => {
      originalMaterials.set(mesh, mesh.material);
      mesh.material = getHighlightMaterial(mesh.material);
    });
  }

  function updateSteeringKinematics(deg) {
    const rad = THREE.MathUtils.degToRad(clamp(deg, -38, 38));

    steeredAxleConfigs[activeProfile].forEach((cfg) => {
      const frontSteer = rad * cfg.steerScale;
      const rearSteer = -frontSteer;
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

      const updateTieRod = (ax, rodMesh) => {
        const pL = ax.leftCorner.armEndLocal.clone().applyAxisAngle(UP_VEC, ax.leftCorner.pivot.rotation.y).add(ax.leftCorner.pivot.position);
        const pR = ax.rightCorner.armEndLocal.clone().applyAxisAngle(UP_VEC, ax.rightCorner.pivot.rotation.y).add(ax.rightCorner.pivot.position);
        alignRodBetweenPoints(rodMesh, pL, pR, cfg.rodRadius);
      };

      updateTieRod(cfg.frontAxle, cfg.frontAxle.tieRod);
      updateTieRod(cfg.rearAxle, cfg.rearAxle.tieRod);

      const pinOffsetL = new THREE.Vector3(0, 0, -cfg.pinOffsetZ);
      const pinOffsetR = new THREE.Vector3(0, 0, cfg.pinOffsetZ);

      const getPinWorld = (ax, localOffset) =>
        localOffset.clone().applyAxisAngle(UP_VEC, ax.bellcrank.rotation.y).add(ax.bellcrank.position).add(ax.axGrp.position);

      const fL = getPinWorld(cfg.frontAxle, pinOffsetL);
      const fR = getPinWorld(cfg.frontAxle, pinOffsetR);
      const rL = getPinWorld(cfg.rearAxle, pinOffsetL);
      const rR = getPinWorld(cfg.rearAxle, pinOffsetR);

      const ySep = cfg.rodRadius * 0.85;
      fL.y += ySep;
      rR.y += ySep;
      fR.y -= ySep;
      rL.y -= ySep;

      alignRodBetweenPoints(cfg.crossRodA, fL, rR, cfg.rodRadius);
      alignRodBetweenPoints(cfg.crossRodB, fR, rL, cfg.rodRadius);

      const fArmL = cfg.frontAxle.leftCorner.armEndLocal
        .clone()
        .applyAxisAngle(UP_VEC, cfg.frontAxle.leftCorner.pivot.rotation.y)
        .add(cfg.frontAxle.leftCorner.pivot.position)
        .add(cfg.frontAxle.axGrp.position);
      alignRodBetweenPoints(cfg.dragLink, fArmL, fL, cfg.rodRadius);
    });

    if (maliTowbarPivot) maliTowbarPivot.rotation.y = -rad * 0.28;
    if (miniTowbarPivot) miniTowbarPivot.rotation.y = -rad * 0.28;
  }

  function applyPowertrainVisibility() {
    const isCombustion = activePowertrain === 'diesel' || activePowertrain === 'gas';
    if (maliElectricGroup) maliElectricGroup.visible = !isCombustion;
    if (maliDieselGroup) maliDieselGroup.visible = isCombustion;
    if (miniElectricGroup) miniElectricGroup.visible = !isCombustion;
    if (miniGasGroup) miniGasGroup.visible = isCombustion;
  }

  function applyExplodedOffsets(val) {
    explodeTargets[activeProfile].forEach((item) => {
      item.group.position.copy(item.basePos).addScaledVector(item.offset, val);
    });
  }

  updateSteeringKinematics(0);
  applyPowertrainVisibility();

  // =========================================================================
  // RAYCASTING CLICK-TO-INSPECT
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
    if (Math.hypot(dx, dy) > 5) return;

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
  // RESIZE OBSERVER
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

  const resizeObserver = new ResizeObserver(() => resize());
  resizeObserver.observe(containerEl);
  window.addEventListener('resize', resize);

  // =========================================================================
  // RENDER LOOP
  // =========================================================================
  let rafId = null;
  let lastTime = performance.now();
  let destroyed = false;

  function animate(now) {
    if (destroyed) return;
    rafId = requestAnimationFrame(animate);

    const dt = Math.min(0.05, (now - lastTime) * 0.001);
    lastTime = now;

    if (Math.abs(targetSteerDeg - currentSteerDeg) > 0.02) {
      currentSteerDeg = lerp(currentSteerDeg, targetSteerDeg, Math.min(1, dt * 12));
      updateSteeringKinematics(currentSteerDeg);
    } else if (currentSteerDeg !== targetSteerDeg) {
      currentSteerDeg = targetSteerDeg;
      updateSteeringKinematics(currentSteerDeg);
    }

    if (Math.abs(targetExploded - currentExploded) > 0.001) {
      currentExploded = lerp(currentExploded, targetExploded, Math.min(1, dt * 8));
      applyExplodedOffsets(currentExploded);
    }

    if (camAnimActive) {
      camAnimT = Math.min(1, camAnimT + dt * 3.2);
      const ease = 1 - Math.pow(1 - camAnimT, 3);
      camera.position.lerpVectors(camStartPos, camGoalPos, ease);
      controls.target.lerpVectors(camStartTarget, camGoalTarget, ease);
      if (camAnimT >= 1) camAnimActive = false;
    }

    controls.update();
    renderer.render(scene, camera);
  }

  rafId = requestAnimationFrame(animate);

  // =========================================================================
  // PUBLIC API
  // =========================================================================
  function resetCamera(instant = false) {
    const preset = CAM_PRESETS[activeProfile] || CAM_PRESETS['mali-full'];
    controls.minDistance = preset.minDist;
    controls.maxDistance = preset.maxDist;
    camGoalPos = preset.pos.clone();
    camGoalTarget = preset.target.clone();
    if (instant) {
      camAnimActive = false;
      camera.position.copy(camGoalPos);
      controls.target.copy(camGoalTarget);
      controls.update();
      return;
    }
    camStartPos.copy(camera.position);
    camStartTarget.copy(controls.target);
    camAnimT = 0;
    camAnimActive = true;
  }

  return {
    setScaleProfile(profile) {
      const next = profile === 'us-mini' ? 'us-mini' : 'mali-full';
      if (next === activeProfile) return;

      const prevCalloutId = selectedCalloutId;
      // Clear active highlight before switching profiles
      applyCalloutHighlight(null);

      activeProfile = next;
      profileContainers['mali-full'].forEach((g) => { g.visible = activeProfile === 'mali-full'; });
      profileContainers['us-mini'].forEach((g) => { g.visible = activeProfile === 'us-mini'; });

      applyPowertrainVisibility();
      updateSteeringKinematics(currentSteerDeg);
      applyExplodedOffsets(currentExploded);
      resetCamera(true);
      if (prevCalloutId) {
        applyCalloutHighlight(prevCalloutId);
      }
    },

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
      activePowertrain = (type === 'diesel' || type === 'gas') ? type : 'electric';
      applyPowertrainVisibility();
      if (selectedCalloutId) {
        applyCalloutHighlight(selectedCalloutId);
      }
    },

    selectCallout(id) {
      applyCalloutHighlight(id);
    },

    resetCamera() {
      resetCamera(false);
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

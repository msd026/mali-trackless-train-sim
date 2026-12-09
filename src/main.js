import './styles/main.css';

import { getTracksForProfile } from './sim/tracks.js';
import { createTrackSimulatorView } from './sim/trackCanvas.js';
import { createChassis3DView } from './chassis/chassis3d.js';
import { createChassisBlueprintView } from './chassis/chassisBlueprint.js';
import { CHASSIS_CALLOUTS } from './data/projectData.js';
import { US_CHASSIS_CALLOUTS } from './data/usSmallScaleData.js';
import { createFeasibilityView } from './ui/feasibilityView.js';
import { createSourcingMapView } from './ui/sourcingMap.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

let activeProfile = 'us-mini'; // Default: US Small-Scale (1:2.5 Garage)

const app = document.querySelector('#app');

app.innerHTML = `
  <div class="app-shell">
    <header class="topbar">
      <div class="brand">
        <div class="brand-mark">KT</div>
        <div>
          <h1 class="brand-title">Kala-Train — 4WS Trackless Train Engineering Workbench</h1>
          <p class="brand-subtitle" id="brand-subtitle"></p>
        </div>
      </div>

      <div class="topbar-right">
        <div class="profile-switcher" id="global-profile-switcher" role="group" aria-label="Build Scale Profile">
          <button type="button" class="profile-btn active" data-profile="us-mini">
            US Small-Scale (1:2.5 Garage)
          </button>
          <button type="button" class="profile-btn mali-mode" data-profile="mali-full">
            Mali Full-Size (1:1 Commercial)
          </button>
        </div>

        <nav class="tab-nav" role="tablist" aria-label="Engineering Workbench Tabs">
          <button type="button" class="tab-btn active" data-tab="sim" role="tab" aria-selected="true">
            <span class="tab-badge">01</span> Track Simulation (S-Curve)
          </button>
          <button type="button" class="tab-btn" data-tab="chassis" role="tab" aria-selected="false">
            <span class="tab-badge">02</span> Chassis Design (3D &amp; 2D)
          </button>
          <button type="button" class="tab-btn" data-tab="feasibility" role="tab" aria-selected="false">
            <span class="tab-badge">03</span> Feasibility, BOM &amp; ROI
          </button>
          <button type="button" class="tab-btn" data-tab="map" id="tab-btn-map" role="tab" aria-selected="false">
            <span class="tab-badge">04</span> US Suppliers &amp; Build Guide
          </button>
        </nav>
      </div>
    </header>

    <main class="workspace">
      <!-- TAB 1: TRACK SIMULATION -->
      <section class="tab-panel active" id="panel-sim" role="tabpanel">
        <div class="workbench-grid">
          <aside class="panel">
            <div class="panel-header">
              <h2 class="panel-title">Route &amp; Vehicle Controls</h2>
              <span class="badge badge-mali">4WS Follow-the-Leader</span>
            </div>
            <div class="panel-body control-stack">
              <div class="control-group">
                <label class="control-label" for="sim-track">Test Route / Corridor</label>
                <select id="sim-track" class="select-input"></select>
              </div>

              <div class="control-group">
                <span class="control-label">Steering Architecture</span>
                <div class="segmented" id="sim-steering">
                  <button type="button" class="seg-btn active emerald" data-val="4ws-sync">4WS Sync</button>
                  <button type="button" class="seg-btn" data-val="2ws-standard">2WS Standard</button>
                </div>
              </div>

              <div class="control-group">
                <label class="control-label" for="sim-coaches">
                  Coach Count
                  <span class="control-value" id="sim-coaches-val">2 coaches</span>
                </label>
                <input id="sim-coaches" type="range" min="1" max="3" step="1" value="2" />
              </div>

              <div class="control-group">
                <label class="control-label" for="sim-speed">
                  Target Cruise Speed
                  <span class="control-value" id="sim-speed-val">10 km/h</span>
                </label>
                <input id="sim-speed" type="range" min="3" max="16" step="1" value="10" />
              </div>

              <div class="control-group">
                <span class="control-label">Powertrain</span>
                <div class="segmented" id="sim-powertrain">
                  <button type="button" class="seg-btn active emerald" data-val="electric" id="sim-pt-elec">48V LFP Electric</button>
                  <button type="button" class="seg-btn" data-val="gas" id="sim-pt-comb">Predator 420cc Gas</button>
                </div>
              </div>

              <div class="control-group">
                <span class="control-label">Road Surface</span>
                <div class="segmented cols-3" id="sim-surface">
                  <button type="button" class="seg-btn active cyan" data-val="auto">Auto</button>
                  <button type="button" class="seg-btn" data-val="asphalt">Asphalt</button>
                  <button type="button" class="seg-btn" data-val="laterite">Laterite</button>
                </div>
              </div>

              <div class="control-group">
                <span class="control-label">Camera Framing</span>
                <div class="segmented" id="sim-camera">
                  <button type="button" class="seg-btn active" data-val="fit">Fit Track</button>
                  <button type="button" class="seg-btn" data-val="follow">Follow Train</button>
                </div>
              </div>

              <label class="toggle-pill">
                <span>Show Swept Path Envelope</span>
                <input id="sim-envelope" type="checkbox" checked />
              </label>

              <div class="btn-row">
                <button type="button" class="btn btn-primary" id="sim-play-pause" style="flex:1;">Pause</button>
                <button type="button" class="btn" id="sim-reset">Reset</button>
              </div>
            </div>
          </aside>

          <div class="panel">
            <div class="panel-header">
              <h2 class="panel-title">Kinematic &amp; S-Curve Swept Path Viewport</h2>
              <span id="sim-track-desc" style="font-size:12px;color:var(--text-secondary);"></span>
            </div>
            <div class="panel-body">
              <div class="ab-banner" id="sim-ab-banner">
                <span>Loading A/B off-tracking comparison...</span>
              </div>

              <div class="sim-canvas-wrap" id="sim-canvas-host"></div>

              <div class="telemetry-grid" id="sim-telemetry">
                <div class="telem-card" id="card-offtrack">
                  <div class="telem-label">Max Off-Tracking</div>
                  <div class="telem-value" id="tel-offtrack">0.00 m</div>
                  <div class="telem-sub" id="tel-offtrack-cur">Instant: 0.00 m</div>
                </div>
                <div class="telem-card" id="card-swept">
                  <div class="telem-label">Swept vs Road Width</div>
                  <div class="telem-value" id="tel-swept">0.00 m</div>
                  <div class="telem-sub" id="tel-road-width">Road: -- m</div>
                </div>
                <div class="telem-card status-ok" id="card-curb">
                  <div class="telem-label">Curb Clearance</div>
                  <div class="telem-value" id="tel-curb">CLEAR</div>
                  <div class="telem-sub" id="tel-jackknife">Articulation stable</div>
                </div>
                <div class="telem-card">
                  <div class="telem-label">Max Hitch Angle</div>
                  <div class="telem-value" id="tel-hitch">0.0°</div>
                  <div class="telem-sub" id="tel-speed">Speed: 0.0 km/h</div>
                </div>
                <div class="telem-card">
                  <div class="telem-label">Grade &amp; Traction Power</div>
                  <div class="telem-value" id="tel-power">0.0 kW</div>
                  <div class="telem-sub" id="tel-torque">0 Nm &middot; Grade 0.0%</div>
                </div>
                <div class="telem-card">
                  <div class="telem-label" id="tel-energy-label">Battery SoC / Range</div>
                  <div class="telem-value" id="tel-soc">100.0%</div>
                  <div class="telem-sub" id="tel-range">-- km remaining</div>
                </div>
                <div class="telem-card" id="card-temp">
                  <div class="telem-label" id="tel-temp-label">Motor Temp (22°C Amb)</div>
                  <div class="telem-value" id="tel-temp">22.0°C</div>
                  <div class="telem-sub" id="tel-dist">Dist: 0 m</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- TAB 2: CHASSIS DESIGN -->
      <section class="tab-panel" id="panel-chassis" role="tabpanel">
        <div class="chassis-grid">
          <aside class="panel">
            <div class="panel-header">
              <h2 class="panel-title">CAD &amp; Linkage Controls</h2>
            </div>
            <div class="panel-body control-stack">
              <div class="control-group">
                <span class="control-label">View Mode</span>
                <div class="segmented" id="cad-mode">
                  <button type="button" class="seg-btn active cyan" data-val="3d">3D Interactive CAD</button>
                  <button type="button" class="seg-btn" data-val="2d">2D Blueprints</button>
                </div>
              </div>

              <div class="control-group" id="cad-2d-subview-group" style="display:none;">
                <span class="control-label">Blueprint Projection</span>
                <div class="segmented cols-4" id="cad-2d-subview">
                  <button type="button" class="seg-btn active" data-val="all">All</button>
                  <button type="button" class="seg-btn" data-val="top">Top</button>
                  <button type="button" class="seg-btn" data-val="side">Side</button>
                  <button type="button" class="seg-btn" data-val="steering">4WS</button>
                </div>
              </div>

              <div class="control-group">
                <label class="control-label" for="cad-steer">
                  Steering Test Angle
                  <span class="control-value" id="cad-steer-val">0°</span>
                </label>
                <input id="cad-steer" type="range" min="-35" max="35" step="1" value="0" />
                <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);">
                  <span>-35° Left</span>
                  <button type="button" class="btn btn-sm" id="cad-steer-center">Center 0°</button>
                  <span>+35° Right</span>
                </div>
              </div>

              <div class="control-group">
                <span class="control-label">Powertrain Configuration</span>
                <div class="segmented" id="cad-powertrain">
                  <button type="button" class="seg-btn active emerald" data-val="electric" id="cad-pt-elec">48V LFP</button>
                  <button type="button" class="seg-btn" data-val="gas" id="cad-pt-comb">Predator 420cc Gas</button>
                </div>
              </div>

              <div class="control-group" id="cad-layers-group">
                <span class="control-label">3D Assembly Layers</span>
                <label class="toggle-pill">
                  <span id="cad-layer-frame-label">2&quot;x2&quot; A36 Ladder Frame</span>
                  <input type="checkbox" data-layer="frame" checked />
                </label>
                <label class="toggle-pill">
                  <span>4WS Axles &amp; Cross-Linkage</span>
                  <input type="checkbox" data-layer="axles4ws" checked />
                </label>
                <label class="toggle-pill">
                  <span>Leaf Spring Suspension</span>
                  <input type="checkbox" data-layer="suspension" checked />
                </label>
                <label class="toggle-pill">
                  <span>Powertrain &amp; Brakes</span>
                  <input type="checkbox" data-layer="powertrain" checked />
                </label>
                <label class="toggle-pill">
                  <span>Coach Body Shell</span>
                  <input type="checkbox" data-layer="bodyShell" checked />
                </label>
                <label class="toggle-pill">
                  <span>Solar PV Roof Canopy</span>
                  <input type="checkbox" data-layer="solarRoof" checked />
                </label>
              </div>

              <label class="toggle-pill" id="cad-exploded-wrap">
                <span>Exploded Assembly View</span>
                <input id="cad-exploded" type="checkbox" />
              </label>

              <button type="button" class="btn" id="cad-reset-cam">Reset 3D Camera</button>
            </div>
          </aside>

          <div class="panel">
            <div class="panel-header">
              <h2 class="panel-title" id="cad-viewport-title">Tractor + Coach #1 — 3D Mechanical Assembly</h2>
              <span style="font-size:12px;color:var(--text-secondary);">Click any assembly or callout chip to inspect</span>
            </div>
            <div class="panel-body">
              <div class="chassis-viewport" id="cad-3d-host"></div>
              <div class="chassis-viewport" id="cad-2d-host" style="display:none;overflow:auto;"></div>
            </div>
          </div>

          <aside class="panel chassis-inspector-panel">
            <div class="panel-header">
              <h2 class="panel-title">Component Inspector</h2>
            </div>
            <div class="panel-body">
              <div class="control-label" style="margin-bottom:8px;">Subsystem Callouts</div>
              <div class="callout-chip-list" id="cad-callout-chips"></div>
              <div id="cad-inspector-detail" style="margin-top:14px;"></div>
            </div>
          </aside>
        </div>
      </section>

      <!-- TAB 3: FEASIBILITY, BOM & ROI -->
      <section class="tab-panel" id="panel-feasibility" role="tabpanel">
        <div id="feasibility-host"></div>
      </section>

      <!-- TAB 4: SUPPLIER MAP / BUILD ROADMAP -->
      <section class="tab-panel" id="panel-map" role="tabpanel">
        <div id="sourcing-map-host"></div>
      </section>
    </main>
  </div>
`;

// ---------------------------------------------------------------------------
// Tab Navigation
// ---------------------------------------------------------------------------
const tabButtons = app.querySelectorAll('.tab-btn');
const tabPanels = {
  sim: app.querySelector('#panel-sim'),
  chassis: app.querySelector('#panel-chassis'),
  feasibility: app.querySelector('#panel-feasibility'),
  map: app.querySelector('#panel-map'),
};

let chassis3d = null;
let chassis2d = null;
let cadMode = '3d';

function switchTab(nextTab) {
  tabButtons.forEach((btn) => {
    const isActive = btn.dataset.tab === nextTab;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
  Object.entries(tabPanels).forEach(([key, panel]) => {
    panel.classList.toggle('active', key === nextTab);
  });

  if (nextTab === 'chassis') {
    requestAnimationFrame(() => {
      if (chassis3d && typeof chassis3d.resize === 'function') {
        chassis3d.resize();
      }
    });
  }
}

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

// ---------------------------------------------------------------------------
// Tab 1: Track Simulation Wiring
// ---------------------------------------------------------------------------
const simState = {
  scaleProfile: activeProfile,
  trackId: 'us-driveway-scurve',
  steeringMode: '4ws-sync',
  coachCount: 2,
  targetSpeedKmh: 10,
  powertrain: 'electric',
  surface: 'auto',
  cameraMode: 'fit',
  showEnvelope: true,
  playing: true,
};

const brandSubtitleEl = app.querySelector('#brand-subtitle');
const tabBtnMap = app.querySelector('#tab-btn-map');
const trackSelect = app.querySelector('#sim-track');
const trackDescEl = app.querySelector('#sim-track-desc');
const abBannerEl = app.querySelector('#sim-ab-banner');
const playPauseBtn = app.querySelector('#sim-play-pause');
const resetBtn = app.querySelector('#sim-reset');
const simCoachesInput = app.querySelector('#sim-coaches');
const simCoachesVal = app.querySelector('#sim-coaches-val');
const simSpeedInput = app.querySelector('#sim-speed');
const simSpeedVal = app.querySelector('#sim-speed-val');
const simPtElecBtn = app.querySelector('#sim-pt-elec');
const simPtCombBtn = app.querySelector('#sim-pt-comb');

const telOfftrack = app.querySelector('#tel-offtrack');
const telOfftrackCur = app.querySelector('#tel-offtrack-cur');
const telSwept = app.querySelector('#tel-swept');
const telRoadWidth = app.querySelector('#tel-road-width');
const telCurb = app.querySelector('#tel-curb');
const telJackknife = app.querySelector('#tel-jackknife');
const telHitch = app.querySelector('#tel-hitch');
const telSpeed = app.querySelector('#tel-speed');
const telPower = app.querySelector('#tel-power');
const telTorque = app.querySelector('#tel-torque');
const telEnergyLabel = app.querySelector('#tel-energy-label');
const telSoc = app.querySelector('#tel-soc');
const telRange = app.querySelector('#tel-range');
const telTempLabel = app.querySelector('#tel-temp-label');
const telTemp = app.querySelector('#tel-temp');
const telDist = app.querySelector('#tel-dist');
const cardCurb = app.querySelector('#card-curb');
const cardOfftrack = app.querySelector('#card-offtrack');
const cardTemp = app.querySelector('#card-temp');

function populateTrackDropdown(profile) {
  const tracks = getTracksForProfile(profile);
  const defaultTrackId = profile === 'us-mini' ? 'us-driveway-scurve' : 's-curve';
  simState.trackId = tracks.some((t) => t.id === defaultTrackId)
    ? defaultTrackId
    : tracks[0]?.id ?? 's-curve';

  trackSelect.innerHTML = tracks
    .map(
      (t) =>
        `<option value="${escapeHtml(t.id)}" ${
          t.id === simState.trackId ? 'selected' : ''
        }>${escapeHtml(t.name)}</option>`
    )
    .join('');
}

populateTrackDropdown(activeProfile);

function updateTelemetryUI(t) {
  if (!t) return;
  const maxOff = Number(t.maxOffTrackM ?? 0);
  const curOff = Number(t.currentOffTrackM ?? 0);
  const sweptW = Number(t.sweptPathWidthM ?? 0);
  const roadW = Number(t.roadWidthM ?? 0);
  const hitch = Number(t.maxHitchAngleDeg ?? 0);
  const speed = Number(t.speedKmh ?? 0);
  const power = Number(t.powerKw ?? 0);
  const torque = Number(t.torqueNm ?? 0);
  const grade = Number(t.gradePct ?? 0);
  const soc = Number(t.batterySocPct ?? 100);
  const rangeKm = Number(t.rangeRemainingKm ?? 0);
  const tempC = Number(t.motorTempC ?? (activeProfile === 'us-mini' ? 22 : 42));
  const distM = Number(t.distanceM ?? 0);
  const curbHit = Boolean(t.curbCollision);

  const offWarnThreshold = activeProfile === 'us-mini' ? 0.25 : 0.6;
  telOfftrack.textContent = `${maxOff.toFixed(2)} m`;
  telOfftrackCur.textContent = `Instant: ${curOff.toFixed(2)} m`;
  cardOfftrack.className = `telem-card ${maxOff > offWarnThreshold ? 'status-warn' : 'status-ok'}`;

  telSwept.textContent = `${sweptW.toFixed(2)} m`;
  telRoadWidth.textContent = `Road: ${roadW.toFixed(1)} m`;

  telCurb.textContent = curbHit ? 'CURB STRIKE!' : 'CLEAR';
  telCurb.style.color = curbHit ? 'var(--accent-rose)' : 'var(--accent-emerald)';
  cardCurb.className = `telem-card ${curbHit ? 'status-danger' : 'status-ok'}`;
  telJackknife.textContent =
    t.jackknifeRisk === 'HIGH'
      ? 'HIGH HITCH ANGLE!'
      : t.jackknifeRisk === 'MODERATE'
        ? 'Moderate articulation'
        : 'Articulation stable';

  telHitch.textContent = `${hitch.toFixed(1)}°`;
  telSpeed.textContent = `Speed: ${speed.toFixed(1)} km/h`;

  telPower.textContent = `${power.toFixed(1)} kW`;
  telTorque.textContent = `${Math.round(torque)} Nm · Grade ${grade.toFixed(1)}%`;

  if (simState.powertrain === 'electric') {
    telEnergyLabel.textContent = 'Battery SoC / Range';
    telSoc.textContent = `${soc.toFixed(1)}%`;
    telRange.textContent = `${rangeKm.toFixed(1)} km est. range`;
  } else {
    const fuelL = Number(t.fuelRemainingL ?? (activeProfile === 'us-mini' ? 6.5 : 110));
    telEnergyLabel.textContent =
      simState.powertrain === 'gas' ? 'Gas Tank / Range' : 'Diesel Fuel / Range';
    telSoc.textContent = `${fuelL.toFixed(1)} L`;
    telRange.textContent = `${rangeKm.toFixed(1)} km est. range`;
  }

  telTempLabel.textContent =
    activeProfile === 'us-mini' ? 'Motor Temp (22°C Amb)' : 'Motor Temp (42°C Amb)';
  telTemp.textContent = `${tempC.toFixed(1)}°C`;
  cardTemp.className = `telem-card ${tempC > 85 ? 'status-warn' : ''}`;
  telDist.textContent = `Dist: ${Math.round(distM)} m`;
}

const simView = createTrackSimulatorView(
  app.querySelector('#sim-canvas-host'),
  {
    scaleProfile: simState.scaleProfile,
    trackId: simState.trackId,
    steeringMode: simState.steeringMode,
    coachCount: simState.coachCount,
    targetSpeedKmh: simState.targetSpeedKmh,
    powertrain: simState.powertrain,
    surfaceOverride: simState.surface,
  },
  updateTelemetryUI
);

function refreshComparisonBanner() {
  const tracks = getTracksForProfile(activeProfile);
  const track = tracks.find((t) => t.id === simState.trackId);
  trackDescEl.textContent = track?.description ?? track?.name ?? '';

  if (typeof simView.getComparisonSummary !== 'function') return;
  const cmp = simView.getComparisonSummary();
  if (!cmp) return;

  const s4 = cmp['4ws-sync'] ?? cmp.fourWs ?? cmp.sync;
  const s2 = cmp['2ws-standard'] ?? cmp.twoWs ?? cmp.standard;
  if (s4 && s2) {
    const off4 = Number(s4.maxOffTrackM ?? 0);
    const off2 = Number(s2.maxOffTrackM ?? 0);
    const reductionPct = off2 > 0 ? ((1 - off4 / off2) * 100).toFixed(0) : '0';
    abBannerEl.innerHTML = `
      <div>
        <strong>4WS vs 2WS A/B Check (${
          activeProfile === 'us-mini' ? '1:2.5 Mini' : '1:1 Mali'
        }, ${simState.coachCount} coaches):</strong>
        4WS cuts off-tracking by <strong>${reductionPct}%</strong>
      </div>
      <div class="ab-metrics">
        <span style="color:var(--accent-emerald);">4WS Sync: ${off4.toFixed(2)} m ${s4.curbCollision ? '(Curb Hit)' : '(CLEAR)'}</span>
        <span style="color:var(--accent-rose);">2WS Standard: ${off2.toFixed(2)} m ${s2.curbCollision ? '(CURB STRIKE)' : '(Clear)'}</span>
      </div>
    `;
  }
}

trackSelect.addEventListener('change', () => {
  simState.trackId = trackSelect.value;
  simView.setConfig({ trackId: simState.trackId });
  refreshComparisonBanner();
});

app.querySelectorAll('#sim-steering .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    simState.steeringMode = btn.dataset.val;
    app.querySelectorAll('#sim-steering .seg-btn').forEach((b) => {
      b.classList.toggle('active', b === btn);
      b.classList.toggle('emerald', b === btn && simState.steeringMode === '4ws-sync');
      b.classList.toggle('rose', b === btn && simState.steeringMode === '2ws-standard');
    });
    simView.setConfig({ steeringMode: simState.steeringMode });
    refreshComparisonBanner();
  });
});

simCoachesInput.addEventListener('input', () => {
  simState.coachCount = Number(simCoachesInput.value);
  simCoachesVal.textContent = `${simState.coachCount} coach${simState.coachCount > 1 ? 'es' : ''}`;
  simView.setConfig({ coachCount: simState.coachCount });
  refreshComparisonBanner();
});

simSpeedInput.addEventListener('input', () => {
  simState.targetSpeedKmh = Number(simSpeedInput.value);
  simSpeedVal.textContent = `${simState.targetSpeedKmh} km/h`;
  simView.setConfig({ targetSpeedKmh: simState.targetSpeedKmh });
  refreshComparisonBanner();
});

app.querySelectorAll('#sim-powertrain .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    simState.powertrain = btn.dataset.val;
    app.querySelectorAll('#sim-powertrain .seg-btn').forEach((b) => {
      b.classList.toggle('active', b === btn);
      b.classList.toggle('emerald', b === btn && simState.powertrain === 'electric');
    });
    simView.setConfig({ powertrain: simState.powertrain });
  });
});

app.querySelectorAll('#sim-surface .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    simState.surface = btn.dataset.val;
    app.querySelectorAll('#sim-surface .seg-btn').forEach((b) => {
      b.classList.toggle('active', b === btn);
      b.classList.toggle('cyan', b === btn);
    });
    simView.setConfig({ surfaceOverride: simState.surface });
  });
});

app.querySelectorAll('#sim-camera .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    simState.cameraMode = btn.dataset.val;
    app.querySelectorAll('#sim-camera .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
    simView.setCameraMode(simState.cameraMode);
  });
});

app.querySelector('#sim-envelope').addEventListener('change', (e) => {
  simState.showEnvelope = e.target.checked;
  simView.setShowEnvelope(simState.showEnvelope);
});

playPauseBtn.addEventListener('click', () => {
  simState.playing = !simState.playing;
  if (simState.playing) {
    simView.play();
    playPauseBtn.textContent = 'Pause';
  } else {
    simView.pause();
    playPauseBtn.textContent = 'Play';
  }
});

resetBtn.addEventListener('click', () => {
  simView.reset();
  if (!simState.playing) {
    simState.playing = true;
    simView.play();
    playPauseBtn.textContent = 'Pause';
  }
});

// ---------------------------------------------------------------------------
// Tab 2: Chassis Design (3D CAD & 2D Blueprints)
// ---------------------------------------------------------------------------
const cad3dHost = app.querySelector('#cad-3d-host');
const cad2dHost = app.querySelector('#cad-2d-host');
const cadChipsEl = app.querySelector('#cad-callout-chips');
const cadInspectorEl = app.querySelector('#cad-inspector-detail');
const cadSteerInput = app.querySelector('#cad-steer');
const cadSteerVal = app.querySelector('#cad-steer-val');
const cadLayersGroup = app.querySelector('#cad-layers-group');
const cadExplodedWrap = app.querySelector('#cad-exploded-wrap');
const cad2dSubviewGroup = app.querySelector('#cad-2d-subview-group');
const cadViewportTitle = app.querySelector('#cad-viewport-title');
const cadResetCamBtn = app.querySelector('#cad-reset-cam');
const cadPtElecBtn = app.querySelector('#cad-pt-elec');
const cadPtCombBtn = app.querySelector('#cad-pt-comb');
const cadFrameLayerLabel = app.querySelector('#cad-layer-frame-label');

let selectedCalloutId = 'ladder-frame';

function getCalloutsForProfile(profile) {
  return profile === 'us-mini' ? US_CHASSIS_CALLOUTS : CHASSIS_CALLOUTS;
}

function renderCalloutInspector(calloutId) {
  const callouts = getCalloutsForProfile(activeProfile);
  selectedCalloutId = calloutId || selectedCalloutId;
  const item = callouts.find((c) => c.id === selectedCalloutId) || callouts[0];
  if (!item) return;
  selectedCalloutId = item.id;

  cadChipsEl.innerHTML = callouts
    .map(
      (c) => `
      <button type="button" class="callout-chip ${c.id === item.id ? 'active' : ''}" data-callout="${escapeHtml(c.id)}">
        ${escapeHtml(c.name)}
      </button>
    `
    )
    .join('');

  cadChipsEl.querySelectorAll('.callout-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const id = chip.dataset.callout;
      renderCalloutInspector(id);
      if (chassis3d && typeof chassis3d.selectCallout === 'function') {
        chassis3d.selectCallout(id);
      }
      if (chassis2d && typeof chassis2d.selectCallout === 'function') {
        chassis2d.selectCallout(id);
      }
    });
  });

  let badgeHtml = '';
  if (item.originTier) {
    const tierClass =
      item.originTier === 'mali-local'
        ? 'badge-mali'
        : item.originTier === 'west-africa-regional'
          ? 'badge-regional'
          : 'badge-import';
    badgeHtml = `<span class="badge ${tierClass}">${escapeHtml(item.originTier)}</span>`;
  } else if (item.vendor) {
    badgeHtml = `<span class="badge badge-ev">${escapeHtml(item.vendor)}</span>`;
  }

  cadInspectorEl.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
      <div>
        <h3 style="margin:0;font-family:var(--font-display);font-size:16px;">${escapeHtml(item.name)}</h3>
        <div style="font-size:12px;color:var(--text-secondary);">${escapeHtml(item.category)}</div>
      </div>
      ${badgeHtml}
    </div>
    <dl class="inspector-kv">
      <dt>Material</dt>
      <dd style="font-family:var(--font-sans);">${escapeHtml(item.material)}</dd>
      <dt>Dimensions</dt>
      <dd>${escapeHtml(item.dimensions)}</dd>
      <dt>Mass</dt>
      <dd>${escapeHtml(String(item.massKg))} kg (${Math.round(Number(item.massKg) * 2.20462)} lb)</dd>
      <dt>Fabrication</dt>
      <dd style="font-family:var(--font-sans);">${escapeHtml(item.fabLocation)}</dd>
    </dl>
    <p style="margin:0;font-size:12.5px;color:var(--text-primary);">${escapeHtml(item.description)}</p>
  `;
}

chassis3d = createChassis3DView(cad3dHost, (calloutId) => {
  if (calloutId) {
    renderCalloutInspector(calloutId);
    if (chassis2d && typeof chassis2d.selectCallout === 'function') {
      chassis2d.selectCallout(calloutId);
    }
  }
});

chassis2d = createChassisBlueprintView(cad2dHost, (calloutId) => {
  if (calloutId) {
    renderCalloutInspector(calloutId);
    if (chassis3d && typeof chassis3d.selectCallout === 'function') {
      chassis3d.selectCallout(calloutId);
    }
  }
});

app.querySelectorAll('#cad-mode .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    cadMode = btn.dataset.val;
    app.querySelectorAll('#cad-mode .seg-btn').forEach((b) => {
      b.classList.toggle('active', b === btn);
      b.classList.toggle('cyan', b === btn);
    });
    const is3d = cadMode === '3d';
    cad3dHost.style.display = is3d ? 'block' : 'none';
    cad2dHost.style.display = is3d ? 'none' : 'block';
    cadLayersGroup.style.display = is3d ? 'flex' : 'none';
    cadExplodedWrap.style.display = is3d ? 'flex' : 'none';
    cadResetCamBtn.style.display = is3d ? 'inline-flex' : 'none';
    cad2dSubviewGroup.style.display = is3d ? 'none' : 'flex';
    cadViewportTitle.textContent = is3d
      ? `Tractor + Coach #1 — 3D Mechanical Assembly (${activeProfile === 'us-mini' ? '1:2.5 US Garage' : '1:1 Mali'})`
      : `Tractor + Coach #1 — 2D Engineering Blueprints (${activeProfile === 'us-mini' ? '1:2.5 US Garage' : '1:1 Mali'})`;
    if (is3d && chassis3d && typeof chassis3d.resize === 'function') {
      requestAnimationFrame(() => chassis3d.resize());
    }
  });
});

app.querySelectorAll('#cad-2d-subview .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    app.querySelectorAll('#cad-2d-subview .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
    if (chassis2d && typeof chassis2d.setView === 'function') {
      chassis2d.setView(btn.dataset.val);
    }
  });
});

function applySteeringAngle(deg) {
  cadSteerVal.textContent = `${deg > 0 ? '+' : ''}${deg}°`;
  if (chassis3d && typeof chassis3d.setSteeringAngle === 'function') {
    chassis3d.setSteeringAngle(deg);
  }
  if (chassis2d && typeof chassis2d.setSteeringAngle === 'function') {
    chassis2d.setSteeringAngle(deg);
  }
}

cadSteerInput.addEventListener('input', () => {
  applySteeringAngle(Number(cadSteerInput.value));
});

app.querySelector('#cad-steer-center').addEventListener('click', () => {
  cadSteerInput.value = '0';
  applySteeringAngle(0);
});

app.querySelectorAll('#cad-powertrain .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const pt = btn.dataset.val;
    app.querySelectorAll('#cad-powertrain .seg-btn').forEach((b) => {
      b.classList.toggle('active', b === btn);
      b.classList.toggle('emerald', b === btn && pt === 'electric');
    });
    if (chassis3d && typeof chassis3d.setPowertrain === 'function') {
      chassis3d.setPowertrain(pt);
    }
  });
});

const layerVisibility = {
  frame: true,
  axles4ws: true,
  suspension: true,
  powertrain: true,
  bodyShell: true,
  solarRoof: true,
};

cadLayersGroup.querySelectorAll('input[data-layer]').forEach((cb) => {
  cb.addEventListener('change', () => {
    layerVisibility[cb.dataset.layer] = cb.checked;
    if (chassis3d && typeof chassis3d.setLayerVisibility === 'function') {
      chassis3d.setLayerVisibility({ ...layerVisibility });
    }
  });
});

app.querySelector('#cad-exploded').addEventListener('change', (e) => {
  if (chassis3d && typeof chassis3d.setExploded === 'function') {
    chassis3d.setExploded(e.target.checked);
  }
});

cadResetCamBtn.addEventListener('click', () => {
  if (chassis3d && typeof chassis3d.resetCamera === 'function') {
    chassis3d.resetCamera();
  }
});

// ---------------------------------------------------------------------------
// Tab 3 & Tab 4 Views
// ---------------------------------------------------------------------------
const feasibilityView = createFeasibilityView(
  app.querySelector('#feasibility-host'),
  activeProfile
);
const sourcingMapView = createSourcingMapView(
  app.querySelector('#sourcing-map-host'),
  activeProfile
);

// ---------------------------------------------------------------------------
// Global Build Profile Switcher Synchronization
// ---------------------------------------------------------------------------
function applyGlobalProfile(nextProfile, resetControls = true) {
  activeProfile = nextProfile === 'mali-full' ? 'mali-full' : 'us-mini';
  const isUs = activeProfile === 'us-mini';

  // Header & switcher buttons
  app.querySelectorAll('#global-profile-switcher .profile-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.profile === activeProfile);
  });

  if (isUs) {
    brandSubtitleEl.innerHTML = `
      <span class="badge badge-ev" style="padding:1px 6px;font-size:10px;">1:2.5 US GARAGE</span>
      <span>2&quot;x2&quot; A36 Steel &middot; 48V BLDC / Predator 420cc &middot; Driveway S-Curve &amp; Off-the-Shelf US Vendors</span>
    `;
    tabBtnMap.innerHTML = `<span class="tab-badge">04</span> US Suppliers &amp; Build Guide`;
  } else {
    brandSubtitleEl.innerHTML = `
      <span class="mali-flag-bar" aria-hidden="true"><span></span><span></span><span></span></span>
      <span>Bamako 4WS Shuttle &middot; S355 Modular Chassis &middot; S-Curve &amp; UEMOA Supply Chain</span>
    `;
    tabBtnMap.innerHTML = `<span class="tab-badge">04</span> Mali &amp; Regional Map`;
  }

  // Tab 1: Track Simulation
  simState.scaleProfile = activeProfile;
  populateTrackDropdown(activeProfile);

  if (resetControls) {
    if (isUs) {
      simCoachesInput.min = '1';
      simCoachesInput.max = '3';
      simState.coachCount = 2;
      simCoachesInput.value = '2';

      simSpeedInput.min = '3';
      simSpeedInput.max = '16';
      simState.targetSpeedKmh = 10;
      simSpeedInput.value = '10';

      if (simState.powertrain === 'diesel') {
        simState.powertrain = 'gas';
      }
    } else {
      simCoachesInput.min = '1';
      simCoachesInput.max = '4';
      simState.coachCount = 3;
      simCoachesInput.value = '3';

      simSpeedInput.min = '5';
      simSpeedInput.max = '30';
      simState.targetSpeedKmh = 18;
      simSpeedInput.value = '18';

      if (simState.powertrain === 'gas') {
        simState.powertrain = 'diesel';
      }
    }
  }

  simCoachesVal.textContent = `${simState.coachCount} coach${simState.coachCount > 1 ? 'es' : ''}`;
  simSpeedVal.textContent = `${simState.targetSpeedKmh} km/h`;

  simPtElecBtn.textContent = isUs ? '48V LFP Electric' : 'Electric LFP';
  simPtCombBtn.textContent = isUs ? 'Predator 420cc Gas' : 'Diesel';
  simPtCombBtn.dataset.val = isUs ? 'gas' : 'diesel';

  app.querySelectorAll('#sim-powertrain .seg-btn').forEach((b) => {
    const active = b.dataset.val === simState.powertrain;
    b.classList.toggle('active', active);
    b.classList.toggle('emerald', active && simState.powertrain === 'electric');
  });

  simView.setConfig({
    scaleProfile: activeProfile,
    trackId: simState.trackId,
    coachCount: simState.coachCount,
    targetSpeedKmh: simState.targetSpeedKmh,
    powertrain: simState.powertrain,
    surfaceOverride: simState.surface,
  });
  refreshComparisonBanner();

  // Tab 2: Chassis 3D & 2D Blueprints
  cadFrameLayerLabel.textContent = isUs ? '2"x2" A36 Ladder Frame' : 'S355 Ladder Frame';
  cadPtElecBtn.textContent = isUs ? '48V LFP' : 'Electric LFP';
  cadPtCombBtn.textContent = isUs ? 'Predator 420cc Gas' : 'Diesel Donor';
  cadPtCombBtn.dataset.val = isUs ? 'gas' : 'diesel';

  // Keep CAD powertrain button state aligned
  const activeCadPtBtn = app.querySelector('#cad-powertrain .seg-btn.active');
  const nextCadPt = activeCadPtBtn?.dataset?.val || 'electric';
  app.querySelectorAll('#cad-powertrain .seg-btn').forEach((b) => {
    const active = b.dataset.val === nextCadPt;
    b.classList.toggle('active', active);
    b.classList.toggle('emerald', active && nextCadPt === 'electric');
  });

  if (chassis3d && typeof chassis3d.setScaleProfile === 'function') {
    chassis3d.setScaleProfile(activeProfile);
  }
  if (chassis3d && typeof chassis3d.setPowertrain === 'function') {
    chassis3d.setPowertrain(nextCadPt);
  }
  if (chassis2d && typeof chassis2d.setScaleProfile === 'function') {
    chassis2d.setScaleProfile(activeProfile);
  }

  cadViewportTitle.textContent =
    cadMode === '3d'
      ? `Tractor + Coach #1 — 3D Mechanical Assembly (${isUs ? '1:2.5 US Garage' : '1:1 Mali'})`
      : `Tractor + Coach #1 — 2D Engineering Blueprints (${isUs ? '1:2.5 US Garage' : '1:1 Mali'})`;

  renderCalloutInspector(selectedCalloutId);

  // Tab 3 & Tab 4
  if (feasibilityView && typeof feasibilityView.setProfile === 'function') {
    feasibilityView.setProfile(activeProfile);
  }
  if (sourcingMapView && typeof sourcingMapView.setProfile === 'function') {
    sourcingMapView.setProfile(activeProfile);
  }
}

app.querySelectorAll('#global-profile-switcher .profile-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.dataset.profile === activeProfile) return;
    applyGlobalProfile(btn.dataset.profile, true);
  });
});

// Initialize default US Small-Scale (1:2.5 Garage) profile across all 4 tabs
applyGlobalProfile('us-mini', true);

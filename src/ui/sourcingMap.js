import {
  MANUFACTURING_HUBS,
  BOM_ITEMS,
  EXCHANGE_RATE_XOF,
} from '../data/projectData.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatUsd(val) {
  return '$' + Math.round(val).toLocaleString('en-US');
}

function formatXof(usd) {
  return Math.round(usd * EXCHANGE_RATE_XOF).toLocaleString('en-US') + ' XOF';
}

function tierColor(tier) {
  if (tier === 'mali-local') return '#10b981';
  if (tier === 'west-africa-regional') return '#f59e0b';
  return '#3b82f6';
}

function tierBadge(tier) {
  if (tier === 'mali-local') {
    return '<span class="badge badge-mali">Make in Mali</span>';
  }
  if (tier === 'west-africa-regional') {
    return '<span class="badge badge-regional">Regional UEMOA / ECOWAS</span>';
  }
  return '<span class="badge badge-import">Global Import</span>';
}

const SVG_W = 860;
const SVG_H = 540;
const LON_MIN = -18.8;
const LON_MAX = 3.2;
const LAT_MIN = 4.0;
const LAT_MAX = 17.5;

function projectPoint(lat, lon) {
  // Handle hubs outside West Africa (e.g. China / Turkey / EU ports) by placing them at Atlantic / Maritime gateway nodes
  if (
    typeof lat !== 'number' ||
    typeof lon !== 'number' ||
    lon < LON_MIN ||
    lon > LON_MAX ||
    lat < LAT_MIN ||
    lat > LAT_MAX
  ) {
    return null;
  }
  const x = ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * (SVG_W - 90) + 45;
  const y = SVG_H - (((lat - LAT_MIN) / (LAT_MAX - LAT_MIN)) * (SVG_H - 80) + 40);
  return { x, y };
}

function polyPath(coords) {
  return (
    coords
      .map(([lat, lon], idx) => {
        const p = projectPoint(lat, lon);
        return `${idx === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      })
      .join(' ') + ' Z'
  );
}

// Simplified West Africa geographic outlines (lat, lon)
const COUNTRY_SHAPES = [
  {
    name: 'MALI',
    highlight: true,
    label: [14.1, -6.2],
    coords: [
      [16.8, -11.5],
      [17.3, -4.5],
      [17.0, 2.2],
      [15.0, 2.8],
      [14.2, 0.5],
      [13.3, -2.5],
      [10.8, -5.5],
      [10.2, -7.8],
      [11.8, -9.2],
      [13.2, -11.4],
      [14.7, -12.2],
    ],
  },
  {
    name: 'SENEGAL',
    highlight: false,
    label: [14.4, -14.8],
    coords: [
      [16.1, -16.5],
      [16.6, -14.8],
      [14.7, -12.2],
      [12.4, -12.3],
      [12.3, -16.7],
      [14.7, -17.5],
    ],
  },
  {
    name: 'BURKINA FASO',
    highlight: false,
    label: [12.2, -1.8],
    coords: [
      [15.0, 0.2],
      [14.2, 0.5],
      [12.0, 2.2],
      [11.0, 1.0],
      [11.0, -2.8],
      [9.6, -2.8],
      [10.0, -5.4],
      [11.6, -5.0],
      [13.3, -2.5],
    ],
  },
  {
    name: "CÔTE D'IVOIRE",
    highlight: false,
    label: [7.6, -5.6],
    coords: [
      [10.4, -7.6],
      [10.0, -5.4],
      [9.6, -2.8],
      [5.1, -3.1],
      [4.5, -7.5],
      [7.6, -8.4],
    ],
  },
  {
    name: 'GHANA',
    highlight: false,
    label: [7.9, -1.2],
    coords: [
      [11.0, -2.8],
      [11.0, 0.2],
      [6.1, 1.2],
      [5.5, -0.2],
      [4.8, -2.1],
      [5.1, -3.1],
      [9.6, -2.8],
    ],
  },
  {
    name: 'TOGO',
    highlight: false,
    label: [8.4, 0.9],
    coords: [
      [11.0, 0.2],
      [11.0, 1.0],
      [6.1, 1.7],
      [6.1, 1.2],
    ],
  },
  {
    name: 'GUINEA',
    highlight: false,
    label: [10.6, -11.4],
    coords: [
      [12.4, -14.2],
      [12.4, -12.3],
      [11.8, -9.2],
      [10.2, -8.0],
      [7.6, -8.4],
      [9.1, -13.3],
      [10.8, -14.6],
    ],
  },
];

export function createSourcingMapView(containerEl) {
  const hubsWithCoords = MANUFACTURING_HUBS.map((hub, idx) => {
    const projected = projectPoint(hub.lat, hub.lon);
    if (projected) {
      return { ...hub, px: projected.x, py: projected.y, isOffshore: false };
    }
    // Offshore global import markers arranged along Atlantic shipping corridor
    const offshoreSlots = [
      { x: 92, y: 472 },
      { x: 185, y: 495 },
      { x: 64, y: 390 },
    ];
    const slot = offshoreSlots[idx % offshoreSlots.length];
    return { ...hub, px: slot.x, py: slot.y, isOffshore: true };
  });

  const bamakoHub =
    hubsWithCoords.find((h) => (h.city || h.name).toLowerCase().includes('bamako')) ||
    hubsWithCoords[0];

  let selectedHubId = bamakoHub?.id ?? hubsWithCoords[0]?.id;

  // Compute Make vs Regional Buy vs Import breakdown for 1+3 Electric trainset
  const tierTotals = {
    'mali-local': 0,
    'west-africa-regional': 0,
    'global-import': 0,
  };
  for (const item of BOM_ITEMS) {
    if (item.powertrainFilter === 'diesel') continue;
    const qty = (item.qtyTractor ?? 0) + (item.qtyPerCoach ?? 0) * 3;
    const cost = qty * item.unitCostUsd;
    if (tierTotals[item.originTier] !== undefined) {
      tierTotals[item.originTier] += cost;
    }
  }
  const grandTotal =
    tierTotals['mali-local'] +
    tierTotals['west-africa-regional'] +
    tierTotals['global-import'];

  const pct = (tier) => (grandTotal > 0 ? (tierTotals[tier] / grandTotal) * 100 : 0);

  containerEl.innerHTML = `
    <div class="control-stack">
      <div class="panel">
        <div class="panel-header">
          <h2 class="panel-title">Make in Mali vs Regional Buy vs Global Import (1+3 Electric BOM)</h2>
          <span style="font-family:var(--font-mono);font-size:12px;color:var(--text-secondary);">
            Ex-Works BOM Base: ${formatUsd(grandTotal)} (${formatXof(grandTotal)})
          </span>
        </div>
        <div class="panel-body">
          <div class="bar-track" style="height:14px;margin-bottom:12px;">
            <div class="bar-seg-mali" style="width:${pct('mali-local').toFixed(1)}%;" title="Mali Local"></div>
            <div class="bar-seg-regional" style="width:${pct('west-africa-regional').toFixed(1)}%;" title="West Africa Regional"></div>
            <div class="bar-seg-import" style="width:${pct('global-import').toFixed(1)}%;" title="Global Import"></div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;">
            <div class="telem-card status-ok">
              <div class="telem-label">Make in Mali (Sotuba / Ségou / Sikasso)</div>
              <div class="telem-value" style="color:#34d399;">${pct('mali-local').toFixed(1)}% &middot; ${formatUsd(tierTotals['mali-local'])}</div>
              <div class="telem-sub">${formatXof(tierTotals['mali-local'])} — Welding, body shell, assembly</div>
            </div>
            <div class="telem-card status-warn">
              <div class="telem-label">Regional Buy (UEMOA / ECOWAS)</div>
              <div class="telem-value" style="color:#fbbf24;">${pct('west-africa-regional').toFixed(1)}% &middot; ${formatUsd(tierTotals['west-africa-regional'])}</div>
              <div class="telem-sub">${formatXof(tierTotals['west-africa-regional'])} — Senegal, Côte d'Ivoire, Ghana, Burkina</div>
            </div>
            <div class="telem-card">
              <div class="telem-label">Global Import (via Dakar / Abidjan)</div>
              <div class="telem-value" style="color:#60a5fa;">${pct('global-import').toFixed(1)}% &middot; ${formatUsd(tierTotals['global-import'])}</div>
              <div class="telem-sub">${formatXof(tierTotals['global-import'])} — LFP cells, PMSM motor, 4WS axles</div>
            </div>
          </div>
        </div>
      </div>

      <div class="map-grid">
        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">Mali &amp; West Africa Supply-Chain Corridors</h2>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <span class="badge badge-mali">Mali Local</span>
              <span class="badge badge-regional">Regional Corridor</span>
              <span class="badge badge-import">Maritime / Global</span>
            </div>
          </div>
          <div class="panel-body">
            <div class="map-svg-wrap">
              <svg class="map-svg" viewBox="0 0 ${SVG_W} ${SVG_H}" role="img" aria-label="Mali and West Africa Manufacturing Corridor Map">
                <defs>
                  <pattern id="map-grid-pat" width="32" height="32" patternUnits="userSpaceOnUse">
                    <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(148,163,184,0.06)" stroke-width="1"/>
                  </pattern>
                </defs>
                <rect width="${SVG_W}" height="${SVG_H}" fill="url(#map-grid-pat)" />

                <!-- Atlantic Ocean label -->
                <text x="62" y="425" fill="rgba(96,165,250,0.28)" font-family="Space Grotesk, sans-serif" font-size="14" font-weight="700" letter-spacing="3">ATLANTIC / PORT</text>
                <text x="62" y="443" fill="rgba(96,165,250,0.22)" font-family="IBM Plex Mono, monospace" font-size="10">GATEWAYS</text>

                <!-- Country outlines -->
                ${COUNTRY_SHAPES.map((c) => {
                  const lp = projectPoint(c.label[0], c.label[1]);
                  return `
                    <path
                      d="${polyPath(c.coords)}"
                      fill="${c.highlight ? 'rgba(16,185,129,0.10)' : 'rgba(30,41,59,0.55)'}"
                      stroke="${c.highlight ? 'rgba(16,185,129,0.55)' : 'rgba(148,163,184,0.28)'}"
                      stroke-width="${c.highlight ? '1.8' : '1.1'}"
                    />
                    <text
                      x="${lp.x.toFixed(1)}"
                      y="${lp.y.toFixed(1)}"
                      fill="${c.highlight ? 'rgba(52,211,153,0.65)' : 'rgba(148,163,184,0.4)'}"
                      font-family="Space Grotesk, sans-serif"
                      font-size="${c.highlight ? '13' : '10'}"
                      font-weight="700"
                      letter-spacing="1.8"
                      text-anchor="middle"
                    >${escapeHtml(c.name)}</text>
                  `;
                }).join('')}

                <!-- Animated Corridor Lines into Bamako -->
                ${hubsWithCoords
                  .filter((h) => bamakoHub && h.id !== bamakoHub.id)
                  .map((h) => {
                    const mx = (h.px + bamakoHub.px) / 2;
                    const my = (h.py + bamakoHub.py) / 2 - 22;
                    const color = tierColor(h.tier);
                    return `
                      <path
                        d="M ${h.px.toFixed(1)},${h.py.toFixed(1)} Q ${mx.toFixed(1)},${my.toFixed(1)} ${bamakoHub.px.toFixed(1)},${bamakoHub.py.toFixed(1)}"
                        class="corridor-line"
                        stroke="${color}"
                        stroke-opacity="0.72"
                        stroke-width="2.2"
                      />
                    `;
                  })
                  .join('')}

                <!-- Hub Nodes -->
                ${hubsWithCoords
                  .map((h) => {
                    const color = tierColor(h.tier);
                    const isBamako = bamakoHub && h.id === bamakoHub.id;
                    return `
                      <g class="hub-node" data-hub-id="${escapeHtml(h.id)}" transform="translate(${h.px.toFixed(1)}, ${h.py.toFixed(1)})">
                        <circle
                          class="outer-ring"
                          r="${isBamako ? 14 : 10}"
                          fill="${color}"
                          fill-opacity="0.2"
                          stroke="${color}"
                          stroke-width="2"
                        />
                        <circle r="${isBamako ? 6 : 4.5}" fill="${color}" />
                        <text
                          y="-14"
                          text-anchor="middle"
                          fill="#f1f5f9"
                          font-family="Inter, sans-serif"
                          font-size="11"
                          font-weight="700"
                          paint-order="stroke"
                          stroke="#09101a"
                          stroke-width="3"
                        >${escapeHtml(h.city || h.name)}</text>
                      </g>
                    `;
                  })
                  .join('')}
              </svg>
            </div>

            <div class="hub-cards-list" id="map-hub-cards"></div>
          </div>
        </div>

        <div class="panel" id="map-hub-inspector">
          <div class="panel-header">
            <h2 class="panel-title">Hub &amp; Corridor Inspector</h2>
          </div>
          <div class="panel-body" id="map-inspector-body"></div>
        </div>
      </div>
    </div>
  `;

  const cardsEl = containerEl.querySelector('#map-hub-cards');
  const inspectorEl = containerEl.querySelector('#map-inspector-body');

  function findRelatedBom(hub) {
    const terms = [hub.city, hub.country, hub.name]
      .filter(Boolean)
      .map((t) => t.toLowerCase().split(/[\s/(,]+/)[0])
      .filter((t) => t.length >= 4);
    return BOM_ITEMS.filter((item) => {
      const loc = `${item.sourceLocation ?? ''} ${item.supplierExample ?? ''}`.toLowerCase();
      return terms.some((term) => loc.includes(term));
    });
  }

  function renderInspector() {
    const hub = hubsWithCoords.find((h) => h.id === selectedHubId) || hubsWithCoords[0];
    if (!hub) return;

    cardsEl.innerHTML = hubsWithCoords
      .map(
        (h) => `
        <button type="button" class="hub-mini-card ${h.id === hub.id ? 'active' : ''}" data-hub-id="${escapeHtml(h.id)}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
            <strong style="font-size:12.5px;">${escapeHtml(h.city || h.name)}</strong>
            <span style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted);">${escapeHtml(h.country)}</span>
          </div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-bottom:5px;">${escapeHtml(h.role)}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            ${tierBadge(h.tier)}
            <span style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted);">${h.corridorToBamakoKm ?? 0} km</span>
          </div>
        </button>
      `
      )
      .join('');

    cardsEl.querySelectorAll('.hub-mini-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedHubId = btn.dataset.hubId;
        renderInspector();
      });
    });

    containerEl.querySelectorAll('.hub-node').forEach((node) => {
      const ring = node.querySelector('.outer-ring');
      const isActive = node.dataset.hubId === hub.id;
      if (ring) {
        ring.setAttribute('stroke-width', isActive ? '3.5' : '2');
        ring.setAttribute('fill-opacity', isActive ? '0.38' : '0.18');
      }
    });

    const parts = Array.isArray(hub.partsSupplied) ? hub.partsSupplied : [];
    const matchedBom = findRelatedBom(hub);

    inspectorEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
        <div>
          <h3 style="margin:0;font-family:var(--font-display);font-size:17px;">${escapeHtml(hub.name)}</h3>
          <div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px;">
            ${escapeHtml(hub.city)}, ${escapeHtml(hub.country)} &mdash; ${escapeHtml(hub.role)}
          </div>
        </div>
        ${tierBadge(hub.tier)}
      </div>

      <dl class="inspector-kv">
        <dt>To Bamako</dt>
        <dd>${hub.corridorToBamakoKm ?? 0} km</dd>
        <dt>Transit Time</dt>
        <dd>${hub.transitDays ?? 0} day(s)</dd>
        <dt>Customs / Tariff</dt>
        <dd style="font-family:var(--font-sans);">${escapeHtml(hub.tariffNote || 'N/A')}</dd>
      </dl>

      <p style="font-size:13px;color:var(--text-primary);margin:0 0 12px;">${escapeHtml(hub.description)}</p>

      <div style="margin-bottom:14px;">
        <div class="control-label" style="margin-bottom:6px;">Parts Fabricated / Sourced at This Hub</div>
        <ul class="pillar-list" style="color:var(--text-primary);">
          ${parts.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}
        </ul>
      </div>

      <div>
        <div class="control-label" style="margin-bottom:6px;">Mapped BOM Line Items (${matchedBom.length})</div>
        ${
          matchedBom.length
            ? `<div style="display:flex;flex-direction:column;gap:6px;">
                ${matchedBom
                  .slice(0, 6)
                  .map(
                    (b) => `
                  <div style="background:var(--bg-input);border:1px solid var(--border-subtle);border-radius:6px;padding:7px 10px;display:flex;justify-content:space-between;gap:8px;">
                    <div>
                      <div style="font-size:12px;font-weight:600;">${escapeHtml(b.partName)}</div>
                      <div style="font-size:11px;color:var(--text-muted);">${escapeHtml(b.subsystem)}</div>
                    </div>
                    <div style="font-family:var(--font-mono);font-size:12px;color:var(--accent-amber);white-space:nowrap;">
                      ${formatUsd(b.unitCostUsd)}/u
                    </div>
                  </div>
                `
                  )
                  .join('')}
              </div>`
            : '<div style="font-size:12px;color:var(--text-muted);">Supports multi-subsystem corridor logistics into Bamako Sotuba assembly.</div>'
        }
      </div>
    `;
  }

  containerEl.querySelectorAll('.hub-node').forEach((node) => {
    node.addEventListener('click', () => {
      selectedHubId = node.dataset.hubId;
      renderInspector();
    });
  });

  renderInspector();

  return {
    destroy() {
      containerEl.innerHTML = '';
    },
  };
}

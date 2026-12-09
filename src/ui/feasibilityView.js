import {
  EXCHANGE_RATE_XOF,
  TRAIN_SPECS,
  BOM_ITEMS,
  FEASIBILITY_PILLARS,
  FINANCIAL_DEFAULTS,
} from '../data/projectData.js';
import {
  US_MINI_SPECS,
  US_BOM_ITEMS,
  US_STEEL_CUT_LIST,
  US_FEASIBILITY_PILLARS,
  US_FINANCIAL_DEFAULTS,
} from '../data/usSmallScaleData.js';

function formatUsd(val) {
  return '$' + Math.round(val).toLocaleString('en-US');
}

function formatXof(usd) {
  return Math.round(usd * EXCHANGE_RATE_XOF).toLocaleString('en-US') + ' XOF';
}

function formatRawXof(xof) {
  return Math.round(xof).toLocaleString('en-US') + ' XOF';
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function tierBadge(tier) {
  if (tier === 'mali-local') {
    return '<span class="badge badge-mali">Mali Local</span>';
  }
  if (tier === 'west-africa-regional') {
    return '<span class="badge badge-regional">West Africa Regional</span>';
  }
  return '<span class="badge badge-import">Global Import</span>';
}

function vendorCategoryBadge(cat) {
  if (cat === 'online-metal') {
    return '<span class="badge badge-metal">Online Metal</span>';
  }
  if (cat === 'kart-trailer') {
    return '<span class="badge badge-kart">Kart &amp; Trailer</span>';
  }
  if (cat === 'ev-power') {
    return '<span class="badge badge-ev">EV &amp; Solar</span>';
  }
  return '<span class="badge badge-hardware">Hardware / Local</span>';
}

function renderPillarCards(pillars) {
  return pillars
    .map((p) => {
      const risks = p.keyRisks ?? p.risks ?? [];
      const mitigations = p.mitigations ?? [];
      return `
        <div class="pillar-card">
          <div class="pillar-top">
            <h3 class="pillar-title">${escapeHtml(p.title)}</h3>
            <span class="pillar-score">${escapeHtml(String(p.score))}/100</span>
          </div>
          <div style="font-size:11.5px;font-weight:600;color:var(--accent-cyan);text-transform:uppercase;letter-spacing:0.04em;">
            ${escapeHtml(p.status ?? 'Feasible')}
          </div>
          <p style="margin:0;font-size:12.5px;color:var(--text-primary);">${escapeHtml(p.summary)}</p>
          ${
            risks.length
              ? `<div>
                  <div style="font-size:11px;font-weight:700;color:var(--accent-amber);margin-bottom:3px;">KEY RISKS</div>
                  <ul class="pillar-list">${risks.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}</ul>
                </div>`
              : ''
          }
          ${
            mitigations.length
              ? `<div>
                  <div style="font-size:11px;font-weight:700;color:var(--accent-emerald);margin-bottom:3px;">MITIGATIONS</div>
                  <ul class="pillar-list">${mitigations.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}</ul>
                </div>`
              : ''
          }
        </div>
      `;
    })
    .join('');
}

export function createFeasibilityView(containerEl, initialProfile = 'us-mini') {
  let activeProfile = initialProfile === 'mali-full' ? 'mali-full' : 'us-mini';

  const maliState = {
    coaches: 3,
    powertrain: 'electric',
    batchSize: 1,
    ticketPriceXof: FINANCIAL_DEFAULTS?.ticketPriceXof ?? 400,
    dailyTrips: FINANCIAL_DEFAULTS?.tripsPerDay ?? 12,
    tierFilter: 'all',
    subsystemFilter: 'all',
    searchQuery: '',
  };

  const usState = {
    coaches: US_FINANCIAL_DEFAULTS?.coachesDefault ?? 2,
    powertrain: 'electric', // 'electric' | 'gas'
    fabMode: 'diy', // 'diy' | 'shop'
    rentalRateUsd: US_FINANCIAL_DEFAULTS?.eventRentalRatePerHrUsd ?? 175,
    eventsPerMonth: US_FINANCIAL_DEFAULTS?.eventsPerMonth ?? 6,
    vendorFilter: 'all',
    subsystemFilter: 'all',
    searchQuery: '',
  };

  // =========================================================================
  // MALI FULL-SIZE (1:1) RENDERER
  // =========================================================================
  function mountMaliView() {
    const subsystems = ['all', ...new Set(BOM_ITEMS.map((item) => item.subsystem))];

    containerEl.innerHTML = `
      <div class="control-stack">
        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">Mali 1:1 Trainset &amp; Financial Configurator</h2>
            <span class="badge badge-regional">1 USD = ${EXCHANGE_RATE_XOF} XOF (UEMOA)</span>
          </div>
          <div class="panel-body">
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 14px;">
              <div class="control-group">
                <label class="control-label">
                  Passenger Coaches
                  <span class="control-value" id="feas-coaches-val">3 coaches</span>
                </label>
                <input id="feas-coaches" type="range" min="1" max="4" step="1" value="${maliState.coaches}" />
              </div>

              <div class="control-group">
                <span class="control-label">Powertrain Architecture</span>
                <div class="segmented" id="feas-powertrain">
                  <button type="button" class="seg-btn ${maliState.powertrain === 'electric' ? 'active emerald' : ''}" data-val="electric">Electric LFP</button>
                  <button type="button" class="seg-btn ${maliState.powertrain === 'diesel' ? 'active' : ''}" data-val="diesel">Diesel Donor</button>
                </div>
              </div>

              <div class="control-group">
                <span class="control-label">Production Batch</span>
                <div class="segmented" id="feas-batch">
                  <button type="button" class="seg-btn ${maliState.batchSize === 1 ? 'active' : ''}" data-val="1">1 Unit (Prototype)</button>
                  <button type="button" class="seg-btn ${maliState.batchSize === 5 ? 'active' : ''}" data-val="5">5 Units (Pilot)</button>
                </div>
              </div>

              <div class="control-group">
                <label class="control-label">
                  Ticket Fare (XOF / ride)
                  <span class="control-value" id="feas-fare-val">${maliState.ticketPriceXof} XOF</span>
                </label>
                <input id="feas-fare" type="range" min="150" max="1000" step="50" value="${maliState.ticketPriceXof}" />
              </div>

              <div class="control-group">
                <label class="control-label">
                  Daily Round Trips
                  <span class="control-value" id="feas-trips-val">${maliState.dailyTrips} trips/day</span>
                </label>
                <input id="feas-trips" type="range" min="4" max="20" step="1" value="${maliState.dailyTrips}" />
              </div>
            </div>
          </div>
        </div>

        <div class="kpi-strip" id="feas-kpis"></div>

        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">5-Pillar Engineering &amp; Operational Feasibility Scorecards</h2>
            <span style="font-size:12px;color:var(--text-secondary);">Bamako ACI 2000 – Parc National – Badalabougou Corridor</span>
          </div>
          <div class="panel-body">
            <div class="pillars-grid" id="feas-pillars"></div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">Itemized Bill of Materials (BOM)</h2>
            <span id="feas-bom-summary" style="font-family:var(--font-mono);font-size:12px;color:var(--accent-amber);"></span>
          </div>
          <div class="panel-body">
            <div class="table-toolbar">
              <div class="filter-pills" id="feas-tier-pills">
                <button type="button" class="filter-pill ${maliState.tierFilter === 'all' ? 'active' : ''}" data-tier="all">All Tiers</button>
                <button type="button" class="filter-pill ${maliState.tierFilter === 'mali-local' ? 'active' : ''}" data-tier="mali-local">Mali Local</button>
                <button type="button" class="filter-pill ${maliState.tierFilter === 'west-africa-regional' ? 'active' : ''}" data-tier="west-africa-regional">West Africa Regional</button>
                <button type="button" class="filter-pill ${maliState.tierFilter === 'global-import' ? 'active' : ''}" data-tier="global-import">Global Import</button>
              </div>
              <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
                <select id="feas-subsystem" class="select-input" style="width:auto; min-width:170px;">
                  ${subsystems
                    .map(
                      (s) =>
                        `<option value="${escapeHtml(s)}" ${maliState.subsystemFilter === s ? 'selected' : ''}>${
                          s === 'all' ? 'All Subsystems' : escapeHtml(s)
                        }</option>`
                    )
                    .join('')}
                </select>
                <input
                  id="feas-search"
                  type="search"
                  class="text-input"
                  style="width:220px;"
                  value="${escapeHtml(maliState.searchQuery)}"
                  placeholder="Search part, spec, hub..."
                />
              </div>
            </div>

            <div class="table-scroll">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Subsystem</th>
                    <th>Part &amp; Specification</th>
                    <th>Origin Tier</th>
                    <th>Source Hub / Supplier</th>
                    <th class="num">Qty</th>
                    <th class="num">Unit (USD)</th>
                    <th class="num">Subtotal (USD)</th>
                    <th class="num">Subtotal (XOF)</th>
                    <th class="num">Lead</th>
                  </tr>
                </thead>
                <tbody id="feas-bom-tbody"></tbody>
                <tfoot id="feas-bom-tfoot"></tfoot>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;

    const coachesInput = containerEl.querySelector('#feas-coaches');
    const coachesVal = containerEl.querySelector('#feas-coaches-val');
    const fareInput = containerEl.querySelector('#feas-fare');
    const fareVal = containerEl.querySelector('#feas-fare-val');
    const tripsInput = containerEl.querySelector('#feas-trips');
    const tripsVal = containerEl.querySelector('#feas-trips-val');
    const subsystemSelect = containerEl.querySelector('#feas-subsystem');
    const searchInput = containerEl.querySelector('#feas-search');

    const kpisEl = containerEl.querySelector('#feas-kpis');
    const pillarsEl = containerEl.querySelector('#feas-pillars');
    const tbodyEl = containerEl.querySelector('#feas-bom-tbody');
    const tfootEl = containerEl.querySelector('#feas-bom-tfoot');
    const bomSummaryEl = containerEl.querySelector('#feas-bom-summary');

    pillarsEl.innerHTML = renderPillarCards(FEASIBILITY_PILLARS);

    function computeMaliEconomics() {
      const activeItems = BOM_ITEMS.filter(
        (item) => item.powertrainFilter === 'all' || item.powertrainFilter === maliState.powertrain
      );

      const batchDiscount = maliState.batchSize === 5 ? 0.88 : 1.0;
      const importDutyRate = (FINANCIAL_DEFAULTS?.shippingCustomsPctImport ?? 25) / 100;
      const regionalFreightRate = (FINANCIAL_DEFAULTS?.shippingRegionalPct ?? 10) / 100;
      const assemblyRate = (FINANCIAL_DEFAULTS?.localAssemblyOverheadPct ?? 8) / 100;

      let rawBomUsd = 0;
      let maliBaseUsd = 0;
      let regionalBaseUsd = 0;
      let landedCapexUsd = 0;

      const rows = activeItems.map((item) => {
        const qty = (item.qtyTractor ?? 0) + (item.qtyPerCoach ?? 0) * maliState.coaches;
        const baseSubtotal = qty * item.unitCostUsd * batchDiscount;
        let landedMultiplier = 1;
        if (item.originTier === 'global-import') {
          landedMultiplier = 1 + importDutyRate;
        } else if (item.originTier === 'west-africa-regional') {
          landedMultiplier = 1 + regionalFreightRate;
          regionalBaseUsd += baseSubtotal;
        } else {
          maliBaseUsd += baseSubtotal;
        }
        rawBomUsd += baseSubtotal;
        landedCapexUsd += baseSubtotal * landedMultiplier;
        return {
          ...item,
          qty,
          effectiveUnitUsd: item.unitCostUsd * batchDiscount,
          subtotalUsd: baseSubtotal,
        };
      });

      const localAssemblyUsd = rawBomUsd * assemblyRate;
      const totalCapexUsd = landedCapexUsd + localAssemblyUsd;

      const seatsPerCoach = TRAIN_SPECS?.coach?.seatsPerCoach ?? 18;
      const totalSeats = maliState.coaches * seatsPerCoach;
      const costPerSeatUsd = totalSeats > 0 ? totalCapexUsd / totalSeats : 0;

      const totalBaseAndAssembly = rawBomUsd + localAssemblyUsd;
      const maliLocalContentPct =
        totalBaseAndAssembly > 0
          ? ((maliBaseUsd + localAssemblyUsd) / totalBaseAndAssembly) * 100
          : 0;
      const regionalContentPct =
        totalBaseAndAssembly > 0 ? (regionalBaseUsd / totalBaseAndAssembly) * 100 : 0;

      const routeKmPerTrip = 7.5;
      const operatingDaysYear = FINANCIAL_DEFAULTS?.operatingDaysPerYear ?? 300;
      const occupancy = (FINANCIAL_DEFAULTS?.avgOccupancyPct ?? 65) / 100;
      const annualKm = maliState.dailyTrips * routeKmPerTrip * operatingDaysYear;

      const ptSpec = TRAIN_SPECS?.powertrainOptions?.[maliState.powertrain];
      const energyOpexPerKmUsd =
        ptSpec?.opexPerKmUsd ?? (maliState.powertrain === 'electric' ? 0.14 : 0.38);
      const annualEnergyUsd = annualKm * energyOpexPerKmUsd;

      const staffMonthlyXof = FINANCIAL_DEFAULTS?.driverStaffMonthlyXof ?? 380000;
      const annualStaffUsd = (staffMonthlyXof * 12) / EXCHANGE_RATE_XOF;
      const maintenancePct = (FINANCIAL_DEFAULTS?.maintenanceAnnualPct ?? 5) / 100;
      const annualMaintUsd = totalCapexUsd * maintenancePct;
      const monthlyOpexUsd = (annualEnergyUsd + annualStaffUsd + annualMaintUsd) / 12;

      const passengersPerTrip = totalSeats * occupancy;
      const annualRevenueXof =
        passengersPerTrip * maliState.ticketPriceXof * maliState.dailyTrips * operatingDaysYear;
      const annualRevenueUsd = annualRevenueXof / EXCHANGE_RATE_XOF;

      const annualNetCashflowUsd = annualRevenueUsd - monthlyOpexUsd * 12;
      const paybackMonths =
        annualNetCashflowUsd > 0 ? (totalCapexUsd / annualNetCashflowUsd) * 12 : Infinity;

      return {
        rows,
        rawBomUsd,
        totalCapexUsd,
        totalSeats,
        costPerSeatUsd,
        maliLocalContentPct,
        regionalContentPct,
        monthlyOpexUsd,
        annualRevenueUsd,
        annualNetCashflowUsd,
        paybackMonths,
      };
    }

    function renderMali() {
      const econ = computeMaliEconomics();
      coachesVal.textContent = `${maliState.coaches} coach${maliState.coaches > 1 ? 'es' : ''} (${econ.totalSeats} seats)`;
      fareVal.textContent = formatRawXof(maliState.ticketPriceXof);
      tripsVal.textContent = `${maliState.dailyTrips} trips/day`;

      const paybackText = Number.isFinite(econ.paybackMonths)
        ? `${econ.paybackMonths.toFixed(1)} mo`
        : 'N/A';

      kpisEl.innerHTML = `
        <div class="kpi-card">
          <div class="kpi-label">Total Landed CapEx (1+${maliState.coaches})</div>
          <div class="kpi-main">${formatUsd(econ.totalCapexUsd)}</div>
          <div class="kpi-sub">${formatXof(econ.totalCapexUsd)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">CapEx per Seat (${econ.totalSeats} seats)</div>
          <div class="kpi-main">${formatUsd(econ.costPerSeatUsd)}</div>
          <div class="kpi-sub">${formatXof(econ.costPerSeatUsd)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Local Mali / Regional Content</div>
          <div class="kpi-main" style="color:var(--accent-emerald);">${econ.maliLocalContentPct.toFixed(1)}% Mali</div>
          <div class="kpi-sub">+${econ.regionalContentPct.toFixed(1)}% UEMOA/ECOWAS</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Monthly OpEx</div>
          <div class="kpi-main">${formatUsd(econ.monthlyOpexUsd)}</div>
          <div class="kpi-sub">${formatXof(econ.monthlyOpexUsd)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Annual Revenue (${FINANCIAL_DEFAULTS?.avgOccupancyPct ?? 65}% occ.)</div>
          <div class="kpi-main" style="color:var(--accent-cyan);">${formatUsd(econ.annualRevenueUsd)}</div>
          <div class="kpi-sub">${formatXof(econ.annualRevenueUsd)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Estimated Payback</div>
          <div class="kpi-main" style="color:${
            econ.paybackMonths <= 30 ? 'var(--accent-emerald)' : 'var(--accent-amber)'
          };">${paybackText}</div>
          <div class="kpi-sub">Net ${formatUsd(econ.annualNetCashflowUsd)}/yr</div>
        </div>
      `;

      const q = maliState.searchQuery.trim().toLowerCase();
      const filtered = econ.rows.filter((row) => {
        if (row.qty <= 0) return false;
        if (maliState.tierFilter !== 'all' && row.originTier !== maliState.tierFilter) return false;
        if (maliState.subsystemFilter !== 'all' && row.subsystem !== maliState.subsystemFilter) return false;
        if (q) {
          const hay = `${row.subsystem} ${row.partName} ${row.spec} ${row.sourceLocation} ${row.supplierExample} ${row.notes}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const filteredTotalUsd = filtered.reduce((acc, r) => acc + r.subtotalUsd, 0);
      bomSummaryEl.textContent =
        `BOM Ex-Works: ${formatUsd(econ.rawBomUsd)} | +Customs/Freight & Sotuba Assembly = ${formatUsd(econ.totalCapexUsd)}`;

      tbodyEl.innerHTML = filtered.length
        ? filtered
            .map(
              (row) => `
              <tr>
                <td><strong>${escapeHtml(row.subsystem)}</strong></td>
                <td>
                  <div style="font-weight:600;color:var(--text-primary);">${escapeHtml(row.partName)}</div>
                  <div style="font-size:11.5px;color:var(--text-secondary);">${escapeHtml(row.spec)}</div>
                </td>
                <td>${tierBadge(row.originTier)}</td>
                <td>
                  <div>${escapeHtml(row.sourceLocation)}</div>
                  <div style="font-size:11.5px;color:var(--text-muted);">${escapeHtml(row.supplierExample)}</div>
                </td>
                <td class="num">${row.qty}</td>
                <td class="num">${formatUsd(row.effectiveUnitUsd)}</td>
                <td class="num">${formatUsd(row.subtotalUsd)}</td>
                <td class="num">${formatXof(row.subtotalUsd)}</td>
                <td class="num">${row.leadTimeWeeks ?? '-'}w</td>
              </tr>
            `
            )
            .join('')
        : `<tr><td colspan="9" style="text-align:center;color:var(--text-muted);padding:24px;">No BOM items match the current filters.</td></tr>`;

      tfootEl.innerHTML = `
        <tr>
          <td colspan="6">Filtered BOM Subtotal (${filtered.length} line items, Ex-Works before customs/assembly)</td>
          <td class="num">${formatUsd(filteredTotalUsd)}</td>
          <td class="num">${formatXof(filteredTotalUsd)}</td>
          <td></td>
        </tr>
      `;
    }

    coachesInput.addEventListener('input', () => {
      maliState.coaches = Number(coachesInput.value);
      renderMali();
    });
    fareInput.addEventListener('input', () => {
      maliState.ticketPriceXof = Number(fareInput.value);
      renderMali();
    });
    tripsInput.addEventListener('input', () => {
      maliState.dailyTrips = Number(tripsInput.value);
      renderMali();
    });

    containerEl.querySelectorAll('#feas-powertrain .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        maliState.powertrain = btn.dataset.val;
        containerEl.querySelectorAll('#feas-powertrain .seg-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
          b.classList.toggle('emerald', b === btn && maliState.powertrain === 'electric');
        });
        renderMali();
      });
    });

    containerEl.querySelectorAll('#feas-batch .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        maliState.batchSize = Number(btn.dataset.val);
        containerEl.querySelectorAll('#feas-batch .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderMali();
      });
    });

    containerEl.querySelectorAll('#feas-tier-pills .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        maliState.tierFilter = btn.dataset.tier;
        containerEl.querySelectorAll('#feas-tier-pills .filter-pill').forEach((b) => b.classList.toggle('active', b === btn));
        renderMali();
      });
    });

    subsystemSelect.addEventListener('change', () => {
      maliState.subsystemFilter = subsystemSelect.value;
      renderMali();
    });
    searchInput.addEventListener('input', () => {
      maliState.searchQuery = searchInput.value;
      renderMali();
    });

    renderMali();
  }

  // =========================================================================
  // US SMALL-SCALE (1:2.5 GARAGE) RENDERER
  // =========================================================================
  function mountUsMiniView() {
    const subsystems = ['all', ...new Set(US_BOM_ITEMS.map((item) => item.subsystem))];

    containerEl.innerHTML = `
      <div class="control-stack">
        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">US 1:2.5 Garage Prototype — Build &amp; Rental Configurator</h2>
            <span class="badge badge-ev">USD-Native DIY / Event Prototype</span>
          </div>
          <div class="panel-body">
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(195px, 1fr)); gap: 14px;">
              <div class="control-group">
                <label class="control-label">
                  Passenger Coaches
                  <span class="control-value" id="us-coaches-val">2 coaches</span>
                </label>
                <input id="us-coaches" type="range" min="1" max="3" step="1" value="${usState.coaches}" />
              </div>

              <div class="control-group">
                <span class="control-label">Powertrain Option</span>
                <div class="segmented" id="us-powertrain">
                  <button type="button" class="seg-btn ${usState.powertrain === 'electric' ? 'active emerald' : ''}" data-val="electric">48V LFP Electric</button>
                  <button type="button" class="seg-btn ${usState.powertrain === 'gas' ? 'active' : ''}" data-val="gas">Predator 420cc Gas</button>
                </div>
              </div>

              <div class="control-group">
                <span class="control-label">Fabrication Method</span>
                <div class="segmented" id="us-fabmode">
                  <button type="button" class="seg-btn ${usState.fabMode === 'diy' ? 'active cyan' : ''}" data-val="diy">DIY Home Garage</button>
                  <button type="button" class="seg-btn ${usState.fabMode === 'shop' ? 'active' : ''}" data-val="shop">Local Welding Shop (+$2,400)</button>
                </div>
              </div>

              <div class="control-group">
                <label class="control-label">
                  Event Rental Rate ($/hr)
                  <span class="control-value" id="us-rate-val">$${usState.rentalRateUsd}/hr</span>
                </label>
                <input id="us-rate" type="range" min="100" max="350" step="25" value="${usState.rentalRateUsd}" />
              </div>

              <div class="control-group">
                <label class="control-label">
                  Events / Month (${US_FINANCIAL_DEFAULTS?.operatingMonthsPerYear ?? 9} mo/yr)
                  <span class="control-value" id="us-events-val">${usState.eventsPerMonth} events/mo</span>
                </label>
                <input id="us-events" type="range" min="1" max="15" step="1" value="${usState.eventsPerMonth}" />
              </div>
            </div>
          </div>
        </div>

        <div class="kpi-strip" id="us-kpis"></div>

        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">5-Pillar US Garage Build &amp; Scale-Up Feasibility</h2>
            <span style="font-size:12px;color:var(--text-secondary);">1:2.5 Physical Testbed &rarr; Mali 1:1 Validation + Event Rental Revenue</span>
          </div>
          <div class="panel-body">
            <div class="pillars-grid" id="us-pillars"></div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">Garage Steel Cut-List (A36 Tube &amp; 5/8" DOM Steering)</h2>
            <span id="us-cut-summary" style="font-family:var(--font-mono);font-size:12px;color:var(--accent-cyan);"></span>
          </div>
          <div class="panel-body">
            <div class="table-scroll">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Structural Member</th>
                    <th>Steel Profile</th>
                    <th class="num">Length (in / mm)</th>
                    <th class="num">Qty (1+${usState.coaches})</th>
                    <th class="num">Total Feet</th>
                    <th class="num">Total Weight (lb)</th>
                    <th>Garage Fabrication Notes</th>
                  </tr>
                </thead>
                <tbody id="us-cut-tbody"></tbody>
                <tfoot id="us-cut-tfoot"></tfoot>
              </table>
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">US Vendor Bill of Materials (BOM)</h2>
            <span id="us-bom-summary" style="font-family:var(--font-mono);font-size:12px;color:var(--accent-amber);"></span>
          </div>
          <div class="panel-body">
            <div class="table-toolbar">
              <div class="filter-pills" id="us-vendor-pills">
                <button type="button" class="filter-pill ${usState.vendorFilter === 'all' ? 'active' : ''}" data-cat="all">All Vendors</button>
                <button type="button" class="filter-pill ${usState.vendorFilter === 'online-metal' ? 'active' : ''}" data-cat="online-metal">Online Metal</button>
                <button type="button" class="filter-pill ${usState.vendorFilter === 'kart-trailer' ? 'active' : ''}" data-cat="kart-trailer">Kart &amp; Trailer</button>
                <button type="button" class="filter-pill ${usState.vendorFilter === 'ev-power' ? 'active' : ''}" data-cat="ev-power">EV &amp; Solar</button>
                <button type="button" class="filter-pill ${usState.vendorFilter === 'hardware-local' ? 'active' : ''}" data-cat="hardware-local">Hardware / Local</button>
              </div>
              <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
                <select id="us-subsystem" class="select-input" style="width:auto; min-width:170px;">
                  ${subsystems
                    .map(
                      (s) =>
                        `<option value="${escapeHtml(s)}" ${usState.subsystemFilter === s ? 'selected' : ''}>${
                          s === 'all' ? 'All Subsystems' : escapeHtml(s)
                        }</option>`
                    )
                    .join('')}
                </select>
                <input
                  id="us-search"
                  type="search"
                  class="text-input"
                  style="width:230px;"
                  value="${escapeHtml(usState.searchQuery)}"
                  placeholder="Search vendor, part, SKU..."
                />
              </div>
            </div>

            <div class="table-scroll">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Subsystem</th>
                    <th>Part &amp; Specification</th>
                    <th>Category</th>
                    <th>US Vendor &amp; SKU / Search</th>
                    <th class="num">Qty</th>
                    <th class="num">Unit (USD)</th>
                    <th class="num">Subtotal (USD)</th>
                    <th class="num">Lead</th>
                  </tr>
                </thead>
                <tbody id="us-bom-tbody"></tbody>
                <tfoot id="us-bom-tfoot"></tfoot>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;

    const coachesInput = containerEl.querySelector('#us-coaches');
    const coachesVal = containerEl.querySelector('#us-coaches-val');
    const rateInput = containerEl.querySelector('#us-rate');
    const rateVal = containerEl.querySelector('#us-rate-val');
    const eventsInput = containerEl.querySelector('#us-events');
    const eventsVal = containerEl.querySelector('#us-events-val');
    const subsystemSelect = containerEl.querySelector('#us-subsystem');
    const searchInput = containerEl.querySelector('#us-search');

    const kpisEl = containerEl.querySelector('#us-kpis');
    const pillarsEl = containerEl.querySelector('#us-pillars');
    const cutTbodyEl = containerEl.querySelector('#us-cut-tbody');
    const cutTfootEl = containerEl.querySelector('#us-cut-tfoot');
    const cutSummaryEl = containerEl.querySelector('#us-cut-summary');
    const tbodyEl = containerEl.querySelector('#us-bom-tbody');
    const tfootEl = containerEl.querySelector('#us-bom-tfoot');
    const bomSummaryEl = containerEl.querySelector('#us-bom-summary');

    pillarsEl.innerHTML = renderPillarCards(US_FEASIBILITY_PILLARS);

    function computeUsEconomics() {
      const activeItems = US_BOM_ITEMS.filter(
        (item) => item.powertrainFilter === 'all' || item.powertrainFilter === usState.powertrain
      );

      let partsUsd = 0;
      const rows = activeItems.map((item) => {
        const qty = (item.qtyTractor ?? 0) + (item.qtyPerCoach ?? 0) * usState.coaches;
        const subtotalUsd = qty * item.unitCostUsd;
        partsUsd += subtotalUsd;
        return { ...item, qty, subtotalUsd };
      });

      const shippingTaxRate = (US_FINANCIAL_DEFAULTS?.shippingTaxPct ?? 9) / 100;
      const shippingTaxUsd = partsUsd * shippingTaxRate;
      const shopWeldingUsd =
        usState.fabMode === 'shop' ? US_FINANCIAL_DEFAULTS?.localShopWeldingCostUsd ?? 2400 : 0;
      const totalBuildUsd = partsUsd + shippingTaxUsd + shopWeldingUsd;

      const adultSeats = usState.coaches * (US_MINI_SPECS?.coach?.seatsPerCoach ?? 4);
      const kidSeats = usState.coaches * (US_MINI_SPECS?.coach?.kidSeatsPerCoach ?? 6);
      const costPerAdultSeat = adultSeats > 0 ? totalBuildUsd / adultSeats : 0;

      // Steel cut list totals
      let steelFeet = 0;
      let steelWeightLb = 0;
      const cutRows = US_STEEL_CUT_LIST.map((m) => {
        const qty = (m.qtyTractor ?? 0) + (m.qtyPerCoach ?? 0) * usState.coaches;
        const feet = (m.lengthIn * qty) / 12;
        const weightLb = m.weightLbEach * qty;
        steelFeet += feet;
        steelWeightLb += weightLb;
        return { ...m, qty, feet, weightLb };
      }).filter((r) => r.qty > 0);

      const tractorLb = US_MINI_SPECS?.tractor?.curbMassLb ?? 365;
      const coachLb = US_MINI_SPECS?.coach?.curbMassLb ?? 255;
      const totalCurbWeightLb = tractorLb + usState.coaches * coachLb;
      const totalCurbWeightKg = Math.round(totalCurbWeightLb * 0.453592);

      const baseHours = US_FINANCIAL_DEFAULTS?.diyHoursBase ?? 110;
      const coachDelta = usState.coaches - 2;
      const diyHours =
        usState.fabMode === 'diy'
          ? Math.max(70, baseHours + coachDelta * 18)
          : Math.max(32, Math.round((baseHours + coachDelta * 18) * 0.42));

      // Event Rental Economics
      const hoursPerEvent = US_FINANCIAL_DEFAULTS?.hoursPerEvent ?? 4;
      const opMonths = US_FINANCIAL_DEFAULTS?.operatingMonthsPerYear ?? 9;
      const annualRevenueUsd =
        usState.rentalRateUsd * hoursPerEvent * usState.eventsPerMonth * opMonths;
      const annualInsuranceUsd = (US_FINANCIAL_DEFAULTS?.insuranceMonthlyUsd ?? 120) * 12;
      const annualMaintUsd =
        partsUsd * ((US_FINANCIAL_DEFAULTS?.maintenanceAnnualPct ?? 5) / 100);
      const ptSpec = US_MINI_SPECS?.powertrainOptions?.[usState.powertrain];
      const estAnnualKm = usState.eventsPerMonth * opMonths * 18;
      const annualEnergyUsd = estAnnualKm * (ptSpec?.opexPerKmUsd ?? 0.05);
      const annualNetUsd =
        annualRevenueUsd - annualInsuranceUsd - annualMaintUsd - annualEnergyUsd;
      const paybackMonths =
        annualNetUsd > 0 ? (totalBuildUsd / annualNetUsd) * 12 : Infinity;

      return {
        rows,
        partsUsd,
        shippingTaxUsd,
        shopWeldingUsd,
        totalBuildUsd,
        adultSeats,
        kidSeats,
        costPerAdultSeat,
        cutRows,
        steelFeet,
        steelWeightLb,
        totalCurbWeightLb,
        totalCurbWeightKg,
        diyHours,
        annualRevenueUsd,
        annualNetUsd,
        paybackMonths,
      };
    }

    function renderUs() {
      const econ = computeUsEconomics();
      coachesVal.textContent = `${usState.coaches} coach${usState.coaches > 1 ? 'es' : ''} (${econ.adultSeats}A / ${econ.kidSeats}K)`;
      rateVal.textContent = `$${usState.rentalRateUsd}/hr`;
      eventsVal.textContent = `${usState.eventsPerMonth} events/mo`;

      const paybackText = Number.isFinite(econ.paybackMonths)
        ? `${econ.paybackMonths.toFixed(1)} mo`
        : 'N/A';

      kpisEl.innerHTML = `
        <div class="kpi-card">
          <div class="kpi-label">Total Build Cost (1+${usState.coaches})</div>
          <div class="kpi-main">${formatUsd(econ.totalBuildUsd)}</div>
          <div class="kpi-sub">Parts ${formatUsd(econ.partsUsd)} + 9% ship/tax${
            econ.shopWeldingUsd ? ` + $${econ.shopWeldingUsd} weld` : ''
          }</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Cost per Seat</div>
          <div class="kpi-main">${formatUsd(econ.costPerAdultSeat)} / adult</div>
          <div class="kpi-sub">${econ.adultSeats} adults / ${econ.kidSeats} kids</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Steel &amp; Train Weight</div>
          <div class="kpi-main" style="color:var(--accent-cyan);">${Math.round(econ.steelWeightLb)} lb steel</div>
          <div class="kpi-sub">${econ.totalCurbWeightLb} lb (${econ.totalCurbWeightKg} kg) dry train</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Est. Garage Build Hours</div>
          <div class="kpi-main">${econ.diyHours} hrs</div>
          <div class="kpi-sub">${
            usState.fabMode === 'diy' ? '~6 weekends (1-bay garage)' : 'Local fab welds frames; DIY assembly'
          }</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Event Rental Payback</div>
          <div class="kpi-main" style="color:${
            econ.paybackMonths <= 12 ? 'var(--accent-emerald)' : 'var(--accent-amber)'
          };">${paybackText}</div>
          <div class="kpi-sub">Rev ${formatUsd(econ.annualRevenueUsd)}/yr &middot; Net ${formatUsd(econ.annualNetUsd)}/yr</div>
        </div>
      `;

      // Cut-list table
      cutSummaryEl.textContent = `${econ.steelFeet.toFixed(1)} ft total tubing · ${econ.steelWeightLb.toFixed(1)} lb A36 + DOM`;
      cutTbodyEl.innerHTML = econ.cutRows
        .map(
          (r) => `
          <tr>
            <td><strong>${escapeHtml(r.member)}</strong></td>
            <td style="font-family:var(--font-mono);font-size:12px;">${escapeHtml(r.profile)}</td>
            <td class="num">${r.lengthIn.toFixed(1)}" (${r.lengthMm} mm)</td>
            <td class="num">${r.qty}</td>
            <td class="num">${r.feet.toFixed(1)} ft</td>
            <td class="num">${r.weightLb.toFixed(1)} lb</td>
            <td style="font-size:12px;color:var(--text-secondary);">${escapeHtml(r.notes)}</td>
          </tr>
        `
        )
        .join('');
      cutTfootEl.innerHTML = `
        <tr>
          <td colspan="4">Total Steel Order (1 Tractor + ${usState.coaches} Coach${usState.coaches > 1 ? 'es' : ''})</td>
          <td class="num">${econ.steelFeet.toFixed(1)} ft</td>
          <td class="num">${econ.steelWeightLb.toFixed(1)} lb</td>
          <td style="font-size:12px;color:var(--text-muted);">Add ~10% kerf &amp; practice scrap allowance</td>
        </tr>
      `;

      // Vendor BOM table
      const q = usState.searchQuery.trim().toLowerCase();
      const filtered = econ.rows.filter((row) => {
        if (row.qty <= 0) return false;
        if (usState.vendorFilter !== 'all' && row.vendorCategory !== usState.vendorFilter) return false;
        if (usState.subsystemFilter !== 'all' && row.subsystem !== usState.subsystemFilter) return false;
        if (q) {
          const hay = `${row.subsystem} ${row.partName} ${row.spec} ${row.vendor} ${row.skuOrSearchTerm} ${row.notes}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const filteredTotalUsd = filtered.reduce((acc, r) => acc + r.subtotalUsd, 0);
      bomSummaryEl.textContent = `Parts: ${formatUsd(econ.partsUsd)} | Landed (+9% ship/tax): ${formatUsd(econ.partsUsd + econ.shippingTaxUsd)}`;

      tbodyEl.innerHTML = filtered.length
        ? filtered
            .map(
              (row) => `
              <tr>
                <td><strong>${escapeHtml(row.subsystem)}</strong></td>
                <td>
                  <div style="font-weight:600;color:var(--text-primary);">${escapeHtml(row.partName)}</div>
                  <div style="font-size:11.5px;color:var(--text-secondary);">${escapeHtml(row.spec)}</div>
                </td>
                <td>${vendorCategoryBadge(row.vendorCategory)}</td>
                <td>
                  <div style="font-weight:600;">${escapeHtml(row.vendor)}</div>
                  <div style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted);">${escapeHtml(row.skuOrSearchTerm)}</div>
                </td>
                <td class="num">${row.qty}</td>
                <td class="num">${formatUsd(row.unitCostUsd)}</td>
                <td class="num">${formatUsd(row.subtotalUsd)}</td>
                <td class="num">${row.leadTimeDays ?? '-'}d</td>
              </tr>
            `
            )
            .join('')
        : `<tr><td colspan="8" style="text-align:center;color:var(--text-muted);padding:24px;">No US BOM items match the current filters.</td></tr>`;

      tfootEl.innerHTML = `
        <tr>
          <td colspan="6">Filtered Parts Subtotal (${filtered.length} line items, before 9% shipping/tax)</td>
          <td class="num">${formatUsd(filteredTotalUsd)}</td>
          <td></td>
        </tr>
      `;
    }

    coachesInput.addEventListener('input', () => {
      usState.coaches = Number(coachesInput.value);
      renderUs();
    });
    rateInput.addEventListener('input', () => {
      usState.rentalRateUsd = Number(rateInput.value);
      renderUs();
    });
    eventsInput.addEventListener('input', () => {
      usState.eventsPerMonth = Number(eventsInput.value);
      renderUs();
    });

    containerEl.querySelectorAll('#us-powertrain .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        usState.powertrain = btn.dataset.val;
        containerEl.querySelectorAll('#us-powertrain .seg-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
          b.classList.toggle('emerald', b === btn && usState.powertrain === 'electric');
        });
        renderUs();
      });
    });

    containerEl.querySelectorAll('#us-fabmode .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        usState.fabMode = btn.dataset.val;
        containerEl.querySelectorAll('#us-fabmode .seg-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
          b.classList.toggle('cyan', b === btn && usState.fabMode === 'diy');
        });
        renderUs();
      });
    });

    containerEl.querySelectorAll('#us-vendor-pills .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        usState.vendorFilter = btn.dataset.cat;
        containerEl.querySelectorAll('#us-vendor-pills .filter-pill').forEach((b) => b.classList.toggle('active', b === btn));
        renderUs();
      });
    });

    subsystemSelect.addEventListener('change', () => {
      usState.subsystemFilter = subsystemSelect.value;
      renderUs();
    });
    searchInput.addEventListener('input', () => {
      usState.searchQuery = searchInput.value;
      renderUs();
    });

    renderUs();
  }

  function mountCurrentProfile() {
    if (activeProfile === 'mali-full') {
      mountMaliView();
    } else {
      mountUsMiniView();
    }
  }

  mountCurrentProfile();

  return {
    setProfile(profile) {
      const next = profile === 'mali-full' ? 'mali-full' : 'us-mini';
      if (next === activeProfile) return;
      activeProfile = next;
      mountCurrentProfile();
    },
    refresh: mountCurrentProfile,
    destroy() {
      containerEl.innerHTML = '';
    },
  };
}

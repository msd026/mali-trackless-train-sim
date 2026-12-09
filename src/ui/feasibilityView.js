import {
  EXCHANGE_RATE_XOF,
  TRAIN_SPECS,
  BOM_ITEMS,
  FEASIBILITY_PILLARS,
  FINANCIAL_DEFAULTS,
} from '../data/projectData.js';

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

export function createFeasibilityView(containerEl) {
  const state = {
    coaches: 3,
    powertrain: 'electric',
    batchSize: 1,
    ticketPriceXof: FINANCIAL_DEFAULTS?.ticketPriceXof ?? 300,
    dailyTrips: FINANCIAL_DEFAULTS?.tripsPerDay ?? 10,
    tierFilter: 'all',
    subsystemFilter: 'all',
    searchQuery: '',
  };

  const subsystems = ['all', ...new Set(BOM_ITEMS.map((item) => item.subsystem))];

  containerEl.innerHTML = `
    <div class="control-stack">
      <div class="panel">
        <div class="panel-header">
          <h2 class="panel-title">Trainset &amp; Financial Configurator</h2>
          <span class="badge badge-regional">1 USD = ${EXCHANGE_RATE_XOF} XOF (UEMOA)</span>
        </div>
        <div class="panel-body">
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 14px;">
            <div class="control-group">
              <label class="control-label">
                Passenger Coaches
                <span class="control-value" id="feas-coaches-val">3 coaches</span>
              </label>
              <input id="feas-coaches" type="range" min="1" max="4" step="1" value="${state.coaches}" />
            </div>

            <div class="control-group">
              <span class="control-label">Powertrain Architecture</span>
              <div class="segmented" id="feas-powertrain">
                <button type="button" class="seg-btn active emerald" data-val="electric">Electric LFP</button>
                <button type="button" class="seg-btn" data-val="diesel">Diesel Donor</button>
              </div>
            </div>

            <div class="control-group">
              <span class="control-label">Production Batch</span>
              <div class="segmented" id="feas-batch">
                <button type="button" class="seg-btn active" data-val="1">1 Unit (Prototype)</button>
                <button type="button" class="seg-btn" data-val="5">5 Units (Pilot)</button>
              </div>
            </div>

            <div class="control-group">
              <label class="control-label">
                Ticket Fare (XOF / ride)
                <span class="control-value" id="feas-fare-val">${state.ticketPriceXof} XOF</span>
              </label>
              <input id="feas-fare" type="range" min="150" max="1000" step="50" value="${state.ticketPriceXof}" />
            </div>

            <div class="control-group">
              <label class="control-label">
                Daily Round Trips
                <span class="control-value" id="feas-trips-val">${state.dailyTrips} trips/day</span>
              </label>
              <input id="feas-trips" type="range" min="4" max="20" step="1" value="${state.dailyTrips}" />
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
              <button type="button" class="filter-pill active" data-tier="all">All Tiers</button>
              <button type="button" class="filter-pill" data-tier="mali-local">Mali Local</button>
              <button type="button" class="filter-pill" data-tier="west-africa-regional">West Africa Regional</button>
              <button type="button" class="filter-pill" data-tier="global-import">Global Import</button>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
              <select id="feas-subsystem" class="select-input" style="width:auto; min-width:170px;">
                ${subsystems
                  .map(
                    (s) =>
                      `<option value="${escapeHtml(s)}">${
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

  function computeEconomics() {
    const activeItems = BOM_ITEMS.filter(
      (item) => item.powertrainFilter === 'all' || item.powertrainFilter === state.powertrain
    );

    const batchDiscount = state.batchSize === 5 ? 0.88 : 1.0;
    const importDutyRate = (FINANCIAL_DEFAULTS?.shippingCustomsPctImport ?? 24) / 100;
    const regionalFreightRate = (FINANCIAL_DEFAULTS?.shippingRegionalPct ?? 10) / 100;
    const assemblyRate = (FINANCIAL_DEFAULTS?.localAssemblyOverheadPct ?? 12) / 100;

    let rawBomUsd = 0;
    let maliBaseUsd = 0;
    let regionalBaseUsd = 0;
    let importBaseUsd = 0;
    let landedCapexUsd = 0;

    const rows = activeItems.map((item) => {
      const qty = (item.qtyTractor ?? 0) + (item.qtyPerCoach ?? 0) * state.coaches;
      const baseSubtotal = qty * item.unitCostUsd * batchDiscount;
      let landedMultiplier = 1;
      if (item.originTier === 'global-import') {
        landedMultiplier = 1 + importDutyRate;
        importBaseUsd += baseSubtotal;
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
    const totalSeats = state.coaches * seatsPerCoach;
    const costPerSeatUsd = totalSeats > 0 ? totalCapexUsd / totalSeats : 0;

    const totalBaseAndAssembly = rawBomUsd + localAssemblyUsd;
    const maliLocalContentPct =
      totalBaseAndAssembly > 0
        ? ((maliBaseUsd + localAssemblyUsd) / totalBaseAndAssembly) * 100
        : 0;
    const regionalContentPct =
      totalBaseAndAssembly > 0 ? (regionalBaseUsd / totalBaseAndAssembly) * 100 : 0;

    const routeKmPerTrip = 7.5;
    const operatingDaysYear = FINANCIAL_DEFAULTS?.operatingDaysPerYear ?? 310;
    const occupancy = (FINANCIAL_DEFAULTS?.avgOccupancyPct ?? 72) / 100;
    const annualKm = state.dailyTrips * routeKmPerTrip * operatingDaysYear;

    const ptSpec = TRAIN_SPECS?.powertrainOptions?.[state.powertrain];
    const energyOpexPerKmUsd =
      ptSpec?.opexPerKmUsd ?? (state.powertrain === 'electric' ? 0.08 : 0.34);
    const annualEnergyUsd = annualKm * energyOpexPerKmUsd;

    const staffMonthlyXof = FINANCIAL_DEFAULTS?.driverStaffMonthlyXof ?? 450000;
    const annualStaffUsd = (staffMonthlyXof * 12) / EXCHANGE_RATE_XOF;
    const maintenancePct = (FINANCIAL_DEFAULTS?.maintenanceAnnualPct ?? 4.5) / 100;
    const annualMaintUsd = totalCapexUsd * maintenancePct;
    const monthlyOpexUsd = (annualEnergyUsd + annualStaffUsd + annualMaintUsd) / 12;

    const passengersPerTrip = totalSeats * occupancy;
    const annualRevenueXof =
      passengersPerTrip * state.ticketPriceXof * state.dailyTrips * operatingDaysYear;
    const annualRevenueUsd = annualRevenueXof / EXCHANGE_RATE_XOF;

    const annualNetCashflowUsd = annualRevenueUsd - monthlyOpexUsd * 12;
    const paybackMonths =
      annualNetCashflowUsd > 0 ? (totalCapexUsd / annualNetCashflowUsd) * 12 : Infinity;

    return {
      rows,
      rawBomUsd,
      landedCapexUsd,
      localAssemblyUsd,
      totalCapexUsd,
      totalSeats,
      costPerSeatUsd,
      maliLocalContentPct,
      regionalContentPct,
      monthlyOpexUsd,
      annualRevenueUsd,
      annualNetCashflowUsd,
      paybackMonths,
      importDutyRate,
      regionalFreightRate,
      assemblyRate,
    };
  }

  function renderPillars() {
    pillarsEl.innerHTML = FEASIBILITY_PILLARS.map((p) => {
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
    }).join('');
  }

  function render() {
    const econ = computeEconomics();

    coachesVal.textContent = `${state.coaches} coach${state.coaches > 1 ? 'es' : ''} (${econ.totalSeats} seats)`;
    fareVal.textContent = formatRawXof(state.ticketPriceXof);
    tripsVal.textContent = `${state.dailyTrips} trips/day`;

    const paybackText = Number.isFinite(econ.paybackMonths)
      ? `${econ.paybackMonths.toFixed(1)} mo`
      : 'N/A (Negative Margin)';

    kpisEl.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Total Landed CapEx (1+${state.coaches})</div>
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
        <div class="kpi-label">Annual Revenue (${FINANCIAL_DEFAULTS?.avgOccupancyPct ?? 72}% occ.)</div>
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

    const q = state.searchQuery.trim().toLowerCase();
    const filtered = econ.rows.filter((row) => {
      if (row.qty <= 0) return false;
      if (state.tierFilter !== 'all' && row.originTier !== state.tierFilter) return false;
      if (state.subsystemFilter !== 'all' && row.subsystem !== state.subsystemFilter) return false;
      if (q) {
        const hay = `${row.subsystem} ${row.partName} ${row.spec} ${row.sourceLocation} ${row.supplierExample} ${row.notes}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const filteredTotalUsd = filtered.reduce((acc, r) => acc + r.subtotalUsd, 0);

    bomSummaryEl.textContent =
      `BOM Ex-Works: ${formatUsd(econ.rawBomUsd)} | +Customs/Freight & Sotuba Assembly = ${formatUsd(econ.totalCapexUsd)}`;

    tbodyEl.innerHTML = filtered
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
      .join('');

    if (!filtered.length) {
      tbodyEl.innerHTML = `
        <tr>
          <td colspan="9" style="text-align:center;color:var(--text-muted);padding:24px;">
            No BOM items match the current filters.
          </td>
        </tr>
      `;
    }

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
    state.coaches = Number(coachesInput.value);
    render();
  });

  fareInput.addEventListener('input', () => {
    state.ticketPriceXof = Number(fareInput.value);
    render();
  });

  tripsInput.addEventListener('input', () => {
    state.dailyTrips = Number(tripsInput.value);
    render();
  });

  containerEl.querySelectorAll('#feas-powertrain .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.powertrain = btn.dataset.val;
      containerEl.querySelectorAll('#feas-powertrain .seg-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.classList.toggle('emerald', b === btn && state.powertrain === 'electric');
      });
      render();
    });
  });

  containerEl.querySelectorAll('#feas-batch .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.batchSize = Number(btn.dataset.val);
      containerEl
        .querySelectorAll('#feas-batch .seg-btn')
        .forEach((b) => b.classList.toggle('active', b === btn));
      render();
    });
  });

  containerEl.querySelectorAll('#feas-tier-pills .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tierFilter = btn.dataset.tier;
      containerEl
        .querySelectorAll('#feas-tier-pills .filter-pill')
        .forEach((b) => b.classList.toggle('active', b === btn));
      render();
    });
  });

  subsystemSelect.addEventListener('change', () => {
    state.subsystemFilter = subsystemSelect.value;
    render();
  });

  searchInput.addEventListener('input', () => {
    state.searchQuery = searchInput.value;
    render();
  });

  renderPillars();
  render();

  return {
    refresh: render,
    destroy() {
      containerEl.innerHTML = '';
    },
  };
}

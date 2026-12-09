# Mali Trackless Train — Feasibility, Chassis CAD & S-Curve Simulator

Live Web App: **[https://msd026.github.io/mali-trackless-train-sim/](https://msd026.github.io/mali-trackless-train-sim/)**

An interactive engineering workbench for designing, simulating, costing, and sourcing a rubber-tired **4-wheel synchronized steering (4WS) trackless train** (1 locomotive tractor + 1–4 articulated passenger coaches, 48–60+ passengers) tailored for Bamako urban shuttle corridors (ACI 2000 – Parc National du Mali – Badalabougou riverfront) and Mali/West African operating conditions.

## Features

1. **Track Simulation (S-Curve & Mali Routes)**
   - Multi-body kinematic & longitudinal dynamics engine (`src/sim/kinematics.js`) across 5 routes: S-Curve / Double Chicane, Bamako Tight Roundabout, Bamako ACI 2000 → Parc National Corridor (6% grade, *dos d'âne* speed bumps, laterite shoulder), Figure-8 Reversal, and Bollard Slalom.
   - Instant A/B comparison between **4WS Synchronized Follow-the-Leader Steering** (`< 0.30 m` off-tracking on tight S-curves) vs **2WS Standard Fixed-Rear Trailers** (inward cut-in & curb strike).
   - Live telemetry: max off-tracking, swept path width vs road width, curb clearance status, hitch angles, grade power/torque, LFP battery SoC / diesel consumption, and motor thermal rise at 42 °C Bamako ambient.

2. **Chassis Design (3D CAD & 2D Blueprints)**
   - Interactive Three.js 3D CAD assembly (`src/chassis/chassis3d.js`) of the welded S355 ladder frame, crossed-rod 4WS linkage, leaf-spring suspension, pintle/A-frame tow coupler, IP65 underfloor LFP battery bay / diesel powertrain, PMSM traction motor, brake system, body shell, and solar PV roof canopy.
   - Live steering test slider (`-35°` to `+35°`) animating front/rear counter-steering linkages, layer visibility toggles, exploded view, and clickable component inspector.
   - Synchronized 2D vector engineering blueprints (`src/chassis/chassisBlueprint.js`) with Top Plan, Side Elevation (260 mm ground clearance / breakover), and 4WS Steering Detail views.

3. **Feasibility, Parts & Costs (BOM & ROI)**
   - Interactive CAPEX / OPEX / ROI configurator (1–4 coaches, Electric LFP + Solar vs Diesel, Prototype vs 5-unit batch, ticket fare in XOF, daily trips) computing Total CapEx (USD & XOF at 610 XOF/USD), Cost per Seat, Local Mali Content %, Monthly OpEx, Annual Revenue, and Payback Period.
   - Five feasibility pillar scorecards (Technical, Climate/Road, Regulatory/ANASER, Energy/Solar, Financial) with risks & mitigations.
   - Searchable, filterable Bill of Materials table across **Mali Local**, **West Africa Regional (UEMOA/ECOWAS)**, and **Global Import** tiers.

4. **Mali & West Africa Manufacturing Map**
   - Interactive SVG supply-chain corridor map connecting Bamako (Sotuba / Dialakorobougou), Ségou, and Sikasso with regional industrial corridors in Dakar/Thiès (Senegal), Abidjan (Côte d'Ivoire), Kumasi/Tema (Ghana), Ouagadougou/Bobo-Dioulasso (Burkina Faso), and Lomé (Togo).
   - Hub inspector cards with parts supplied, corridor distance, transit days, UEMOA/ECOWAS customs rules, and Make vs Regional Buy vs Import breakdown.

## Engineering Study & Documentation

- Full feasibility study, BOM rationale, and regional sourcing analysis: [`docs/FEASIBILITY_BOM_SOURCING.md`](docs/FEASIBILITY_BOM_SOURCING.md)

## Local Development

```bash
npm install
npm run dev
```

## Build & Verification

Run the standalone physics & S-curve verification suite:

```bash
node tests/sim-verify.mjs
```

Build the production bundle:

```bash
npm run build
npm run preview
```

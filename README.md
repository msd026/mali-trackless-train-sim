# Kala-Train — 4WS Trackless Train Engineering Workbench

Live Web App: **[https://msd026.github.io/mali-trackless-train-sim/](https://msd026.github.io/mali-trackless-train-sim/)**

An interactive engineering workbench for designing, simulating, costing, and sourcing a rubber-tired **4-wheel synchronized steering (4WS) trackless train** across two synchronized build profiles:

1. **US Small-Scale (1:2.5 Garage Prototype — Default Mode):** A weldable, driveway-testable ride-on prototype (`2"x2"` 11ga A36 steel, `5/8"` DOM + `1/2"-20` Heim 4WS crossed-rod linkage, `16x6.50-8` turf tires, `48V 5 kW` BLDC + `100Ah` LiFePO4 + `200W` Renogy solar or **Predator 420cc** gas) built from off-the-shelf US parts (`~$7,553` electric parts / `~$5,863` gas parts).
2. **Mali Full-Size (1:1 Commercial Shuttle):** A 48–60 passenger urban shuttle (`160x80x6 mm` S355 ladder chassis, 260 mm clearance, `50 kW` PMSM + `96 kWh` LFP + `3.2 kWp` solar canopy or `3.8L` tropicalized diesel) engineered for Bamako (ACI 2000 – Parc National du Mali – Badalabougou) and Mali/West African UEMOA/ECOWAS manufacturing corridors.

## Features Across 4 Synchronized Tabs

1. **Track Simulation (S-Curve & Routes)**
   - Multi-body kinematic & longitudinal dynamics engine (`src/sim/kinematics.js`) covering both **US Mini 1:2.5** routes (`us-driveway-scurve`, `us-parking-slalom`) and **Mali 1:1** routes (`s-curve`, `roundabout`, `bamako-corridor`, `figure-8`, `slalom`).
   - Instant A/B comparison between **4WS Synchronized Follow-the-Leader Steering** (`< 0.12 m` off-tracking on the 2.3 m US driveway S-curve; `< 0.30 m` on the 4.2 m Mali S-curve) vs **2WS Standard Fixed-Rear Trailers** (curb strikes).
   - Live telemetry: max off-tracking, swept path width vs road width, curb clearance status, hitch angles, grade power/torque, battery SoC / fuel remaining, and motor temperature.

2. **Chassis Design (3D CAD & 2D Blueprints)**
   - Interactive Three.js 3D CAD assembly (`src/chassis/chassis3d.js`) and synchronized 2D vector engineering blueprints (`src/chassis/chassisBlueprint.js`) switching seamlessly between **1:2.5 US Garage** (imperial + metric) and **1:1 Mali Commercial** geometry.
   - Live `-35°` to `+35°` steering slider animating front/rear counter-steering linkages, powertrain toggle (`48V LFP` / `Predator 420cc Gas` / `Diesel`), 6 assembly layer toggles, exploded view, and 9-callout Component Inspector.

3. **Feasibility, Parts & Costs (BOM & ROI)**
   - **US 1:2.5 Mode:** Garage Build & Event Rental Configurator (1–3 coaches, 48V Electric vs Predator 420cc Gas, DIY vs Local Welding Shop), 5 US Feasibility Pillars, **Garage Steel Cut-List** (with total tubing feet & weight), and filterable **US Vendor BOM**.
   - **Mali 1:1 Mode:** Commercial CapEx/OpEx/ROI Configurator (USD & XOF at `610 XOF/USD`), 5 Mali Feasibility Pillars, and itemized Mali/UEMOA/Import BOM.

4. **US Suppliers & Build Guide / Mali & Regional Map**
   - **US 1:2.5 Mode:** Interactive Continental US vendor distribution map (Metals Depot, McMaster-Carr, BMI Karts, Tractor Supply, GoPowerSports, Harbor Freight, Renogy/Vatrer, Home Garage) + **6-Week Weekend Garage Build Roadmap** with tools and verification gates.
   - **Mali 1:1 Mode:** Interactive West Africa corridor map (Bamako Sotuba/Dialakorobougou, Ségou/Sikasso, Dakar/Thiès, Abidjan, Kumasi/Tema, Bobo-Dioulasso, Lomé) + Make vs Regional Buy vs Import breakdown.

## Engineering Documentation

- **US 1:2.5 Garage Build Guide:** [`docs/US_SMALL_SCALE_BUILD_GUIDE.md`](docs/US_SMALL_SCALE_BUILD_GUIDE.md)
- **Mali 1:1 Feasibility, BOM & Regional Sourcing:** [`docs/FEASIBILITY_BOM_SOURCING.md`](docs/FEASIBILITY_BOM_SOURCING.md)

## Local Development

```bash
npm install
npm run dev
```

## Build & Verification

Run the standalone physics & S-curve verification suite (covers both `mali-full` and `us-mini` profiles):

```bash
node tests/sim-verify.mjs
```

Build the production bundle:

```bash
npm run build
npm run preview
```

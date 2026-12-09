# Mali Trackless Train — Engineering Feasibility, Itemized BOM & West African Sourcing Study

**Project:** Kala-Train M1 (1 Locomotive Tractor + 3 Articulated 4WS Coaches, 54 Passengers)  
**Primary Pilot Corridor:** Bamako Urban Shuttle — ACI 2000 ↔ Parc National du Mali ↔ Badalabougou Riverfront (~7.5 km loop)  
**Exchange Rate Basis:** `1 USD = 610 XOF` (CFA Franc BCEAO)

---

## 1. Executive Summary

The **Kala-Train M1** is a rubber-tired, multi-coach trackless shuttle designed specifically for urban tourism, institutional campuses, and clean low-speed transit in Bamako, Mali. Unlike imported resort trams built for smooth European promenades, this vehicle is engineered from the ground up for **Sahelian thermal extremes (40–45 °C)**, **Harmattan silica dust**, **seasonal monsoon drainage**, **unstandardized Bamako speed bumps (*dos d'âne*)**, and **tight urban roundabouts**.

| Key Metric (1 Tractor + 3 Coaches, 54 Seats) | Electric (50 kW PMSM + 96 kWh LFP + Solar) | Diesel (3.8L Tier-3 Turbo Diesel) |
| :--- | :---: | :---: |
| **FOB Component & Local Fab Total** | $93,930 (57,297,300 XOF) | $75,580 (46,103,800 XOF) |
| **Landed Unit Cost (incl. UEMOA Customs & Freight)** | **$106,974** (65,253,835 XOF) | **$83,833** (51,138,130 XOF) |
| **Batch Unit Cost (incl. 8% Assembly Overhead/Tooling)** | **$115,531** (70,474,142 XOF) | **$90,540** (55,229,180 XOF) |
| **Cost per Passenger Seat (Landed)** | $1,981 (1,208,404 XOF) | $1,552 (947,002 XOF) |
| **Pure Mali Local Content (FOB / Landed)** | 27.8% / 24.4% | 35.2% / 31.7% |
| **Combined Mali + UEMOA/ECOWAS Content (FOB / Landed)** | **55.6% / 51.2%** | **70.4% / 66.7%** |
| **Operating Cost (Energy + Maint.)** | **$0.14 / km** (~85 XOF/km) | **$0.38 / km** (~232 XOF/km) |
| **Estimated Payback (Base Case: 400 XOF fare, 65% load)** | **~21 months** | **~18 months** |

---

## 2. Technical & Climate Feasibility (Bamako & Sahel Operating Envelope)

### 2.1 Vehicle Architecture & Dimensional Envelope
- **Configuration:** 1 Tractor + 2 to 4 coaches (baseline **1+3** = 54 seated passengers at 18 seats/coach; 1+2 = 36 seats; 1+4 = 72 seats).
- **Overall Train Length (1+3):** ~23.8 m (`4.6 m` tractor + 3 × `5.2 m` coaches + inter-unit drawbar spacing).
- **Width / Track:** `2,050 mm` overall width, `1,850 mm` wheel track — narrow enough for single-lane avenues in ACI 2000 and internal paved pathways in *Parc National du Mali*.
- **Wheelbase:** `3,200 mm` on both tractor and every coach, using identical commercial `215/75R17.5` 16-ply radial tires.
- **Gross Train Weight (1+3 loaded):** `2,850 kg` tractor + 3 × `2,800 kg` gross coach = **`11,250 kg` (11.25 t)**.

### 2.2 Thermal Engineering (40–45 °C Ambient & Solar Load)
- **LFP Chemistry Selection:** Lithium Iron Phosphate (**LiFePO4**, 144 V / 96 kWh) is mandatory over NMC/NCA. LFP exhibits stable thermal runaway thresholds (>270 °C) and tolerates 45–50 °C cell cabinet temperatures without rapid calendar degradation.
- **Shaded Underfloor & Baffled Airflow:** The battery bay sits shaded beneath the tractor deck with a 3 mm steel heat-shield and forced intake ducting filtered against dust.
- **Open-Air Ventilated Coach Design:** Canopy roofs block direct Sahelian solar radiation (`~6.1 kWh/m²/day` average insolation in Bamako) while open mesh/rail sides maximize natural convective airflow at 15–25 km/h. Roll-down transparent PVC monsoon curtains deploy during June–September storms.

### 2.3 Harmattan Dust & Monsoon Drainage Protection
- **IP65 Sealed Enclosures:** During Harmattan winds (November–March), airborne fine silica dust infiltrates unsealed bearings and electronics. The PMSM traction motor, 144 V inverter, LFP battery pack, and wiring connectors are specified to **IP65 / IP67** with replaceable two-stage cyclonic air pre-filters on cooling intakes and engine breathers.
- **260 mm Ground Clearance & Corrosion Control:** Heavy July–September rains create standing water along Badalabougou and Route de Koulikoro gutters. A **260 mm static ground clearance** keeps the underfloor battery tray, brake actuators, and motor clear of 200 mm flash-flood pooling. All S355 chassis frames receive two-coat zinc-rich epoxy primer before polyurethane topcoat.

### 2.4 Speed Bumps (*Dos d'Âne*) & Breakover Geometry
Bamako speed bumps frequently reach `120–150 mm` in height with short `800–1,000 mm` profiles.
- With a `3,200 mm` wheelbase and `260 mm` underbody clearance, the theoretical **ramp breakover angle** is:
  $$\theta_{\text{breakover}} = 2 \arctan\left(\frac{260}{1600}\right) \approx 18.4^\circ$$
- A sacrificial `6 mm` steel skid plate protects the underfloor battery cradle, and the `480 mm` high A-frame pintle coupler permits `±15°` vertical pitch articulation across sharp humps and bridge approaches (Pont des Martyrs / Pont Fahd).

### 2.5 4-Wheel Synchronized Follow-the-Leader Steering (4WS)
- **Why Standard 2WS Fails in Bamako:** On a 1+3 train with fixed rear trailer axles (`2ws-standard`), each coach cuts inward toward the turn center. On an `8.5–9.5 m` radius S-curve or tight Bamako roundabout, cumulative off-tracking exceeds **`1.35 m`**, causing the 3rd coach to climb inner curbs, strike bollards, or sweep into adjacent lanes.
- **Crossed-Pantograph 4WS Mechanism:** Each coach uses two identical steerable stub-axles linked diagonally by push-pull steel tie-rods and sealed `M20` spherical rod ends. When the front drawbar steers the front axle by $+\alpha$, the crossed linkage forces the rear axle to counter-steer by $-\alpha$ (symmetric Ackermann follow-the-leader geometry).
- **Result:** Every coach centerline tracks the tractor arc within **`<0.28 m`** of off-tracking across tight S-curves and roundabouts, requiring **zero hydraulic valves or electronic steering sensors on the coaches**.

### 2.6 Electric LFP + Solar Canopy vs. Diesel Comparison
- **EDM-SA Grid Resilience:** Commercial electricity in Bamako averages **~95 XOF/kWh** ($0.156/kWh), but *Énergie du Mali (EDM-SA)* faces periodic load-shedding (*délestage*).
- **3.2 kWp On-Train Solar Canopy:** Mounting `800 Wp` of monocrystalline PV on the tractor and each coach roof yields `3.2 kWp` total, generating **14–16 kWh/day** in Bamako sunshine (~22–25 km of free daily range, or ~22% of daily traction energy).
- **Depot Hybrid Strategy:** Pairing the `15 kW` depot charger with a `15–20 kWp` depot solar carport + hybrid inverter eliminates operational dependency on EDM grid continuity.
- **Diesel Alternative:** A `65 kW` 3.8L Tier-3 tropicalized turbo diesel donor powertrain reduces upfront landed CapEx by **`$23,141` (14.1M XOF)** and leverages abundant Bamako heavy-truck mechanics, but incurs **`$0.38/km`** vs **`$0.14/km`** OpEx (at Bamako's **940 XOF/L** pump diesel price) and emits noise/exhaust unsuitable for inside *Parc National du Mali*.

---

## 3. Regulatory & Operational Framework (Mali)

| Regulatory Domain | Governing Body | Design & Operational Compliance |
| :--- | :--- | :--- |
| **Vehicle Homologation & Technical Reception** | **Direction Nationale des Transports (DNT)** & **Ministry of Transport and Infrastructure** | *Réception à titre isolé* (prototype inspection) supported by an ENI-ABT structural & braking dossier; registration plates for tractor and individual trailers. |
| **Road Safety & Speed Governance** | **ANASER** (*Agence Nationale de la Sécurité Routière*) | Tamper-evident electronic speed limiter capped at **25–30 km/h**; amber strobe beacons; wide-angle rear-coach camera feed on cab monitor; emergency PA & coach-to-cab bell. |
| **Braking Redundancy** | DNT / UEMOA Axle Code | **Dual-circuit** hydraulic service brake on tractor + **proportional electric/overrun 4-wheel brakes** on every coach + automatic breakaway battery-actuated lock if a drawbar detaches. |
| **Municipal Route Permit** | **District de Bamako** / Urban Mobility Directorate | Dedicated shuttle route authorization (ACI 2000 – Parc National – Badalabougou) because 1+3 train length (`23.8 m`) exceeds standard `18.0 m` articulated bus threshold. |
| **Driver Licensing & Crew** | DNT Licensing | Driver requires **Category D / EC** heavy articulated passenger license plus 16-hour 4WS low-speed reversing/roundabout certification; 1 onboard conductor handles fares and boarding safety. |
| **Maintenance Cadence** | Operator Depot (Bamako) | **Weekly:** blow out Harmattan dust filters, inspect drawbar pins/safety chains. **2,500 km:** grease kingpins, inspect 4WS M20 rod ends, check tire wear & brake pads. **10,000 km:** LFP cell-balance & SOH check, torque-check chassis U-bolts. |

---

## 4. Manufacturing Locations & West African Supply Chain

The industrial strategy combines **Malian structural fabrication and final assembly** with **UEMOA/ECOWAS regional industrial hubs** to capture duty-free intra-regional sourcing while importing only specialized EV propulsion and steerable axle beams.

### 4.1 Mali — Fabrication, Assembly & Validation
1. **Bamako — Zone Industrielle de Sotuba:** Primary heavy *chaudronnerie* hub. Performs laser/plasma cutting, jig welding of `160×80×6 mm` S355 ladder frames, 4WS crossed-linkage fabrication, A-frame tow couplers, IP65 underfloor battery cradles, zinc-epoxy priming, and 2K painting.
2. **Bamako — Zone Industrielle de Dialakorobougou / Senou & ENI-ABT:** Final mechanical & electrical train integration near Modibo Keïta International Airport, with open perimeter roads for closed-track S-curve, grade, and brake testing in partnership with **ENI-ABT (*École Nationale d'Ingénieurs Abderhamane Baba Touré*)**.
3. **Ségou & Sikasso Metalworks:** Secondary batch fabrication of tubular coach roof frames, passenger handrails, and boarding steps transported along paved RN6/RN7 highways.

### 4.2 Senegal — Dakar–Bamako UEMOA Corridor (`~1,380 km`, 5 days)
- **Port Autonome de Dakar:** Primary Atlantic maritime entry for container consolidation of Chinese/Turkish LFP packs, PMSM motors, and steerable axles moving under bonded transit (*TRIE*) to Bamako.
- **Thiès (*Senbus Industrie* Ecosystem) & Dakar Industrial Zone:** Supplies molded UV-stabilized fiberglass (FRP) passenger bench seats, roof nose fairings, glazing gaskets, and structural S355 RHS steel stock (`0%` customs duty under UEMOA origin rules).

### 4.3 Côte d'Ivoire — Abidjan–Bamako UEMOA Corridor (`~1,150 km`, 4 days)
- **Port Autonome d'Abidjan, Yopougon & Vridi Industrial Zones:** West Africa's deepest automotive consumables base. Supplies multi-leaf parabolic spring packs, polyurethane Harmattan-resistant bushings, tropicalized hydraulic shock absorbers, 2K polyurethane coatings, and IP67 loomed wiring harnesses (`0%` UEMOA customs duty).

### 4.4 Ghana — ECOWAS Engineering Cluster (`~1,340 km`, 5 days via Burkina Faso)
- **Kumasi Suame Magazine & Accra/Tema:** Precision CNC machining of `42CrMo4` steering knuckles, kingpin sleeves, bellcranks, and heavy coupler brackets; Tema Port serves as an alternate ECOWAS maritime gateway (`0%` duty under ECOWAS Trade Liberalisation Scheme with Certificate of Origin).

### 4.5 Burkina Faso & Togo — Transit & Backup Corridors
- **Bobo-Dioulasso & Ouagadougou (`~540 km`):** Intermediate transit consolidation, cyclonic air pre-cleaners, and auxiliary 24 V lighting looms along the RN7 corridor.
- **Port Autonome de Lomé (`~1,920 km`, 6 days):** Deep-water backup maritime port for solar PV containers and heavy hardware if Dakar or Abidjan face congestion.

### 4.6 Global Imports (China / Turkey / EU / India)
- **Specialized subsystems not produced in West Africa:** 144 V / 96 kWh IP65 LFP battery packs (CATL/EVE), 50 kW PMSM traction motor + inverter, 3.5 t steerable stub-axle beams, electro-hydraulic steering pumps, dual-circuit + electric trailer brake actuators, ANASER speed limiters, and solar PV + MPPT kits.
- **UEMOA Customs & Landed Burden:** Under the UEMOA Common External Tariff (**TEC Category 2**, HS 87.08), motor vehicle components carry **10% Customs Duty (DD)** + **2.5% community/statistical levies** (1% RS + 0.5% PC + 0.8% PCS + 0.2% PUA) + **18% VAT (TVA)** plus sea freight and bonded Dakar/Abidjan-to-Bamako trucking — modeled conservatively at **+25% landed uplift** over FOB (recoverable VAT or approved assembly-plant exemptions can lower this toward ~20–22%). Regional UEMOA/ECOWAS goods incur **0% customs duty** and **~10% inland corridor freight**.

---

## 5. Itemized Bill of Materials (BOM) & Batch Economics

*Quantities shown for **1 Tractor + 3 Coaches (54 seats)**. Exchange rate: `1 USD = 610 XOF`.*

### 5.1 Common Chassis, Running Gear, Body & Safety BOM (All Powertrains)

| ID | Subsystem | Part / Assembly | Origin Tier | Source Hub | Qty (T + 3C) | Unit FOB (USD) | Ext. FOB (USD) | Ext. FOB (XOF) |
| :--- | :--- | :--- | :--- | :--- | :---: | ---: | ---: | ---: |
| `ch-steel-stock` | Chassis | S355J2H Structural RHS & Plate Steel | Regional | Dakar / Abidjan | 4 | $1,180 | $4,720 | 2,879,200 |
| `ch-fab-welding` | Chassis | Jig Welding & Zinc-Epoxy Priming | Mali Local | Bamako Sotuba | 4 | $1,350 | $5,400 | 3,294,000 |
| `ch-coupler` | Chassis | A-Frame Drawbar, Pintle Hitch & Chains | Mali Local | Bamako Sotuba | 3 | $540 | $1,620 | 988,200 |
| `ax-steer-axle` | Steering/Axles | 3.5t Steerable Axle Beam & Kingpins | Global | China / Turkey | 8 | $1,150 | $9,200 | 5,612,000 |
| `ax-cnc-knuckles` | Steering/Axles | CNC Steering Knuckles & Bellcranks | Regional | Kumasi Suame | 16 | $185 | $2,960 | 1,805,600 |
| `ax-4ws-linkage` | Steering/Axles | Crossed-Pantograph 4WS Tie-Rods | Mali Local | Bamako Sotuba | 4 | $680 | $2,720 | 1,659,200 |
| `ax-power-steer` | Steering/Axles | Electro-Hydraulic Steering & Orbitrol | Global | EU / China | 1 | $820 | $820 | 500,200 |
| `su-leaf-springs` | Susp./Brakes | Parabolic Leaf Springs & PU Bushings | Regional | Abidjan Yopougon | 16 | $210 | $3,360 | 2,049,600 |
| `su-dampers` | Susp./Brakes | Tropicalized Twin-Tube Dampers | Regional | Abidjan / Dakar | 16 | $95 | $1,520 | 927,200 |
| `su-wheels-tires` | Susp./Brakes | Commercial Tires 215/75R17.5 + Rims | Regional | Dakar / Abidjan | 16 | $245 | $3,920 | 2,391,200 |
| `br-tractor-kit` | Susp./Brakes | Dual-Circuit Tractor Brake Kit | Global | Turkey / India | 1 | $1,250 | $1,250 | 762,500 |
| `br-coach-electric` | Susp./Brakes | Electric/Overrun Coach Brake Actuators | Global | EU / China | 3 | $790 | $2,370 | 1,445,700 |
| `bd-tractor-cab` | Bodywork | Locomotive Tractor Cab & Console | Mali Local | Dialakorobougou | 1 | $3,600 | $3,600 | 2,196,000 |
| `bd-coach-super` | Bodywork | Coach Steel Roll-Cage & Canopy Frame | Mali Local | Sotuba / Ségou | 3 | $2,400 | $7,200 | 4,392,000 |
| `bd-fiberglass-seats` | Bodywork | Molded FRP Bench Seats (18/coach) | Regional | Thiès (Senegal) | 3 | $1,650 | $4,950 | 3,019,500 |
| `bd-flooring-paint` | Bodywork | Anti-Slip Checker Floor & 2K Paint | Regional | Abidjan Vridi | 4 | $690 | $2,760 | 1,683,600 |
| `el-harness-lights` | Elec./Safety | IP67 Wiring Harnesses & LED Lights | Regional | Abidjan / Ouaga | 4 | $480 | $1,920 | 1,171,200 |
| `el-telemetry-gov` | Elec./Safety | ANASER 30 km/h Limiter, GPS & Camera | Global | EU / China | 1 | $920 | $920 | 561,200 |
| `el-assembly-qa` | Elec./Safety | Final Assembly Labor & ENI-ABT Trials | Mali Local | Dialakorobougou | 4 | $1,150 | $4,600 | 2,806,000 |
| **Subtotal Common** | | **Mali: $25,140 \| Regional: $26,110 \| Import: $14,560** | | | | | **$65,810** | **40,144,100** |

### 5.2 Powertrain Specifics (Electric vs. Diesel)

| Option | ID | Part / Assembly | Origin Tier | Qty | Unit FOB | Ext. FOB (USD) | Ext. FOB (XOF) |
| :--- | :--- | :--- | :--- | :---: | ---: | ---: | ---: |
| **Electric** | `pw-lfp-pack` | IP65 LFP Battery Pack (144V, 96 kWh) + BMS | Global | 1 | $16,800 | $16,800 | 10,248,000 |
| **Electric** | `pw-pmsm-motor` | 50 kW PMSM Motor, Inverter & Reducer | Global | 1 | $5,400 | $5,400 | 3,294,000 |
| **Electric** | `pw-battery-enclosure` | IP65 Underfloor Steel Battery Cradle & Duct | Mali Local | 1 | $950 | $950 | 579,500 |
| **Electric** | `pw-solar-canopy` | 800 Wp Solar PV Panels + MPPT (3.2 kWp total) | Global | 4 | $780 | $3,120 | 1,903,200 |
| **Electric** | `pw-obc-charger` | 15 kW Depot Wallbox (380V EDM Compatible) | Global | 1 | $1,850 | $1,850 | 1,128,500 |
| **Electric Total** | | *Powertrain Subtotal* | | | | **$28,120** | **17,153,200** |
| **Diesel** | `pw-diesel-engine` | 3.8L Tier-3 Turbo Diesel (65 kW) + Gearbox | Global | 1 | $7,800 | $7,800 | 4,758,000 |
| **Diesel** | `pw-diesel-cooling` | Tropicalized Radiator & 110 L Fuel Tank | Mali Local | 1 | $1,450 | $1,450 | 884,500 |
| **Diesel** | `pw-diesel-aux` | Cyclonic Harmattan Pre-Cleaner & Exhaust | Regional | 1 | $520 | $520 | 317,200 |
| **Diesel Total** | | *Powertrain Subtotal* | | | | **$9,770** | **5,959,700** |

### 5.3 Landed Cost, Prototype vs. 5-Unit Batch Economics

| Cost Layer | Electric 1+3 (USD) | Electric 1+3 (XOF) | Diesel 1+3 (USD) | Diesel 1+3 (XOF) |
| :--- | ---: | ---: | ---: | ---: |
| Mali Local Fabrication & Assembly (0% uplift) | $26,090 | 15,914,900 | $26,590 | 16,219,900 |
| West Africa Regional (+10% UEMOA/ECOWAS freight) | $28,721 | 17,519,810 | $29,293 | 17,868,730 |
| Global Imports (+25% CIF sea + UEMOA CET + inland) | $52,163 | 31,819,125 | $27,950 | 17,049,500 |
| **Total Landed Direct Unit Cost** | **$106,974** | **65,253,835** | **$83,833** | **51,138,130** |
| **Batch of 5 Units** (+8% workshop overhead & tooling) | **$115,531** | **70,474,142** | **$90,540** | **55,229,180** |
| **Unit #1 Prototype** (+15% dedicated jigs, NRE & LCL freight) | **$123,020** | **75,042,200** | **$96,408** | **58,808,880** |

- **Dedicated Tooling Investment (One-Time):** ~$14,500 (8.85M XOF) for Sotuba chassis welding master jigs, 4WS alignment laser rig, and Thiès FRP seat molds (amortized across 5 units = $2,900/unit).

---

## 6. Pilot Financial & ROI Model (Bamako ACI 2000 – Parc National – Badalabougou)

### 6.1 Base-Case Operating Assumptions
- **Capacity & Utilization:** `54` seats × `65%` average occupancy = `35.1` passengers/trip.
- **Schedule:** `12` one-way trips/day (`6` round-trip loops × `15 km` = `90 km/day`), `300` operating days/year (`27,000 km/year`).
- **Ticket Fare:** `400 XOF` ($0.66) per passenger trip (competitive with air-conditioned urban shuttles and park entry packages).
- **Energy Rates (Bamako Grounded):** Commercial EDM electricity `95 XOF/kWh` (with ~22% offset from on-train `3.2 kWp` solar canopy); pump diesel `940 XOF/L` at `24 L/100 km`.

### 6.2 Annual Cash Flow & Payback Summary (Batch Unit Cost Basis)

| Financial Line Item | Electric 1+3 (USD/yr) | Electric 1+3 (XOF/yr) | Diesel 1+3 (USD/yr) | Diesel 1+3 (XOF/yr) |
| :--- | ---: | ---: | ---: | ---: |
| **Gross Annual Ticket Revenue** | **$82,859** | **50,544,000** | **$82,859** | **50,544,000** |
| Traction Energy / Fuel (`27,000 km`) | -$3,780 | -2,305,800 | -$10,260 | -6,258,600 |
| Driver & Conductor Crew (`380k XOF/mo`) | -$7,475 | -4,560,000 | -$7,475 | -4,560,000 |
| Annual Maintenance (`5%` of CapEx) | -$5,777 | -3,523,707 | -$4,527 | -2,761,459 |
| **Net Operating Cash Flow (EBITDA)** | **$65,827** | **40,154,493** | **$60,597** | **36,963,941** |
| **Simple Payback Period (on Batch CapEx)** | **~21.1 months** | **1.76 years** | **~17.9 months** | **1.49 years** |
| **5-Year Cumulative Net Profit (after CapEx)** | **+$213,604** | **+130.3M XOF** | **+$212,445** | **+129.6M XOF** |

**Strategic Takeaway:** While Diesel recovers its initial CapEx ~3 months sooner, the **Electric LFP + Solar Canopy** unit closes the CapEx gap within ~3.5 years through **$6,480/year (3.95M XOF/yr)** in fuel savings, achieves near-parity 5-year net profit, and unlocks zero-emission operation inside *Parc National du Mali* plus green-mobility donor/municipal financing.

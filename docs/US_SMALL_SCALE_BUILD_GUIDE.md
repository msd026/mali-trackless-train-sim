# Kala-Train Mini-US (1:2.5) — US Small-Scale Garage Build Guide

**Vehicle:** 1 Locomotive Tractor + 1–3 Articulated 4WS Ride-On Coaches (`1:2.5` engineering scale twin of the Mali Kala-Train M1)  
**Capacity:** 4 adults or 6 children per coach (`1+2` = 8 adults / 12 kids; `1+3` = 12 adults / 18 kids)  
**Build Footprint:** Fits inside a standard **20 × 20 ft US 2-car garage** (~110 weekend hours over 6 weeks)

---

## 1. Executive Summary & Build Cost Totals

Building a `1:2.5` ride-on prototype in a US garage de-risks the **4-wheel synchronized (4WS) crossed-pantograph steering geometry**, **drawbar hitch dynamics**, and **48V LFP + solar energy balance** for less than 8% of the full-size Mali prototype budget—while creating an event-ready ride-on train capable of earning `$175/hr` at private festivals and community events.

| Configuration | Parts Subtotal (USD) | Est. Shipping & Tax (+9%) | **DIY Garage Total (USD)** | Local Welding Shop (+$2,400) |
| :--- | ---: | ---: | ---: | ---: |
| **1+2 Electric** (48V 5 kW BLDC + 5.12 kWh LFP + 200W Solar) | $7,553 | $680 | **$8,233** | $10,633 |
| **1+2 Gas** (Predator 420cc 13 HP + 40-Series CVT + F-N-R) | $5,863 | $528 | **$6,391** | $8,791 |
| **1+3 Electric** (48V 5 kW BLDC + 5.12 kWh LFP + 200W Solar) | $9,021 | $812 | **$9,833** | $12,233 |
| **1+3 Gas** (Predator 420cc 13 HP + 40-Series CVT + F-N-R) | $7,331 | $660 | **$7,991** | $10,391 |

### Key Dimensional Envelope (Imperial & Metric)

| Specification | Tractor | Each Coach |
| :--- | :---: | :---: |
| **Overall Length** | `72.8"` (`1,850 mm`) | `80.7"` (`2,050 mm`) |
| **Overall Width** | `38.6"` (`980 mm`) | `38.6"` (`980 mm`) |
| **Wheelbase** | `49.2"` (`1,250 mm`) | `49.2"` (`1,250 mm`) |
| **Wheel Track** | `33.9"` (`860 mm`) | `33.9"` (`860 mm`) |
| **Ground Clearance** | `5.7"` (`145 mm`) | `5.7"` (`145 mm`) |
| **Curb / Gross Weight** | `365 lb` (`165 kg`) curb | `255 lb` (`115 kg`) curb / `805 lb` (`365 kg`) gross |
| **Tires & Hubs** | `16x6.50-8` 4-ply turf on 4-bolt `4x4"` | `16x6.50-8` 4-ply turf on 4-bolt `4x4"` |
| **Coupler / Drawbar** | `17.3"` (`440 mm`) rear hitch overhang | `19.0"` (`480 mm`) A-frame, `1-7/8"` ball @ `11.0"` (`280 mm`) |
| **Max Speed / Turning Radius** | `10 mph` (`16 km/h`) / `7.9 ft` (`2.4 m`) | Follows tractor arc within `<6"` (`<0.15 m`) |

---

## 2. Exact Garage Steel Cut List

All structural steel is weldable **A36 mild steel** (plus `5/8"` DOM tubing for steering tie-rods).  
Total steel for **1+2 train**: **`282.7 linear ft`** (**`500.7 lb`**). Total steel for **1+3 train**: **`382.5 linear ft`** (**`674.5 lb`**).

| Structural Member | Profile | Length (in) | Length (mm) | Qty Tractor | Qty / Coach | Wt Each (lb) | Notes |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| Tractor Main Frame Rails | `2"x2"x11ga (0.120")` A36 Sq Tube | `70.0"` | 1,778 | 2 | 0 | 17.8 | Plus front/rear bumper plates -> `72.8"` OAL |
| Coach Main Frame Rails | `2"x2"x11ga (0.120")` A36 Sq Tube | `78.0"` | 1,981 | 0 | 2 | 19.8 | Plus rear hitch plate -> `80.7"` OAL |
| Frame Cross-Members | `1.5"x1.5"x11ga (0.120")` A36 | `22.0"` | 559 | 5 | 6 | 4.0 | Welded flush for `26.0"` outer frame width |
| Steerable Axle Beam Tubes | `2"x2"x3/16" (0.188")` A36 | `28.0"` | 711 | 2 | 2 | 10.1 | Heavy `3/16"` wall resists kingpin torque |
| A-Frame Drawbar Legs | `2"x2"x11ga (0.120")` A36 | `21.0"` | 533 | 0 | 2 | 5.3 | Converges at `26°` to `1-7/8"` ball coupler |
| 4WS Crossed Diagonal Tie-Rods | `5/8" OD x 0.120"` DOM Tube | `52.0"` | 1,321 | 2 | 2 | 2.8 | `1/2"-20` LH/RH weld bungs for counter-steer |
| Axle Steering Cross-Links | `5/8" OD x 0.120"` DOM Tube | `22.0"` | 559 | 2 | 2 | 1.2 | Links left/right Ackermann spindle arms |
| Canopy & Roll-Frame Uprights | `1"x1"x14ga (0.083")` A36 | `50.0"` | 1,270 | 4 | 6 | 4.3 | Socketed into frame; `65.0"` canopy height |
| Canopy Roof Side Rails | `1"x1"x14ga (0.083")` A36 | `74.0"` | 1,880 | 1 | 2 | 6.4 | Tractor trimmed to `52"`; coach full `74"` |
| Canopy Cross Bows | `1"x1"x14ga (0.083")` A36 | `36.0"` | 914 | 3 | 4 | 3.1 | Supports 200W solar panel / Sunbrella top |
| Battery / Engine Cradle | `1.5"x1.5"x11ga (0.120")` A36 | `22.0"` | 559 | 4 | 0 | 4.0 | Drop cradle for 48V 100Ah LFP or 420cc |
| Gussets, Bellcranks & Hangers | `1/4" (0.250")` A36 Plate | `6.0"` | 152 | 12 | 12 | 1.7 | `4"x6"` blanks for corners & steering arms |

---

## 3. Itemized US Vendor Bill of Materials (BOM)

### 3.1 Common Chassis, Steering, Suspension, Brakes & Bodywork (`powertrainFilter: 'all'`)

| ID | Part / Kit | Vendor | SKU / Search Term | Qty (1+2) | Unit Cost | Ext. (1+2) | Ext. (1+3) |
| :--- | :--- | :--- | :--- | :---: | ---: | ---: | ---: |
| `us-steel-rails` | A36 Steel Tube Kit (`2x2`, `1.5x1.5`, `3/16` axle) | **Metals Depot** | `TSQ2211` / `TSQ151511` | 3 | $195 | $585 | $780 |
| `us-steel-canopy` | Canopy Tube (`1x1 14ga`) & `1/4"` Plate | **Metals Depot** | `TSQ1114` / `HRS144` | 3 | $95 | $285 | $380 |
| `us-coupler-hitch` | `1-7/8"` A-Frame Coupler & Safety Chains | **Harbor Freight** | Haul-Master 1-7/8 Coupler | 2 | $48 | $96 | $144 |
| `us-tractor-ball` | Rear Hitch Tongue & `1-7/8"` Chrome Ball | **Tractor Supply** | Carry-On 1-7/8 Ball 3/4" | 1 | $32 | $32 | $32 |
| `us-4ws-dom-heim` | 4WS `5/8"` DOM + `1/2"-20` LH/RH Heims | **Speedway Motors** | `91034525` / `1756050` | 3 | $135 | $405 | $540 |
| `us-spindles-hubs` | `3/4"` Weld-On Spindles & `4x4"` Hubs (Pair) | **BMI Karts** | `400055` / `4x4 Hub 3/4` | 6 | $85 | $510 | $680 |
| `us-steer-column` | Steering Rack, Column, U-Joint & `13"` Wheel | **GoPowerSports** | Kart Steering Rack Kit | 1 | $145 | $145 | $145 |
| `us-tires-wheels` | `16x6.50-8` Turf Tires + `4x4"` Wheels (Set 4) | **Northern Tool** | Ironton 16x6.50-8 4-Bolt | 3 | $180 | $540 | $720 |
| `us-leaf-springs` | `1,000 lb` Slipper Leaf Springs & Hangers (4x) | **Tractor Supply** | 20.5" 3-Leaf Slipper | 3 | $115 | $345 | $460 |
| `us-tractor-brakes` | Dual Hydraulic Disc Brake Master + Calipers | **BMI Karts** | Dual Caliper Hyd Disc Kit | 1 | $185 | $185 | $185 |
| `us-coach-brakes` | `7"` Electric Trailer Brakes + Breakaway Kit | **Speedway Motors** | 7" Electric Trailer Brake | 2 | $145 | $290 | $435 |
| `us-fasteners-misc` | Grade 8 Bolts, Nylocs, Bronze Bushings, Zerks | **McMaster-Carr** | Grade 8 / SAE 841 Sleeve | 3 | $75 | $225 | $300 |
| `us-body-decking` | `3/4"` Exterior Plywood, Bench Slats & Paint | **Home Depot / Lowe's** | 3/4" Ext Ply + Rust-Oleum | 3 | $150 | $450 | $600 |
| `us-canopy-fabric` | UV Canopy Top, Grab Rails & Safety Chains | **Harbor Freight** | Canvas Canopy + Chains | 3 | $85 | $255 | $340 |
| `us-lighting-harness` | 12V LED Lights, Amber Strobe & 4-Flat Loom | **Tractor Supply** | LED Trailer Kit + Strobe | 3 | $75 | $225 | $300 |
| **Subtotal Common** | | | | | | **$4,573** | **$6,041** |

### 3.2 Powertrain Options (Electric 48V LFP vs. Predator 420cc Gas)

| Option | ID | Component | Vendor | Qty | Unit Cost | Ext. Cost |
| :--- | :--- | :--- | :--- | :---: | ---: | ---: |
| **Electric** | `us-ev-transaxle` | 48V 5 kW BLDC Differential Transaxle + 350A Controller | **BatteryHookup / GoPowerSports** | 1 | $1,120 | $1,120 |
| **Electric** | `us-ev-battery` | Vatrer 48V 100Ah (5.12 kWh) LiFePO4 + 200A BMS | **Vatrer / BatteryHookup** | 1 | $1,350 | $1,350 |
| **Electric** | `us-ev-charger` | 48V 18A Smart Charger (110V) + 48V->12V Converter | **Vatrer** | 1 | $215 | $215 |
| **Electric** | `us-ev-solar` | Renogy 200W Solar Canopy Panel + Boost MPPT | **Renogy** | 1 | $295 | $295 |
| **Electric Subtotal** | | *Zero emissions, silent indoor/park operation, ~24 mi range* | | | | **$2,980** |
| **Gas** | `us-gas-engine` | Predator 420cc (13 HP) Electric-Start OHV Engine | **Harbor Freight** | 1 | $420 | $420 |
| **Gas** | `us-gas-cvt-fnr` | 40-Series Torque Converter CVT + F-N-R Gearbox | **BMI Karts** | 1 | $485 | $485 |
| **Gas** | `us-gas-live-axle` | `1"` Live Rear Axle Kit, 60T Sprocket & U1 Battery | **GoPowerSports** | 1 | $385 | $385 |
| **Gas Subtotal** | | *Lower CapEx (-$1,690), ~59 mi range, local parts* | | | | **$1,290** |

---

## 4. 4WS Crossed-Rod Alignment Instructions

The entire purpose of the 1:2.5 prototype is proving **zero-electronics mechanical 4WS tracking**:
1. **Center Both Axles:** Clamp a straight `6 ft` aluminum level against the outside face of the front and rear `16x6.50-8` tires on Coach #1. Adjust the `22"` front and rear cross-links until both axles have `0°` to `1/8"` toe-in.
2. **Center the Drawbar Bellcrank:** Pin the A-frame drawbar straight along the coach centerline (`0°` hitch angle). Lock the front central bellcrank at exact dead-center.
3. **Install Crossed Diagonal Tie-Rods:** Run the two `52"` `5/8"` DOM rods in an **X-pattern** from the front axle left/right steering arms to the rear axle opposite-side steering arms (Left-Front → Right-Rear, Right-Front → Left-Rear).
4. **Verify Equal Counter-Steer (`+α / -α`):** Turn the drawbar **`+30°` left**. Measure both front and rear tire angles with a digital angle gauge: front wheels should read **`+30°`**, and rear wheels must read **`-30° ± 1°`**. Adjust the LH/RH `1/2"-20` Heim joints to equalize left vs. right lock.
5. **Driveway Chalk S-Curve Test:** Lay out a **`7.5 ft` (`2.3 m`) wide** corridor of cones forming opposing `11.2 ft` (`3.4 m`) radius turns. Wet the front tractor tire with chalk water, drive through at `5 mph`, and verify all coach tires stay inside the `7.5 ft` lane (`<6"` off-tracking). Pull the rear steering lock pin to compare `2ws-standard` mode—you will immediately see Coach #2 climb the inner cones!

---

## 5. Garage Tools Checklist

- **Welding & Cutting:** `140A–180A` MIG welder (`0.030"` ER70S-6 wire + C25 shielding gas, or flux-core for frame), `4.5"` angle grinder with cutoff & flap discs, `14"` abrasive/carbide chop saw.
- **Layout & Alignment:** Two `8 ft` level sawhorses, four `6-ton` jack stands, `90°` magnetic welding squares, framing square, digital angle finder, string line / chalk line.
- **Drilling & Assembly:** Cordless drill + cobalt step bit (`1/4"` to `3/4"`), `1/2"-20` tap & die (for cleaning Heim threads), torque wrench (`20–150 ft-lb`), SAE socket/wrench set (`3/8"` to `7/8"`), hydraulic brake bleeder, digital multimeter.

---

## 6. 6-Week Weekend Garage Build Schedule (~110 Hours)

| Week | Focus | Est. Hours | Key Tasks | Verification Gate |
| :--- | :--- | :---: | :--- | :--- |
| **Week 1** | Steel Cut & Jig Setup | 14 h | Order Metals Depot/BMI/EV kits; set up level sawhorse jig; cut & deburr all `2x2"` and `1.5x1.5"` tubes. | Diagonal corner check within `1/8"`. |
| **Week 2** | Frame & Axle Welding | 20 h | Weld tractor & coach ladder frames, `1/4"` gussets, `3/4"` spindle brackets, and slipper leaf-spring hangers. | Bare chassis rolls straight on turf tires; `11.0"` hitch height. |
| **Week 3** | 4WS Linkage & Hitches | 18 h | Weld `1-7/8"` A-frame drawbars; thread/weld `5/8"` DOM crossed tie-rods with `1/2"-20` Heims. | `+30°` front drawbar yields `-30° ± 1°` rear counter-steer. |
| **Week 4** | Powertrain & Brakes | 22 h | Install 48V 5 kW transaxle + 100Ah LFP (or Predator 420cc + CVT + F-N-R); plumb tractor disc + 12V coach drum brakes. | Jack-stand drive test + breakaway lanyard locks coach brakes. |
| **Week 5** | Deck, Benches & Canopy | 20 h | Prime/paint frames; bolt `3/4"` plywood deck, slatted benches, safety chains, socketed canopy & 200W Renogy solar. | Static load test (`700 lb`/coach) holds `>=4.5"` clearance. |
| **Week 6** | S-Curve & Validation | 16 h | Calibrate Heim lengths on `7.5 ft` driveway S-curve; compare 4WS vs 2WS chalk tracks; validate `10 mph` cap & braking. | Zero cone strikes on `1+2` & `1+3` train; log Mali 1:1 data. |

---

## 7. Safety & Private-Property Operating Notes

- **Operating Jurisdiction:** Not FMVSS/DOT street-legal for public highways; operate strictly on **private property**, closed parks, HOA streets with parade permits, pumpkin patches, zoos, and festivals.
- **Speed & Slope Limits:** Enforce `10 mph` (`16 km/h`) electronic controller throttle cap (or mechanical governor screw on Predator 420cc). Never operate on side-slopes `>8°` or grades `>10%`.
- **Breakaway & Chain Redundancy:** Always attach crossed safety chains and the 12V breakaway brake lanyard between every unit before loading passengers.
- **Event Insurance:** Secure commercial general liability / amusement ride rider (~`$120/mo`) prior to paid public events.

---

## 8. Scale-Up Bridge to Mali 1:1 Commercial Production

| Parameter | US Garage Prototype (`1:2.5`) | Mali Commercial (`1:1`) | Engineering Scaling Relationship |
| :--- | :---: | :---: | :--- |
| **Wheelbase** | `1.25 m` (`49.2"`) | `3.20 m` (`126"`) | `2.56×` linear geometric ratio |
| **Track Width / Width** | `0.86 m` / `0.98 m` | `1.85 m` / `2.05 m` | Identical `~1.95:1` track-to-wheelbase ratio |
| **4WS Mechanism** | `5/8"` DOM + `1/2"-20` Heims | `42CrMo4` rods + `M20` Heims | Direct kinematic verification (`<0.15 m` -> `<0.30 m` off-track) |
| **Traction Powertrain** | 48V 5 kW BLDC + 5.12 kWh LFP | 144V 50 kW PMSM + 96 kWh LFP | Validates LFP BMS & solar MPPT boost behavior |
| **Braking Architecture** | Hydraulic front + 12V electric trailer drums | Dual-circuit tractor + proportional electric coach brakes | Proves breakaway & proportional trailer deceleration before DNT/ANASER testing |
| **Primary Fab Method** | `180A` MIG welder in home garage | `250A+` MIG jigs in Bamako ZI Sotuba | Same modular ladder-frame welding sequence & sub-assembly workflow |

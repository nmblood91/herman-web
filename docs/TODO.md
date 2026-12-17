# Herman to-do

The one list of everything still open: for the guide, the videos, the CAD, the shop and the BOM. When something gets done, tick it and add the date. When something new comes up, add it here, not only in a plan's notes.

Gathered 2026-12-17 from the guide's `<Todo>` notes, the video outlines' notes, the code, and GreenThumb's BOM and parts list.

**Who:** **Nick** means only Nick can do it (filming, measuring, deciding). **Claude** means Claude can do it once the input is there.

## Soon (Nick's priorities)

- [ ] **Script every build-step video, then start filming.** Maker track first, then the Ready track. See [Scripts](#scripts) below.
- [ ] **3D printed pot covers** for the four pots, for looks. Put them in the commercial too. *Nick: the pot size.*
- [ ] **3D printed support rings** between the floor and the bottom shelf, because full pots get heavy. *Nick: the gap under the shelf.*

## Scripts

The pattern: Nick dictates a take, and Claude writes the script in `docs/nicks-video-outlines/` and fixes the step page to match.

### Maker track

- [x] 1. Prepare: [prepare.md](nicks-video-outlines/prepare.md) (2026-12-17; one video for both kits)
- [ ] 2. Buy parts and electronics: [stub](nicks-video-outlines/buy-the-parts.md). A screen recording, no camera, so it can wait
- [x] 3. Buy and assemble the VITTSJÖ: [assemble-the-shelf.md](nicks-video-outlines/assemble-the-shelf.md) (2026-12-17)
- [x] 4. Print the parts and fit the inserts: [print-the-parts.md](nicks-video-outlines/print-the-parts.md)
- [x] 5. Flash the motion board: the [Flashing a Pico](nicks-video-outlines/skills/flashing-a-pico.md) script
- [x] 6. Flash the Pi's SD card: the [Flashing an SD card](nicks-video-outlines/skills/flashing-an-sd-card.md) script
- [x] 7. Wire the board's screw terminals: [wire-the-screw-terminals.md](nicks-video-outlines/wire-the-screw-terminals.md) (2026-12-17)
- [ ] 8. Wire the power, in the empty box (swapped with Install the boards, 2026-12-17): the DC jack part is [scripted](nicks-video-outlines/wire-the-dc-jack.md); the Wagos, fuse and busbar aren't
- [ ] 9. Install the boards: now ends with the board's power leads into the busbar and the first power-up
- [ ] 10. Install the sensor hub
- [ ] 11. Fit the LED harness
- [ ] 12. Install the software
- [ ] 13. Set the sensor addresses
- [ ] 14. Seal the sensors
- [ ] 15. Wire and test the sensors
- [x] 16. Wire the LED strip: [wire-the-led-strip.md](nicks-video-outlines/wire-the-led-strip.md)
- [ ] 17. Stick the LED strip to the shelf
- [ ] 18. Wire the home switch
- [ ] 19. Build the gantry harness
- [ ] 20. Wire the pump
- [ ] 21. Build the carriage
- [x] 22. Fit the rail: [fit-the-rail.md](nicks-video-outlines/fit-the-rail.md)
- [ ] 23. Build the gantry: motor, home switch and idlers. Split into sub-steps, see [the plan](nicks-video-outlines/build-the-gantry.md)
- [ ] 24. Mount the modules
- [ ] 25. Route the cables and tube
- [ ] 26. Connect the modules
- [ ] 27. Set up the reservoir and tube
- [x] 28. Fit and tension the belt: [tension-the-belt.md](nicks-video-outlines/tension-the-belt.md)
- [ ] 29. First home
- [ ] 30. Give Herman eyes

### Ready track

Shares Prepare and the final install with the Maker track. Its own steps:

- [ ] Unpack the kit
- [ ] Connect to Wi-Fi (waits on the Wi-Fi decision below)

### Set up and care

- [ ] Open the app
- [ ] Mix the soil and calibrate the sensors
- [ ] Set up your plants
- [ ] Measure the pump
- [ ] Set the lights
- [ ] Turn on auto-watering
- [ ] Routine care

### Step videos and skill videos (decided 2026-12-17)

From step 7 on, a step video is a fast "what goes where" take, and each skill gets its own short video. Free samples are rare: the belt and the DC jack stay, because the build itself is the best example of each.

- [x] The DC jack video stays the terminal soldering skill and a free sample (2026-12-17).
- [ ] **Heat shrink 101:** a new short skill video showing a range of uses. *Nick: the take.*
- [ ] After shooting, revisit the other one-take videos that also serve a skill: the LED strip (pad soldering), Print the parts, and Fit the rail. Decide whether each skill gets its own video, and which stay Explore sneak peeks.

### Skill scripts written without a take

- [ ] Flashing a Pico: written from the build step. *Nick: record a take, or approve it as is.*
- [ ] Connecting to the Pi with SSH: written from the outline. *Nick: record a take, or approve it as is.*

## Measurements and facts (Nick)

- [ ] **Belt** length to cut.
- [ ] **DC jack** lead lengths, and which lug is +.
- [ ] **DC jack nut** size (about 13 mm?), so the printed wrench can be modelled.
- [ ] **Screw terminal** lead lengths, from each terminal to its Wago or lever nut.
- [x] **Ferruled leads:** four, two sets of two (Nick, 2026-12-17).
- [ ] **Gantry harness** length, and how much to leave free at the box.
- [ ] **LED strip** heat shrink size and length for the three joints.
- [ ] **Sensor seal** heat shrink: the three sizes, their lengths and order, and how much cable end to leave free.
- [ ] **VITTSJÖ** footprint and height, and the clearance Herman needs around it.
- [ ] **Rail** height above the bottom shelf, and where each holder rear screws to the frame.
- [ ] **Cable chain bracket:** its distance from the right end and the back edge, and its screws (size, length, pilot drill).
- [ ] **Carriage wheels:** the order of wheel, spacer and nut, and the eccentric nuts' size.
- [ ] **Lid** filament-change layers, for a printer without multicolour.
- [ ] **Lever connector** strip lengths, checked on the real parts (and which Wago series and lever nut brand).
- [ ] **Hairdryer test:** does one shrink the heat shrink? Before saying it on camera.
- [ ] **Buy the parts:** say the Pi 3 A+ is in production until 2030, or not? Does the hardware kit check belong here or in Unpack the kit?
- [ ] **SSH:** check that `sudo apt update` doesn't ask for a password on the filmed Pi.

## Decisions (Nick)

- [ ] **How a Ready Kit or Boards Pack joins the customer's Wi-Fi.** Preload it at checkout (collects a password), a setup hotspot (needs building), or the customer reflashes the card. "Connect to Wi-Fi" is written once this is decided.
- [ ] **How Printed Parts Pack and Ready Kit buyers choose colours,** and which colours are offered.
- [ ] **The print download:** one 3MF, a set of STLs, or both. (Claude's suggestion: both.)
- [ ] **How DIY buyers get the software:** a public repo, or in the download? The install step's clone line follows.
- [ ] **Fit the rail:** does fixing the holder rears to the frame open the rail video, or belong to another step?
- [x] ~~**No bottom shelf** (an idea).~~ Dropped for now (Nick, 2026-12-17): the cable chain's bracket screws to the bottom shelf. The guide no longer mentions it.

## CAD and printing

- [x] **Insert hole sizes** final: M3 Ø5.5, M4 Ø6.1, M5 Ø7.8, depths as before. The test block and every part updated, STEPs re-exported (2026-12-17).
- [ ] **Insert length and outer Ø:** measure one of each with calipers for INSERTS.md.
- [ ] **DC jack wrench:** model it once the nut size is known.
- [ ] **Eccentric nut wrench:** size and model.
- [x] **T-nut pick:** rebuilt in SolidCraft as `cad\T-nut pick.sc`, with `prints\T-nut pick.step` (2026-12-17). The old `tnut pick.stl` can go.
- [ ] **Camera module mount** (paid add-on): design and weigh.
- [ ] **Insert test block:** weigh it.
- [ ] **Pot covers** and **support rings:** see Soon.

## Guide pages: photos and missing detail

Each of these is a `<Todo>` on the page. Most need photos or measurements from the real build.

- [ ] **Assemble the shelf:** which screw stays out, with a photo (Nick, once he has the VITTSJÖ). Fitting the support rings, once they exist.
- [ ] **Prepare:** a buy link for each tool. (The heat-set insert tip's Amazon link is the first one needed.)
- [ ] **Buy the parts:** a link for each part, in `src/data/shopping.ts`.
- [ ] **Unpack the kit:** the final packing list, with a photo of each hardware bag.
- [ ] **Build the carriage:** the wheel assembly, with photos.
- [ ] **Fit the rail:** the mounting procedure, with photos.
- [ ] **Build the gantry:** the assembly part by part, a photo for each stage.
- [ ] **Fit and tension the belt:** a photo of the belt routed and clamped.
- [ ] **Install the boards:** where each board sits, its screws, a photo.
- [ ] **Install the sensor hub:** how many screws, and a photo.
- [ ] **Mount the modules:** where the box mounts and its screws; how the sub hubs mount, with a photo.
- [ ] **Route the cables:** each cable's route, the clip positions, the slack at the box.
- [ ] **Mix the soil:** the three recipes from GreenThumb's SOIL_PROFILES.md, with photos.
- [ ] **Open the app:** each tab at launch, with a screenshot.

## Probably out of date (check)

- [ ] **Routine care** says updates are an SSH command and asks whether the app needs an update button. GreenThumb's ROADMAP says the .deb package and the **Hold to update** button exist (2026-12-10). Rewrite the step to match.
- [ ] **Install the software** may also need updating for the package.
- [ ] **GreenThumb PRINTED_PARTS.md** print settings say "PLA or PETG" and "supports only where a part needs them". The guide now says PLA, no supports.

## Shop and pricing

- [ ] Hours per pack, and shipping quotes, for the price sheet.
- [ ] Replace "Price coming soon" with real prices when they're set (drafts are in `fixtures/products.json`).

## BOM (GreenThumb)

- [ ] Fill in the `TBD` unit prices from real invoices: googly eyes, heat shrink, 18 AWG wire and ferruled leads, the strip's 3-core wire, superglue, the cable chain bracket screws.

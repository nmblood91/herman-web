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

To see it all at a glance, run `npm run dev` and open `/dev/tracker/`.

Each video line: the checkbox is the **script**, then three marks: **filmed**, **edited** and **YouTube** (posted). ☐ is not yet; when one is done, change it to ☑ and add the date, e.g. `filmed ☑ 2026-12-20`. Once a video is on YouTube, its id also goes in the step's frontmatter (or `src/data/explore.ts` for the Explore videos).

### Maker track

- [x] 1. Prepare: [prepare.md](nicks-video-outlines/prepare.md) (2026-12-17; one video for both kits) · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 2. Buy parts and electronics: [stub](nicks-video-outlines/buy-the-parts.md). A screen recording, no camera, so it can wait · filmed ☐ · edited ☐ · YouTube ☐
- [x] 3. Buy and assemble the VITTSJÖ: [assemble-the-shelf.md](nicks-video-outlines/assemble-the-shelf.md) (2026-12-17) · filmed ☐ · edited ☐ · YouTube ☐
- [x] 4. Print the parts and fit the inserts: [print-the-parts.md](nicks-video-outlines/print-the-parts.md) · filmed ☐ · edited ☐ · YouTube ☐
- [x] 5. Flash the motion board: the [Flashing a Pico](nicks-video-outlines/skills/flashing-a-pico.md) script · filmed ☐ · edited ☐ · YouTube ☐
- [x] 6. Flash the Pi's SD card: the [Flashing an SD card](nicks-video-outlines/skills/flashing-an-sd-card.md) script · filmed ☐ · edited ☐ · YouTube ☐
- [x] 7. Wire the board's screw terminals: [wire-the-screw-terminals.md](nicks-video-outlines/wire-the-screw-terminals.md) (2026-12-17) · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 8. Wire the power, in the empty box (swapped with Install the boards, 2026-12-17): starts by gluing the three Wagos into their marked recesses (+, − and L−, carved 2026-12-17); the DC jack part is [scripted](nicks-video-outlines/wire-the-dc-jack.md); the Wago gluing, fuse and busbar still need a take · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 9. Install the boards: now ends with the board's power leads into the busbar and the first power-up · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 10. Install the sensor hub · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 11. Fit the LED harness · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 12. Install the software · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 13. Set the sensor addresses · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 14. Seal the sensors · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 15. Wire and test the sensors · filmed ☐ · edited ☐ · YouTube ☐
- [x] 16. Wire the LED strip: [wire-the-led-strip.md](nicks-video-outlines/wire-the-led-strip.md) · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 17. Stick the LED strip to the shelf · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 18. Wire the home switch · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 19. Build the gantry harness · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 20. Wire the pump · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 21. Build the carriage · filmed ☐ · edited ☐ · YouTube ☐
- [x] 22. Fit the rail: [fit-the-rail.md](nicks-video-outlines/fit-the-rail.md) · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 23. Build the gantry: motor, home switch and idlers. Split into sub-steps, see [the plan](nicks-video-outlines/build-the-gantry.md) · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 24. Mount the modules · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 25. Route the cables and tube · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 26. Connect the modules · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 27. Set up the reservoir and tube · filmed ☐ · edited ☐ · YouTube ☐
- [x] 28. Fit and tension the belt: [tension-the-belt.md](nicks-video-outlines/tension-the-belt.md) · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 29. First home · filmed ☐ · edited ☐ · YouTube ☐
- [ ] 30. Give Herman eyes · filmed ☐ · edited ☐ · YouTube ☐

### Ready track

Shares Prepare and the final install with the Maker track. Its own steps:

- [ ] Unpack the kit · filmed ☐ · edited ☐ · YouTube ☐
- [x] Connect to Wi-Fi: [connect-to-wifi.md](nicks-video-outlines/connect-to-wifi.md) (2026-12-27; written from the decision, no take yet). Also the Boards Pack's step in the Maker track. Films once the setup hotspot is built · filmed ☐ · edited ☐ · YouTube ☐

### Set up and care

- [ ] Open the app · filmed ☐ · edited ☐ · YouTube ☐
- [ ] Mix the soil and calibrate the sensors · filmed ☐ · edited ☐ · YouTube ☐
- [ ] Set up your plants · filmed ☐ · edited ☐ · YouTube ☐
- [ ] Measure the pump · filmed ☐ · edited ☐ · YouTube ☐
- [ ] Set the lights · filmed ☐ · edited ☐ · YouTube ☐
- [ ] Turn on auto-watering · filmed ☐ · edited ☐ · YouTube ☐
- [ ] Routine care · filmed ☐ · edited ☐ · YouTube ☐

### Explore and skill videos

The videos that aren't a build step. A skill that's shot as part of a step video (the DC jack, the LED strip, Print the parts, Fit the rail, the belt, flashing the Pico and the SD card) is tracked on that step, not here.

- [x] What is Herman? (Explore): [01-what-is-herman.md](nicks-video-outlines/01-what-is-herman.md) · filmed ☐ · edited ☐ · YouTube ☐
- [x] Skills overview (Explore): [02-skills-overview.md](nicks-video-outlines/02-skills-overview.md) · filmed ☐ · edited ☐ · YouTube ☐
- [x] Low voltage safety: [low-voltage-safety.md](nicks-video-outlines/skills/low-voltage-safety.md) · filmed ☐ · edited ☐ · YouTube ☐
- [x] Stripping wire: [stripping-wire.md](nicks-video-outlines/skills/stripping-wire.md) · filmed ☑ 2026-12-17 · edited ☐ · YouTube ☐
- [x] Lever connectors: [lever-connectors.md](nicks-video-outlines/skills/lever-connectors.md) · filmed ☑ 2026-12-17 · edited ☐ · YouTube ☐
- [x] Screw terminals: [screw-terminals.md](nicks-video-outlines/skills/screw-terminals.md) · filmed ☑ 2026-12-18 · edited ☐ · YouTube ☐
- [ ] Heat shrink 101: [heat-shrink.md](nicks-video-outlines/skills/heat-shrink.md), first draft script, waiting on Nick's take · filmed ☐ · edited ☐ · YouTube ☐
- [x] Reading polarity and pin numbers: [reading-polarity-and-pin-numbers.md](nicks-video-outlines/skills/reading-polarity-and-pin-numbers.md) · filmed ☐ · edited ☐ · YouTube ☐
- [x] Moving a wire between JST XH connectors: [moving-a-wire-between-jst-xh-connectors.md](nicks-video-outlines/skills/moving-a-wire-between-jst-xh-connectors.md) · filmed ☑ 2026-12-18 · edited ☐ · YouTube ☐
- [x] Connecting to the Pi with SSH: [ssh-into-the-pi.md](nicks-video-outlines/skills/ssh-into-the-pi.md) · filmed ☐ · edited ☐ · YouTube ☐
- [x] Setting heat-set inserts: [setting-heat-set-inserts.md](nicks-video-outlines/skills/setting-heat-set-inserts.md) · filmed ☑ 2026-12-18 · edited ☐ · YouTube ☐
- [x] Bridging a solder pad: [bridging-a-solder-pad.md](nicks-video-outlines/skills/bridging-a-solder-pad.md) · filmed ☐ · edited ☐ · YouTube ☐

### Step videos and skill videos (decided 2026-12-17)

From step 7 on, a step video is a fast "what goes where" take, and each skill gets its own short video. Free samples are rare: the belt and the DC jack stay, because the build itself is the best example of each.

- [x] The DC jack video stays the terminal soldering skill and a free sample (2026-12-17).
- [ ] **Heat shrink 101:** a short skill video on the LED strip, filmed straight after its soldering (2026-12-18). *Nick: the take.*
- [x] The LED strip video is a guide step, not a free sample (2026-12-18).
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
- [ ] **VITTSJÖ** footprint and height, and the clearance Herman needs in front and above. Side to side: at least 45 in for the shelf and the jug (Nick, 2026-12-23; in Before you start).
- [ ] **Rail** height above the bottom shelf, and where each holder rear screws to the frame.
- [ ] **Cable chain bracket:** its distance from the right end and the back edge, and its screws (size, length, pilot drill).
- [ ] **Carriage wheels:** the order of wheel, spacer and nut, and the eccentric nuts' size.
- [ ] **Lid** filament-change layers, for a printer without multicolour.
- [ ] **Lever connector** strip lengths: Wago 11 mm, confirmed on camera 2026-12-17. Still to name: the Wago series and the lever nut brand.
- [ ] **Hairdryer test:** does one shrink the heat shrink? Before saying it on camera.
- [ ] **Buy the parts:** say the Pi 3 A+ is in production until 2030, or not? Does the hardware kit check belong here or in Unpack the kit?
- [ ] **SSH:** check that `sudo apt update` doesn't ask for a password on the filmed Pi.

## Decisions (Nick)

- [x] **How a Ready Kit or Boards Pack joins the customer's Wi-Fi:** a **setup hotspot** (Nick, 2026-12-27). With no working Wi-Fi, Herman broadcasts a password-protected `Herman-Setup-…` network; the customer joins it from their phone, types their Wi-Fi name and password on the setup page, and Herman switches over. It comes back on its own when Herman can't reach its network, so it's also the recovery path. Ruled out: preloading at checkout (collects customers' Wi-Fi passwords, against the privacy spec, and a typo or new router can't be fixed) and reflashing the card (wipes the preinstalled software, needs a card reader). Bluetooth setup from a phone app can come later. "Connect to Wi-Fi" is written around it, and is now in the Maker track too, for a Boards Pack box; a box built in the Maker track skips it.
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
- [x] **Customizer: the lid stays white in the Water and Motor end views** (found 2026-12-22; done 2026-12-23: all four views re-rendered into `cad\renders\reshoot\lid-1223`). The box lid shows in those two shots, but only Face and Whole planter get masks for the lid's raised parts, so the "Herman" lettering, border and inlays never take a colour. *Do on the laptop, which has the CAD (`Documents\herman\cad`).* Steps:
  1. Add `water` and `motor` to `lidViews` in `scripts/color-preview.cjs`, and set `lid: true` on both views in `src/data/colors.ts`.
  2. Open `cad\renders\assembly-renders.sc`, update links, take a checkpoint, and run `node scripts/color-preview.cjs batches <folder>`.
  3. With the `water` and `motor` cameras from `scripts/guide-renders.json`, render all five passes for each view: `base`, `a`, `b`, `c` and `d`. Do all five, not just `c` and `d`, so the masks line up with the base images if any part has changed since 16 Dec. Restore the checkpoint afterwards.
  4. Run `node scripts/color-preview.cjs images <folder>`. The script's `images` step reads all four views' renders, so first copy the existing `hero` and `face` renders into that folder or re-render those two as well. Then check `/customize/` with a few lid styles.
- [x] **The desktop is the hub: move the CAD onto it** (decided 2026-12-27; done 2026-12-27). The desktop shares `C:\Users\Higgins\Craft\herman` (with `cad`, `renders` and `footage` folders) on the home network as `\\DESKTOP-NCQVATM\herman` (also `\\192.168.1.149\herman`). Only the desktop's `Higgins` account has access, and only on Private networks. The desktop no longer sleeps on mains power. Its side was set up 2026-12-27. The code repos stay in git: pull before work and push after. Never have the same `.sc` file open on both machines. *Do on the laptop:* **Laptop side done 2026-12-27** (steps 1–4 and the prints copy in 7); desktop side done the same day: `assembly-renders.sc` opens from the hub with every link found (they're relative), its links are updated and saved, and step 6 is done. The laptop's old copies (`Documents\herman\cad` and `Documents\3d prints (old)`) were deleted 2026-12-27. The laptop's account is `BigCheese`, not `Higgins`, so `C:\Users\Higgins` on the laptop holds only the links.
  1. ✓ (2026-12-27) Make sure the laptop's network is set to Private (Settings › Network › the connection › Private).
  2. ✓ (2026-12-27) In File Explorer, open `\\DESKTOP-NCQVATM\herman`. Sign in as `DESKTOP-NCQVATM\Higgins` with the desktop's password, and tick "Remember my credentials".
  3. ✓ (2026-12-27: 181 files, 180 MB, all hashes match) Copy everything inside `Documents\herman\cad` into the share's `cad` folder. Keep the laptop's copy until the desktop has opened `cad\renders\assembly-renders.sc` and updated its links.
  4. ✓ (2026-12-27) Link the same path on the laptop: if `C:\Users\Higgins\Craft\herman` already exists there, rename it first. Then, in an admin Command Prompt, run `mklink /D C:\Users\Higgins\Craft\herman \\DESKTOP-NCQVATM\herman`. Both machines then see the CAD at `C:\Users\Higgins\Craft\herman\cad`, so the scene's links work on either.
  5. Optional: save footage from the bench camera straight into the share's `footage` folder.
  6. ✓ (2026-12-27) Then: point `docs/renders.md` and the README at `C:\Users\Higgins\Craft\herman\cad`. (Only `docs/renders.md` named the old path.)
  7. **The 3D prints folder too** (shared 2026-12-27). The desktop also shares `C:\Users\Higgins\3d prints` as `\\DESKTOP-NCQVATM\3d-prints`: about 6 GB of STL, 3MF and other print files, again for the desktop's `Higgins` account only. If the laptop has its own `C:\Users\Higgins\3d prints`, copy into the share anything the desktop's copy lacks, then rename the laptop's folder to `3d prints (old)`. Then, in an admin Command Prompt, run `mklink /D "C:\Users\Higgins\3d prints" \\DESKTOP-NCQVATM\3d-prints`. Slicer projects that point at files by path keep working on both machines.
     *Done 2026-12-27:* the laptop's prints were in `Documents\3d prints` (26 files). The 20 the share lacked are copied in; 3 files in `timi ra ma` were left alone because the desktop's copies are newer. The laptop folder is now `Documents\3d prints (old)`. Both links made 2026-12-27, and both open the share (834 files): `C:\Users\Higgins\3d prints` (same path as the desktop) and `C:\Users\BigCheese\Documents\3d prints` (the laptop's usual place). `Documents\3d prints (old)` deleted 2026-12-27.

## Guide pages: photos and missing detail

Each of these is a `<Todo>` on the page. Most need photos or measurements from the real build.

- [ ] **Assemble the shelf:** which screw stays out, with a photo (Nick, once he has the VITTSJÖ). Fitting the support rings, once they exist.
- [ ] **Prepare:** a buy link for each tool. (Heat-set insert tip done 2026-12-17: amazon.com/dp/B0DPL9N5FW.)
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
- [x] **The guide renders show a white bottom board** (2026-12-23; done 2026-12-23, renders in `cad\renders\reshoot\guide-1223`). IKEA stopped selling the VITTSJÖ with a white board, so the customizer now always shows dark brown. The six guide renders use the guide scene, where the board is set back to white (`docs/renders.md`). Reshoot them with the board brown, and change the guide scene in `docs/renders.md` and `scripts/guide-renders.json` to match.
- [ ] **GreenThumb PRINTED_PARTS.md** print settings say "PLA or PETG" and "supports only where a part needs them". The guide now says PLA, no supports.

## Shop and pricing

- [ ] Hours per pack, and shipping quotes, for the price sheet.
- [ ] Replace "Price coming soon" with real prices when they're set (drafts are in `fixtures/products.json`).

## Software (GreenThumb)

- [ ] **Build the setup hotspot** (decided 2026-12-27). It must work before any Ready Kit or Boards Pack ships: a shipped Pi 3 A+ has no Ethernet and no free USB port, so a unit that can't reach Wi-Fi can't be recovered without pulling the SD card. The plan, from GreenThumb's ROADMAP ("Getting onto the customer's Wi-Fi"):
  - **Pin the OS image first,** then build on Raspberry Pi OS's own network manager (its built-in hotspot) with a small setup page in the existing FastAPI service, not balena wifi-connect, comitup or RaspAP, which struggle with the current OS.
  - **Password-protected,** with the password on a card in the box, so a neighbour can't set it up first. The same code can later be the pairing code for the app's login.
  - **A page built around typing** the network name: the chip can't scan while it's a hotspot. Try scanning once at startup, before the hotspot comes up, to offer a list as well.
  - **Opens on its own** when the phone joins (captive portal), and ends by showing Herman's IP address.
  - **Comes back on its own** after a couple of minutes without reaching the saved network: a typo, a new router or a changed password.
  - Built together with the .deb package and the factory SD card image, as the ROADMAP says.
  - Then fill in the details on the step page's `<Todo>` and in the script, and film the step.
- [ ] **The setup card** in each Ready Kit and Boards Pack box, with that unit's hotspot password. Goes with the packing list.

## BOM (GreenThumb)

- [ ] Fill in the `TBD` unit prices from real invoices: googly eyes, heat shrink, 18 AWG wire and ferruled leads, the strip's 3-core wire, superglue, the cable chain bracket screws.

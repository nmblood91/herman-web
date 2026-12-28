# Nick's video outlines

The videos people watch **before they buy**: what Herman is, the kits, and what building one involves. The guide's own videos (one per build step, one per skill) are planned separately, in the `walkthrough:` block in each step's and skill's frontmatter under `src/content/`.

On the site, these videos live on the **Explore** page (`/explore/`). Their plans are in `src/data/explore.ts`: once a video is filmed, add its YouTube id there and the page plays it.

Everything still open, across the videos, the guide, the CAD and the shop, is in [the to-do list](../TODO.md).

Each outline starts as Nick's rough notes, gets checked against the site (product names, FAQ, kits), and is marked **Agreed** once Nick is happy with it. When all of them are agreed, they get merged with the guide's video plan into one list.

| # | Video | Status | Script |
|---|---|---|---|
| 1 | [What is Herman?](01-what-is-herman.md) | Agreed | First draft, from draft take |
| 2 | [Skills overview](02-skills-overview.md) | Agreed | First draft, from draft take |

Scripts start from Nick's draft takes: transcribe the footage (`transcribe <video or folder>`), then shape the transcript into a **Script** section under the outline, keeping Nick's words and marking new lines *(new)*. The raw transcript stays below the script for reference.

## Skills videos

Nick's drafts of the individual skills videos listed in [Skills overview](02-skills-overview.md), in `skills/`.

| Skill | Category | Status | Script |
|---|---|---|---|
| [Low voltage safety](skills/low-voltage-safety.md) | Safety | Agreed | First draft, from dictated take |
| [Stripping wire](skills/stripping-wire.md) | Low-voltage electronics | Draft | Filmed: take 3 is the keeper |
| [Lever connectors](skills/lever-connectors.md) | Low-voltage electronics | Draft | Filmed: take 3 is the keeper, plus a shot from take 2 |
| [Screw terminals](skills/screw-terminals.md) | Low-voltage electronics | Draft | Filmed: one full take, kept |
| [Heat shrink 101](skills/heat-shrink.md) | Low-voltage electronics | Draft | First draft script: waiting on Nick's take |
| [Reading polarity and pin numbers](skills/reading-polarity-and-pin-numbers.md) | Low-voltage electronics | Draft | First draft, from dictated plan |
| [Moving a wire between JST XH connectors](skills/moving-a-wire-between-jst-xh-connectors.md) | Low-voltage electronics | Draft | Filmed: take 4 is the keeper, with the animation |
| [Flashing a Raspberry Pi SD card](skills/flashing-an-sd-card.md) | Computers and software | Draft | First draft, from dictated plan |
| [Flashing a Pico](skills/flashing-a-pico.md) | Computers and software | Draft | First draft, from the build step |
| [Soldering a wire to a terminal](skills/soldering-a-wire-to-a-terminal.md) | Soldering iron | Draft | Parts 1–2 of [the DC jack video](wire-the-dc-jack.md) |
| [Connecting to the Pi with SSH](skills/ssh-into-the-pi.md) | Computers and software | Draft | First draft, from the outline |
| [Setting heat-set inserts](skills/setting-heat-set-inserts.md) | Soldering iron | Filmed | Take 1 kept from the safety lines on; opening to reshoot, tip swap to film |
| [Bridging a solder pad](skills/bridging-a-solder-pad.md) | Soldering iron | Draft | First draft, from dictated plan |
| [Soldering a wire to a pad](skills/soldering-a-wire-to-a-pad.md) | Soldering iron | Draft | Part 2 of [the LED strip video](wire-the-led-strip.md) |
| [Printing the parts](skills/printing-the-parts.md) | 3D printing | Draft | [The print the parts video](print-the-parts.md) |
| [Mounting the V-slot rail](skills/mounting-the-v-slot-rail.md) | Mechanical | Draft | [The fit the rail video](fit-the-rail.md) |
| [Fitting and tensioning a GT2 belt](skills/tensioning-a-belt.md) | Mechanical | Draft | [The belt video](tension-the-belt.md) |

## Build-step breakdowns

Build steps that get split into shorter sub-step videos. These belong to the guide, not the Explore page, but they're planned here alongside the outlines.

| Step | Status |
|---|---|
| [Build the gantry](build-the-gantry.md) | Stub |
| [The DC jack video](wire-the-dc-jack.md) (Wire the power) | Draft: one take, two skills, a free sample |
| [The LED strip video](wire-the-led-strip.md) (Wire the LED strip) | Draft: one take, the pad soldering skill; a guide step, not a free sample. Heat shrink 101 is filmed on the same strip |
| [The print the parts video](print-the-parts.md) (Print the parts) | Draft: the printing skill, a free sample |
| [The fit the rail video](fit-the-rail.md) (Fit the rail) | Draft: the rail skill, a free sample |
| [The belt video](tension-the-belt.md) (Fit and tension the belt) | Draft: the last build step, the belt skill, a free sample |
| [The Prepare video](prepare.md) (Prepare) | Draft: one video for both kits |
| [The Buy the parts video](buy-the-parts.md) (Buy parts and electronics) | Stub: screen only, no camera |
| [The shelf video](assemble-the-shelf.md) (Buy and assemble the VITTSJÖ) | Draft |
| [The screw terminals video](wire-the-screw-terminals.md) (Wire the board's screw terminals) | Draft: step only |
| [The Wi-Fi video](connect-to-wifi.md) (Connect to Wi-Fi) | Draft: written from the decision, no take yet; films once the setup hotspot exists |

## Conventions

- Use the product names from the shop: **Herman Ready Kit** (called the Pre-Wired Kit until 2026-12-16), **Herman Maker Kit**, and the Maker add-ons **Printed Parts Pack**, **Boards Pack** (was the Brain Box until 2026-12-16), **Gantry Pack**, **Sensor Pack** and **Light Pack**.
- Describe what Herman does the way the FAQ does (`src/content/faq/`), so the videos and the site say the same thing.
- The Maker Kit doesn't need a 3D printer: the Printed Parts Pack is for makers without one.
- Print in PLA. PETG is an option, not the default.
- Site changes wait until all the outlines are agreed. Each outline's Notes list the changes it needs.

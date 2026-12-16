# 2. Skills overview

**Status:** Agreed (2026-12-16)
**Watched:** before buying, on the **Explore** page: the free area people browse before they choose a kit.

## Outline

1. **How skills work.** Every skill is a short, free video. Each one lists the tools you need and has a checklist to tick off.
2. **Which skills you need depends on your kit.**
   - **Herman Pre-Wired Kit:** only a few: low voltage safety, lever connectors, reading polarity and pin numbers, the mechanical skills, and finding Herman on your network.
   - **Herman Maker Kit:** all of them. Each add-on takes some off:
     - **Brain Box:** both flashing videos, SSH and screw terminals.
     - **Sensor Pack:** solder-pad bridging.
     - **Light Pack** and **Gantry Pack:** most of the soldering and heat shrink.
3. **The categories.**
   - **Safety**
     - Low voltage safety (12 V and 5 V)
   - **Low-voltage electronics**
     - Stripping wire
     - Lever connectors (Wagos and lever nuts)
     - Screw terminals
     - Insulating with heat shrink
     - Multimeter basics
     - Reading polarity and pin numbers
     - Moving a wire between JST XH connectors
   - **Computers and software**
     - Flashing a Raspberry Pi SD card
     - Flashing a Pico. You always do this together with the Pi. The video shows the process only; it doesn't include Herman's firmware.
     - Connecting to the Pi with SSH, in a terminal window
     - Finding Herman on your network
   - **Soldering iron**
     - Bridging a solder pad (the soil sensors' address pads)
     - Soldering a wire to a pad (the LED strip and the pump diode)
     - Setting heat-set inserts in printed parts
   - **3D printing**
     - Printing the parts: PLA, with PETG as an option
   - **Mechanical** (every kit needs these; both are free sneak-peek samples from the build guide)
     - Mounting the V-slot rail, including fastening with T-nuts (from the build step "Fit the rail")
     - Tensioning the belt (from the build step "Build the gantry")
4. **Close.** Watch a few, then pick your kit.

## Notes

- **Free samples from the build guide.** Some build-step videos are also free skills videos, a sneak peek of what the guide is like. So far:
  - Flashing the Pico (build step "Flash the motion board")
  - Mounting the V-slot rail ("Fit the rail")
  - Tensioning the belt ("Build the gantry")

  Pick any others when the outlines are merged with the guide's video plan.
- **No "Tidy cable runs" skill.** Nick covers cable tidiness throughout the build videos instead of in one skill.
- **For the site revamp,** after all the outlines are agreed (not before):
  - Change the skill categories to the six above. The site has Safety, Wiring, Software, and Printing and mechanical.
  - Add a "Flashing a Pico" skill. Today it's only the build step "Flash the motion board".
  - Rename "Printing the parts in PETG" to make PLA the default, with PETG as an option.
  - Remove the "Tidy cable runs" skill, and take it off "Route the cables".
  - Add checklists to the skill pages. Today they list tools but have no checklist.
  - ~~Build the pre-purchase page.~~ Done early: the **Explore** page (`/explore/`).
- The kit-to-skill counts come from the build guide (`src/data/tracks.ts` and each step's `skills:` list), as of 2026-12-16.

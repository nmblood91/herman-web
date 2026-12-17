# 2. Skills overview

**Status:** Agreed (2026-12-16)
**Watched:** before buying, on the **Explore** page: the free area people browse before they choose a kit.

## Outline

1. **How skills work.** Every skill is a short, free video. Each one lists the tools you need and has a checklist to tick off.
2. **Which skills you need depends on your kit.**
   - **Herman Ready Kit:** only a few: low voltage safety, lever connectors, reading polarity and pin numbers, and the mechanical skills.
   - **Herman Maker Kit:** all of them. Each add-on takes some off:
     - **Boards Pack:** both flashing videos, SSH and screw terminals.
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
     - Reading polarity and pin numbers
     - Moving a wire between JST XH connectors
   - **Computers and software**
     - Flashing a Raspberry Pi SD card
     - Flashing a Pico. You always do this together with the Pi. The video shows the process only; it doesn't include Herman's firmware.
     - Connecting to the Pi with SSH, in a terminal window
   - **Soldering iron**
     - Bridging a solder pad (the soil sensors' address pads)
     - Soldering a wire to a pad (the LED strip)
     - Soldering a wire to a terminal (the DC jack and the pump's terminals). A free sample, filmed on the DC jack.
     - Setting heat-set inserts in printed parts
   - **3D printing**
     - Printing the parts: PLA, with PETG as an option
   - **Mechanical** (every kit needs these; both are free sneak-peek samples from the build guide)
     - Mounting the V-slot rail, including fastening with T-nuts (from the build step "Fit the rail")
     - Tensioning the belt (from the build step "Fit and tension the belt")
4. **Close.** Watch a few, then pick your kit.

## Script

**Status:** First draft (2026-12-16, updated for the pack changes), from Nick's draft take (GoPro `GX010191`, 1:35). Nick's own words where they fit the outline; lines marked *(new)* fill gaps the take didn't cover.

> **[Explore page, scrolling the skills list]**
>
> Welcome to the skills videos. Each skill is something you'll do while building Herman. *(new)* Every one is a short, free video, and each lists the tools you need and has a checklist to tick off as you go.
>
> **[Ready Kit and Maker Kit side by side]**
>
> Which skills you need depends on your kit. With the **Maker Kit**, you'll use all of them. With the **Ready Kit**, only a few of the easiest skills are necessary.
>
> If you choose the Maker Kit, you can purchase completed packs to avoid having to do certain skills. This way you can adjust your path to a finished Herman to your skill level. *(new)* The **Boards Pack** takes care of the whole electronics box: the flashing, SSH and screw terminals. The **Sensor Pack** saves you the solder-pad bridging. The **Light Pack** and **Gantry Pack** take care of most of the soldering and heat shrink. That being said, I encourage you to attempt to learn as much as possible through this project.
>
> **[Each category title on screen as it's named]**
>
> The skills fall into six groups. First is **safety**. Second is **low-voltage electronics**. Third is **computers and software**. Fourth is some light **soldering iron** work. Then **3D printing**. And last, **mechanical**: assembling the rail and tightening the pulley belt. *(new)* The two mechanical videos are free samples straight from the build guide, so you can see what the guide is like.
>
> **[Back to the Explore page]**
>
> So watch a few of these short videos and decide for yourself what you're comfortable with, then pick your kit. And if you have any questions, feel free to send me an email at herman@hermantherobot.com

### Changes from the draft take

- "The skills page" is now "the skills videos": they live on the Explore page.
- The take didn't cover tools and checklists, which skills the Ready Kit needs, which add-ons drop which skills, or the mechanical videos being guide samples (outline points 1 to 3). Those lines are marked *(new)*.
- The close now ends on "pick your kit", as in outline point 4, with Nick's email line kept.

<details>
<summary>Draft take transcript (GX010191)</summary>

```
[00:00:00] Welcome to the skills page. So each skill is something that you will need to complete the
[00:00:08] Herman if you are doing the maker kit. If you're doing the pre-wired kit you will not need all of
[00:00:16] these skills. Also in addition a lot of these skills can be avoided by purchasing additional
[00:00:24] packs or kits to the maker kit thereby kind of bridging your own path to completing a Herman.
[00:00:35] So the categories though fall into a few big groups. First off is safety.
[00:00:48] Second is low voltage electronics. Third one is computers and software. Fourth one is some
[00:00:57] soldering iron work.
[00:00:59] And that's that's pretty light soldering iron work. 3D printing. And then just a mechanical
[00:01:08] assembly category which is actually assembling the rail yourself which again is really not that hard.
[00:01:18] So the point of this skills page is for you to watch these short videos and decide for yourself
[00:01:26] what you feel comfortable with. If you have any questions please.
[00:01:31] feel free to send an email.
```

</details>

## Notes

- **Free samples from the build guide.** Some build-step videos are also free skills videos, a sneak peek of what the guide is like. So far:
  - Flashing the Pi's SD card (build step "Flash the Pi's SD card", the same video one to one)
  - Flashing the Pico (build step "Flash the motion board")
  - Connecting to the Pi with SSH (stops at logging in; the installer stays in "Install the software")
  - The DC jack video ("Wire the power"): one take that is both the "Soldering a wire to a terminal" and the "Insulating with heat shrink" skill videos, each starting at its own part
  - The LED strip video ("Wire the LED strip"): one take; the "Soldering a wire to a pad" skill plays it from the soldering
  - The print the parts video ("Print the parts and fit the inserts", the printing half): the "Printing the parts" skill
  - Mounting the V-slot rail ("Fit the rail")
  - Tensioning the belt ("Fit and tension the belt")

  Pick any others when the outlines are merged with the guide's video plan.
- **No "Tidy cable runs" skill.** Nick covers cable tidiness throughout the build videos instead of in one skill.
- **No "Finding Herman on your network" skill** (cut 2026-12-17). Typing an address into a browser isn't a skill. The steps already say it: "Power on and connect" gives herman.local and the router fallback, and the "Open the app" video opens on typing the address.
- **No "Multimeter basics" skill** (cut 2026-12-17). A multimeter is optional everywhere in the build, and Nick never needed one building Herman. A video would suggest buyers need one. The three optional checks stay in their build steps ("Wire the power", "Wire the limit switch", "Wire the pump"), written for people who already have a meter.
- **For the site revamp,** after all the outlines are agreed (not before):
  - Change the skill categories to the six above. The site has Safety, Wiring, Software, and Printing and mechanical.
  - Add a "Flashing a Pico" skill. Today it's only the build step "Flash the motion board".
  - ~~Rename "Printing the parts in PETG" to make PLA the default, with PETG as an option.~~ Done 2026-12-17: now "Printing the parts".
  - Remove the "Tidy cable runs" skill, and take it off "Route the cables".
  - Remove the "Finding Herman on your network" skill, and take it off "Open the app" and "Power on and connect".
  - Remove the "Multimeter basics" skill, take it off the skill lists of "Wire the power", "Wire the limit switch" and "Wire the pump", and drop "using a multimeter" from the skills page description (`src/pages/skills/index.astro`).
  - Add checklists to the skill pages. Today they list tools but have no checklist.
  - ~~Build the pre-purchase page.~~ Done early: the **Explore** page (`/explore/`).
- The kit-to-skill counts come from the build guide (`src/data/tracks.ts` and each step's `skills:` list), as of 2026-12-16.

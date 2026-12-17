# The print the parts video

**Status:** Draft (2026-12-17), from Nick's plan
**Belongs to:** the build step "Print the parts and fit the inserts", the printing half
**Format:** camera + screen
**Free sample:** yes (Nick, 2026-12-17)
**The skill:** [Printing the parts](skills/printing-the-parts.md) plays this video. The inserts half of the step has its own skill video, [Setting heat-set inserts](skills/setting-heat-set-inserts.md).

## Outline

1. **The printer and the settings.** Any desktop printer with a 256 × 256 mm bed; 0.4 mm nozzle, 0.2 mm layers, 2 walls, 15% gyroid.
2. **How much.** About 1 kg of filament, and 2–3 days of printing.
3. **PLA.** PETG is optional, simple as that.
4. **No supports, and orientation is obvious.** Worth saying so, so nobody worries about it.
5. **The two-colour box.** A filament change at 5 mm on the electronics box rear.
6. **The lid.** Made for up to four colours. Nick prints on a Bambu X1 Carbon, but that's never needed: one colour works, or filament-change pauses, or the accents in the same colour as the border.

## Script

**Status:** First draft (2026-12-17), from Nick's dictated plan. Nick's own words where they fit; lines marked *(new)* fill gaps.

> **[Nick at the printer]**
>
> To print Herman's parts, you'll need a 3D printer. Any ordinary desktop printer will do, as long as its bed is 256 by 256 millimeters.
>
> **[Screen: the settings table from the guide]**
>
> Here are the settings: a 0.4 millimeter nozzle, 0.2 millimeter layers, two walls, and 15 percent gyroid infill. *(new)* Two walls has always worked for me, but three gives the inserts a little more to grip.
>
> **[A 1 kg spool of PLA]**
>
> All in, it's about a kilogram of filament, and it'll probably take two to three days to print. Print it in PLA. PETG is optional, simple as that.
>
> **[A few parts coming off the bed, flat, no supports]**
>
> None of these parts need supports, and orientation isn't really a question. Each one prints the way it opens in the file. Not a big deal.
>
> **[The electronics box rear, its two-colour floor in close-up]**
>
> Here's a good tip. Print the bottom five millimeters of the electronics box in a second colour. The holes in its floor stand out when you're wiring it, and it looks good too. *(new)* That's just a filament change at five millimeters.
>
> **[The electronics box lid, four colours, then the same lid in one colour]**
>
> The lid of the electronics box can be printed in up to four colours. I print everything on a Bambu X1 Carbon, but you by no means need that. You can do everything in one colour, or use filament-change pauses. Even on this lid, all the accents could be the same colour. So even a really basic printer, without a fancy colour changer, can do all of it.

<details>
<summary>Dictated plan</summary>

```
Okay, so just off the bat, yeah, this is PLA first. And just say PETG optional, for just simple as
that. All right. Okay, so first I really want to go over is the prerequisite printer, which we
have, yeah, the settings. And yeah, then we'll go along and say, you know, this is going to be about
a kilogram of filament, probably take 2-3 days, sure. 2-color box tip. So, right, that's a good one.
Just, I swear to God, get rid of all the PETG stuff. It's really not a big deal. It's not going to
be warm or damp. None of these need supports. None of the orientations are even really a question.
But we can still just address that and say it's not a big deal. One thing I do want to go over is
the lid cover for the electronics. The cover for the electronics is now multicolor potential. Just
throughout also I use everything, it can be printed on bamboo X1 carbon. But that is by no means
needed. You can do everything single color if you want, or just with stop pauses. Even on that
cover, you know, all those accents could be the same color. And so even with the very super basic
printer, not even, you know, fancy color changer. Now, whether or not I go into Bamboo and look at
all these on the slicer and everything, I just frankly don't think I need to do that. I think what
I will do though is put all of the pieces in a 3MF, but at the same time I'm also leaning more
towards a bunch of STLs, but also at the same time, why not just put it all in a big 3MF for them so
that nothing gets lost. But yeah, orientation, nothing big, nothing should be obvious. So this
video, I mean, look, frankly, this should be in the guide too, right? Print the damn parts, right?
It's part of the guide, but also it should be, so this again should be a free sample.
```

</details>

## Notes

- **No slicer walkthrough** (Nick, 2026-12-17). The screen part is just the settings.
- **The download: 3MF, STLs, or both?** Nick is torn. My suggestion: both. One 3MF with every part laid out, the lid's four colour groups already split (`scripts/lid-3mf.cjs` makes that), and nothing to lose; and the STLs for anyone whose slicer or printer doesn't take Bambu 3MFs. The step has a to-do for it.
- **Walls (Nick, 2026-12-17):** 2 has always worked, but 3 could be good, for more plastic around the inserts. The settings table says "2, or 3 for extra grip around the inserts".
- **The lid's four groups,** from `scripts/lid-3mf.cjs`: the plate (purple), the border and lettering (yellow), the corner and side inlays (green), and the accents (white). On a basic printer the inlays need filament-change layers: a to-do in the step.
- **Updated on the site (2026-12-17):** every PETG line is now PLA, with PETG optional in the settings table only; "Supports: None"; the supports and orientation to-do is closed; a Colours section has the box and the lid; the skill is renamed "Printing the parts" (`printing-the-parts.mdx`, was `printing-petg.mdx`).

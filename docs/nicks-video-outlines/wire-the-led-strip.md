# The LED strip video

**Status:** Draft (2026-12-17), from Nick's plan
**Belongs to:** the build step "Wire the LED strip"
**Format:** camera, one continuous take
**Free sample:** no. A guide step, so the strip soldering stays for buyers (Nick, 2026-12-18; was yes on 2026-12-17)

One video, filmed straight through, like [the DC jack video](wire-the-dc-jack.md). The pad soldering skill plays it from the start of the soldering:

| Part | What happens | Skill page that starts here |
|---|---|---|
| 1. Measure, don't cut | 60 LEDs, 1 m, and why the strip stays uncut | |
| 2. Solder the pads | tape down, tin the pads, strip, join; the bad joints | [Soldering a wire to a pad](skills/soldering-a-wire-to-a-pad.md) |
| 3. Heat shrink and cut | seal the joints, then cut to length | The same session gives [Heat shrink 101](skills/heat-shrink.md), filmed on these joints |

## Part 1: measure, don't cut

> **[The LED strip on its reel, the arrows in close-up]**
>
> Herman uses one meter of LED strip: that's 60 LEDs. *(new)* The cable goes on the input end, where the arrows start.
>
> **[Counting along the strip, then a tape measure along it]**
>
> You can count the LEDs, but measuring a meter is easier.
>
> **[Nick's hand holding the scissors back]**
>
> But don't cut it yet. If a solder joint goes wrong, you want to be able to cut off that end and solder onto the next set of pads. So don't cut the strip until you've got good joints.

## Part 2: solder the pads

> **[The strip taped down to the table at its input end]**
>
> Here's how I do it. Get the iron nice and hot, with a fine tip on it, and tape the strip down to the table so it can't move.
>
> **[Close on the three pads]**
>
> These pads aren't that bad. They're pretty big.
>
> **[Close: tinning each pad, one, two, three]**
>
> First, tin the pads: a little blob of solder on each one. Boop, boop, boop. Pretty easy.
>
> **[Stripping the three wires]**
>
> Next, strip your wires.
>
> **[Close: a wire laid on its tinned pad, the iron on top, the solder melting around it, the iron lifting away]**
>
> Then slowly lay the wire on top of its blob, and put the iron on top of the wire. The heat goes through the wire into the blob, it turns liquid and the wire sinks right in, and then you pull the iron away. Do that for each wire. *(new)* Red to +12V, green to DIN, and white to GND.
>
> **[Close: a wire with its insulation melted back]**
>
> One thing to watch: don't heat the wire so much that its insulation melts away. That happens.
>
> **[A few bad joints, Nick's own]**
>
> Here are some bad ones. Lord knows I've made them. If one's a little rough, heat shrink will cover it. But if it's really busted, don't carry on. Cut off that end and solder onto the next pads. That's why we didn't cut the strip.

## Part 3: heat shrink and cut

> **[Sliding the heat shrink over the three joints, then the heat gun]**
>
> Then heat shrink it, just like the DC jack. You don't have to put it on first here: it slides on from the cable's other end.
>
> **[The tape measure from the soldered end, then cutting at the 1 m mark]**
>
> *(new)* Now measure one meter from the soldered end, and cut across the copper pads at the line there.

## Notes

- **Heat shrink sizes:** TBD (Nick, 2026-12-17).
- **The cut:** a 12 V WS2811 strip can only be cut at the marked lines across its copper pads, every 3 LEDs. 60 LEDs is 20 of those sections, so 1 m lands on a cut line. If the first section is cut off after a bad joint, measure the meter from the new end.
- **The wire colours** are from the polarity video (red +12 V, green data, white ground). Check them against the cable in the kit.
- **No tinning the wire:** Nick lays the bare wire on the tinned pad and heats through it. The site's pad skill beat "tin the wire and the pad separately" changes to match.
- **Heat shrink 101 is filmed on this strip** (Nick, 2026-12-18): after the soldering, the heat shrink is shot as its own skill video. Part 3 here can be a short version of it, or point to it.

# The DC jack video

**Status:** Draft (2026-12-17), from Nick's plans
**Belongs to:** the build step "Wire the power", the part where the leads go on the DC jack
**Format:** camera, one continuous take
**Free sample:** yes

One video, filmed straight through, that covers two skills. Each skill page plays it from the second its part starts:

| Part | What happens | Skill page that starts here |
|---|---|---|
| 1. Set up | heat shrink on, the end trimmed, looped and twisted | (the soldering skill starts here, at 0:00) |
| 2. Solder | the joint | [Soldering a wire to a terminal](skills/soldering-a-wire-to-a-terminal.md) |
| 3. Heat shrink | sealing the joint | (the heat shrink skill gets its own video, "Heat shrink 101", 2026-12-17) |

Two skills rather than one, so people can see which they already know: "I know heat shrink, but what's this soldering?" (Nick, 2026-12-17).

**Update (2026-12-17):** this video stays the terminal soldering skill and a free sample, because the DC jack is the best example, like the belt. Heat shrink now gets its own short video, "Heat shrink 101", so part 3 here is just the build step.

Once it's filmed, put its YouTube id and each part's start time in the two skill pages (`video: { id, start }` in `src/content/skills/`).

## Before filming

- Which lug is + and which is −: a still photo and a shot of the jack's back, for the build step.
- Solder the leads **before** the jack goes in the wall.

## Part 1: set up

> **[The bench: the DC jack, the red and black 14 AWG leads, heat shrink, the iron and solder]**
>
> Cut two pieces of heat shrink, about an inch each, and slide one over each lead now, before anything else. The red lead's other end goes into the fuse holder, so there's no getting heat shrink onto it later.
>
> **[Close: stripping the end, then trimming away some strands]**
>
> Strip the end. This wire is too thick to go through the lug's ring, so trim away some of the strands until it fits.
>
> **[Close: looping the end through the ring and back, then twisting it]**
>
> Loop it through the ring and back on itself, and give it a twist so it holds.

## Part 2: solder

> **[Close: the iron and solder on the lug, from one side, then the other]**
>
> Now solder it. Hold the iron on the lug and the wire together, and feed in solder until it flows right around both. Be generous, and go in from both sides.
>
> **[The finished joint held up to the camera]**
>
> That's what you want: the wire and the lug joined solid, with solder all the way around.

## Part 3: heat shrink

> **[The heat gun on the bench]**
>
> To seal it, you need a heat gun. You could use a lighter or a candle, but I don't recommend it. I'd use a hairdryer before that.
>
> **[Sliding the heat shrink down over the joint]**
>
> Slide the heat shrink down over the joint, so no metal shows.
>
> **[The heat gun on it, moving back and forth as it shrinks]**
>
> Then heat it up. Don't burn the wire, and don't melt the plastic. Just be quick and nimble, and keep the heat moving.
>
> **[Pressing the warm heat shrink under a book]**
>
> To finish, while it's still warm, press it under something heavy, like a book. That gives it a nice flat finish as it cools.

## Notes

- **Part 2 is Nick's plan word for word** ("solder and be kind of generous and go from both sides, and again, I'll show the thing"). Part 3 is the heat shrink script, moved here from the heat shrink skill's file.
- **Part 1's "slide it on first"** is the heat shrink skill's one added line, now shown for real.
- **The hairdryer:** test one before saying it on camera. Most heat shrink needs about 90 °C, and many hairdryers don't get there.
- **The pump's terminals** use the same skill but aren't filmed here; the build step "Wire the pump" has its own video.

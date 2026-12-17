# Skill: Lever connectors

**Status:** Draft (2026-12-17)
**Category:** Low-voltage electronics
**Tools:** none (the wires need stripping first: see [Stripping wire](stripping-wire.md))

## Outline

1. **What they do.** A lever connector joins several wires into one circuit. Wire nuts used to do this job; for Herman's thin wires, lever connectors are easier.
2. **Two kinds in Herman.**
   - **Wagos** are the busbars: the +12 V and ground blocks in the electronics box, and the pump's two blocks on the gantry.
   - **Generic lever nuts,** color coded, are the harness connections: where the pump and the LED strip plug into the box.
3. **No tools, but strip first.** About 11 mm for a Wago, which has a strip-length guide on its side. A generic lever nut usually takes about the same; check its side or its packaging.
4. **Demo: two wires, in a Wago and in a lever nut.** Lever up, push the wire in until it stops, lever down. Tug to check.

## Script

**Status:** First draft (2026-12-17), from Nick's dictated plan. Nick's own words where they fit; lines marked *(new)* fill gaps.

> **[A Wago and a colored lever nut on the bench]**
>
> Lever connectors are used to connect several different wires into one circuit. In the past, people used wire nuts. But for these thinner wires, we're going to use Wagos, a type of lever nut, and a more generic lever nut.
>
> **[The busbar Wagos in the electronics box, then the colored lever nuts]**
>
> In Herman, the Wagos are the busbars, and the lever nuts are the harness connections, *(new)* where the pump and the LED strip plug into the box.
>
> **[Two stripped wires held up beside a Wago, its strip guide in view]**
>
> You don't need any tools to use a lever connector, but the wire does need to be stripped. *(new)* For a Wago, that's about 11 millimetres. There's a guide printed right on its side. A generic lever nut takes about the same.
>
> **[Close on Nick's hands: two wires into a Wago, then two into a lever nut]**
>
> Now I'll connect two wires in each. Lever up, push the wire in until it stops, and lever down. *(new)* Then give each wire a little tug to make sure it's held.
>
> **[Both connectors held up, wires in]**
>
> And that's it. Pretty easy.

<details>
<summary>Dictated plan</summary>

```
Okay, this is the basis TypeScript for lever connectors. Should be a short video. Lever connectors
are used to connect multiple different wires into one circuit. In the past, people used to use wire
nuts, but for these thinner wires, we're going to use something called Wago clips, which is a type
of lever nut, and then a more generic lever nut. The Wagos will be used as bus bars, and the lever
nuts will be used as wire harnesses. You don't need any tools to operate a lever connector, however,
the wire will need to be stripped. The lengths for these are fill in the blank. I will demonstrate
now how to connect both two wires using a Wago and a more traditional generic lever nut. Do that
with my hand. Blah, blah, blah. Pretty easy. Keep it short.
```

</details>

## Notes

- **Strip lengths, to confirm with the actual parts:** 11 mm is the standard for Wago's 221 series, and it's printed on the housing. The build doesn't name a Wago series or a lever nut brand, so check both against the ones in the hardware kit before filming.
- **Cut to keep it short,** from the site's beats: seeing the copper through the clear window, joining different wire sizes in one connector, and opening one to rework a connection. Only the tug test made it in.
- **For the site revamp:** replace the beats with the outline above, add "Wire strippers" or a link to Stripping wire, and move the skill into the "Low-voltage electronics" category.

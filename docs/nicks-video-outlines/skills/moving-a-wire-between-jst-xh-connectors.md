# Skill: Moving a wire between JST XH connectors

**Status:** Draft (2026-12-17)
**Category:** Low-voltage electronics
**Tools:** a very small flat-head screwdriver

## Outline

1. **Where.** The small white JST XH plugs, mostly for the SKR Pico. The build uses this skill once: reordering the wires in the limit switch's housing. Get the order wrong and it can fry the board.
2. **How it locks.** Each wire ends in a metal contact with a small clip. The clip sits under a little window in the plastic housing.
3. **Out.** Press the screwdriver into the window to flatten the clip, then ease the wire out.
4. **In again.** Pry the clip back open with the screwdriver, and slide the wire into its new slot until it clicks.
5. **It takes patience.** There's a learning curve, and you can mangle a contact, but with care you can do it.

## Script

**Status:** First draft (2026-12-17), from Nick's dictated plan. Nick's own words where they fit; lines marked *(new)* fill gaps.

> **[The SKR Pico, its small white connectors, then the limit switch plug]**
>
> Some connectors, mostly on the Pico board, are JST XH connectors. For the limit switch, we need to reorder the individual wires in the connector housing. And this order matters: if it's wrong, it can fry the board. *(new)* The limit switch step shows exactly which wire goes where, and how to check it before you plug in.
>
> **[Nick holds up a very small flat-head screwdriver]**
>
> To do this, you need a very small flat-head screwdriver.
>
> **[Macro on a contact out of its housing, the clip circled, then the housing's windows]**
>
> Each wire ends in a metal contact with a small clip on it. *(new)* The clip sits under a little window in the plastic housing.
>
> **[Close on the screwdriver in the window, then the wire sliding out]**
>
> Press the screwdriver into the clip to flatten it. Then you can ease the wire out.
>
> **[Prying the clip back up, then the wire going into a new slot]**
>
> Once the wire is out, pry the clip back open with the screwdriver. Then slide the wire into the slot you want, *(new)* with the clip facing the window, until it clicks. Give it a little tug to make sure it's locked.
>
> **[Back to Nick, the finished plug in hand]**
>
> This is an important skill. There is a learning curve, and it is possible to mangle a contact. But with some care and patience, you can do it.

<details>
<summary>Dictated plan</summary>

```
Okay, so there are some connectors mostly on the pico board that use JST XH connectors. Now, for the
limit switch, we are going to want to reorder these individual wires in the connector housing. Also,
for the LED strip, we need to remove one of the wires that plugs in for the data and ground and data
ground for the LED wire. To do this, you must use a very small flathead screwdriver. In the plastic
connector, there is on the wire this metal housing that has a small clip. What you need to do is
press the flathead into the clip to flatten it. Then you can remove the wire by pushing it out with
the screwdriver. Once the wire is out, you can pry back open the flap with the screwdriver and then
slide the wire back into a different connector slot that you want. This is an extremely important
skill. It is not impossible. Yes, there isbe a learning curve, and it is possible to mangle the
wire. But with some carefulness and patience, I think you can do it.
```

</details>

## Notes

- **Kept from the site's skill page:** the clip faces the window side when it goes back in, and the tug test. The site page already explains these in more detail, with a tip on swapping a bent contact.
- **"Pushing it out with the screwdriver"** in the take became "ease the wire out": the site's steps have you hold the clip down and pull the wire back gently.
- **The LED plug comes made** (Nick, 2026-12-17): Nick builds the JST XH plug for the board's RGB header himself and sends it in the kit, with just data and ground fitted. So the limit switch is the only place builders use this skill.
- **"Fry the board"** comes from the limit switch step's warning: a straight 3-pin cable puts the board's 5 V onto a 3.3 V input, and every press of the lever shorts 5 V to ground.
- **For the site revamp:** replace the beats with the outline above; say in the intro that the limit switch is the one place the build uses it; list the made-up RGB plug in "Wire the box harnesses" and the hardware kit; move the skill into the "Low-voltage electronics" category.

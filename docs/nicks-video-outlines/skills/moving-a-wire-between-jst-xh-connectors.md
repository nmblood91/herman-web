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

**Status:** Second draft (2026-12-18), for take 4. Built from take 3 (`moving-a-wire-between-jst-xh-connectors_take3_raw`), keeping Nick's wording, with the warning from take 1. Lines marked *(new)* fill gaps. Aim for about 2:00, down from take 3's 4:57.

> **[The SKR Pico, close on its white connectors; a 3-pin plug clicking onto one]**
>
> For this video, I want to talk about JST XH connectors. This build is full of them, primarily on this board. Here you can see the pins, and the slot. Here's a 3-pin JST XH connector: see, it just clicks right in there.
>
> **[The limit switch plug]**
>
> These connectors are really great, but we'll need to modify one, on the X limit switch. We'll have to reorder the wires in its housing, and this order matters: if it's wrong, we can fry the board. The limit switch step shows you exactly which wire goes where, so let's not worry about that for now.
>
> **[Nick holds up the small flat-head screwdriver]**
>
> *(new)* For this, you'll need a very small flat-head screwdriver, like the one in that electronics repair kit.
>
> **[Macro on one wire's contact, the flap side, then turned to show the tube]**
>
> Let's take one of these wires. On this side, there's a little piece of metal that flips out. That's going to be very crucial. If you look this way, you can see it's kind of a tube. That's what grips around the pin and makes the connection.
>
> **[The contact going into the housing, flap toward the window]**
>
> See how the housing has that extra slot? That's where this flap locks in. Push it in, you'll hear a click, and now it's not going to come out.
>
> **[A yellow wire in the wrong slot]**
>
> Now let's say we put this yellow one in the wrong slot. Simple mistake. This is the part that's tough, but really necessary for the limit switch.
>
> **[Close on the screwdriver in the window, then the wire sliding out]**
>
> Use this window to push that metal flap down. Then nothing's holding the wire in, and we can pull it out. It really helps to push the wire up to the top first, so the flat-head can get in there and push that flap down. It's kind of tough. You've got to practice a little bit.
>
> **[The screwdriver under the flat flap, prying it up]**
>
> Now this metal tip is pretty flat. Just take the screwdriver, push it under, and get that flap back up. There we go.
>
> **[The wire into its new slot, a click, a tug]**
>
> Now we push it into the slot we want, and hear that click. *(new)* Give it a little tug. We've switched the order.
>
> **[The finished plug in hand]**
>
> *(new)* There's a learning curve, and you can mangle a contact, so take your time. But with a little patience, you can do it. Easy peasy.

### Changes from take 3

- **Added the warning:** "this order matters: if it's wrong, we can fry the board", from take 1.
- **Added the tool:** the small flat-head, before it's used.
- **Cut the LED line** ("this is exactly what we're going to have to do for our LED"): the RGB plug comes made up in the kit.
- **One removal, not two:** take 3 pulled the yellow wire out twice and said "push that down, nothing's holding it" three times.
- **Added:** the tug check after reinserting, and the patience close from the first draft.

<details>
<summary>Take 3 transcript (moving-a-wire-between-jst-xh-connectors_take3_raw, 4:57)</summary>

```
For this video, I want to talk about JST-XH connectors.
This build is full of them, primarily on this board.
So, here you can see the pins that we need to connect, and the slot.
So, here, let's say this is a 3-pin connector for JST-XH, see it just clicks right in there.
So, these connectors are really great, but we will need to modify them, specifically on that X-Limit switch.
We'll get into that more so, but I just want to talk about these connectors a little bit, as just a general prerequisite skill.
So, here, let's take one of these wires.
You can't really see very well, but on this side down here, there's a little piece of metal that flips out.
That's going to be very crucial.
If you look this way, you can see it.
It's kind of a tube, and that's what grips around the pin, and then that's what makes a connection.
So, if you wanted to wire this up, see how this has that extra slot at the bottom?
Well, that's where this pin would go and lock in.
So, see, we can just connect like this.
And when you push, you'll hear a click, and then as you go like this, it's not going to come out.
So, then we could take another one, for example, and this is exactly what we're going to have to do for our LED.
So, we're going to take this data pin, there we go, right, but let's just say we accidentally did this wrong,
and now we actually forgot, we wanted this yellow one over here, simple mistake.
Well, so this is the actual skill that is tough, but really necessary for the limit switch.
So, here, we're going to use this flat-head screw, and you can push in here,
and remember that piece of metal that was flipped up, we're going to push that down,
and then nothing's going to be holding it.
So, we're going to push that down, and then nothing's going to be holding it.
So, we're going to push that down, and then nothing's going to be holding this wire in, so we can take it out.
So, let's see, so it's kind of tough, you got to practice a little bit.
Push down in there, and this is where this flat is really important.
Push down in there, still not good enough.
So, sometimes you got to push this thing up to the top, and then you can get in there and really push that pin down.
Okay, so let's say you wanted to change the order of this wire.
Let's say you put the yellow one in here, or, for example, this was your limit switch,
which we will need to rearrange the order of these.
So let's say you want to remove the yellow, put it in this side.
Well, that's where that little metal that flips up is where it comes into play.
Because that's what holds this in here.
So we're going to want to use this window right in here to go ahead and flatten that metal so we can pull this out.
Then what we'll do is use this flathead to pry the metal back up and then reinsert it back into here.
So this can be a little challenging, but it really helps if you can push this yellow one up to the top.
And then use the flathead that really gets in there and push that thing down.
See, we can pull it out.
So now this metal tip down here is pretty flat.
But what we can do real easy is just take our screwdriver and push it under.
And we'll...
We'll get that flap back up.
See, there we go.
So now we say we want it in this bottom one.
Well, we're good.
We have the flap up.
We can push that guy in and hear that click.
And we're good.
We've switched the order.
Easy peasy.
```

</details>

<details>
<summary>First draft script (from the dictated plan)</summary>

> Some connectors, mostly on the Pico board, are JST XH connectors. For the limit switch, we need to reorder the individual wires in the connector housing. And this order matters: if it's wrong, it can fry the board. The limit switch step shows exactly which wire goes where, and how to check it before you plug in.
>
> To do this, you need a very small flat-head screwdriver.
>
> Each wire ends in a metal contact with a small clip on it. The clip sits under a little window in the plastic housing.
>
> Press the screwdriver into the clip to flatten it. Then you can ease the wire out.
>
> Once the wire is out, pry the clip back open with the screwdriver. Then slide the wire into the slot you want, with the clip facing the window, until it clicks. Give it a little tug to make sure it's locked.
>
> This is an important skill. There is a learning curve, and it is possible to mangle a contact. But with some care and patience, you can do it.

</details>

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
- **Filmed takes (2026-12-18):** take 1 and take 2 are false starts (take 1 has the fry-the-board warning at 0:00 to 0:20); take 3 is a full take, 4:57. Take 4 (`moving-a-wire-between-jst-xh-connectors_take4_raw`, 3:46) from the second draft. **Take 4 is the keeper** (Nick, 2026-12-18); takes 1 to 3 are in the Recycle Bin. Rough cut 2 (2:59) cuts the screwdriver-set aside, the removal struggle's repeats, the "smash it" aside and "this isn't even for the real board", and lays the animation over "each one of these wires has a little metal flap" and "push in that metal clamp, pull the wire out, then pry that clamp back up".
- **Close-up animation (2026-12-18):** a Blender model of the XHP-3 housing and SXH-001T contact, built to JST's catalogue dimensions, in `C:\Users\Higgins\Craft\herman-edits\animation\`. A 15 s cutaway (lance highlighted in cyan): the contact clicks in, the lance catches on a tug, the screwdriver presses it flat through the window, the wire pulls out, and the lance is pried back up. Cut it in over the matching lines of the real demo.
- **For the site revamp:** replace the beats with the outline above; say in the intro that the limit switch is the one place the build uses it; list the made-up RGB plug in "Wire the box harnesses" and the hardware kit; move the skill into the "Low-voltage electronics" category.

# Skill: Low voltage safety

**Status:** Agreed (2026-12-16)
**Category:** Safety
**Replaces:** the "Working safely with 12 V" skill (`src/content/skills/working-safely-with-12v.mdx`). It's renamed because it covers the 5 V side too.

## Outline

1. **How Herman is powered.** Everything runs from one 12 V supply. Some parts take 12 V directly, and the motion board (the SKR Pico) makes a 5 V supply for the rest.
   - **12 V:** the motion board, the pump, the LED strip and the motor. The motor's driver is on the Pico and runs from the 12 V supply.
   - **5 V, from the Pico:** the Raspberry Pi.
   - **3.3 V:** the soil sensors, through the branch hub.
   - **No power:** the limit switch. It only connects a Pico input to ground.
2. **What can go wrong.** These voltages can't really hurt you. In extreme cases they could start a fire, but the likely result is fried boards or a fried LED strip, and those are the expensive parts.
3. **Rule 1: never work on it with the main power connected.** Unplug it at the wall, every time. Follow this rule and you avoid almost every major disaster.
4. **Rule 2: never let a positive and a negative touch while the power is on.** That's a short: a big spark, and it's where the fire risk comes from.
5. **Fuses.** A fuse is the weak link on purpose: if a wire shorts, the fuse blows before the wire overheats. Herman has three:
   - **5 A main fuse,** between the DC jack and the busbar
   - **2 A** on the LED strip
   - **1 A** on the pump

   Each branch has its own, so a fault in one part can't overload the rest.
6. **If something shorts.**
   - What it looks and smells like: a spark or a pop, a hot or burning plastic smell, a fuse that blows straight away.
   - What to do: unplug at the wall first. Don't touch anything until it's unplugged. Then find the cause before you replace the fuse.

## Script

**Status:** First draft (2026-12-17), from Nick's dictated take. Nick's own words where they fit the outline; lines marked *(new)* fill gaps the take didn't cover.

> **[Herman's electronics box, power supply in view]**
>
> Herman runs on low voltage. Its main power supply is 12 volts. There's a 5 volt subsystem powered by the Pico, and an even smaller 3.3 volt subsystem for the soil sensors. *(new)* The motion board, the pump, the LED strip and the motor all run on 12 volts, and the 5 volts from the Pico powers the Raspberry Pi.
>
> **[Close on the board]**
>
> The good thing about low voltage is that you can't really hurt yourself. You're not going to shock yourself or anything dangerous like that. The biggest danger is that you could start a fire. And you could also really easily fry your boards and cost yourself money.
>
> **[Unplugging the supply at the wall]**
>
> So rule number one: we never work with the main power connected. Every single time we're changing out parts or connecting wires, we unplug at the wall. Every single time. If you follow this rule, you'll avoid almost every major disaster.
>
> **[A red and a black wire held apart]**
>
> Rule number two: never let a positive and a negative touch while the power is on. That causes a short, which is a big spark, and that's where the fire risk comes from.
>
> *(new)* And it's obvious, but keep water away from the electronics. Don't get it wet.
>
> **[The three fuses, each one highlighted as it's named]**
>
> We also use fuses for safety. A fuse is a purposeful weak link in the wire run. If there's a short and a big draw of electricity, the fuse blows and disconnects the circuit. Otherwise, the wire would heat up like an old light bulb until it catches fire. That's why we fuse at three spots: the main power, *(new)* at 5 amps, the LED strip at 2 amps, and the pump at 1 amp. That way, if one component fails, it can't damage the others. It just blows its own fuse and goes offline.
>
> **[Back to Nick]**
>
> Now, if something does short, you'll often hear people joke that you let the magic blue smoke out, the smoke that runs electronics. And that's just it. You might see some smoke, and it'll smell like burnt plastic. If you smell that, or hear a pop, or a fuse blows straight away, unplug at the wall first. Wait for things to cool down, and then we can open it up, dig in, and find what happened. *(new)* Find the cause before you replace the fuse.
>
> So that's it for low voltage safety. Take your time, and unplug before you go in and do something.

### Changes from the take

- "12-volt safety" at the close is now "low voltage safety", the skill's new name, since it covers the 5 V side too.
- The take didn't cover which parts run on which voltage or the fuse ratings (outline points 1 and 5). Those lines are marked *(new)*.
- Added "find the cause before you replace the fuse" from outline point 6.
- Tidied filler ("really", "a lot of times", "going to") and kept the blue smoke joke.

<details>
<summary>Dictated take</summary>

```
Herman operates off of low voltages. Its main power supply is 12 volt. There's a 5 volt subsystem
powered by the Pico, and even a smaller 3.3 volt subsystem for the soil sensors. So the good thing
about low voltage is that you can't really hurt yourself. You're not really going to shock yourself
or anything dangerous like that. But the biggest danger is that you could start a fire. On the other
hand, you could also really easily fry your boards and cost yourself money. So really our rule number
one here is that we never want to work with the main power connected. Every single time we're
changing out pieces or wires, connecting wires, we are going to want to unplug at the wall every
single time. If you follow this rule, you will avoid almost every single major disaster. Rule number
2. Never let a positive and negative touch while the power is on. That's going to cause a short,
which is a big spark, and that's where the fire risk could come from. Now, we're also going to use
fuses to help the safety. What a fuse will do is it's a purposeful weak link in the wire run. So if
there's a short and a big draw of electricity, the fuse will blow and disconnect the circuit.
Otherwise, the wire would heat up like, an old light bulb would until it catches on fire. That's why
we're going to fuse at 3 spots. 1, the main power. 2, the LED strip, and a 3rd one on the pump. Also
that way, if one component fails, that's not going to damage the other one. It's going to blow its
fuse and be offline. Now, if something does short, you'll a lot of times hear people talk about, you
let the blue smoke out, and they'll joke about this magic blue smoke that runs electronics. But
that's just it. You'll see some smoke maybe if you're lucky, but it's going to smell like burnt
plastic. And if you do smell that or hear it or anything, unplug at the wall first. Just wait for
things to cool down, and then we can open up, dig in, and find what happened. So that's it for
12-volt safety. Just take your time and unplug before you go in and do something.
```

</details>

## Notes

- **Corrected from Nick's draft:** the draft had the motors, the limit switch and the soil sensors on 5 V. The guide has the sensors on 3.3 V and the limit switch with no power at all; the limit-switch step warns that putting 5 V on it kills the board. The motor driver runs from 12 V (that's how the SKR Pico works, though the guide doesn't state it).
- Old plan beats, all covered above except the water rule (cut, see below): "12 V won't give you a shock, but a short circuit can still melt wire and start a fire", "Unplugging at the wall before touching any wiring, every time", "What a fuse does, and why each branch has its own", "Water and electronics: the height rule the whole build follows", "What a short looks and smells like, and what to do".
- **Cut to keep the video short (2026-12-17),** because the build steps already cover them where they matter:
  - The Pico's USB Power jumper: "Flash the Pico" and "Wire the power".
  - Never adding the Pi's own USB power: "Install the boards".
  - ~~Water stays below the electronics: "Before you start".~~ Moved back in as one line after rule 2 (Nick, 2026-12-17): Prepare no longer mentions it, and it's obvious enough for one sentence. Cut it if it slows the video.

  The site skill is updated (2026-12-17): renamed "Low voltage safety", with the beats above. Its file is still `working-safely-with-12v.mdx`.
- ~~**For the site revamp:** rename the skill to "Low voltage safety", and give it the new beats above.~~ Done 2026-12-17.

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
   - **Two board-killers, even when you're careful:**
     - Never have the Pico's **USB Power jumper** on with 12 V connected. It joins the board's 5 V to your computer's USB port.
     - Never plug in the **Pi's own USB power** as well. The Pico already powers it, and two supplies fight each other.
4. **Rule 2: never let a positive and a negative touch while the power is on.** That's a short: a big spark, and it's where the fire risk comes from.
5. **Fuses.** A fuse is the weak link on purpose: if a wire shorts, the fuse blows before the wire overheats. Herman has three:
   - **5 A main fuse,** between the DC jack and the busbar
   - **2 A** on the LED strip
   - **1 A** on the pump

   Each branch has its own, so a fault in one part can't overload the rest.
6. **Water stays below the electronics.** The whole build follows one rule: water stays below and away from the electronics. The reservoir sits on the floor, and the tubes run down and away from the box.
7. **If something shorts.**
   - What it looks and smells like: a spark or a pop, a hot or burning plastic smell, a fuse that blows straight away.
   - What to do: unplug at the wall first. Don't touch anything until it's unplugged. Then find the cause before you replace the fuse.

## Notes

- **Corrected from Nick's draft:** the draft had the motors, the limit switch and the soil sensors on 5 V. The guide has the sensors on 3.3 V and the limit switch with no power at all; the limit-switch step warns that putting 5 V on it kills the board. The motor driver runs from 12 V (that's how the SKR Pico works, though the guide doesn't state it).
- Old plan beats, all covered above: "12 V won't give you a shock, but a short circuit can still melt wire and start a fire", "Unplugging at the wall before touching any wiring, every time", "What a fuse does, and why each branch has its own", "Water and electronics: the height rule the whole build follows", "What a short looks and smells like, and what to do".
- **For the site revamp:** rename the skill to "Low voltage safety", and give it the new beats above.

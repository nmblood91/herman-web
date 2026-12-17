# Skill: Flashing a Pico

**Status:** Draft (2026-12-17)
**Category:** Computers and software
**Format:** camera + screen
**Tools:** a computer with a USB-C cable, 2 jumper caps
**Free sample:** yes. The same video is the build step "Flash the motion board", the first step of the electronics box, done with the board bare on the bench before anything goes in the box. The free version shows the process, not Herman's firmware file or the Downloads page.

## Outline

Taken from the build step "Flash the motion board", which Nick agreed as the outline (2026-12-17).

1. **Bare on the bench.** Do it once, before the board goes in the box: 12 V unplugged, nothing else connected.
2. **The two jumpers.** Fit jumper caps on **Boot** (below the BIGTREETECH logo, left of the big capacitor) and **USB Power** (beside the USB-C port).
3. **USB in, then Reset.** A drive called **RPI-RP2** appears on the computer.
4. **Copy the firmware file onto it.** The board restarts and the drive disappears by itself.
5. **Unplug, and take both jumpers off.** Never connect 12 V with the USB Power jumper on.
6. **It can't be locked out.** If a flash goes wrong, do it again: the Boot jumper always brings the drive back.

## Script

**Status:** First draft (2026-12-17), written from the build step; Nick hasn't recorded a take yet.

> **[The bare SKR Pico on the bench, nothing connected]**
>
> Flashing the Pico is one of the first things you'll do, and it's done with the board bare on the bench, before anything goes in the box. Make sure the 12 volt supply is unplugged and nothing else is connected.
>
> **[Still: our own photo of the Pico with the Boot and USB Power jumpers fitted and highlighted, and the Reset button marked]**
>
> You'll need two jumper caps. One goes on the Boot pins, here, below the BIGTREETECH logo. The other goes on the USB Power pins, here, right beside the USB-C port.
>
> **[Camera: fitting the two jumper caps]**
>
> Fit them both on.
>
> **[Camera: the USB-C cable into the board, then a finger pressing Reset]**
>
> Now plug the board into your computer with a USB-C cable, and press Reset.
>
> **[Screen: the RPI-RP2 drive appearing]**
>
> A drive called RPI-RP2 shows up on your computer.
>
> **[Screen: dragging the firmware file onto the drive, then the drive disappearing]**
>
> Copy the firmware file onto it. The board restarts by itself, and the drive disappears. That's how you know it worked.
>
> **[Camera: unplugging the USB, then pulling both jumpers]**
>
> Unplug the USB, then take both jumpers off. This part matters: never connect 12 volts with the USB Power jumper still on. It joins the board to your computer's USB port.
>
> **[Back to the board]**
>
> And if anything goes wrong, don't worry. You can't lock the board out. Just do it again: the Boot jumper always brings the drive back.

## Notes

- **The jumper still:** our own photo, not BTT's diagram, with both jumpers highlighted and Reset marked. The build step already asks for it, so one photo serves both. The video also shows the jumpers going on.
- **The free version** shows a firmware file being copied but not where buyers get Herman's (the Downloads page), as agreed in the skills overview.
- **The USB Power warning** is the board-killer cut from the low voltage safety video. This is where it lives now.
- **For the site revamp:** add a "Flashing a Pico" skill page that uses the same video as the build step.

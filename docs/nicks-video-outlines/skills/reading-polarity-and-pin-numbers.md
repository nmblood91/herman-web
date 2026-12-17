# Skill: Reading polarity and pin numbers

**Status:** Draft (2026-12-17)
**Category:** Low-voltage electronics
**Tools:** none
**Kits:** every kit, the Ready Kit included

## Outline

1. **Polarity is matching positives and negatives.** In Herman, red is positive, black is negative, and a third color is data.
2. **Colors can't always be trusted.** The LED strip's cable is red positive, green data and white negative. Pay attention and double check. Most mix-ups won't ruin anything, but power into the board the wrong way round can.
3. **The diode's stripe.** The pump's flyback diode only works one way: its stripe goes on the positive side.
4. **The LED strip's arrows.** Power runs one way along the strip; the arrows point away from the input end.
5. **Pin numbers on the Raspberry Pi.** Pin 1, then 2; the next pair is 3 and 4. Odd numbers on the inner row, even on the outer row. Each pin has its own job: most are GPIO pins, general purpose input/output, which is how the Pi talks to other devices.

## Script

**Status:** First draft (2026-12-17), from Nick's dictated plan. Nick's own words where they fit; lines marked *(new)* fill gaps or correct the take.

> **[A red, a black and a yellow wire, then the colored lever nuts in the box]**
>
> Reading polarity and pin numbers is a skill even Ready Kit builders need. It's the simplest thing: mostly matching up positives and negatives using the wire colors. In Herman, red is positive, black is negative, and a third color is data.
>
> **[The LED strip's cable: red, green and white]**
>
> But the colors can't always be trusted. On the LED strip, red is positive, green is data, and white is negative. So pay attention and double check. A lot of the time, a mix-up won't ruin anything. *(new)* But power into the board the wrong way round can, so always check that one twice.
>
> **[Close on the pump's flyback diode, its stripe on the + block]**
>
> Polarity matters on the pump's flyback diode too. The stripe goes on the positive side, or it won't work and can burn out parts.
>
> **[The arrows printed on the LED strip]**
>
> And power runs only one way along an LED strip. Follow the arrows. *(new)* They point away from the end the cable goes on.
>
> **[Slide: a Raspberry Pi header diagram, pins numbered, each pair highlighted as it's counted]**
>
> Now, pin numbers. The Raspberry Pi's header starts at pin 1, then 2, and the next pair is 3 and 4. All the odd numbers are on the inner row, and all the even numbers are on the outer row, along the edge of the board.
>
> **[Slide: the header with the GPIO pins highlighted]**
>
> Each pin has its own job. Most of them are GPIO pins, general purpose input/output. That's how the Pi talks to the other devices.

<details>
<summary>Dictated plan</summary>

```
Okay, so here for wiring polarity and pin numbers, this is a skill that even people who get the
ready kit need. It basically is the simplest thing, but mostly matching up positives and negatives
using the wire colors. Here we're using reds for positives, blacks for negatives, and then a third
color for data. But even still, you will see on the LED strip, red is positive, green data, white is
the negative. So there are times where the colors can't be 100% trusted. So that's where you just
need to really pay attention and double check. A lot of times if you mess it up, it's okay, it's
not going to ruin anything. But that's what we're talking about with polarity. There's another big
thing with polarity on the pump. There's this diode, the flyback diode. If the stripe is not aligned
to the positive side, it will not work and could potentially burn some components out. Again, sort
of with polarity, but the directions on an LED strip, the power can only go from one side to the
other. There are arrows on the strip. We will get into more into LEDs later. Now, where the pin
count goes. So the Raspberry Pi has a pin count. It starts at 1, and then 2, and the next row is 3
and 4. So all the odd numbers are on the inside, and all the even numbers are on the outside. Also,
I want to show a picture of this while I'm doing this, almost like a slideshow. But yeah, so each
pin is a dedicated circuit and is how the Pi knows what to expect or how to communicate with other
devices. They're called GPIO pins, general purpose input output. Isn't that right? I don't know, I
hope so. Okay, so yeah, I probably rambled on a little bit too much, but yeah, I don't think we need
to ignore the diode strip and LED arrows. I mean, I think we can easily add that in like one
sentence.
```

</details>

## Notes

- **GPIO** does stand for general purpose input/output. Not every header pin is one: some are 5 V, 3.3 V and ground. So the script says "most of them".
- **"If you mess it up, it's okay"** is qualified: the guide warns that reversed 12 V into the motion board can destroy it ("Wire the board's screw terminals" and "Wire the power").
- **Pin rows** match the guide: the motion board cable goes on the outer row (pins 2 to 10), the sensor block on the inner row (pins 1 to 9).
- **"We'll get into LEDs later"** is cut: there's no LED skill. The build step "Wire the LED strip" covers the input end.
- **Slides:** the Pi header diagram, with pins numbered. Use our own drawing or photo.
- **For the site revamp:** replace the beats with the outline above (the strip's arrows and the diode stay in), and move the skill into the "Low-voltage electronics" category.

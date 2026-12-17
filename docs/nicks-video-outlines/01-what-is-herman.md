# 1. What is Herman?

**Status:** Agreed (2026-12-16)
**Watched:** before buying, first video on the site.

## Outline

1. **What it is.** Herman looks after four potted plants on an IKEA VITTSJÖ shelf. It waters them and lights them.
2. **How it works.**
   - A sensor in each pot measures how wet the soil is.
   - When a pot gets too dry, a carriage on a V-slot rail moves over it, and a pump gives it a measured amount of water from a reservoir.
   - An LED strip lights each plant on a schedule you set.
3. **It runs at home.** A small computer on the shelf runs Herman, and you control it from a web page on your own Wi-Fi (herman.local), on your phone or computer.
   - No subscription, no cloud account.
   - It keeps watering if your internet goes down.
4. **Mainly a DIY project, with two kits.**
   - **Herman Ready Kit:** every printed part comes made, and every module comes built and tested. No soldering. If you can put together an IKEA shelf, you can build this. It's the fastest way to a working Herman: about a weekend afternoon.
   - **Herman Maker Kit:** the print files and a hardware kit. You buy the main electronics yourself from the shopping list.
5. **Add-ons for the Maker Kit,** so you buy only the parts you don't want to make:
   - **Printed Parts Pack:** every part printed, with the heat-set inserts already in. You don't need a 3D printer.
   - **Boards Pack:** the whole electronics box, set up and wired: the boards, the power, the sensor hub and the LED harness.
   - **Gantry Pack:** the wiring for the motor end done for you: the pump soldered with its diode and Wagos, the home switch rewired, and the harness made up.
   - **Sensor Pack:** all four sensors and their cables, ready to plug in.
   - **Light Pack:** the LED strip, cut to length and wired.
   - Spend as little and learn as much as you can.
6. **Skills videos are free,** so you can try a few and see which kit suits you.

## Script

**Status:** First draft (2026-12-16, updated for the pack changes), from Nick's draft take (GoPro `GX010185`, 4:12). Nick's own words where they fit the outline; lines marked *(new)* fill gaps the take didn't cover.

> **[Hero shot: Herman on the shelf, four plants lit]**
>
> Hey, I'm Nick Blood, the creator of Herman the gardening robot. This is a quick video on exactly what Herman is.
>
> **[Close on a pot and its sensor]**
>
> Herman looks after four potted plants on an IKEA VITTSJÖ shelf. Each pot has a small sensor that measures how wet or dry the soil is.
>
> **[Carriage moving along the rail, then the pump watering a pot]**
>
> When a plant gets thirsty, a carriage moves along a V-slot rail to that plant, and a pump gives it a measured amount of water from the reservoir. Herman runs the lights too: an LED strip lights each plant on a schedule you set.
>
> So Herman takes care of pretty much every step of growing: the light and the water. All you have to do is refill the water jug from time to time.
>
> **[The web page on a phone]**
>
> *(new)* A small computer on the shelf runs everything, and you control it from a web page on your own Wi-Fi, on your phone or your computer.
>
> It all runs inside your house. There's no cloud, no account and no subscription. *(new)* It even keeps watering if your internet goes down. Once you've built it, it's 100% yours.
>
> **[Parts laid out on the bench]**
>
> I designed Herman to be a DIY project, and there are two ways to build one.
>
> If you have a 3D printer and consider yourself a bit of a maker, like me, I'd really encourage you to go the **Maker Kit** route. You get the print files and a hardware kit: the screws and bits that are hard to find, or that you'd otherwise buy a pack of a hundred to use two. *(new)* You buy the main electronics yourself from the shopping list, print the parts and wire it all together. It's a great way to grow your skills, and I've got your back with support the whole way.
>
> **[Each add-on on screen as it's named]**
>
> If there are parts of the build you'd rather not do, you can buy just those parts ready-made. *(new)* There's the **Printed Parts Pack**, so you don't even need a printer; the **Boards Pack**, the whole electronics box wired and ready; the **Gantry Pack**, the pump, home switch and harness wired for you; the **Sensor Pack**; and the **Light Pack**. Spend as little and learn as much as you like.
>
> **[Ready Kit boxed, then fitted on the shelf]**
>
> Or get all of them together: that's the **Ready Kit**. Every printed part comes made, every module comes built and tested, and there's no soldering. You buy and assemble the IKEA shelf yourself, and honestly, if you can put that together, you can put together the Ready Kit. *(new)* It's the fastest way to a working Herman: about a weekend afternoon.
>
> **[Explore page, skills videos]**
>
> To help you decide, I've made a set of free skills videos. They cover the basics and the trickiest parts of the build, so you can judge for yourself what you can do, whether you'd rather buy some parts ready-made, or whether to call that friend who's good with this stuff for an afternoon.
>
> I don't think any of these steps is hard on its own, and I could teach almost anyone to do them.
>
> **[Back to the hero shot]**
>
> Thanks for watching, and I hope you decide to build your own Herman.

### Changes from the draft take

- "Aluminium 20-20 rail" is now "V-slot rail", as the outline and site say.
- "Purchase the plans and printed parts from me, then print them at home" mixed up the two kits. The Maker Kit is the print files and a hardware kit; the Printed Parts Pack is the add-on for makers without a printer.
- The take didn't cover the web page on your Wi-Fi, keeps working without internet, or the add-on names (outline points 3 and 5). Those lines are marked *(new)*.
- Dropped the opening false starts and the end ("alright, whatever, that's a good draft").

<details>
<summary>Draft take transcript (GX010185)</summary>

```
[00:00:04] Hey, my name is Nick Blood, the creator of Herman the Gardening Robot, and I just want to make this quick video to go over exactly what this thing is.
[00:00:13] So, Herman can fit four plants, and each one of those plants has a small sensor that can tell how dry or wet the soil is, and those all route back to a central Raspberry Pi computer.
[00:00:31] And then it keeps track of all the plants and the water, it also operates the lights, and when the plant is thirsty, there is a nozzle on an aluminum 20-20 rail that can move to whatever plant needs water, and will activate a pump that dispenses a predetermined amount of water into the plant.
[00:00:58] So, this should take care...
[00:01:01] It should take care of pretty much every single step of the plant growing process, the lights, the water, all you have to do is refill the water jug from time to time.
[00:01:13] Now, Herman is totally operating within your own house, there are no outside cloud connections, there's no accounts or subscriptions you need to run.
[00:01:27] Once you buy the plans to make it, or buy the printed...
[00:01:32] And completed pieces from me, and assemble on your own, that's it.
[00:01:39] It's your product, 100% of the way.
[00:01:42] So, really the way that I designed it was truly to be a DIY project.
[00:01:50] So, you purchase the plans and printed parts from me, and then print them at home, wire everything together.
[00:01:59] I send you some screws that are hard to find.
[00:02:02] Or, you know, you only need two of them, but have to buy a pack of a hundred.
[00:02:08] Or, if you want...
[00:02:11] If you think there are certain parts of the process that are difficult for you, or you don't really feel like doing, then you can buy just those completed modules.
[00:02:22] Or, all the completed modules, which is what I call the pre-wired kit.
[00:02:28] And then, assemble them onto the IKEA shelf.
[00:02:31] So, the IKEA shelf you have to get and assemble your own.
[00:02:36] But, honestly, if you can put that together, then you can definitely put together the pre-wired kit.
[00:02:43] And, if you have a printer and consider yourself somewhat of a maker, like me...
[00:02:49] Then, I would definitely encourage you to go the maker route, and try to expand your skills, and complete this table on your own.
[00:02:59] There will be support from me, I've got your back for sure.
[00:03:04] But, as far as deciding which path you want to go on, I'm going to show you a number of free...
[00:03:14] I'm going to provide a number of free skills, what I call skills videos, for you to explore the basic process and the most difficult parts of the build.
[00:03:25] So, then you can judge for yourself if you can do it.
[00:03:28] Or, if you want to buy completed parts.
[00:03:31] Or, maybe call a friend that you think is experienced and could help you out one afternoon.
[00:03:37] I will say, I do not think any of these pieces individually are very hard.
[00:03:42] And, I could teach pretty much almost anyone how to do them.
[00:03:49] So, thank you for watching, and I hope that you decide to build your own Herman.
[00:03:56] And, yeah, alright, whatever, that's a good draft.
[00:04:03] This was a draft for video one, What is Herman?
```

</details>

## Notes

- Nick's draft said "fully assembled". The kit is the **Ready Kit** (called the Pre-Wired Kit until 2026-12-16), and the buyer still builds the planter, so the video says Ready Kit.
- Nick's draft said the Maker Kit needs a printer. It doesn't: the Printed Parts Pack covers makers without one.
- Shots: the living-room scene already has the hero angle and the carriage moving along the rail (points 1 and 2).

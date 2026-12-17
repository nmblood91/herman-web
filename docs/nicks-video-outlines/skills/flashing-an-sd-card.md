# Skill: Flashing a Raspberry Pi SD card

**Status:** Draft (2026-12-17)
**Category:** Computers and software
**Format:** screen recording
**Tools:** a laptop or desktop computer, and a way for it to read a microSD card
**Free sample:** yes. The same video is the build step "Flash the Pi's SD card", one to one.

## Outline

1. **What you need.** A laptop or desktop, and a microSD reader.
2. **Install Raspberry Pi Imager,** then open it.
3. **Device.** The Pi you picked: a 3 A+, 3 B+ or Pi 4.
4. **OS.** Under "Raspberry Pi OS (other)", Raspberry Pi OS Lite (64-bit). Lite is headless: no desktop, which would only take up resources Herman doesn't use.
5. **Storage.** The microSD card.
6. **The settings.** Herman needs these, or it won't work:
   - **Hostname:** `herman`. You can change it, but `herman` is recommended.
   - **Username:** `pi`. This can't be changed.
   - **SSH:** on. This can't be changed.
   - **Wi-Fi:** your network. Get it right: with no desktop, a wrong password means you can't reach the Pi, and you'd have to flash it again. Not a big deal: it only takes a few minutes.
7. **Write.** Sped up in the video; how long it takes depends on your computer.

## Script

**Status:** First draft (2026-12-17), from Nick's dictated plan. Nick's own words where they fit; lines marked *(new)* fill gaps.

> **[Screen: the Raspberry Pi Imager download page]**
>
> Here's how to flash the SD card for the Raspberry Pi. You'll need a laptop or desktop computer that can read a microSD card. First, install Raspberry Pi Imager, then open it.
>
> **[Screen: Imager, choosing the device]**
>
> Choose your device. This is where you need your Pi picked out: a 3 A+, a 3 B+ or a Pi 4.
>
> **[Screen: the OS list, scrolling to "Raspberry Pi OS (other)", then Lite (64-bit)]**
>
> For the OS, go down to *(new)* "Raspberry Pi OS (other)" and pick *(new)* Raspberry Pi OS Lite, 64-bit. Lite is headless, which just means it doesn't run a desktop. A desktop only takes up resources, and we won't be using one.
>
> **[Screen: choosing the storage]**
>
> Then choose your storage: the microSD card.
>
> **[Screen: the settings, each field highlighted as it's named]**
>
> Now the settings. You must have these, or Herman won't work. Hostname: `herman`. You can change this one if you like, but I recommend `herman`. *(new)* The guide uses it everywhere. Username must be `pi`. That can't be changed. SSH on. That can't be changed either. And Wi-Fi: use your own network.
>
> **[Screen: the Wi-Fi fields, close]**
>
> If you don't get the Wi-Fi right, you won't be able to log in. And since there's no desktop, you'd have to flash the card again. Not a big deal, though: the whole process only takes a few minutes.
>
> **[Screen: writing, sped up, with the real time on screen]**
>
> Then click Write. We've sped this up. How long it really takes depends on your computer.

<details>
<summary>Dictated plan</summary>

```
Okay, so it's going to be a screen recording, but here's a script. Okay, so here's flashing the SD
card for the Raspberry Pi. So what we'll need is a laptop or desktop computer and an ability for
that to read microSD. Now, first step will be to install the Raspberry Pi imager. Next, we will open
the Raspberry Pi imager. We'll choose the device. Now, this is where you have to have your Pi picked
out, whether or not you're going to go with 3A plus, 3B plus, Pi 4. But you'll pick that. Now for
OS, we're gonna go down here to Other and then pick the headless, which just means that it's not
going to be running a typical desktop, which just takes up resources and we don't need because we
will not be using that desktop. So then we'll find our storage and then we'll go through these
settings. You pretty much must have these settings, otherwise it's not going to work. But we're
going to use hostname Herman. Now you can change this one to whatever you like, but I just recommend
Herman. Username must be Pi, that cannot be changed. SSH on, that cannot be changed. Wi-Fi, just say
to use your Wi-Fi. And if you do not do that Wi-Fi correctly, then you might not really be able to
log in. And since you're not running a desktop environment, you would have to reflash because
otherwise it's going to be impossible to ever connect to the Pi. Not a big deal though, because
overall this process takes just a few minutes. So we'll go ahead and click, speed up, tell you how
long it actually takes, but it kind of depends on your computer. So. And yeah, this 110% should be
one of the free samples, exactly skill. 1-to-1 for the skill video to the build guide. There's
nothing proprietary that we're giving away. We're just the, you know, the username or whatever. So
yeah, 100% we should lock this in as a skill and build guide.
```

</details>

## Notes

- **One video, two places** (Nick, 2026-12-17): this skill video is the build step "Flash the Pi's SD card" video too, and a free sample. Nothing in it is proprietary.
- **OS fixed in the guide (2026-12-17):** the build step said "Raspberry Pi OS (64-bit)", the desktop version. It now says Raspberry Pi OS Lite (64-bit), from "Raspberry Pi OS (other)".
- **The hostname:** the guide says `herman.local` in several steps (power on, SSH, open the app, finding Herman). Someone who changes the hostname uses their own name there instead. The script nudges people to keep `herman`.
- **Pi models** match "Buy the parts": a 3 A+ is recommended; a 3 B+ or Pi 4 also works. No Zero, and the Pi 5 isn't tested.
- **Cut,** from the site's beats: verifying the write and ejecting safely. Imager verifies by default.
- **For the site revamp:** give the skill and the build step the same video; replace the beats with the outline above; move the skill into the "Computers and software" category.

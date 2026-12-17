# Skill: Connecting to the Pi with SSH

**Status:** Draft (2026-12-17)
**Category:** Computers and software
**Format:** screen recording
**Tools:** a computer on the same Wi-Fi as Herman
**Free sample:** yes (Nick, 2026-12-17). It stops at logging in and a couple of generic commands, so it gives nothing away; Herman's installer stays in the build step "Install the software".

## Outline

1. **What SSH is.** Typing commands on the Pi from your own computer. The build uses it once, to install Herman's software.
2. **Open a terminal.** Windows: PowerShell, which every PC has, or Git Bash (what Nick films with). Mac: Terminal.
3. **Connect.** `ssh pi@herman.local`.
4. **The first time:** type `yes` to trust the Pi.
5. **The password** you set in Imager. Nothing shows as you type: that's normal.
6. **You're in.** The prompt changes to `pi@herman:~ $`.
7. **Prove it.** `vcgencmd measure_temp` (only a Pi has it), then `sudo apt update` (online, and `sudo` works).
8. **Log out.** `exit`.
9. **If it can't find Herman.** "Could not resolve hostname" means it isn't on the Wi-Fi yet: wait a couple of minutes after power-up, then check the Wi-Fi details you flashed.

## Script

**Status:** First draft (2026-12-17), written from the outline; Nick hasn't recorded a take yet.

> **[Screen: the Windows desktop, then opening Git Bash]**
>
> SSH lets you type commands on Herman's Raspberry Pi from your own computer. You'll use it once in the build, to install Herman's software. Your computer needs to be on the same Wi-Fi as Herman, and Herman needs to be powered on.
>
> First, open a terminal. I'm using Git Bash on Windows, but PowerShell works just the same, and it's already on your computer. On a Mac, it's the Terminal app.
>
> **[Screen: typing the ssh command]**
>
> Type `ssh pi@herman.local` and press Enter. That's the username `pi`, at Herman's name on your network.
>
> **[Screen: the "Are you sure you want to continue connecting" question]**
>
> The first time, it asks if you trust this computer. Type `yes` and press Enter.
>
> **[Screen: the password prompt]**
>
> Then type the password you set when you flashed the SD card. Nothing shows on screen while you type. That's normal. Just type it and press Enter.
>
> **[Screen: the prompt changing to pi@herman, highlighted]**
>
> And you're in. See how the prompt changed to `pi@herman`? Everything you type now runs on the Pi.
>
> **[Screen: vcgencmd measure_temp and its answer]**
>
> Let's prove it. Type `vcgencmd measure_temp`. That's the Pi's own chip temperature. Only a Raspberry Pi knows that command.
>
> **[Screen: sudo apt update, sped up, with the real time on screen]**
>
> And `sudo apt update` checks for software updates. It shows the Pi is online and ready to install things. We've sped this up.
>
> **[Screen: typing exit, back to the computer's own prompt]**
>
> To log out, type `exit`.
>
> **[Screen: the "could not resolve hostname" error]**
>
> If you see "could not resolve hostname", the Pi isn't on your Wi-Fi yet. Give it a couple of minutes after you plug it in and try again. If it still can't find it, the Wi-Fi details on the SD card are probably wrong, and you'll need to flash it again.

## Notes

- **No sudo password:** Raspberry Pi OS lets the user made in Imager use `sudo` without a password, so `sudo apt update` doesn't stop to ask. Check this on the filmed Pi.
- **Windows** has had SSH built in since Windows 10, so PowerShell needs nothing installed. Nick films in **Git Bash** (2026-12-17); the commands and what comes back are the same in both.
- **Cut,** from the site's beats: pasting commands and reading what comes back. The build step "Install the software" shows that with the real installer.
- **If `herman.local` never works,** the fallback is the Pi's IP address from the router's device list (`ssh pi@<address>`). The "Finding Herman on your network" skill that would have shown this is cut; the router fallback is in the build step "Power on and connect".
- **For the site revamp:** replace the beats with the outline above, and move the skill into the "Computers and software" category.

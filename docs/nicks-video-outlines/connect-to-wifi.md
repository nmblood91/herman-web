# The Wi-Fi video

**Status:** Draft (2026-12-27), written from the decision to use a setup hotspot (Nick, 2026-12-27)
**Belongs to:** the build step "Connect to Wi-Fi" (`src/content/steps/power-on-and-connect.mdx`): the Ready track, and the Maker track for a Boards Pack box
**Format:** camera + screen (the phone's screen, recorded or filmed over the shoulder)
**Length:** about 3 min
**Free sample:** no
**Waits on:** the setup hotspot itself, which isn't built yet (GreenThumb ROADMAP, "Getting onto the customer's Wi-Fi"). Film it once a real Herman broadcasts its hotspot, and fix the hotspot's name, the card and the timings in the script to match.

## Outline

1. **Why a hotspot.** Herman has no screen. Until it knows your Wi-Fi, it makes its own little network, just for setting it up.
2. **Plug in, wait two minutes.**
3. **Join the hotspot** on your phone: `Herman-Setup-` and a code, with the password from the card in the box. The "no internet" warning is expected.
4. **The setup page** opens on its own. Type the Wi-Fi name exactly, then the password. Connect.
5. **Note the address** the page shows. Herman joins your Wi-Fi, and the phone goes back to the home network.
6. **Open the app** at `herman.local`, or at that address.
7. **If it goes wrong:** a typo is the usual cause. The hotspot comes back after a couple of minutes, so join it and retype. The same goes for a new router later. Hotel-style sign-in networks don't work.

## Script

**Status:** First draft (2026-12-27), written from the decision; Nick hasn't recorded a take yet, so every line is new.

> **[Herman on the shelf, everything connected; Nick holding the power supply's plug]**
>
> Everything's connected. Now Herman needs your Wi-Fi. It doesn't have a screen, so until it knows your network, it makes its own little Wi-Fi network, just for setting it up. You do the whole thing from your phone.
>
> **[Plugging in; the motion board's light comes on]**
>
> Plug in the power supply and give it about two minutes to start up.
>
> **[Screen: the phone's Wi-Fi list, with Herman-Setup in it]**
>
> Now open the Wi-Fi settings on your phone. There it is: Herman-Setup, and a little code.
>
> **[Close: the setup card from the box, then typing its password on the phone]**
>
> The password's on this card that came in the box. Keep the card somewhere safe: it's how you prove this Herman is yours if you ever set it up again.
>
> **[Screen: the "no internet" warning]**
>
> Your phone might say there's no internet on this network. That's fine. Stay connected.
>
> **[Screen: the setup page opening on its own]**
>
> Herman's setup page pops right up. Type your Wi-Fi name exactly how it shows on your phone, capitals and all, then your password, and tap Connect.
>
> **[Screen: the success page with Herman's address]**
>
> It shows Herman's address on your network. Jot that down, just in case. Now Herman hops onto your Wi-Fi, and your phone goes back to your home network on its own.
>
> **[Screen: opening herman.local; the app loads]**
>
> Open herman.local in your browser, and there's Herman's app. If that doesn't load, use the address it showed you.
>
> **[Nick to camera]**
>
> If you mistype something, don't worry. After a couple of minutes, Herman brings its setup network back, and you just do it again. Same thing if you ever get a new router. One thing it can't do: networks where you have to sign in on a web page first, like a hotel's. Use your home Wi-Fi.

## Notes

- **Every detail of the hotspot is still to build,** so check each one against the real thing before filming: the network's name, the card (or a sticker on the box), whether the page shows a list of nearby networks, the two-minute timings, and how the page shows the address.
- **The hotspot password doubles as the pairing code** for the app's login later, as GreenThumb's ROADMAP suggests. If that changes, the "keep the card" line changes too.
- **A box built in the Maker track** is already on the Wi-Fi from when its SD card was flashed, so it skips this video. Only the Ready Kit and the Boards Pack use it.

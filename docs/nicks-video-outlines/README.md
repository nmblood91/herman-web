# Nick's video outlines

The videos people watch **before they buy**: what Herman is, the kits, and what building one involves. The guide's own videos (one per build step, one per skill) are planned separately, in the `walkthrough:` block in each step's and skill's frontmatter under `src/content/`.

On the site, these videos live on the **Explore** page (`/explore/`). Their plans are in `src/data/explore.ts`: once a video is filmed, add its YouTube id there and the page plays it.

Each outline starts as Nick's rough notes, gets checked against the site (product names, FAQ, kits), and is marked **Agreed** once Nick is happy with it. When all of them are agreed, they get merged with the guide's video plan into one list.

| # | Video | Status |
|---|---|---|
| 1 | [What is Herman?](01-what-is-herman.md) | Agreed |
| 2 | [Skills overview](02-skills-overview.md) | Agreed |

## Skills videos

Nick's drafts of the individual skills videos listed in [Skills overview](02-skills-overview.md), in `skills/`.

| Skill | Category | Status |
|---|---|---|
| [Low voltage safety](skills/low-voltage-safety.md) | Safety | Agreed |

## Build-step breakdowns

Build steps that get split into shorter sub-step videos. These belong to the guide, not the Explore page, but they're planned here alongside the outlines.

| Step | Status |
|---|---|
| [Build the gantry](build-the-gantry.md) | Stub |

## Conventions

- Use the product names from the shop: **Herman Pre-Wired Kit**, **Herman Maker Kit**, and the Maker add-ons **Printed Parts**, **Brain Box**, **Gantry Pack**, **Sensor Pack** and **Light Pack**.
- Describe what Herman does the way the FAQ does (`src/content/faq/`), so the videos and the site say the same thing.
- The Maker Kit doesn't need a 3D printer: Printed Parts is for makers without one.
- Print in PLA. PETG is an option, not the default.
- Site changes wait until all the outlines are agreed. Each outline's Notes list the changes it needs.

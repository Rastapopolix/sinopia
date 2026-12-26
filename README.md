# Spalla

**Plan a hardware jam, then follow a big countdown to every move.**

*Spalla* is Italian for shoulder, and on stage it is the partner who sets up the lead. This one is for live sets: it tells you when
to bring in the kick, when to drop the bass and when everything comes back, so you can stop counting bars.

**[Open Spalla](https://rastapopolix.github.io/spalla/)**

![The performance screen, two bars before a drop](docs/drop.png)

## Plan

- Set the length in bars or minutes, the tempo, and up to 12 tracks.
- Pick one of 32 styles, from house, techno, trance, breaks, garage and drum and bass to dub, hip hop, ambient and drone.
  Each has its own tempo, order of entries, breakdowns and reminders.
- Pick a shape. Spalla works out the entries, breakdowns and returns.
- Roll another version, draw your own energy curve, or start from one of twelve templates.
- Everything can be edited: tap the tiles, change section lengths, write your own reminders.

![The arrangement as tiles, a colour per track](docs/plan.png)

The plan can be black or, with **Day**, dark inks on paper. The performance screen is always black, for a dark stage.

## Perform

- A huge countdown to the next move, and what the move is. The top of the screen turns yellow just before it.
- Stay 8 more bars, change sooner, jump ahead, or tap a track to add it to the next change. The saved plan is untouched.

| Key | |
|---|---|
| Space | Start or stop |
| D | The 1 is now |
| T | Tap tempo |
| S / C / N | Stay 8 more bars / change sooner / next section now |
| Left, right | Move the count one bar |
| 1 to 9 | Add or remove a track at the next change |

## Sync

**MIDI clock:** open Spalla in Chrome or Edge on a computer, or Chrome on Android. Press **MIDI clock** on the
performance screen, allow access, and pick the port your clock arrives on. Press play on your hardware and Spalla starts
at bar 1. It follows Start, Stop, Continue and Song Position. If the clock drops out, it carries on at the last tempo.

**No MIDI:** tap the tempo and press Start on a downbeat. Press **The 1 is now** now and then to correct drift.
iPhone and iPad browsers have no MIDI, so use this there.

## Install

In Chrome or Edge, use the install button in the address bar. Spalla gets its own window and works offline.
Plans are kept in your browser and are not sent anywhere. **Move to another device** copies one across as text.

## Develop

No build step: the app is `index.html`. Serve the folder (`python3 -m http.server`) and open `localhost:8000`.

## Licence

GPL-3.0. The look, the pixel font (Tessera Mono) and the inks come from
[Tessera](https://github.com/Rastapopolix/tessera), firmware for the M-VAVE FM-1.

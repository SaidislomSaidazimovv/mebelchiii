<p align="center">
  <img src="docs/logo.png" width="96" alt="Mebely logo">
</p>

<h1 align="center">Mebely</h1>

<p align="center"><b>A mobile CAD/CAM for the 7,500 furniture workshops of Uzbekistan.</b></p>

<p align="center">
  <a href="https://www.mebely.app">www.mebely.app</a> ·
  <a href="https://apps.apple.com/uz/app/jihozla/id6787715848">iOS App Store</a> ·
  PTA 2026 · Incubation Track · Deeptech
</p>

---

## The problem

Small furniture workshops can't afford **Bazis**, the desktop incumbent: about
$2,000 per module, $20,000+ for a full install, Windows-only, and days to learn.
So they work on paper — or pay a cutting bureau and make the customer wait days
for a drawing and a price.

## What Mebely does

**A CAD/CAM in the master's pocket.** Design the kitchen sitting with the
customer, then export manufacturer-correct CNC drilling files to any small-shop
machine — for **$12/month**, on **iOS and Android**, with about **five minutes**
to a first export.

- **Design around the real room.** A freeform 3D constructor: draw a module,
  split it with a line, tap a cell for a door or a drawer. Set the room and it
  fits — corners and niches solve themselves. Day / evening / studio lighting,
  real materials, and a reusable cabinet library.
- **From the 3D model straight to the workbench.** The cut list nests into your
  own offcuts first; a one-tap spec (Excel to buy, PDF to price); an estimate on
  your own costs; and shop drawings — facade, plan, and per-module sheets — as a
  single PDF. Generated from the model, not redrawn.

## The breakthrough — SWJ008

We reverse-engineered **SWJ008**, the drilling format used by roughly **80% of
small-shop CNC machines in Uzbekistan**. Our output is a **byte-exact match** to
Bazis, verified against a **physically drilled hinge**. That correctness — built
on 359 mined factory panels and verified drilling primitives — is the part a
mobile-only competitor can't copy without the field data behind it.

## The market

$558M in annual furniture production (2023, stat.uz), **7,500 registered
workshops**, 4,900+ in our small/mid target, growing +12% YoY. A 2023
Presidential Resolution formalized these workshops — and a registering workshop
is one that will buy software.

## Team

- **Brjanov Shoxibuzruk** — founder; construction, manufacturing output, product direction
- **Brjanov Saidmuhammad** — the SWJ008 generator and multi-format CNC export
- **Saidazimov Saidislom** — frontend and 3D; the working iOS / Android prototype

## Under the hood

TypeScript throughout. A UI-free **engine** turns a design into a validated
machining plan and CNC files — integer geometry for exact, reproducible results,
and a safety gate that blocks any export that would be unsafe to cut. The
**mobile app** is React + Vite wrapped with Capacitor for iOS/Android, with a
three.js constructor. A pure **pricing** pipeline turns the same model into a
bill of materials and a quote.

---

<p align="center"><sub>© 2026 Mebely. All rights reserved. See <a href="LICENSE">LICENSE</a>.</sub></p>

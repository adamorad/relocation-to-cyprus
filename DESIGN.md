---
version: alpha
name: "RealCy"
description: "Brand kit for realcy.app, everyday life in Cyprus. Tokens come from app/globals.css (RealCy Living tokens) and a dembrandt scan of the live site on 2026-12-11."
colors:
  ink: "#0B2145"
  muted: "#506580"
  body: "#1E293B"
  primary: "#087F98"
  primary-hover: "#066D83"
  focus: "#075985"
  sky: "#E8F8FF"
  sky-strong: "#D8F3FC"
  line: "#D9E5EF"
  coral: "#FA794D"
  surface: "#FFFFFF"
  on-primary: "#FFFFFF"
  footer: "#0F172A"
typography:
  display:
    fontFamily: "Manrope"
    fontSize: "64px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-2.24px"
  display-mobile:
    fontFamily: "Manrope"
    fontSize: "36px"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.9px"
  headline:
    fontFamily: "Manrope"
    fontSize: "32px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.8px"
  title:
    fontFamily: "Manrope"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.24px"
  subtitle:
    fontFamily: "Manrope"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Manrope"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Manrope"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.4
  eyebrow:
    fontFamily: "Manrope"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "2.4px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  xxl: "40px"
  section: "64px"
  container: "1280px"
rounded:
  sm: "4px"
  field: "12px"
  card: "16px"
  panel: "24px"
  full: "9999px"
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 400ms
    delay: 0ms
    timingFunction: ease
  menu-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: ease-out
components:
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.body}"
  meta-text:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
  link:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
  link-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary-hover}"
  focus-ring:
    backgroundColor: "{colors.focus}"
    width: "2px"
  divider:
    backgroundColor: "{colors.line}"
    height: "1px"
  highlight-panel:
    backgroundColor: "{colors.sky-strong}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
  accent-badge:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.field}"
    padding: "12px 20px"
    height: "48px"
  button-dark:
    backgroundColor: "{colors.footer}"
    textColor: "{colors.surface}"
    rounded: "{rounded.field}"
    padding: "12px 16px"
    height: "45px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0px 12px 0px 44px"
    height: "48px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "24px"
  hero-panel:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "40px"
---

## Overview

RealCy is a practical guide to everyday life in Cyprus for people who moved there or are about to: guides, tools, city hubs, a developers section and a business directory. It should feel like a calm, sunny, trustworthy local friend, never a glossy property portal. Light pages, deep navy ink, a teal action color and soft sky panels. One coral accent at most per screen.

Logo is a wordmark: "RealCy" in Manrope extra-bold plus ".app" in medium weight, in ink on light and white on the navy footer.

## Colors

- **Ink navy** (`ink`): all headings and the logo. Never pure black.
- **Muted slate** (`muted`) for meta text; **body slate** (`body`) for long guide text.
- **Teal** (`primary`): buttons, links, active chips. Darker `primary-hover` on hover.
- **Sky** (`sky`, `sky-strong`): hero and highlight panels. Do not use for text.
- **Line** (`line`): card and field borders.
- **Coral** (`coral`): one small accent (a badge or icon), never a button or a large area.
- **Focus** (`focus`): 2px focus ring; white ring on the navy footer.

## Typography

Manrope only, loaded with next/font. Headlines extra-bold with tight negative tracking; body regular at 16px and 1.6 line height. Eyebrows are small caps-style uppercase with wide tracking. Guide body text: h2 24px, h3 20px, h4 17px, all bold ink.

## Layout

Max width 1280px, centered. Wide layout starts at 1100px (`desk` breakpoint); phone tweaks below 640px. Filter chips scroll in one row on phones with a soft fade on the right. Sections breathe: 64px between major sections on desktop.

## Elevation & Depth

Mostly flat with thin `line` borders. One soft shadow for raised cards: `0 8px 28px rgb(25 85 112 / 8%)`. No heavy drop shadows, no glows.

## Shapes

Fields and buttons 12px, cards 16px, big panels 24px, chips and badges fully round.

## Motion & Micro-interaction

Lists fade and slide up 10px, staggered 80ms per item. The mobile menu slides in 24px from the right. Everything is turned off under reduced motion. No scroll-jacking, no video heroes.

## Voice & Content Strategy

- **Tone:** practical, warm, plain. Answer the question first, then the detail.
- **Capitalization:** sentence case for headings and buttons.
- **Terminology:** "RealCy" (capital C). Cities by their real names (Limassol, Paphos, Larnaca, Nicosia, Ayia Napa).
- **Buttons:** verb phrases naming the outcome ("Find a developer", "See the guide").
- **Numbers:** euros as "EUR 1,200" or "€1,200", dates as "11 Dec 2026" in copy.

## Components

- **Primary button:** teal fill, white text, 12px radius, 48px tall.
- **Search input:** white, 12px radius, 48px tall, icon inside on the left.
- **Card:** white, `line` border, 16px radius, 24px padding, optional soft shadow.
- **Hero panel:** sky fill, 24px radius.
- **Chips:** fully round, `line` border; active chip teal.
- **Footer:** navy (`footer`) with white text.

## Do's and Don'ts

- Do use real Cyprus photos or calm painted scenes; people living ordinary days.
- Do keep one clear action per section.
- Don't use purple, neon, gradients on text, or glassmorphism.
- Don't use stock luxury-villa imagery or "investment" hype.
- Don't put coral on buttons or large backgrounds.
- Don't add new fonts.

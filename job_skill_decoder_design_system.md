---
name: "Job Skill Decoder — Editorial Intelligence"
description: "Clean, high-clarity light-mode career intelligence design system with crisp pill actions, floating metric cards, and cobalt blue accents."
---

## Overview

Job Skill Decoder uses an airy, pure-white editorial SaaS aesthetic with subtle pastel blush and mint-teal showcase accents, bold deep-navy geometric display headlines, bright blue pill CTAs, and soft floating cards so complex job-description breakdowns feel inviting and effortless for students.

## Colors

The palette pairs bright cobalt-azure (`#3B82F6` / `#2563EB`) for active pills and primary CTAs with deep navy ink (`#120A3A`) for bold headlines, soft pastel mint (`#D3EFEA`) for showcase cards, and warm coral-pink (`#EC4899`) accents on a pure white (`#FFFFFF`) canvas.

```yaml
colors:
  success: "#15803D"
  on-success: "#FFFFFF"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  light:
    primary: "#2563EB"
    on-primary: "#FFFFFF"
    primary-container: "#2563EB"
    on-primary-container: "#FFFFFF"
    secondary: "#495C95"
    on-secondary: "#FFFFFF"
    secondary-container: "#D3EFEA"
    on-secondary-container: "#120A3A"
    tertiary: "#DB2777"
    on-tertiary: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFE4E6"
    on-error-container: "#93000A"
    background: "#FFFFFF"
    on-background: "#120A3A"
    surface: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F7F9FC"
    surface-container: "#EFF3F9"
    surface-container-high: "#E4EAF4"
    on-surface: "#120A3A"
    on-surface-variant: "#52526B"
    outline: "#737686"
    outline-variant: "#E5E7EB"
    inverse-surface: "#120A3A"
    inverse-on-surface: "#FFFFFF"
  dark:
    primary: "#B4C5FF"
    on-primary: "#002A78"
    primary-container: "#2563EB"
    on-primary-container: "#EEEFFF"
    secondary: "#B4C5FF"
    on-secondary: "#182D63"
    error: "#FFB4AB"
    on-error: "#690005"
    background: "#11131B"
    on-background: "#E1E2ED"
    surface: "#11131B"
    surface-container-lowest: "#0C0E16"
    surface-container-low: "#191B23"
    surface-container: "#1D1F27"
    surface-container-high: "#282A32"
    on-surface: "#E1E2ED"
    on-surface-variant: "#C3C6D7"
    outline: "#8D90A0"
    outline-variant: "#434655"
    inverse-surface: "#E1E2ED"
    inverse-on-surface: "#2E3039"
```

## Typography

**Alata** gives headlines a clean geometric presence, **Instrument Sans** delivers effortless legibility for job explanations and checklists, and **Spline Sans Mono** handles character counts, study hours, and tabular readiness scores.

```yaml
typography:
  display-lg:
    fontFamily: "Alata"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 54px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Alata"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Alata"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Alata"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop screens use a centered max-width (`1280px`) editorial layout with a persistent top navigation bar or clean sidebar, generous whitespace, and a strict `8px` spacing grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 32px
```

## Elevation & Depth

Cards sit on `surface-container-lowest` (`#FFFFFF`) over `background` (`#FAF8FF`) with subtle `1px` `outline-variant` hairlines and soft ambient shadows (`0 8px 30px rgba(25, 27, 35, 0.05)`) to mirror the floating metric cards in the reference UI.

## Shapes

Primary action buttons and status badges use full pill radii (`9999px`), while data cards and input panels use generous `16px`–`24px` rounded corners.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Hovering pill buttons or floating cards lifts them subtly (`transform`) without layout shifts.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Warm, plain-spoken, and encouraging—understandable to a Class 10 student. Use action-oriented verb labels ("Analyze Description", "Compare Two Jobs", "Check My Answer") and sentence case across buttons and cards.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`

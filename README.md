# BLINC Technologies — Website

Marketing site for **BLINC**, a head-worn wearable that warns visually impaired people about obstacles before they reach them. Built from the *BLINC Website Design* Figma file.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Fonts: Clash Display & General Sans (self-hosted via `next/font/local`), DM Sans (`next/font/google`)

## Pages

- `/`: Hero, "The Why ?" section, Technology mega menu (`[ DEVICE ]`), Get Involved modal
- `/about`: Photo strip, Our Story, Why BLINC, Team, and the interactive horizontal **Our Journey** track

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Deploy

Import this repository on Vercel (framework preset: Next.js). No environment variables are required.

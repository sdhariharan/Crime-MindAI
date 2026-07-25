# CrimeMind AI — Police Investigation Assistant

A production-quality, frontend-only React + TypeScript prototype of an AI-powered
crime intelligence console for Karnataka Police (SCRB). No backend, no live APIs —
all data and AI responses are realistic mock content driven by a local pattern-matching
"intelligence engine."

## Stack
React 19 · TypeScript · Vite · Tailwind CSS v4 · Framer Motion · Lucide Icons · Recharts · React Router

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Structure

- `src/data/mockData.ts` — districts, stations, suspects, FIRs, gangs, officers, analytics numbers
- `src/data/aiEngine.ts` — the simulated "AI analyst": matches officer questions to
  structured Intelligence Briefs (summary, key findings, stats, suspects, related cases,
  recommendation, confidence score, sources)
- `src/components/layout/` — Sidebar, Topbar (with live case ticker), right context panel
- `src/components/chat/` — chat bubbles, the Intelligence Brief card, empty state, input bar
- `src/pages/` — Dashboard, AI Investigation (home), Crime Analytics, Hotspots, Criminal
  Network, Reports, Saved Investigations, Settings

## Design notes

Dark "tactical ops" theme: near-black ink background, brass/amber accent (case-file,
insignia feel) instead of a generic neon-green hacker palette, teal for secondary data,
red reserved for alerts/risk. Display type is a condensed sans (Barlow Condensed) for a
terminal/briefing feel; body is Inter; FIR numbers, IDs, timestamps and coordinates use
JetBrains Mono throughout, since that's how this data actually reads in real police records.

The signature element is the classification-style "Intelligence Brief" card the AI returns
for every query, modeled on how a real analyst would hand off a briefing, including a
confidence gauge and cited sources, plus the live case ticker in the top bar.

# Karu Table Tennis Club 🏓

Official website for Karu Table Tennis Club — Behind World Gate Shopping Centre, Karu, Abuja.

## Quick Start

```bash
npm install --legacy-peer-deps
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, leadership, programs, members preview |
| `/about` | Club story, values, location |
| `/programs` | All training programs |
| `/schedule` | Weekly session schedule |
| `/coaches` | Coach profiles (Sharafa MIP & MOF) |
| `/members` | Full 46-member roster |
| `/gallery` | Photo gallery with filter |
| `/contact` | Contact form + location |

## Deploy

```bash
# Vercel (recommended — free)
npx vercel

# Or build for any Node host
npm run build
npm start
```

## Update Content

All club content lives in **`lib/data.ts`** — members, coaches, schedule, programs, leadership. Edit there and everything updates site-wide.

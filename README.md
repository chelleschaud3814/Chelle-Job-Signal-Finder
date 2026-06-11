# Chelle Job Signal Finder

An interactive one-page career strategy tool that helps creative AI job seekers decide which resume angle, job boards, search keywords, and application strategy to use for different types of roles.

## What it does

Select a "role vibe" — like *AI Creative Technologist*, *Vibe Coder*, or *Outdoor Brand Content* — and receive a tailored output panel showing:

- Best resume angle for that role type
- Headshot recommendation (yes/no + context)
- Resume format guidance (polished packet vs. ATS-clean)
- Best job boards to search
- Search keywords as copyable chips
- Salary expectation range
- A 2-sentence "why me" pitch template

Sample job cards for 5 real role archetypes with salary ranges and skill tags are also included.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start (React 19, TanStack Router v1) |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS properties |
| Fonts | Cormorant Garamond, Syne, Outfit (Google Fonts) |
| Language | TypeScript |
| Deployment | Netlify (static export) |

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building

```bash
npm run build
```

Output goes to `dist/client/` — ready to deploy as a static site on Netlify.

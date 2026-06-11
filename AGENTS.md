# AGENTS.md

Architecture and conventions for AI agents working in this codebase.

## Project Overview

Chelle Job Signal Finder is a single-page React application built with TanStack Start. It has no backend, no database, and no external APIs. All job vibe data is defined as a static TypeScript array inline in the component.

## Key Directories

```
src/
  components/
    JobSignalFinder.tsx   ← Entire app: all sections, all data, all logic
  routes/
    __root.tsx            ← HTML shell, Google Fonts links, page title
    index.tsx             ← Mounts <JobSignalFinder />
  styles.css              ← CSS custom properties (color vars), animations,
                            component-level class selectors (.vibe-card, .kw-chip, etc.)
public/                   ← Static assets (favicon)
```

## Architecture Decisions

**Single component file**: All sections (Hero, RoleSelector, OutputPanel, SampleJobs, About) and all data live in `JobSignalFinder.tsx`. This is intentional — the app is a portfolio demo, not a scalable product. Splitting into many files would add ceremony without benefit.

**No animation library**: Animations are pure CSS keyframes defined in `styles.css` and applied via class names (`.anim-fade-up`, `.anim-float`, etc.). No Framer Motion or similar libraries were added.

**CSS custom properties for theming**: The color palette is defined in `:root` in `styles.css`. Tailwind utility classes are used for layout/spacing; `style={{ color: 'var(--lavender-mid)' }}` inline props are used for theme colors. This avoids extending the Tailwind config.

**Google Fonts via `__root.tsx`**: Fonts are loaded via `links` in `createRootRoute`'s `head()` config, not in `styles.css` `@import`, so they're preconnected properly during SSR.

## Extending the App

**Add a new vibe**: Add an entry to the `VIBES` array in `JobSignalFinder.tsx`. The grid layout is responsive and will accommodate new cards automatically.

**Change colors**: Edit CSS custom properties in `:root` in `src/styles.css`.

**Add a new section**: Create a new function component in `JobSignalFinder.tsx` and add it to the `JobSignalFinder` default export render tree.

## Coding Conventions

- TypeScript strict mode (see `tsconfig.json`)
- Components: PascalCase named functions, not arrow functions
- No anonymous default exports — always named
- Tailwind for spacing/layout, CSS vars for colors/typography
- `fontFamily` always set via `style` prop (not Tailwind), since custom fonts need explicit family names

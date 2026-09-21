# Samson Meskele Ayele — Portfolio

🔗 **Live site:** [samsonmeskele.online](https://samsonmeskele.online)

A single-page portfolio built with **Astro**, **Tailwind CSS v4**, **Sass**, and
**vanilla JavaScript**. The design uses a blueprint / technical-drafting
language — grid backdrop, corner brackets, a "SHEET 0X/06" nav index, and a
live coordinate readout in the hero — as a nod to Samson's engineering
background alongside his frontend and product work.

## Stack

- **Astro 7** — static site build, component architecture
- **Tailwind CSS v4** (via `@tailwindcss/vite`) — utility styling, theme
  tokens defined in `src/styles/tailwind.css`
- **Sass** — custom component-level styles (grid backdrop, corner brackets,
  scroll-reveal, coordinate HUD) in `src/styles/custom.scss`
- **Vanilla JS** — `src/scripts/main.js`: mobile nav, scroll-spy, reveal-on-
  scroll, cursor coordinate readout, copy-to-clipboard, back-to-top. No
  frameworks, no dependencies.

## Getting started

```bash
npm install
npm run dev       # http://localhost:4321
```

## Commands

| Command           | Action                                      |
| ------------------ | -------------------------------------------- |
| `npm run dev`      | Start the local dev server with hot reload  |
| `npm run build`    | Build the static site to `./dist/`          |
| `npm run preview`  | Preview the production build locally        |

## Project structure

```
src/
  layouts/
    Layout.astro          # <head>, fonts, global styles
  components/
    Nav.astro              # fixed header + mobile menu + sheet HUD
    Hero.astro              # sheet 01 — name, intro, coordinate readout
    Summary.astro           # sheet 02 — professional summary + role tags
    Capabilities.astro      # sheet 03 — grouped technical skills
    Experience.astro        # sheet 04 — role history as a "revision log"
    Projects.astro          # sheet 05 — project cards
    ContactFooter.astro     # sheet 06 — contact, education, languages
  pages/
    index.astro             # assembles the sections above
  styles/
    tailwind.css            # @import "tailwindcss"; + @theme design tokens
    custom.scss             # hand-written styles for the signature motifs
  scripts/
    main.js                 # all interactivity
public/
  Samson-Meskele-Ayele-Resume.pdf   # served at /Samson-Meskele-Ayele-Resume.pdf
```

## Customizing

- **Content** — each section's text lives directly in its `.astro` file as
  plain data/JSX-like markup — no CMS or JSON layer.
- **Colors & type** — edit the `@theme` block in `src/styles/tailwind.css`
  (e.g. `--color-amber`, `--font-display`). Everything else references
  these tokens.
- **Résumé file** — replace `public/pdfs/Samson-Meskele-Ayele-Resume.pdf` with an
  updated PDF of the same filename (or update the `href`s in `Nav.astro`
  and `ContactFooter.astro` if you rename it).

## Deploying

`npm run build` produces a static `dist/` folder that can be deployed to
Vercel, Netlify, Cloudflare Pages, GitHub Pages, or any static host.

## License

MIT — see [LICENSE](LICENSE).

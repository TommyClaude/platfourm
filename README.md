# Platfourm

Marketing website for **Platfourm** — an Australian construction & interior‑fitout company.
Built with **Next.js 16** (App Router), **React 19** and **Tailwind CSS v4**, and exported as a
fully static site that can be hosted anywhere.

Current scope: the **Home** page. The codebase is structured so the **About**, **Projects**,
**Services** and **Contact** pages can be added later with minimal effort (content already lives in
`lib/site.ts`).

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

## Build (static export)

```bash
npm run build        # outputs a static site to ./out
```

`next.config.ts` sets `output: "export"`, so `./out` contains plain HTML/CSS/JS. Deploy it to any
static host (Vercel, Netlify, Cloudflare Pages, S3, Nginx…). No Node server required.

## Project structure

```
app/
  layout.tsx        # fonts (Sora + Inter), <head> metadata, Header + Footer shell
  page.tsx          # Home — composes the sections below
  globals.css       # Tailwind v4 + brand design tokens (@theme), buttons, utilities
  robots.ts         # /robots.txt
  sitemap.ts        # /sitemap.xml
components/
  Header.tsx        # sticky nav, transparent over hero → solid on scroll, mobile menu
  Footer.tsx
  Logo.tsx          # the two-tone "wave" mark (SVG) + PLATFOURM wordmark
  Reveal.tsx        # scroll-reveal wrapper (IntersectionObserver)
  ProjectCard.tsx   # reusable project card
  ContactForm.tsx   # enquiry form (composes a mailto: — no backend needed)
  ServiceIcon.tsx
  sections/         # Hero, SectorsMarquee, About, Stats, Services, Projects, Process, CTA, Contact
lib/
  site.ts           # ALL content + brand data (nav, contact, services, projects, process…)
public/images/      # optimised WebP imagery, organised by project
```

## Editing content

Almost all copy and data is centralised in **`lib/site.ts`** — company info, contact details, the
nav, services, the project list (with per‑project galleries) and the process steps. Update it there
and every section (and future page) stays in sync.

## Brand

| Token            | Value     | Use                          |
| ---------------- | --------- | ---------------------------- |
| `--color-bright` | `#27aae1` | bright cyan (logo left wing) |
| `--color-brand`  | `#1466a6` | deep blue (logo right wing)  |
| `--color-ink`    | `#11161d` | near‑black text / dark UI    |

Headings use **Sora**; body copy uses **Inter**.

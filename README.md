# vercel-ds

Standalone monochrome design system (light + dark) with a deployable online demo app, reusable React/Next.js shadcn + Tailwind v4 components, and a zero-dependency plain HTML/CSS version.

## Structure

```text
vercel-ds/
├── src/                       # Interactive React + Tailwind v4 demo app
├── react/
│   ├── lib/utils.ts           # cn() helper (clsx + tailwind-merge)
│   └── components/ui/         # 17 shadcn-style monochrome React components
├── tailwind/
│   └── theme.css              # Tailwind v4 @theme + shadcn variable bridge
├── tokens.css                 # Core light/dark CSS custom properties
├── components.css             # Plain CSS component classes
├── public/plain/              # Standalone plain HTML/CSS specimen (served at /plain/index.html)
└── DESIGN.md                  # Full token table and design rules
```

## Run the demo app locally

```sh
pnpm install
pnpm dev
```

Open the local Vite URL. Click **Plain HTML** in the header (or open `/plain/index.html`) to view the zero-dependency HTML/CSS specimen side by side.

## Build & deploy online

```sh
pnpm build
```

This runs `tsc --noEmit` and outputs a static bundle to `dist/` (including `/plain/index.html`).

- **Vercel:** Run `npx vercel` in this directory, or connect the repo in Vercel (Framework Preset: **Vite**, Output Directory: `dist`).
- **Cloudflare Pages / Netlify:** Build command `pnpm build`, output directory `dist`.

## Use in another React / Next.js project

1. Install peer utilities if your app does not have them yet:

```sh
pnpm add clsx tailwind-merge class-variance-authority
```

2. Copy `tokens.css` and `tailwind/theme.css` into your app and import `theme.css` from `globals.css`. Dark mode works with both `.dark` (`next-themes`) and `data-theme="dark"`.

3. Copy `react/lib/utils.ts` and any components you need from `react/components/ui/` into your project's `components/ui/` folder:

```tsx
import { Button, Input, Badge, Dialog } from "@/components/ui";
```

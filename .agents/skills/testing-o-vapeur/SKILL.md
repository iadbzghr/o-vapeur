---
name: testing-o-vapeur
description: Test the O Vapeur vitrine site end-to-end. Use when verifying UI/links (Glovo, tel, WhatsApp, Google Maps), navbar scroll behavior, FAQ accordion, floating buttons, or the mobile hamburger menu.
---

# Testing O Vapeur

O Vapeur is a static (non e-commerce) showcase site built with Next.js 16 (App Router, `output: "export"`), TypeScript, Tailwind v4, Framer Motion, Lucide. Its goal is to drive clicks to Glovo and phone calls. There is no cart/payment/auth.

## Run locally

```bash
cd o-vapeur
npm install        # if node_modules missing
npm run dev        # serves http://localhost:3000
# build check (static export to out/):
npm run build
npm run lint
```

No secrets or login are required — testing is fully local against the dev server.

## Key facts to assert (centralized in `src/lib/site.ts`)

- Glovo: `https://glovoapp.com/fr/ma/casablanca/stores/o-vapeur-cas`
- Phone: `tel:+212631740642`
- WhatsApp: `https://wa.me/212631740642`
- Google Maps: `https://www.google.com/maps/place/Ovapeur/@33.5724275,-7.6200185,17z`
- Maps iframe src: `https://www.google.com/maps?q=Ovapeur+Casablanca&ll=33.5724275,-7.6200185&z=16&output=embed`

## Primary E2E flow (desktop)

1. Load `localhost:3000`. Hero CTAs: "Commander sur Glovo" → Glovo URL with `target=_blank`; "Nous appeler" → tel.
2. Section `#produits`: 4 `<article>` cards (Puffs, Cigarettes électroniques, E-liquides, Accessoires) each have an `<a>` → Glovo URL.
3. Scroll down: navbar inner `header nav` gains classes `glass border` (transparent at top). 3 floating `a[aria-label]` buttons appear after ~600px scroll: "Contacter sur WhatsApp", "Appeler O Vapeur", "Commander sur Glovo".
4. Section `#faq`: clicking a question `<button>` toggles `aria-expanded` true/false and shows/hides the answer.
5. Section `#contact`: an `<iframe>` with the Maps embed src above; "Appeler maintenant" → tel, "Ouvrir Google Maps" → Maps URL.

## Mobile flow

Resize the Chrome window to a narrow width to trigger the mobile layout (the desktop nav hides, a hamburger `button[aria-label="Ouvrir le menu"]` appears). Use wmctrl with the window id from `wmctrl -l`:

```bash
wmctrl -i -r <winid> -b remove,maximized_vert,maximized_horz
wmctrl -i -r <winid> -e 0,60,20,420,780   # narrow mobile width
# restore afterwards:
wmctrl -i -r <winid> -b add,maximized_vert,maximized_horz
```

Click the hamburger → panel opens (`aria-label` becomes "Fermer le menu", `aria-expanded=true`) with links Accueil/Produits/Livraison/Contact + CTAs. Clicking "Produits" navigates to `#produits` and auto-closes the menu.

## Tips

- Prefer reading hrefs via `browser_console` with `console.log("KEY="+JSON.stringify(...))` — the eval return value is not captured, only logs are.
- The repo has `AGENTS.md` warning that this Next.js version differs from training data; check `node_modules/next/dist/docs/` before code changes.
- Maximize the browser before recording: `sudo apt-get install -y wmctrl 2>/dev/null; wmctrl -r :ACTIVE: -b add,maximized_vert,maximized_horz`.

## Devin Secrets Needed

None — fully local, no auth.

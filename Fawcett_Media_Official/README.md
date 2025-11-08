# Fawcett Media — Next.js + Tailwind (Animated)

Dual‑tone molten gold theme with fade‑ins, glow accents, and a loading overlay.

## Quick start

```bash
# 1) Install deps
npm install

# 2) Set env (create .env.local)
echo "NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX" > .env.local
echo "NEXT_PUBLIC_FORMSPREE_ID=your_form_id" >> .env.local
# Replace with your real Google Analytics ID and Formspree form id.

# 3) Run locally
npm run dev
# Visit http://localhost:3000

# 4) Deploy to Vercel
# - Create a project, import this folder
# - In Vercel Project Settings → Environment Variables, set:
#   NEXT_PUBLIC_GA_ID
#   NEXT_PUBLIC_FORMSPREE_ID
# - Deploy
```

### Formspree Setup
1. Go to https://formspree.io/ and create a form.
2. Set the form to forward messages to **mfawcett.digital@gmail.com**.
3. Copy the **Form ID** (looks like `abcdwxyz`) and put it into `.env.local` as `NEXT_PUBLIC_FORMSPREE_ID`.

### Replace the Logo
- Put your real logo as `/public/logo.svg` or `/public/logo.png`
- Update colors in `styles/globals.css` or Tailwind theme in `tailwind.config.js`.

### Customize
- Text & sections live in `/components/*`.
- SEO meta tags live in `pages/index.jsx`.
- Analytics component: `/components/Analytics.jsx`.
- Loading overlay: `/components/LoadingOverlay.jsx` (tweak duration or turn off by removing in `_app.jsx`).

© Fawcett Media 2025

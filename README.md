# Blinds — Surrey, BC

Node 24. Run `npm ci`, then `npm run dev`. Check the production build with
`npm run build` and `npm start`. Static Next.js pages plus a single POST
handler at /api/quote. No database or background queue.

## Photos

Place photos in public/images using the base names in public/images/filenames.json
from the photo guide (for example 01-hero.webp or 02-roller-card.jpg).
Use one file per number. WebP, JPEG, PNG and AVIF are supported. Keep the
left side of 01 clear for text. Restart development or rebuild after adding files.
Missing primary images use CSS illustrations. Extra images appear when present.
Add and commit your photos before deploying from Git.

## Vercel

Import the repository using the Next.js preset, root directory . and default
build settings. For local testing copy .env.example to .env.local. Configure
the same variables in Vercel for each environment, then redeploy.

- RESEND_API_KEY — Resend sending key.
- QUOTE_FROM — sender email on your verified Resend domain.
- QUOTE_TO — single destination mailbox for requests.
- NEXT_PUBLIC_TURNSTILE_SITE_KEY — public Cloudflare Turnstile widget key.
- TURNSTILE_SECRET_KEY — matching private key. Allow your exact hostnames
  in Turnstile, including the preview hostname if testing there.

Keep secrets out of Git. The form rejects submissions if configuration is
missing. Before launch test both phone and email submissions on the final
domain and check delivery in the destination inbox. Success means Resend
accepted the message. Monitor bounces in Resend. There is no local backup.
Replace the generic header text and add business contact details when available.

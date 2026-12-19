# Sample jewellery website (₹4,999 Starter demo)

Live: https://samplejewellery.sparkbetatech.com — demo brand "Aarna Jewellers".

- Next.js static site. All products, FAQs and timings are in `src/lib/data.ts`; photos in `public/img/`.
- Forms and WhatsApp buttons open WhatsApp to 9316233795 with the details filled in.

## Update the live site

1. `npm ci && npm run build` (creates `out/`).
2. Push the contents of `out/` to the `deploy` branch.
3. On the droplet: `cd /var/www/sample-jewellery && git pull`.

nginx config: `/etc/nginx/sites-available/sample-jewellery`. DNS: Cloudflare, A record `samplejewellery` → droplet IP (DNS only).

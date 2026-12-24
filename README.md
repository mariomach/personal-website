# Mario Mach

Minimal personal portfolio built with Next.js and Tailwind CSS.

## Development

Use Node.js 22 or newer, then run `npm install` and `npm run dev`.

Run `npm run build` to verify the app. To test the Cloudflare static export, run `WORKERS_CI=1 npm run build`; the generated site is in `out/`.

## Production

Cloudflare Workers hosts the site as static assets in the separate `personal-website` project. Push changes to `main` to trigger Cloudflare's GitHub integration, which runs `npm run build` and `npx wrangler deploy`. The Worker configuration lives in `wrangler.jsonc`.

- Primary domain: https://mariomach.com/
- Alternate domain: https://www.mariomach.com/
- Worker preview: https://personal-website.imariomach.workers.dev/

Cloudflare manages DNS for the domain; Namecheap remains the registrar. The project has no runtime bindings or secrets and is independent of Class Champions. Legacy Vercel compatibility is retained for rollback only.

Page content and contact links are in `app/page.jsx`.

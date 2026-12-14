# TyreConnect SA website

Next.js 14 (App Router) + Tailwind CSS. Static export.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # static site in ./out

## Deploy (Cloudflare Workers, static assets)
Build command: `npm run build`   Deploy command: `npx wrangler deploy`

Edit contact details in `lib/site.ts`. Copy `.env.example` to `.env.local` for optional settings.

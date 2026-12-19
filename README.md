# Al-Hawariyyun Dutse Islamic Foundation

Standalone Next.js App Router project using TypeScript, Tailwind CSS v4, and Zod. The Foundation site lives in this folder independently from the tailoring application.

## Run locally

```bash
pnpm install
pnpm dev
```

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the canonical production origin before deploying. Keep `PAYSTACK_SECRET_KEY` server-only. Supabase public configuration is optional until form persistence is connected.

## Foundation assets and content

- Replace `public/images/logo.png` with the final logo.
- Add outreach photos under `public/images/gallery/` and list them in `lib/constants.ts`.
- Replace `public/images/pwa-icon-192.svg` and `public/images/pwa-icon-512.svg` with final PWA icons.
- Update foundation contact, bank, mission, and program information in `lib/constants.ts`.

The existing section components and foundation copy are preserved. Volunteer/contact form storage and donation checkout are not wired into the page yet; validate submissions with `lib/validation.ts` in server actions before persisting or processing them.

## Checks

```bash
pnpm typecheck
pnpm lint
pnpm build
```

Next.js 16 no longer provides `next lint`; the lint script uses the compatible ESLint CLI.

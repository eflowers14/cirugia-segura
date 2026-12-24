# Cirugía Segura

Spanish-language hospital information site and procedure catalog, built with Next.js, React, and Tailwind CSS. Public pages use bundled content and static rendering; they do not depend on Supabase being online.

The development and production scripts use Webpack with Next's WASM compiler fallback for Windows environments where the native SWC binary is unavailable.

## Requirements

- Node.js 20.9 or newer
- npm

## Local development

1. Copy `.env.example` to `.env.local`.
2. Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to the official Ecuador number, digits only (country code `593` plus number), to enable direct WhatsApp contact.
3. Install dependencies and start Next.js:

   ```bash
   npm install
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

Supabase credentials are not required to run the public informational pages. The example catalog is draft content; confirm real services, contact channels, and clinical copy with the hospital before publishing.

## Supabase

The browser and server client helpers are in `src/lib/supabase/`. Configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` before using them. Keep `SUPABASE_SERVICE_ROLE_KEY` server-only; it must never be exposed to browser code. Use Row Level Security for future patient-facing tables and server-side authorization for protected operations.

The catalog is currently bundled in `src/content/procedures.ts`, so deployed public pages remain available if a Supabase project pauses due to inactivity. Keep the public information routes statically renderable if future features move appointment or account data into Supabase.

## Planned integration points

- Appointments: add booking routes and FullCalendar after defining scheduling rules and consent requirements.
- Reviews: add public submission with Cloudflare Turnstile, moderation, and database policies; no authentication fields are part of the planned review form.
- Deposits: integrate PayPhone through server-side routes only; verify payments with the provider before changing appointment status.
- Email: use Resend from server-side code for appointment messages.
- WhatsApp: set `NEXT_PUBLIC_WHATSAPP_NUMBER` for direct links.
- Deployment: import the repository into Vercel and configure the required environment variables there.

These are documented integration points, not active booking, review, payment, email, or calendar flows.

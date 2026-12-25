# Cirugía Segura

Spanish-language hospital information site and procedure catalog, built with Next.js, React, and Tailwind CSS. Public pages use bundled content and static rendering; they do not depend on Supabase being online.

The development and production scripts use Webpack with Next's WASM compiler fallback for Windows environments where the native SWC binary is unavailable.

## Requirements

- Node.js 20.9 or newer
- npm

## Local development

1. Copy `.env.example` to `.env.local`.
2. Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to the clinic's official Ecuador number, digits only (country code `593` plus number).
3. Install dependencies and start Next.js:

   ```bash
   npm install
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

The informational pages work without Supabase. Appointment requests stay disabled until Supabase, WhatsApp, and Cloudflare Turnstile are configured. The example catalog is draft content; confirm real services, contact channels, and clinical copy with the hospital before publishing.

## Appointments

The `/citas` page uses FullCalendar and reads/writes appointment slots through `src/app/api/appointments/route.ts`. Supabase is needed to share availability across visitors, keep pending/confirmed slots after deploys, and prevent two visitors from claiming the same hour. It stores only the requested date, start time, status, and creation time; a patient's name and medical information are not saved.

Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, and `TURNSTILE_SECRET_KEY` in Vercel's environment settings, then redeploy. Create a Turnstile widget in Cloudflare and allow the deployed domain. Apply `supabase/migrations/20261225000000_appointment_requests.sql` in the Supabase SQL Editor before enabling requests. The migration enables Row Level Security, allows anonymous visitors to read active slot status, blocks direct public table writes, and enforces a unique active reservation per hour. The server verifies Turnstile and uses the private Supabase service-role key to insert requests; the key is server-only and must never be added to `NEXT_PUBLIC_*` variables. For local development, use Cloudflare's documented Turnstile test keys.

Appointments are offered Monday through Saturday from 8:00 am to 5:00 pm Ecuador time. The last appointment starts at 4:00 pm and ends at 5:00 pm; Sundays are closed. White is free, yellow is pending, and red is confirmed; declining a request frees its slot. A day is shaded red once all nine daily slots are confirmed.

After a visitor requests a slot, it is stored as pending and the page offers a prefilled WhatsApp message. Browsers cannot send WhatsApp messages automatically: the visitor must open WhatsApp and tap **Send**. The doctor then replies through WhatsApp and changes the request's `status` to `confirmed` or `declined` in the Supabase Table Editor. Declining releases the hour. If a visitor leaves without sending the WhatsApp message, that pending slot remains reserved until staff declines it. This first version has no staff dashboard or automatic WhatsApp notification; add an authenticated staff workflow before delegating status changes to other team members.

The catalog remains bundled in `src/content/procedures.ts`; public information pages do not require Supabase. Online appointment requests are active once the database migration and deployment environment variables are configured. Deposit/payment and email integrations are intentionally not included.

## Planned integration points

- Reviews: add public submission with moderation and database policies after defining the consent and abuse-prevention requirements.
- Deployment: import the repository into Vercel and configure the required environment variables there.

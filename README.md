# Cirugía Segura

Spanish-language hospital information site and procedure catalog, built with Next.js, React, and Tailwind CSS. Public pages use bundled content and static rendering; they do not depend on Supabase being online.

The development and production scripts use Webpack with Next's WASM compiler fallback for Windows environments where the native SWC binary is unavailable.

## Requirements

- Node.js 20.9 or newer
- npm

## Local development

1. Copy `.env.example` to `.env.local`.
2. Set the required environment variables for appointments. For local Turnstile testing, allow the `localhost` hostname in the widget and use Cloudflare's documented test keys instead of production keys.
3. Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to the clinic's official Ecuador number, digits only (country code `593` plus number).
4. Install dependencies and start Next.js:

   ```bash
   npm install
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

The informational pages work without Supabase. Appointment requests stay disabled until Supabase, WhatsApp, and Cloudflare Turnstile are configured. The example catalog is draft content; confirm real services, contact channels, and clinical copy with the hospital before publishing.

## Appointments

The `/citas` page uses FullCalendar and reads/writes appointment slots through `src/app/api/appointments/route.ts`. Supabase is needed to share availability across visitors, keep pending/confirmed slots after deploys, and prevent two visitors from claiming the same hour. The database stores a patient's name with the requested date, start time, status, and creation time so the doctor can identify the request in the private panel. It does not collect medical information.

### Cloudflare Turnstile setup

1. Sign in to the Cloudflare dashboard and open **Turnstile**. Choose **Add widget**, give it a recognizable name, and choose the **Managed** widget mode.
2. Add the hostname `cirugia-segura-flores.vercel.app` (hostname only—no `https://`, path, or trailing slash). Add any custom production domain too. If you will test locally, add `localhost`.
3. Create the widget and copy its **Site key** to Vercel as `NEXT_PUBLIC_TURNSTILE_SITE_KEY`. Copy its **Secret key** to `TURNSTILE_SECRET_KEY`. The site key is public; the secret key must stay server-only and must never use a `NEXT_PUBLIC_` prefix.
4. In Vercel, make sure both variables are enabled for the production environment (and preview/development if needed), then redeploy after setting them. Never paste the secret key into chat, source code, or a browser setting.

Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_ADMIN_EMAIL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, and `TURNSTILE_SECRET_KEY` in Vercel's environment settings. Apply these SQL files in Supabase SQL Editor **in timestamp order** before enabling requests:

1. `supabase/migrations/20261225000000_appointment_requests.sql`
2. `supabase/migrations/20261226000000_appointment_admin_workflow.sql`

The migrations enforce one active reservation per hour, keep appointment table access server-only, and add the requester's name for the doctor's panel. Public calendar data is served through a server endpoint that returns only slot status/date/time; patient names are returned only by the authenticated doctor endpoint. The server verifies Turnstile, checks its action and hostname, and uses the private Supabase service-role key for writes. The key must never be added to `NEXT_PUBLIC_*` variables.

### Doctor access and decisions

1. In Supabase, open **Authentication → Users → Add user**. Create a user with the doctor's email and a strong password; mark the email as confirmed if Supabase offers that option. This is a manually created account, so no email sign-in or email integration is needed. Keep public sign-ups disabled.
2. Add `SUPABASE_ADMIN_EMAIL` to Vercel with the exact same doctor email. This allowlist makes other Supabase accounts unable to open the appointment-management API.
3. Redeploy, then give the doctor the website address ending in `/admin` and the password through a private channel. The doctor signs in there, sees pending requests and confirmed appointments, and can confirm or decline a pending request. Declining releases the slot.

After a visitor requests a slot, it is stored as pending and the page offers a prefilled WhatsApp message. Browsers cannot send WhatsApp messages automatically: the visitor must open WhatsApp and tap **Send**. The doctor still responds to the patient through WhatsApp; the doctor uses `/admin` to record the decision. Requests that are not followed by a WhatsApp message remain pending and should be declined from the panel if they are not valid. The app does not send automated WhatsApp notifications.

Appointments are offered Monday through Saturday from 8:00 am to 5:00 pm Ecuador time. The last appointment starts at 4:00 pm and ends at 5:00 pm; Sundays are closed. White is free, yellow is pending, and red is confirmed; declining a request frees its slot. A day is shaded red once all nine daily slots are confirmed.

After a visitor requests a slot, it is stored as pending and the page offers a prefilled WhatsApp message. Browsers cannot send WhatsApp messages automatically: the visitor must open WhatsApp and tap **Send**. The doctor then replies through WhatsApp and changes the request's `status` to `confirmed` or `declined` in the Supabase Table Editor. Declining releases the hour. If a visitor leaves without sending the WhatsApp message, that pending slot remains reserved until staff declines it. This first version has no staff dashboard or automatic WhatsApp notification; add an authenticated staff workflow before delegating status changes to other team members.

The catalog remains bundled in `src/content/procedures.ts`; public information pages do not require Supabase. Online appointment requests are active once both migrations and deployment environment variables are configured. Deposit/payment and email integrations are intentionally not included.

## Planned integration points

- Reviews: add public submission with moderation and database policies after defining the consent and abuse-prevention requirements.
- Deployment: import the repository into Vercel and configure the required environment variables there.

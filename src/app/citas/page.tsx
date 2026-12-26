import type { Metadata } from "next";
import { AppointmentsCalendar } from "@/components/appointments-calendar";
import { getPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = getPageMetadata({
  title: "Agenda una cita",
  description:
    "Consulta los horarios disponibles y solicita una cita con Cirugía Segura.",
  path: "/citas",
});

export default function AppointmentsPage() {
  const turnstileSiteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || null;
  const bookingConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      process.env.SUPABASE_SERVICE_ROLE_KEY &&
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") &&
      turnstileSiteKey &&
      process.env.TURNSTILE_SECRET_KEY,
  );

  return (
    <section className="page-section appointments-page">
      <div className="container">
        <div className="page-heading appointments-page__heading">
          <p className="eyebrow">AGENDA DE CITAS · ECUADOR</p>
          <h1>Elige una hora para conversar.</h1>
          <p>
            Revisa el calendario y envía una solicitud. El equipo confirmará o
            declinará la hora por WhatsApp.
          </p>
        </div>
        <AppointmentsCalendar
          bookingConfigured={bookingConfigured}
          turnstileSiteKey={turnstileSiteKey}
        />
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { AppointmentsAdmin } from "@/components/appointments-admin";

export const metadata: Metadata = {
  title: "Gestión de citas",
  alternates: { canonical: "/admin" },
  robots: { index: false, follow: false },
};

export default function AppointmentsAdminPage() {
  const authConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      process.env.SUPABASE_ADMIN_EMAIL,
  );

  return (
    <section className="page-section appointments-page">
      <div className="container">
        <div className="page-heading appointments-page__heading">
          <p className="eyebrow">ACCESO DEL EQUIPO</p>
          <h1>Gestión de citas.</h1>
          <p>Revisa las solicitudes y confirma o declina cada horario.</p>
        </div>
        <AppointmentsAdmin authConfigured={authConfigured} />
      </div>
    </section>
  );
}

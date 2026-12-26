import type { Metadata } from "next";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { getPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = getPageMetadata({
  title: "Contacto",
  description: "Encuentra cómo comunicarte con Cirugía Segura.",
  path: "/contacto",
});

export default function ContactPage() {
  return (
    <section className="page-section contact-page">
      <div className="container contact-page__grid">
        <div>
          <p className="eyebrow">ESTAMOS PARA ESCUCHARTE</p>
          <h1>Hablemos con claridad.</h1>
          <p className="contact-page__lead">
            Si quieres conocer más sobre un procedimiento, puedes escribirnos.
            Nuestro equipo podrá orientarte sobre los canales de atención
            disponibles.
          </p>
        </div>
        <div className="contact-card">
          <span aria-hidden="true" className="contact-card__icon">↗</span>
          <p className="eyebrow">CONTACTO DIRECTO</p>
          <h2>Conversemos por WhatsApp</h2>
          <p>
            Cuéntanos qué información estás buscando.
          </p>
          <WhatsAppLink />
          <p className="contact-card__note">
            No compartas información médica sensible por canales no seguros.
          </p>
        </div>
      </div>
    </section>
  );
}

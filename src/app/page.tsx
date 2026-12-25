import Link from "next/link";
import Image from "next/image";
import { ProcedureImage } from "@/components/procedure-image";
import { procedures } from "@/content/procedures";
import { site } from "@/lib/site";

export default function HomePage() {
  const featuredProcedures = procedures.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">
              <span aria-hidden="true" className="eyebrow__dot" />
              Atención e información en {site.location}
            </p>
            <h1>
              Tu salud merece
              <br />
              <em>decisiones claras.</em>
            </h1>
            <p className="hero__description">
              Conoce opciones de procedimientos y cirugías con información
              cercana, clara y pensada para ayudarte a dar el siguiente paso.
            </p>
            <div className="hero__actions">
              <Link className="button button--dark" href="/procedimientos">
                Explorar procedimientos <span aria-hidden="true">↗</span>
              </Link>
              <Link className="text-link" href="/citas">
                Agenda una cita <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="hero__note">
              <span aria-hidden="true" className="hero__note-icon">i</span>
              <span>Un primer paso para conversar con un profesional de salud.</span>
            </div>
          </div>
          <div aria-hidden="true" className="hero-art">
            <Image
              alt=""
              className="hero-art__image"
              fill
              priority
              sizes="(max-width: 680px) 100vw, 50vw"
              src="/equipo-medico.webp"
            />
          </div>
        </div>
      </section>

      <section className="intro-section">
        <div className="container intro-section__grid">
          <p className="eyebrow">01 — UN PRIMER PASO</p>
          <div>
            <h2>Entender tus opciones también es parte del cuidado.</h2>
            <p>
              Cada persona y cada proceso son distintos. Aquí puedes explorar
              información general y preparar las preguntas que quieras conversar
              con tu equipo de salud.
            </p>
            <Link className="text-link" href="/procedimientos">
              Ver el catálogo <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="intro-card">
            <span aria-hidden="true" className="intro-card__symbol">+</span>
            <span className="intro-card__label">CLARIDAD, PRIMERO</span>
            <p>Información de referencia. La orientación profesional es personal.</p>
          </div>
        </div>
      </section>

      <section className="catalog-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">02 — EXPLORA</p>
              <h2>Procedimientos y cirugías</h2>
            </div>
            <Link className="text-link" href="/procedimientos">
              Ver todos <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="procedure-grid procedure-grid--featured">
            {featuredProcedures.map((procedure, index) => (
              <Link
                className="procedure-card"
                href={`/procedimientos/${procedure.slug}`}
                key={procedure.slug}
              >
                <ProcedureImage
                  alt={procedure.imageAlt}
                  src={procedure.image}
                />
                <div className="procedure-card__top">
                  <span className="procedure-card__index">0{index + 1}</span>
                  <span aria-hidden="true" className="procedure-card__arrow">↗</span>
                </div>
                <span className="procedure-card__category">{procedure.category}</span>
                <h3>{procedure.name}</h3>
                <p>{procedure.summary}</p>
                <span className="procedure-card__link">Conocer más <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
          <p className="catalog-disclaimer">
            Información general con fuentes de referencia. La evaluación, el
            tratamiento y la disponibilidad de servicios deben confirmarse con
            un profesional de salud.
          </p>
        </div>
      </section>

      <section className="contact-band">
        <div className="container contact-band__inner">
          <div>
            <p className="eyebrow">03 — ESTAMOS PARA ORIENTARTE</p>
            <h2>¿Tienes preguntas?</h2>
            <p>Conversemos sobre la información que necesitas.</p>
          </div>
          <Link className="button button--light" href="/contacto">
            Ir a contacto <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}

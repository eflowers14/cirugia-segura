import type { Metadata } from "next";
import Link from "next/link";
import { procedures } from "@/content/procedures";
import { ProcedureImage } from "@/components/procedure-image";
import { getPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = getPageMetadata({
  title: "Procedimientos y cirugías",
  description:
    "Explora información general de referencia sobre procedimientos y cirugías, y prepara tus preguntas para conversar con un profesional de salud.",
  path: "/procedimientos",
});

export default function ProceduresPage() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="page-heading">
          <p className="eyebrow">CATÁLOGO DE REFERENCIA</p>
          <h1>Conoce tus opciones.</h1>
          <p>
            Explora información general y prepara tus preguntas para una
            conversación con un profesional de salud.
          </p>
        </div>
        <div className="procedure-grid">
          {procedures.map((procedure, index) => (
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
                <span className="procedure-card__index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span aria-hidden="true" className="procedure-card__arrow">↗</span>
              </div>
              <span className="procedure-card__category">{procedure.category}</span>
              <h2>{procedure.name}</h2>
              <p>{procedure.summary}</p>
              <span className="procedure-card__link">Leer información <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
        <p className="catalog-disclaimer">
          El contenido es informativo y no reemplaza una evaluación médica. La
          disponibilidad de servicios debe confirmarse directamente con el
          centro. Las ilustraciones son educativas y no permiten diagnosticar.
        </p>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { procedures } from "@/content/procedures";
import { getWhatsAppHref } from "@/lib/site";

type ProcedurePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return procedures.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProcedurePageProps): Promise<Metadata> {
  const { slug } = await params;
  const procedure = procedures.find((item) => item.slug === slug);

  return procedure
    ? {
        title: procedure.name,
        description: procedure.summary,
      }
    : {};
}

export default async function ProcedureDetailPage({ params }: ProcedurePageProps) {
  const { slug } = await params;
  const procedure = procedures.find((item) => item.slug === slug);

  if (!procedure) {
    notFound();
  }

  return (
    <section className="page-section">
      <div className="container detail-layout">
        <div className="detail-main">
          <Link className="back-link" href="/procedimientos">
            <span aria-hidden="true">←</span> Todos los procedimientos
          </Link>
          <p className="eyebrow">{procedure.category}</p>
          <h1>{procedure.name}</h1>
          <p className="detail-lead">{procedure.summary}</p>
          <div className="detail-copy">
            <h2>Información general</h2>
            <p>{procedure.overview}</p>
            <div className="detail-callout">
              <span aria-hidden="true">i</span>
              Esta información es orientativa y no sustituye una valoración
              profesional ni constituye una recomendación médica.
            </div>
            <h2>Preguntas que puedes conversar</h2>
            <ul className="question-list">
              {procedure.questions.map((question) => (
                <li key={question}>
                  <span aria-hidden="true">+</span>
                  {question}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <aside className="detail-aside">
          <p className="eyebrow">SIGUIENTE PASO</p>
          <h2>La orientación empieza con una conversación.</h2>
          <p>
            Consulta la disponibilidad de este servicio y conversa con un
            profesional de salud.
          </p>
          <a
            className="button button--dark button--full"
            href={getWhatsAppHref(`Hola, quisiera información sobre ${procedure.name}.`)}
            rel="noreferrer"
            target="_blank"
          >
            Consultar por WhatsApp <span aria-hidden="true">↗</span>
          </a>
          <Link className="text-link" href="/contacto">
            Ver otros canales <span aria-hidden="true">→</span>
          </Link>
        </aside>
      </div>
    </section>
  );
}

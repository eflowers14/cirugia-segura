import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__top">
        <div>
          <Link aria-label="Cirugía Segura, inicio" className="brand brand--footer" href="/">
            <span aria-hidden="true" className="brand__mark">
              +
            </span>
            <span className="brand__name">
              Cirugía <strong>Segura</strong>
            </span>
          </Link>
          <p>Información para acompañarte en cada decisión.</p>
        </div>
        <div className="site-footer__links">
          <Link href="/procedimientos">Procedimientos</Link>
          <Link href="/contacto">Contacto</Link>
        </div>
      </div>
      <div className="container site-footer__bottom">
        <span>© {new Date().getFullYear()} {site.name}. {site.location}.</span>
        <span>La información de este sitio no reemplaza una consulta profesional.</span>
      </div>
    </footer>
  );
}

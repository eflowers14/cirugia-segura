import Link from "next/link";

const navigation = [
  { href: "/", label: "Inicio" },
  { href: "/procedimientos", label: "Procedimientos" },
  { href: "/contacto", label: "Contacto" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link aria-label="Cirugía Segura, inicio" className="brand" href="/">
          <span aria-hidden="true" className="brand__mark">
            +
          </span>
          <span className="brand__name">
            Cirugía <strong>Segura</strong>
          </span>
        </Link>
        <nav aria-label="Navegación principal" className="site-nav">
          {navigation.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
          <Link className="button button--small button--dark" href="/contacto">
            Hablemos <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
